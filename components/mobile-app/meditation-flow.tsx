'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  Bell,
  BookHeart,
  BookOpen,
  Bookmark,
  Check,
  Copy,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Share,
  Share2,
  VolumeX,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { COUNTRIES, daysLabel, stepContent, type CountryId, type JournalEntry, type Meditation } from '@/lib/mobile-app-data'
import { useLigues, whatsappDigits, whatsappLink } from '@/lib/community-store'

/* Le passage de l'app au livre, à l'étape « Médite » : le jeune a lu le commentaire dans
   RDV The Book, ou il n'a pas encore le livre. Chaque choix est compté (anonymement) dans Statistiques. */
export type BookReading = 'read' | 'noBook'
import { Sheet } from './chrome'
import { StorySheet, createStoryImage, type StoryImage } from './story-share'
import { StreakRing, nextStreakGoal } from './today-live'
import { ThoughtComposer } from './voice-note'
import { Flag } from './flags'
import { WhatsAppGlyph } from './onboarding'
import { useCapture } from './capture'
import { currentLyric, durationLabel, lyricTimes, saveLastCantique, useCantiques, type Cantique } from '@/lib/cantiques'

/* Parcours en 4 étapes, reproduit d'après les maquettes (390 × 846) :
   Fais une pause · Lis ta Bible · Médite · Vis-le, puis l'écran de fin. */

const STEP_LABELS = ['Fais une pause', 'Lis ta Bible', 'Médite', 'Vis-le'] as const
const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }
const STEP_X = [47, 129, 210, 291] // centres des pastilles (px, sur un écran de 390)
const stepPercent = (px: number) => `${(px / 390) * 100}%` // s'adapte aux écrans plus étroits

const SCROLL_MASK =
  'linear-gradient(to bottom, transparent 0, #000 14px, #000 calc(100% - 14px), transparent 100%)'

type Highlight = { color: string; range?: [number, number] }
const COLORS = ['#FCE7A2', '#B4ECCC', '#AFD9FD', '#FDC5C9', '#DBC5FC']

export function MeditationFlow({
  med,
  dark,
  streak,
  firstName = 'Sarah',
  history = true,
  dailyReminder = { on: true, time: '06:30' },
  challengeReminder = { on: true, time: '14h00' },
  onChallengeReminder,
  bookAnswers = [],
  onSaveBookAnswers,
  countryId = 'ci',
  bookReading = null,
  onBookReading,
  thoughts = [],
  onSendThought,
  defaultVersion = 'S21',
  initialStep = 0,
  onEndReached,
  onClose,
  onComplete,
}: {
  med: Meditation
  dark: boolean
  streak: number
  firstName?: string
  history?: boolean
  dailyReminder?: { on: boolean; time: string }
  challengeReminder?: { on: boolean; time: string }
  onChallengeReminder?: (on: boolean) => void
  bookAnswers?: string[]
  onSaveBookAnswers?: (answers: string[]) => void
  countryId?: CountryId
  bookReading?: BookReading | null
  onBookReading?: (value: BookReading | null) => void
  thoughts?: JournalEntry[]
  onSendThought?: (thought: { text: string } | { audio: string; duration: string }) => void
  defaultVersion?: 'S21' | 'BDS' | 'PDV'
  initialStep?: number
  onEndReached: (ended: boolean) => void
  onClose: () => void
  onComplete: () => void
}) {
  const capture = useCapture()
  const [step, setStep] = useState(initialStep) // 0..3 = étapes, 4 = fin
  const [reflection, setReflection] = useState('')
  const [toast, setToast] = useState<string | null>(null)
  const [accepted, setAccepted] = useState(initialStep === 4)
  // Sans parent qui le garde (aperçu de la plateforme), le choix vit ici.
  const [localReading, setLocalReading] = useState<BookReading | null>(bookReading)
  const reading = onBookReading ? bookReading : localReading

  useEffect(() => onEndReached(step === 4), [step, onEndReached])
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(id)
  }, [toast])

  // Un message de l'étape précédente ne doit pas masquer le haut de la suivante.
  useEffect(() => setToast(null), [step])

  const extra = stepContent(med)
  const next = () => setStep((s) => Math.min(4, s + 1))

  const finish = () => onComplete()
  const reflected = thoughts.length > 0 || bookAnswers.some((a) => a.trim())

  return (
    <div
      className={cn(
        capture ? 'relative flex min-h-[844px] flex-col' : 'absolute inset-0 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200',
        dark ? 'bg-[#0A1120]' : 'bg-[linear-gradient(180deg,#F6F9FB_0%,#F1F5F8_60%,#EBF1F5_100%)]',
      )}
    >
      {/* À la fin, plus de barre d'étapes : tout est accompli et « Retour à l'accueil » suffit. */}
      {step !== 4 && <Stepper step={step} dark={dark} onGo={setStep} onClose={onClose} />}

      {step === 0 && <PauseStep med={med} dark={dark} onNext={next} />}
      {step === 1 && <BibleStep med={med} dark={dark} defaultVersion={defaultVersion} onNext={next} onToast={setToast} />}
      {step === 2 && (
        <MediteStep
          med={med}
          extra={extra}
          dark={dark}
          reflection={reflection}
          onReflection={setReflection}
          firstName={firstName}
          countryId={countryId}
          reading={reading}
          onReading={(value) => {
            setLocalReading(value)
            onBookReading?.(value)
          }}
          bookAnswers={bookAnswers}
          onSaveBookAnswers={(answers) => {
            onSaveBookAnswers?.(answers)
            setToast('Réponses enregistrées dans ton journal ✓')
          }}
          thoughts={thoughts}
          onSendThought={(thought) => {
            onSendThought?.(thought)
            setToast('Envoyé dans ton journal ✓')
          }}
          onToast={setToast}
          onReread={() => setStep(1)}
          onNext={() => {
            // Un texte écrit mais pas envoyé n'est pas perdu en passant à la suite.
            if (reflection.trim()) {
              onSendThought?.({ text: reflection.trim() })
              setReflection('')
            }
            next()
          }}
        />
      )}
      {step === 3 && (
        <VisStep
          med={med}
          extra={extra}
          dark={dark}
          accepted={accepted}
          reminder={challengeReminder}
          onReminder={onChallengeReminder}
          onAccept={() => setAccepted(true)}
          onFinish={next}
          onToast={setToast}
        />
      )}
      {step === 4 && (
        <EndStep med={med} dark={dark} streak={streak} firstName={firstName} history={history} dailyReminder={dailyReminder} challengeReminder={challengeReminder} reflected={reflected} accepted={accepted} onDone={finish} />
      )}

      {toast && (
        <div className="pointer-events-none absolute inset-x-[16px] top-[124px] z-[70] rounded-[16px] bg-[#0B1630]/95 px-[14px] py-[11px] text-center text-[13px] font-medium text-white shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          {toast}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Barre d'étapes commune                                              */
/* ------------------------------------------------------------------ */

function Stepper({
  step,
  dark,
  onGo,
  onClose,
}: {
  step: number
  dark: boolean
  onGo: (s: number) => void
  onClose: () => void
}) {
  return (
    <div className="absolute inset-x-0 top-0 z-10 h-[118px]">
      {/* liaisons */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className={cn('absolute top-[75.5px] h-[2px] rounded-full', dark ? 'bg-[#1E2940]' : 'bg-[#E3E9F0]')}
          style={{ left: `calc(${stepPercent(STEP_X[i])} + 22px)`, width: `calc(${stepPercent(STEP_X[i + 1] - STEP_X[i])} - 44px)` }}
        />
      ))}
      <ol className="contents">
        {STEP_LABELS.map((label, i) => {
          const done = i < step
          const current = i === step
          return (
            <li key={label} className="absolute top-[60.5px] flex w-[80px] -translate-x-1/2 flex-col items-center" style={{ left: stepPercent(STEP_X[i]) }}>
              <button
                type="button"
                disabled={!done}
                onClick={() => onGo(i)}
                aria-label={done ? `Revenir à : ${label}` : label}
                aria-current={current ? 'step' : undefined}
                className={cn(
                  'grid size-[32px] place-items-center rounded-full text-[13px] font-semibold transition-colors',
                  done && 'bg-[#12C981] text-white',
                  current && 'bg-[#1273F8] text-white shadow-[0_4px_12px_-4px_rgba(18,115,248,0.6)]',
                  !done && !current && (dark ? 'border-[1.5px] border-[#3A465E] bg-[#121B2E] text-[#8C97AD]' : 'border-[1.5px] border-[#B0B9CA] bg-white text-[#546A84]'),
                )}
              >
                {done ? <Check className="size-[16px]" strokeWidth={3} /> : i + 1}
              </button>
              <span
                className={cn(
                  'mt-[6px] whitespace-nowrap text-[10px] leading-[13px]',
                  current ? 'font-semibold text-[#1273F8]' : dark ? 'text-[#8C97AD]' : 'text-[#576E86]',
                )}
              >
                {label}
              </span>
            </li>
          )
        })}
      </ol>
      <button
        type="button"
        onClick={onClose}
        aria-label="Quitter la méditation"
        className={cn(
          'absolute right-[14px] top-[55.5px] grid size-[42px] place-items-center rounded-full',
          dark ? 'bg-[#1C2639] text-white' : 'bg-[#E8EEF3] text-[#030522]',
        )}
      >
        <X className="size-[20px]" strokeWidth={2.2} />
      </button>
    </div>
  )
}

/* Zone défilante sous la barre d'étapes, avec pied fixe optionnel. */
function StepBody({
  children,
  footer,
  footerHeight = 0,
  top = 118,
}: {
  children: React.ReactNode
  footer?: React.ReactNode
  footerHeight?: number
  top?: number
}) {
  const capture = useCapture()
  if (capture) {
    return (
      <>
        <div className="flex-1 px-[15px]" style={{ paddingTop: top }}>
          <div className="pb-[16px] pt-[12px]">{children}</div>
        </div>
        {footer && (
          <div className="shrink-0 px-[17px]" style={{ height: footerHeight }}>
            {footer}
          </div>
        )}
      </>
    )
  }
  return (
    <>
      <div
        className="absolute inset-x-0 overflow-y-auto px-[15px] [scrollbar-width:none]"
        style={{ top, bottom: footerHeight, maskImage: SCROLL_MASK, WebkitMaskImage: SCROLL_MASK }}
      >
        <div className="pb-[16px] pt-[12px]">{children}</div>
      </div>
      {footer && (
        <div className="absolute inset-x-0 bottom-0 px-[17px]" style={{ height: footerHeight }}>
          {footer}
        </div>
      )}
    </>
  )
}

function PrimaryButton({
  children,
  onClick,
  color = '#1273F8',
  className,
}: {
  children: React.ReactNode
  onClick: () => void
  color?: string
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-[52px] w-full items-center justify-center gap-[8px] rounded-full text-[16px] font-semibold text-white transition-transform active:scale-[0.98]',
        className,
      )}
      style={{ background: color, boxShadow: `0 8px 20px -10px ${color}` }}
    >
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* 1 · Fais une pause                                                  */
/* ------------------------------------------------------------------ */

/* Un temps pour prier : la prière du jour écrite par l'équipe, et, si on le souhaite,
   un cantique dont les paroles défilent pendant le chant. Rien n'est imposé :
   on peut écouter, arrêter, ou continuer vers la Bible à tout moment. */

const PRAYER_FALLBACK = 'Prends un temps pour prier et mettre ton cœur devant Dieu.'

/* Baisse le son en un peu plus d'une demi-seconde puis arrête la lecture.
   Sur iPhone le volume n'est pas réglable par le site : la lecture s'arrête alors à la fin du délai. */
function fadeOut(audio: HTMLAudioElement) {
  audio.onended = null
  audio.ontimeupdate = null
  audio.onerror = null
  audio.onplay = null
  audio.onpause = null
  const start = audio.volume
  let tick = 0
  const id = setInterval(() => {
    tick += 1
    audio.volume = Math.max(0, start * (1 - tick / 8))
    if (tick >= 8) {
      clearInterval(id)
      audio.pause()
    }
  }, 70)
}

function PauseStep({ med, dark, onNext }: { med: Meditation; dark: boolean; onNext: () => void }) {
  const { pause: cantiques } = useCantiques()
  const [songId, setSongId] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [time, setTime] = useState(0)
  const [problem, setProblem] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const song = cantiques.find((c) => c.id === songId) ?? null

  const ink = dark ? 'text-white' : 'text-[#000018]'
  const muted = dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]'
  const prayer = med.prayerStart?.trim() || PRAYER_FALLBACK

  const detach = () => {
    const audio = audioRef.current
    audioRef.current = null
    if (audio) fadeOut(audio)
  }

  const playSong = (c: Cantique) => {
    detach()
    const audio = new Audio(c.src)
    audio.preload = 'auto'
    audioRef.current = audio
    audio.ontimeupdate = () => setTime(audio.currentTime)
    audio.onplay = () => setPlaying(true)
    audio.onpause = () => setPlaying(false)
    audio.onended = () => {
      setEnded(true)
      setPlaying(false)
    }
    audio.onerror = () => {
      if (audioRef.current !== audio) return
      audioRef.current = null
      setSongId(null)
      setProblem('Ce cantique n’a pas pu être lu. Vérifie ta connexion.')
    }
    setProblem(null)
    setSongId(c.id)
    setTime(0)
    setEnded(false)
    saveLastCantique(c.id)
    void audio.play().catch(() => setPlaying(false))
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (ended) {
      audio.currentTime = 0
      setEnded(false)
    }
    if (audio.paused) void audio.play().catch(() => undefined)
    else audio.pause()
  }

  const seek = (seconds: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = seconds
    setTime(seconds)
    if (ended) setEnded(false)
    if (audio.paused) void audio.play().catch(() => undefined)
  }

  const stop = () => {
    detach()
    setSongId(null)
    setPlaying(false)
    setEnded(false)
    saveLastCantique(null)
  }

  // En quittant l'étape, la musique baisse doucement au lieu de se couper net.
  useEffect(
    () => () => {
      const audio = audioRef.current
      audioRef.current = null
      if (audio) fadeOut(audio)
    },
    [],
  )

  const continueButton = (
    <PrimaryButton onClick={onNext} color="#2C81F6">
      Continuer vers la Bible <ArrowRight className="size-[19px]" strokeWidth={2.4} />
    </PrimaryButton>
  )

  if (song) {
    return (
      <SongView
        song={song}
        dark={dark}
        time={time}
        playing={playing}
        ended={ended}
        onToggle={togglePlay}
        onSeek={seek}
        onStop={stop}
        footer={continueButton}
      />
    )
  }

  return (
    <StepBody footerHeight={90} footer={continueButton}>
      <h2 className={cn('mt-[10px] px-[2px] text-[28px] font-extrabold leading-[33px] tracking-[-0.03em]', ink)}>
        Prends un temps pour prier
      </h2>
      <p className={cn('mt-[8px] px-[2px] text-[15.5px] leading-[21px]', muted)}>Mets ton cœur devant Dieu, avec tes mots à toi.</p>

      <figure
        className={cn(
          'relative mt-[18px] overflow-hidden rounded-[22px] px-[18px] pb-[18px] pt-[16px]',
          dark ? 'bg-[#0F2A2C]' : 'bg-[#E3F8F5]',
        )}
      >
        <Leaves className="absolute -right-[10px] -top-[8px] size-[76px] text-[#3FD9CB]/25" />
        <figcaption className="flex items-center gap-[6px] text-[12px] font-bold uppercase tracking-[0.08em] text-[#0A9A93]">
          <Leaves className="size-[15px]" />
          Prière du jour
        </figcaption>
        <blockquote className={cn('relative mt-[8px] text-[18px] leading-[26px]', dark ? 'text-[#E3F6F4]' : 'text-[#0B3B3A]')} style={SERIF}>
          {prayer}
        </blockquote>
      </figure>

      <div className="mt-[24px] flex items-baseline justify-between px-[2px]">
        <h3 className={cn('text-[15px] font-bold', ink)}>Prier en chantant</h3>
        <span className={cn('text-[12.5px]', muted)}>si tu veux</span>
      </div>

      {cantiques.length ? (
        <ul className="mt-[10px] space-y-[8px]">
          {cantiques.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => playSong(c)}
                aria-label={`Écouter : ${c.title}, ${c.subtitle}, ${durationLabel(c.duration)}`}
                className={cn(
                  'flex min-h-[64px] w-full items-center gap-[12px] rounded-[18px] border px-[12px] py-[10px] text-left transition-[transform,background-color] duration-100 active:scale-[0.98]',
                  dark ? 'border-[#1E2940] bg-[#121B2E] active:bg-[#16223A]' : 'border-[#E4EAF0] bg-white shadow-[0_2px_10px_-6px_rgba(15,30,60,0.15)] active:bg-[#F6F9FC]',
                )}
              >
                <span
                  className={cn('grid size-[40px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#1C2639] text-[#7DB0FF]' : 'bg-[#EAF2FF] text-[#0168FF]')}
                >
                  <Play className="ml-[2px] size-[16px]" fill="currentColor" strokeWidth={0} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn('block truncate text-[15px] font-semibold leading-[20px]', ink)}>{c.title}</span>
                  <span className={cn('mt-[1px] block truncate text-[12.5px] tabular-nums', muted)}>
                    {c.subtitle} · {durationLabel(c.duration)}
                  </span>
                </span>
                {c.lyrics?.some((l) => l.text) && (
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-[8px] py-[3px] text-[11px] font-semibold',
                      dark ? 'bg-[#13294A] text-[#9CC3FF]' : 'bg-[#EEF4FF] text-[#2459C9]',
                    )}
                  >
                    Paroles
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={cn('mt-[10px] text-[13.5px]', muted)}>Pas de cantique aujourd’hui : prends ce temps dans le silence.</p>
      )}

      {problem && <p className={cn('mt-[10px] text-center text-[13px]', muted)}>{problem}</p>}
    </StepBody>
  )
}

/* Pendant le chant : les paroles prennent l'écran et suivent la voix. */
function SongView({
  song,
  dark,
  time,
  playing,
  ended,
  onToggle,
  onSeek,
  onStop,
  footer,
}: {
  song: Cantique
  dark: boolean
  time: number
  playing: boolean
  ended: boolean
  onToggle: () => void
  onSeek: (seconds: number) => void
  onStop: () => void
  footer: React.ReactNode
}) {
  const lines = song.lyrics ?? []
  const hasLyrics = lines.some((l) => l.text)
  const times = lyricTimes(lines, song.duration)
  const current = ended ? -2 : currentLyric(times, time)
  const scrollRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([])
  const heldUntil = useRef(0)

  const ink = dark ? 'text-white' : 'text-[#000018]'
  const muted = dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]'
  const progress = Math.min(1, time / Math.max(1, song.duration))

  // La ligne chantée reste au tiers haut de l'écran, sauf si la personne fait défiler elle-même.
  useEffect(() => {
    const box = scrollRef.current
    const el = current >= 0 ? lineRefs.current[current] : null
    if (!box || Date.now() < heldUntil.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = el ? el.offsetTop - box.clientHeight * 0.3 : 0
    box.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' })
  }, [current])

  const hold = () => {
    heldUntil.current = Date.now() + 4000
  }

  return (
    <>
      <div className="absolute inset-x-0 top-[118px] px-[17px] pt-[8px]">
        <div className="flex items-start gap-[10px]">
          <div className="min-w-0 flex-1">
            <p className={cn('truncate text-[19px] font-extrabold leading-[24px] tracking-[-0.02em]', ink)}>{song.title}</p>
            <p className={cn('mt-[2px] truncate text-[13px]', muted)}>{song.lyricsBy ? `${song.subtitle} · ${song.lyricsBy}` : song.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onStop}
            className={cn(
              'flex h-[34px] shrink-0 items-center gap-[5px] rounded-full px-[12px] text-[13px] font-semibold active:scale-[0.97]',
              dark ? 'bg-[#1C2639] text-white' : 'bg-[#E8EEF3] text-[#1F2D44]',
            )}
          >
            <VolumeX className="size-[15px]" strokeWidth={2.2} />
            Arrêter
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onWheel={hold}
        onTouchMove={hold}
        className="absolute inset-x-0 top-[188px] bottom-[176px] overflow-y-auto px-[17px] [scrollbar-width:none]"
        style={{ maskImage: 'linear-gradient(to bottom, transparent 0, #000 28px, #000 calc(100% - 40px), transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 28px, #000 calc(100% - 40px), transparent 100%)' }}
      >
        {hasLyrics ? (
          <div className="pb-[45vh] pt-[22px]">
            <p
              aria-hidden
              className={cn(
                'mb-[14px] text-[22px] transition-opacity duration-300',
                current === -1 && playing ? 'text-[#0AA7AB] opacity-100' : 'opacity-0',
              )}
            >
              ♪ ♪ ♪
            </p>
            {lines.map((line, i) => {
              if (!line.text) return <div key={i} aria-hidden className="h-[22px]" />
              const note = line.text.startsWith('♪')
              const state = i === current ? 'now' : current === -2 || i < current ? 'past' : 'next'
              return (
                <button
                  key={i}
                  ref={(el) => {
                    lineRefs.current[i] = el
                  }}
                  type="button"
                  onClick={() => onSeek(Math.max(0, times[i] - 0.3))}
                  aria-current={state === 'now' ? 'true' : undefined}
                  className={cn(
                    'block w-full origin-left py-[5px] text-left text-[23px] font-bold leading-[30px] tracking-[-0.015em] transition-[color,opacity,transform] duration-300 ease-out motion-reduce:transition-none',
                    note && 'text-[16px] font-semibold italic leading-[22px]',
                    state === 'now'
                      ? cn(ink, 'scale-[1.02] opacity-100')
                      : state === 'past'
                        ? cn(ink, 'opacity-25')
                        : cn(ink, 'opacity-45'),
                  )}
                >
                  {line.text}
                </button>
              )
            })}
            {ended && <p className="mt-[22px] text-[22px] font-bold text-[#0AA7AB]">Amen.</p>}
          </div>
        ) : (
          <div className="flex min-h-full flex-col items-center justify-center pb-[20px] text-center">
            <span className={cn('grid size-[88px] place-items-center rounded-full', dark ? 'bg-[#0F2A2C]' : 'bg-[#DFF8F6]')}>
              <Leaves className={cn('size-[38px] text-[#3FD9CB]', playing && 'motion-safe:animate-pulse')} />
            </span>
            <p className={cn('mt-[18px] text-[19px] font-bold leading-[25px]', ink)}>{ended ? 'Amen.' : 'Écoute, et prie avec tes mots.'}</p>
            <p className={cn('mx-auto mt-[6px] max-w-[260px] text-[14px] leading-[20px]', muted)}>Les paroles de ce chant arrivent bientôt.</p>
          </div>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[176px] px-[17px]">
        <div className="flex h-[58px] items-center gap-[12px]">
          <button
            type="button"
            onClick={onToggle}
            aria-label={ended ? 'Réécouter' : playing ? 'Mettre en pause' : 'Reprendre'}
            className="grid size-[48px] shrink-0 place-items-center rounded-full bg-[#0AA7AB] text-white shadow-[0_8px_18px_-10px_#0AA7AB] active:scale-[0.95]"
          >
            {ended ? (
              <RotateCcw className="size-[20px]" strokeWidth={2.4} />
            ) : playing ? (
              <Pause className="size-[19px]" fill="currentColor" strokeWidth={0} />
            ) : (
              <Play className="ml-[2px] size-[19px]" fill="currentColor" strokeWidth={0} />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <input
              type="range"
              min={0}
              max={Math.round(song.duration)}
              step={1}
              value={Math.round(time)}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Position dans le cantique"
              aria-valuetext={`${durationLabel(time)} sur ${durationLabel(song.duration)}`}
              className="block h-[18px] w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:size-[14px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#0AA7AB] [&::-webkit-slider-thumb]:size-[14px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0AA7AB]"
              style={{
                backgroundImage: `linear-gradient(to right, #0AA7AB ${progress * 100}%, ${dark ? '#1E2940' : '#DCE4EC'} ${progress * 100}%)`,
                backgroundSize: '100% 4px',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            />
            <div className={cn('mt-[2px] flex justify-between text-[11.5px] tabular-nums', muted)}>
              <span>{durationLabel(time)}</span>
              <span>-{durationLabel(Math.max(0, song.duration - time))}</span>
            </div>
          </div>
        </div>
        <div className="mt-[10px]">{footer}</div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 2 · Lis ta Bible                                                    */
/* ------------------------------------------------------------------ */

const VERSIONS = [
  { id: 'BDS', name: 'Bible du Semeur' },
  { id: 'S21', name: 'Segond 21' },
  { id: 'PDV', name: 'Parole de Vie' },
] as const

function BibleStep({
  med,
  dark,
  defaultVersion,
  onNext,
  onToast,
}: {
  med: Meditation
  dark: boolean
  defaultVersion: 'S21' | 'BDS' | 'PDV'
  onNext: () => void
  onToast: (m: string) => void
}) {
  const [version, setVersion] = useState<(typeof VERSIONS)[number]['id']>(defaultVersion)
  const [color, setColor] = useState(COLORS[0])
  const [highlights, setHighlights] = useState<Record<number, Highlight>>(() =>
    med.id === 'today' ? { 2: { color: COLORS[0], range: [63, 109] as [number, number] } } : ({} as Record<number, Highlight>),
  )
  const [saved, setSaved] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [speed, setSpeed] = useState<'1x' | '1.2x'>('1x')

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setProgress((p) => (p >= 100 ? (setPlaying(false), 100) : p + (speed === '1x' ? 0.6 : 0.75))), 1000 / 4)
    return () => clearInterval(id)
  }, [playing, speed])

  const versionName = VERSIONS.find((v) => v.id === version)!.name
  const ink = dark ? 'text-white' : 'text-[#00000E]'
  const card = dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-[#EFF0F4] bg-white'
  const BARS = 46

  return (
    <StepBody
      footerHeight={90}
      footer={
        <PrimaryButton onClick={onNext} color="#3077F2">
          Étape suivante <ArrowRight className="size-[19px]" strokeWidth={2.4} />
        </PrimaryButton>
      }
    >
      {/* Versions */}
      <div role="tablist" className={cn('mt-[23px] grid h-[37px] grid-cols-3 rounded-full p-[4px]', dark ? 'bg-[#1C2639]' : 'bg-[#EFF1F3]')}>
        {VERSIONS.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={version === v.id}
            onClick={() => setVersion(v.id)}
            className={cn(
              'rounded-full text-[13.5px] font-semibold',
              version === v.id
                ? dark ? 'bg-[#121B2E] text-white' : 'bg-white text-[#111827] shadow-[0_1px_6px_-2px_rgba(15,30,60,0.2)]'
                : dark ? 'text-[#AAB4C8]' : 'text-[#374151]',
            )}
          >
            {v.id}
          </button>
        ))}
      </div>

      {/* Texte biblique */}
      <article className={cn('mt-[17px] rounded-[18px] border px-[16px] pb-[14px] pt-[16px]', card)}>
        <h2 className={cn('text-[19px] font-bold leading-[24px]', ink)} style={SERIF}>
          {med.passage} — {versionName}
        </h2>

        {version === 'S21' ? (
          <div className="mt-[12px] space-y-[9px]">
            {med.verses.map((v) => {
              const h = highlights[v.n]
              const toggle = () =>
                setHighlights((all) => {
                  const nextAll = { ...all }
                  if (h) delete nextAll[v.n]
                  else nextAll[v.n] = { color }
                  return nextAll
                })
              const [a, b] = h?.range ?? [0, v.t.length]
              return (
                <p
                  key={v.n}
                  role="button"
                  tabIndex={0}
                  onClick={toggle}
                  onKeyDown={(e) => e.key === 'Enter' && toggle()}
                  className={cn('cursor-pointer text-[16.5px] italic leading-[22px]', ink)}
                  style={SERIF}
                >
                  <sup className="mr-[3px] text-[10px] not-italic">{v.n}</sup>
                  {h ? (
                    <>
                      {v.t.slice(0, a)}
                      <mark className="rounded-[5px] px-[1px] text-inherit" style={{ background: h.color, color: '#00000E' }}>
                        {v.t.slice(a, b)}
                      </mark>
                      {v.t.slice(b)}
                    </>
                  ) : (
                    v.t
                  )}
                </p>
              )
            })}
          </div>
        ) : (
          <p className={cn('mt-[12px] rounded-[12px] px-[12px] py-[14px] text-[13px] leading-[19px]', dark ? 'bg-[#1C2639] text-[#AAB4C8]' : 'bg-[#F5F7FA] text-[#5E7088]')}>
            Le texte de la {versionName} s’affichera ici. Il sera intégré avec l’accord de l’éditeur.
          </p>
        )}

        {/* Outils de surlignage */}
        <div className={cn('mt-[16px] flex items-center border-t pt-[12px]', dark ? 'border-[#1E2940]' : 'border-[#F1F2F5]')}>
          <div className="flex gap-[22px] pl-[3px]">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label="Couleur de surlignage"
                aria-pressed={color === c}
                onClick={() => setColor(c)}
                className={cn('size-[18px] rounded-full transition-transform', color === c && 'scale-110 ring-[2.5px] ring-offset-[2px]')}
                style={{ background: c, ['--tw-ring-color' as string]: c, ['--tw-ring-offset-color' as string]: dark ? '#121B2E' : '#fff' }}
              />
            ))}
          </div>
          <span className={cn('mx-[16px] h-[24px] w-px', dark ? 'bg-[#2A354B]' : 'bg-[#E5E7EB]')} />
          <button
            type="button"
            aria-label="Copier le passage"
            onClick={() => {
              void navigator.clipboard?.writeText(`${med.verses.map((v) => v.t).join(' ')} (${med.passage})`)
              onToast('Passage copié')
            }}
            className={cn('grid size-[34px] place-items-center', dark ? 'text-white' : 'text-[#0C172D]')}
          >
            <Copy className="size-[19px]" strokeWidth={1.9} />
          </button>
          <button
            type="button"
            aria-label="Garder ce passage"
            aria-pressed={saved}
            onClick={() => {
              setSaved((v) => !v)
              onToast(saved ? 'Retiré de tes versets' : 'Gardé dans ton journal › Versets')
            }}
            className={cn('ml-[12px] grid size-[34px] place-items-center', dark ? 'text-white' : 'text-[#0C172D]')}
          >
            <Bookmark className={cn('size-[19px]', saved && 'fill-current')} strokeWidth={1.9} />
          </button>
        </div>
      </article>

      {/* Audio */}
      <div className={cn('mt-[15px] flex h-[67px] items-center gap-[12px] rounded-[18px] border px-[12px]', card)}>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause' : 'Écouter le passage'}
          className="grid size-[40px] shrink-0 place-items-center rounded-full bg-[#1BB0B7] text-white"
        >
          {playing ? <Pause className="size-[17px] fill-current" /> : <Play className="size-[17px] translate-x-[1px] fill-current" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className={cn('text-[12.5px] font-bold leading-[16px]', ink)}>
            Écouter le passage <span className={cn('font-normal', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>· 2:45 min</span>
          </p>
          <div className="mt-[5px] flex h-[18px] items-center gap-[2px]" aria-hidden>
            {Array.from({ length: BARS }, (_, i) => {
              const hgt = 4 + Math.round(12 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)))
              return (
                <span
                  key={i}
                  className="w-[2px] rounded-full"
                  style={{ height: hgt, background: (i / BARS) * 100 <= progress ? '#09B9C0' : dark ? '#2A4B57' : '#9DE3E6' }}
                />
              )
            })}
          </div>
        </div>
        <div className={cn('flex h-[30px] shrink-0 rounded-full p-[3px]', dark ? 'bg-[#1C2639]' : 'bg-[#F3F4F5]')}>
          {(['1x', '1.2x'] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={speed === s}
              onClick={() => setSpeed(s)}
              className={cn(
                'rounded-full px-[10px] text-[12px] font-medium',
                speed === s ? (dark ? 'bg-[#121B2E] text-[#3FD3C8]' : 'bg-white text-[#0AA7AB] shadow-[0_1px_4px_rgba(15,30,60,0.12)]') : dark ? 'text-[#AAB4C8]' : 'text-[#4B5563]',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </StepBody>
  )
}

/* ------------------------------------------------------------------ */
/* 3 · Médite                                                          */
/* ------------------------------------------------------------------ */

function MediteStep({
  med,
  extra,
  dark,
  reflection,
  onReflection,
  firstName,
  countryId,
  reading,
  onReading,
  bookAnswers,
  onSaveBookAnswers,
  thoughts,
  onSendThought,
  onToast,
  onReread,
  onNext,
}: {
  med: Meditation
  extra: ReturnType<typeof stepContent>
  dark: boolean
  reflection: string
  onReflection: (v: string) => void
  onReread: () => void
  firstName: string
  countryId: CountryId
  reading: BookReading | null
  onReading: (value: BookReading | null) => void
  bookAnswers: string[]
  onSaveBookAnswers: (answers: string[]) => void
  thoughts: JournalEntry[]
  onSendThought: (thought: { text: string } | { audio: string; duration: string }) => void
  onToast: (message: string) => void
  onNext: () => void
}) {
  const [bookOpen, setBookOpen] = useState(false)
  const [drafts, setDrafts] = useState<string[]>(() => extra.bookQuestions.map((_, i) => bookAnswers[i] ?? ''))
  const answered = bookAnswers.some((a) => a.trim())
  const canSave = answered || drafts.some((d) => d.trim())
  const ink = dark ? 'text-white' : 'text-[#03031B]'
  const muted = dark ? 'text-[#AAB4C8]' : 'text-[#4E5F81]'
  const card = dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.10)]'
  const didSomething = answered || reading !== null || thoughts.length > 0 || !!reflection.trim()

  return (
    <>
      <StepBody
        footerHeight={90}
        footer={
          // Un seul bouton : il dit « J'ai terminé » seulement si le jeune a fait quelque chose.
          <PrimaryButton onClick={onNext} color="#0E75F9">
            {didSomething ? 'J’ai terminé ma réflexion' : 'Continuer vers Vis-le'} <ArrowRight className="size-[19px]" strokeWidth={2.4} />
          </PrimaryButton>
        }
      >
        {/* Les trois temps de « Médite », cochés au fur et à mesure. */}
        {/* 1. Observe le texte : les deux questions */}
        <section className={cn('rounded-[20px] border p-[15px]', card)}>
          <PartTitle done={answered} dark={dark} ink={ink}>
            Observe le texte
          </PartTitle>
          <p className={cn('mt-[4px] text-[13px] leading-[18px]', muted)}>
            Après ta lecture, réfléchis à ces questions.{' '}
            <button type="button" onClick={onReread} className={cn('inline-flex items-center gap-[4px] font-semibold', dark ? 'text-[#7DB0FF]' : 'text-[#0E6CF0]')}>
              <BookOpen className="size-[13px]" strokeWidth={2.4} />
              Relire {med.passage}
            </button>
          </p>
          <ol className="mt-[13px] space-y-[11px]">
            {extra.bookQuestions.map((q, i) => (
              <li key={q} className="flex gap-[10px]">
                <span className={cn('grid size-[24px] shrink-0 place-items-center rounded-full text-[12px] font-bold', dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-[#C3DDFE] text-[#0A3E9E]')}>
                  {i + 1}
                </span>
                {/* Espace insécable avant « ? » : le point d'interrogation ne part pas seul à la ligne. */}
                <span className={cn('min-w-0 break-words pt-[2px] text-[14px] leading-[19px] tracking-[-0.01em]', ink)}>{q.replace(/ ([?!:;»])/g, ' $1')}</span>
              </li>
            ))}
          </ol>
          {answered && (
            <p className={cn('mt-[12px] flex items-center gap-[6px] text-[12px] font-medium', dark ? 'text-[#3DD68C]' : 'text-[#047857]')}>
              <Check className="size-[13px]" strokeWidth={3} /> Réponses gardées dans ton journal
            </p>
          )}
          {/* Bouton secondaire : le seul bouton plein de l'écran reste celui du bas. */}
          <button
            type="button"
            onClick={() => setBookOpen(true)}
            className={cn(
              'flex h-[44px] w-full items-center justify-center gap-[7px] rounded-full text-[15px] font-semibold active:scale-[0.98]',
              dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-[#E8F1FF] text-[#0E6CF0]',
              answered ? 'mt-[10px]' : 'mt-[16px]',
            )}
          >
            <PenLine className="size-[16px]" strokeWidth={2.4} /> {answered ? 'Modifier mes réponses' : 'Répondre aux questions'}
          </button>
        </section>

        {/* 2. Renvoi au livre : on y lit le commentaire du jour */}
        <section
          className={cn(
            'relative mt-[14px] min-h-[150px] overflow-hidden rounded-[20px] px-[16px] pb-[16px] pt-[18px] max-[379px]:min-h-[150px]',
            dark ? 'bg-[#13213B]' : 'bg-[linear-gradient(160deg,#E4F1FD_0%,#EDF4FD_100%)]',
          )}
        >
          <Image
            src="/app/rdv-the-book.png"
            alt="Couverture de RDV The Book 2026"
            width={289}
            height={420}
            className="absolute right-[14px] top-[16px] h-[112px] w-[78px] object-contain drop-shadow-[0_10px_14px_rgba(15,40,90,0.28)] max-[379px]:right-[10px] max-[379px]:h-[100px] max-[379px]:w-[70px]"
          />
          <PartTitle done={reading === 'read'} dark={dark} ink={ink} className="relative max-w-[225px] max-[379px]:max-w-[190px]">
            Termine ta méditation dans RDV The Book
          </PartTitle>
          <p className={cn('relative mt-[9px] max-w-[205px] text-[13.5px] leading-[19px] max-[379px]:max-w-[180px]', dark ? 'text-[#C9D3E6]' : 'text-[#33435F]')}>
            Le commentaire du jour se trouve à la{' '}
            <span className={cn('whitespace-nowrap font-semibold', dark ? 'text-[#7DB0FF]' : 'text-[#1262CA]')}>page {extra.bookPage}</span>.
          </p>
          <BookChoice
            dark={dark}
            ink={ink}
            firstName={firstName}
            countryId={countryId}
            reading={reading}
            onReading={onReading}
          />
        </section>

        {/* Pensée pour le journal */}
        <ThoughtComposer
          dark={dark}
          ink={ink}
          card={card}
          value={reflection}
          onChange={onReflection}
          thoughts={thoughts}
          onSend={onSendThought}
          onError={onToast}
          heading={
            <PartTitle done={thoughts.length > 0} dark={dark} ink={ink} note="si tu veux">
              Garde une pensée dans ton journal
            </PartTitle>
          }
        />
      </StepBody>

      {bookOpen && (
        <Sheet title="Réponds aux questions" dark={dark} onClose={() => setBookOpen(false)}>
          <div className={cn('rounded-[14px] border px-[14px] py-[13px]', dark ? 'border-[#2A354B] bg-[#0A1120]' : 'border-[#EDE6D6] bg-[#FFFCF5]')}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A35400]">{med.longDate}</p>
            <p className={cn('mt-[4px] text-[18px] font-bold', ink)} style={SERIF}>
              {med.title}
            </p>
            <p className={cn('text-[12.5px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>{med.passage}</p>
            <ol className="mt-[12px] space-y-[12px]">
              {extra.bookQuestions.map((q, i) => (
                <li key={q}>
                  <label className={cn('block text-[13.5px] font-semibold leading-[18px]', ink)}>
                    {i + 1}. {q}
                    <textarea
                      rows={3}
                      maxLength={600}
                      value={drafts[i]}
                      onChange={(e) => setDrafts((list) => list.map((d, n) => (n === i ? e.target.value : d)))}
                      placeholder="Écris ta réponse…"
                      className={cn(
                        'mt-[7px] block w-full resize-none rounded-[12px] border p-[10px] text-[16px] font-normal leading-[22px] outline-none focus:border-[#0E75F9]',
                        dark ? 'border-[#2A354B] bg-[#121B2E] text-white placeholder:text-[#7E8AA3]' : 'border-[#E7DFCB] bg-white text-[#03031B] placeholder:text-[#9A9383]',
                      )}
                    />
                  </label>
                </li>
              ))}
            </ol>
          </div>
          <button
            type="button"
            disabled={!canSave}
            onClick={() => {
              onSaveBookAnswers(drafts.map((d) => d.trim()))
              setBookOpen(false)
            }}
            className="mt-[12px] h-[48px] w-full rounded-full bg-[#0E76FA] text-[15px] font-semibold text-white transition-opacity active:scale-[0.98] disabled:opacity-40"
          >
            Enregistrer dans mon journal
          </button>
          <p className={cn('mt-[9px] text-center text-[12px] leading-[17px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>
            Tes réponses restent privées : elles vont seulement dans ton journal.
          </p>
        </Sheet>
      )}
    </>
  )
}

/* Titre d'un des trois temps de « Médite » : un rond vide à faire, coché en vert une fois fait. */
function PartTitle({
  done,
  dark,
  ink,
  note,
  className,
  children,
}: {
  done: boolean
  dark: boolean
  ink: string
  note?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <h2 className={cn('flex items-start gap-[9px]', className)}>
      <span
        aria-hidden
        className={cn(
          'mt-[1px] grid size-[22px] shrink-0 place-items-center rounded-full transition-colors',
          done ? 'bg-[#12C981] text-white' : dark ? 'border-2 border-[#33476B]' : 'border-2 border-[#BCD2F3]',
        )}
      >
        {done && <Check className="size-[13px]" strokeWidth={3.2} />}
      </span>
      <span className={cn('min-w-0 text-[17px] font-bold leading-[22px] tracking-[-0.02em]', ink)}>
        {children}
        {note && <span className={cn('ml-[6px] whitespace-nowrap text-[12.5px] font-medium tracking-normal', dark ? 'text-[#7E8AA3]' : 'text-[#6B7A90]')}>· {note}</span>}
        <span className="sr-only">{done ? ' (fait)' : ''}</span>
      </span>
    </h2>
  )
}

/* Les deux réponses possibles sous « Termine ta méditation dans RDV The Book ». Toucher à
   nouveau un choix l'annule. « Je n'ai pas encore le livre » invite à écrire à la Ligue. */
function BookChoice({
  dark,
  ink,
  firstName,
  countryId,
  reading,
  onReading,
}: {
  dark: boolean
  ink: string
  firstName: string
  countryId: CountryId
  reading: BookReading | null
  onReading: (value: BookReading | null) => void
}) {
  const country = COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0]
  const ligue = useLigues()[country.id]
  const hasNumber = !!ligue && whatsappDigits(ligue.whatsapp).length >= 8
  const message = `Bonjour, je suis ${firstName}. J’utilise RDV The App et je n’ai pas encore RDV The Book. Comment puis-je me le procurer ?`
  const muted = dark ? 'text-[#AAB4C8]' : 'text-[#4E5F81]'
  const option = (value: BookReading, selected: string) =>
    cn(
      'flex h-[40px] min-w-0 items-center justify-center gap-[6px] rounded-[12px] px-[8px] text-[13.5px] font-semibold transition-colors active:scale-[0.98]',
      reading === value ? selected : dark ? 'text-[#C9D3E6]' : 'text-[#0A3E9E]',
    )

  return (
    <div className="relative mt-[22px]">
      <p className={cn('text-[13px] font-semibold', ink)}>As-tu lu le commentaire&nbsp;?</p>
      <div
        role="group"
        aria-label="As-tu lu le commentaire ?"
        className={cn('mt-[8px] grid grid-cols-2 gap-[4px] rounded-[16px] p-[4px]', dark ? 'bg-[#0F1A30]' : 'bg-white/80 shadow-[0_2px_10px_-6px_rgba(15,40,90,0.3)]')}
      >
        <button
          type="button"
          aria-pressed={reading === 'read'}
          onClick={() => onReading(reading === 'read' ? null : 'read')}
          className={option('read', 'bg-[#12C981] text-white shadow-[0_6px_14px_-8px_rgba(18,201,129,0.9)]')}
        >
          <Check className="size-[16px] shrink-0" strokeWidth={2.8} />
          <span className="truncate">Oui, je l’ai lu</span>
        </button>
        <button
          type="button"
          aria-pressed={reading === 'noBook'}
          aria-expanded={reading === 'noBook'}
          onClick={() => onReading(reading === 'noBook' ? null : 'noBook')}
          className={option('noBook', 'bg-[#0A3E9E] text-white shadow-[0_6px_14px_-8px_rgba(10,62,158,0.9)]')}
        >
          <span className="truncate">Pas encore le livre</span>
        </button>
      </div>

      {reading === 'read' && (
        <p className={cn('mt-[10px] flex items-center gap-[6px] text-[12.5px] font-medium animate-in fade-in duration-200', dark ? 'text-[#3DD68C]' : 'text-[#047857]')}>
          <Check className="size-[13px]" strokeWidth={3} /> Bravo, ta lecture du jour est faite.
        </p>
      )}

      {reading === 'noBook' && (
        <div className="mt-[14px] animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="flex items-start gap-[11px]">
            <span className={cn('grid size-[36px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-white text-[#0A3E9E]')}>
              <BookHeart className="size-[18px]" strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className={cn('text-[13.5px] font-semibold leading-[19px]', ink)}>Ta méditation compte quand même.</p>
              <p className={cn('mt-[2px] text-[13px] leading-[18px]', muted)}>
                {hasNumber
                  ? `La Ligue ${country.ligue} peut t’aider à te procurer le livre.`
                  : `La Ligue ${country.ligue} peut t’aider à te procurer le livre. Parles-en aussi dans ton église ou ton groupe de jeunes.`}
              </p>
            </div>
          </div>
          {hasNumber && (
            <a
              href={whatsappLink(ligue, message)}
              target="_blank"
              rel="noreferrer"
              className="mt-[12px] flex h-[42px] w-full items-center justify-center gap-[8px] rounded-full bg-[#25D366] px-[12px] text-[14.5px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(37,211,102,0.9)] active:scale-[0.98]"
            >
              <WhatsAppGlyph className="size-[18px] shrink-0" />
              <span className="truncate">Écrire à la Ligue {country.ligue}</span>
            </a>
          )}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 4 · Vis-le                                                          */
/* ------------------------------------------------------------------ */

function VisStep({
  med,
  extra,
  dark,
  accepted,
  reminder,
  onReminder,
  onAccept,
  onFinish,
  onToast,
}: {
  med: Meditation
  extra: ReturnType<typeof stepContent>
  dark: boolean
  accepted: boolean
  reminder: { on: boolean; time: string }
  onReminder?: (on: boolean) => void
  onAccept: () => void
  onFinish: () => void
  onToast: (m: string) => void
}) {
  const ink = dark ? 'text-white' : 'text-[#00000D]'
  const [story, setStory] = useState<StoryImage | null>(null)
  const [preparing, setPreparing] = useState(false)

  // Libère l'image en mémoire quand l'aperçu se ferme ou que l'étape change.
  const storyUrl = story?.url
  useEffect(() => {
    if (!storyUrl) return
    return () => URL.revokeObjectURL(storyUrl)
  }, [storyUrl])

  async function prepareStory() {
    if (preparing) return
    setPreparing(true)
    try {
      setStory(await createStoryImage(extra.storyVerse))
    } catch {
      onToast('L’image n’a pas pu être créée')
    } finally {
      setPreparing(false)
    }
  }

  return (
    <>
    <StepBody
      footerHeight={accepted ? 96 : 124}
      footer={
        accepted ? (
          <PrimaryButton onClick={onFinish} color="#1273F8">
            Terminer mon rendez-vous <ArrowRight className="size-[19px]" strokeWidth={2.4} />
          </PrimaryButton>
        ) : (
          <>
            <PrimaryButton onClick={onAccept} color="#0E9F76">
              Je relève ce défi ! <ArrowRight className="size-[19px]" strokeWidth={2.4} />
            </PrimaryButton>
            <button type="button" onClick={onFinish} className={cn('mx-auto mt-[6px] block h-[36px] px-[12px] text-[13.5px] font-medium', dark ? 'text-[#AAB4C8]' : 'text-[#5E6B88]')}>
              Terminer sans relever le défi
            </button>
          </>
        )
      }
    >
      {/* Le défi : il change d'état dès qu'on l'accepte */}
      <section
        className={cn(
          'flex min-h-[218px] flex-col items-center justify-center rounded-[24px] px-[22px] py-[20px] text-center transition-colors duration-300',
          accepted
            ? 'bg-[linear-gradient(160deg,#14B98A_0%,#0B8F6A_100%)] text-white'
            : dark
              ? 'bg-[#0E2A22]'
              : 'bg-[linear-gradient(180deg,#E4F8F6_0%,#EEFBF7_100%)]',
        )}
      >
        {accepted ? (
          <span className="grid size-[56px] place-items-center rounded-full bg-white/20 motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-300">
            <Check className="size-[30px]" strokeWidth={3} />
          </span>
        ) : (
          <span className="relative grid size-[56px] place-items-center">
            {[0, 180, 225, 270, 315].map((a) => (
              <span
                key={a}
                aria-hidden
                className="absolute left-1/2 top-1/2 h-[3px] w-[8px] rounded-full bg-[#07D99F]"
                style={{ transform: `translate(-50%,-50%) rotate(${a}deg) translateX(-30px)` }}
              />
            ))}
            <span className={cn('grid size-[42px] place-items-center rounded-full', dark ? 'bg-[#123B30]' : 'bg-[#CFF5E8]')}>
              <Leaves className="size-[26px] text-[#12C48F]" />
            </span>
          </span>
        )}
        <p className={cn('mt-[10px] text-[14px] font-semibold', accepted ? 'text-white/90' : 'text-[#04A98D]')}>
          {accepted ? 'Défi accepté' : 'Ton défi du jour'}
        </p>
        <p className={cn('mt-[6px] w-full break-words text-[21px] font-extrabold leading-[27px] tracking-[-0.02em]', accepted ? 'text-white' : ink)}>{med.challenge}</p>
      </section>

      {/* Rappel */}
      <div
        className={cn(
          'mt-[12px] flex h-[65px] items-center gap-[14px] rounded-[20px] border pl-[12px] pr-[14px]',
          dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.10)]',
        )}
      >
        <span className={cn('grid size-[44px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#13294A]' : 'bg-[#E3EEFE]')}>
          <Bell className="size-[20px] fill-[#0059FD] text-[#0059FD]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn('text-[14.5px] font-bold leading-[19px]', ink)}>Me le rappeler à {reminder.time}</p>
          <p className={cn('text-[12.5px] leading-[17px]', dark ? 'text-[#AAB4C8]' : 'text-[#616F88]')}>
            {reminder.on ? 'Notification push activée' : 'Pas de rappel'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={reminder.on}
          aria-label={`Rappel du défi à ${reminder.time}`}
          onClick={() => onReminder?.(!reminder.on)}
          className={cn('relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors', reminder.on ? 'bg-[#19C88B]' : dark ? 'bg-[#2A354B]' : 'bg-[#D7DDE5]')}
        >
          <span
            className="absolute top-[2px] size-[27px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] transition-[left]"
            style={{ left: reminder.on ? 22 : 2 }}
          />
        </button>
      </div>

      {/* Verset à partager : plus compact, il ne concurrence plus le défi */}
      <section className="relative mt-[12px] overflow-hidden rounded-[22px] bg-[linear-gradient(200deg,#3A82F4_0%,#2C6BE0_45%,#1E57BE_100%)] px-[18px] pb-[15px] pt-[14px] text-white">
        <span aria-hidden className="absolute -right-[26px] -top-[14px] h-[110px] w-[84px] rotate-[35deg] rounded-[60%_0] bg-white/[0.08]" />
        <span aria-hidden className="absolute -left-[24px] bottom-[-30px] h-[96px] w-[72px] -rotate-[30deg] rounded-[60%_0] bg-white/[0.06]" />
        <div className="relative flex items-center gap-[5px] text-[13px] font-extrabold tracking-[-0.01em]">
          RDV <Leaves className="size-[15px]" />
          <span className="ml-[2px] font-medium text-white/75">The App</span>
        </div>
        <p className="relative mt-[8px] line-clamp-4 break-words text-[22px] italic leading-[28px]" style={SERIF}>
          {extra.storyVerse.text}
        </p>
        <div className="relative mt-[10px] flex items-center justify-between gap-[10px]">
          <span className="min-w-0 truncate text-[13.5px] text-white/80">{extra.storyVerse.ref}</span>
          <button
            type="button"
            onClick={() => void prepareStory()}
            disabled={preparing}
            className="flex h-[40px] shrink-0 items-center gap-[7px] rounded-full bg-white px-[14px] text-[13.5px] font-semibold text-[#0055FE] active:scale-[0.97] disabled:opacity-70"
          >
            <Share className="size-[16px]" strokeWidth={2.3} /> Partager en story
          </button>
        </div>
      </section>
    </StepBody>
    {story && <StorySheet image={story} dark={dark} onClose={() => setStory(null)} onToast={onToast} />}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Fin : célébration, série, puis ce qu'il reste à vivre aujourd'hui   */
/* ------------------------------------------------------------------ */

const WEEK = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const
const SPARKS = [
  [-62, -34, '#FFC266'],
  [-44, -60, '#7CE3CF'],
  [0, -72, '#FFFFFF'],
  [46, -58, '#FF9F0A'],
  [64, -30, '#7DB0FF'],
  [70, 12, '#FFC266'],
  [-70, 14, '#7CE3CF'],
] as const

function EndStep({
  med,
  dark,
  streak,
  firstName,
  history,
  dailyReminder,
  challengeReminder,
  reflected,
  accepted,
  onDone,
}: {
  med: Meditation
  dark: boolean
  streak: number
  firstName: string
  history: boolean
  dailyReminder: { on: boolean; time: string }
  challengeReminder: { on: boolean; time: string }
  reflected: boolean
  accepted: boolean
  onDone: () => void
}) {
  const isToday = med.id === 'today'
  const ink = dark ? 'text-white' : 'text-[#03031B]'
  const soft = dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]'
  const invite = encodeURIComponent(
    isToday
      ? `J’ai fait mon rendez-vous avec Dieu ce matin 🙏 ${daysLabel(streak)} d’affilée ! « ${med.keyVerse.text} » (${med.keyVerse.ref}). Rejoins-moi sur RDV The App.`
      : `J’ai rattrapé ma méditation « ${med.title} » 🙏 « ${med.keyVerse.text} » (${med.keyVerse.ref}). Rejoins-moi sur RDV The App.`,
  )
  const streakDetail = isToday
    ? history
      ? `+1 aujourd’hui · objectif : ${daysLabel(nextStreakGoal(streak))}`
      : 'Ton premier jour. Rendez-vous demain !'
    : 'Ta série continue'

  return (
    <StepBody
      top={50}
      footerHeight={160}
      footer={
        <>
          <PrimaryButton onClick={onDone}>Retour à l’accueil</PrimaryButton>
          <a
            href={`https://wa.me/?text=${invite}`}
            target="_blank"
            rel="noreferrer"
            className={cn(
              'mt-[8px] flex h-[46px] w-full items-center justify-center gap-[9px] rounded-full border text-[14.5px] font-semibold active:scale-[0.98]',
              dark ? 'border-[#22C35D]/40 bg-[#0F3324] text-[#3DD68C]' : 'border-[#BDEBCD] bg-white text-[#0B8F4A]',
            )}
          >
            <Share2 className="size-[17px]" strokeWidth={2.2} /> Inviter un ami sur WhatsApp
          </a>
          <p className={cn('mt-[8px] flex items-center justify-center gap-[6px] text-[12px]', soft)}>
            <Bell className="size-[13px]" strokeWidth={2.2} />
            {dailyReminder.on ? `Prochain rendez-vous demain à ${dailyReminder.time}` : 'Rappel quotidien désactivé'}
          </p>
        </>
      }
    >
      {/* Célébration et série réunies dans une seule carte */}
      <section className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(165deg,#0F3A7A_0%,#001530_72%)] px-[16px] pb-[14px] pt-[20px] text-center text-white">
        <span aria-hidden className="absolute left-1/2 top-[-70px] size-[240px] -translate-x-1/2 rounded-full bg-[#FF9F0A]/20 blur-3xl" />
        <div className="relative mx-auto w-fit">
          {SPARKS.map(([x, y, color], i) => (
            <span
              key={i}
              aria-hidden
              className="rdv-spark absolute left-1/2 top-1/2 size-[7px] rounded-full"
              style={{ background: color, '--x': `${x}px`, '--y': `${y}px`, animationDelay: `${i * 40}ms` } as React.CSSProperties}
            />
          ))}
          <StreakRing streak={streak} size={92} stroke={6} trackClass="stroke-white/15" flameClass="text-[40px]" />
          <span className="absolute -bottom-[2px] -right-[2px] grid size-[32px] place-items-center rounded-full bg-[#12C981] text-white ring-[3px] ring-[#04234F]">
            <Check className="size-[18px]" strokeWidth={3.2} />
          </span>
        </div>
        <h2 className="relative mt-[12px] text-[28px] font-extrabold leading-[33px] tracking-[-0.03em]">
          {isToday ? `Bravo ${firstName} !` : 'C’est rattrapé !'}
        </h2>
        <p className="relative mt-[2px] text-[14px] leading-[20px] text-white/75">
          {isToday ? 'Ton rendez-vous avec Dieu est accompli.' : `${med.longDate} : ton rendez-vous est rattrapé.`}
        </p>

        <div className="relative mt-[14px] rounded-[18px] bg-white/[0.08] px-[12px] pb-[11px] pt-[10px]">
          <p className="text-[16.5px] font-bold leading-[21px] text-[#FFC266]">{daysLabel(streak)} d’affilée</p>
          <p className="text-[12px] leading-[16px] text-white/70">{streakDetail}</p>
          <ol className="mt-[9px] grid grid-cols-7">
            {WEEK.map((d, i) => {
              const done = i === 4 || (history && i < 4)
              return (
                <li key={d} className="flex flex-col items-center gap-[4px]">
                  <span className={cn('text-[10px]', i === 4 ? 'font-semibold text-white' : 'text-white/60')}>{d}</span>
                  <span
                    className={cn(
                      'grid size-[23px] place-items-center rounded-full',
                      done ? 'bg-[#69D5C2] text-[#00301F]' : 'border border-white/15 bg-white/[0.06]',
                      i === 4 && 'ring-[2px] ring-white ring-offset-[2px] ring-offset-[#0B2A55]',
                    )}
                  >
                    {done && <Check className="size-[13px]" strokeWidth={3} />}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Ce qu'il reste à vivre aujourd'hui */}
      <section className={cn('mt-[12px] flex gap-[12px] rounded-[20px] border p-[14px]', dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.12)]')}>
        <span className={cn('grid size-[42px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#0E2A22]' : 'bg-[#DDF7EE]')}>
          <Leaves className="size-[24px] text-[#12C48F]" />
        </span>
        <div className="min-w-0">
          <p className={cn('text-[12px] font-semibold', dark ? 'text-[#3DD68C]' : 'text-[#047857]')}>
            {accepted ? 'Ton défi à vivre aujourd’hui' : 'Ton défi reste possible aujourd’hui'}
          </p>
          <p className={cn('mt-[2px] break-words text-[14.5px] font-bold leading-[20px] tracking-[-0.01em]', ink)}>{med.challenge}</p>
          {challengeReminder.on && (
            <p className={cn('mt-[5px] flex items-center gap-[5px] text-[12px]', soft)}>
              <Bell className="size-[12px]" strokeWidth={2.2} /> Rappel à {challengeReminder.time}
            </p>
          )}
        </div>
      </section>

      {reflected && (
        <p className={cn('mt-[12px] flex items-center justify-center gap-[6px] text-[12.5px]', dark ? 'text-[#3DD68C]' : 'text-[#047857]')}>
          <Check className="size-[14px]" strokeWidth={3} /> Ta réflexion est gardée dans ton journal
        </p>
      )}

      <div className={cn('mt-[10px] flex items-center justify-center gap-[9px] text-[12.5px]', soft)}>
        <span className="flex">
          {(['ci', 'cameroun', 'rdc', 'madagascar'] as const).map((id, i) => (
            <span
              key={id}
              className={cn('grid size-[20px] place-items-center overflow-hidden rounded-full ring-2', dark ? 'ring-[#0A1120]' : 'ring-[#F1F5F8]', i > 0 && '-ml-[6px]')}
            >
              <Flag id={id} cover className="size-[20px] rounded-none ring-0" />
            </span>
          ))}
        </span>
        Avec 14 850 jeunes dans 14 pays ce matin
      </div>
    </StepBody>
  )
}

/* Trois feuilles : l'emblème du parcours (pause, défi, logo). */
export function Leaves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 3.5c2.3 2.5 3.4 5.2 3.4 7.9S14.3 16.9 12 19c-2.3-2.1-3.4-4.9-3.4-7.6S9.7 6 12 3.5Z" />
      <path d="M2.8 9.2c3.2.1 5.8 1.4 7.6 3.6 1.2 1.6 1.7 3.7 1.4 5.9-2.6-.2-4.9-1.4-6.6-3.5-1.5-1.8-2.3-3.8-2.4-6Z" opacity=".85" />
      <path d="M21.2 9.2c-3.2.1-5.8 1.4-7.6 3.6-1.2 1.6-1.7 3.7-1.4 5.9 2.6-.2 4.9-1.4 6.6-3.5 1.5-1.8 2.3-3.8 2.4-6Z" opacity=".85" />
    </svg>
  )
}
