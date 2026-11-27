'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  Bell,
  Bookmark,
  Target,
  Check,
  Copy,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Share,
  Square,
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
import { StorySheet } from './story-share'
import { StreakRing, nextStreakGoal } from './today-live'
import { ThoughtComposer } from './voice-note'
import { Flag } from './flags'
import { WhatsAppGlyph } from './onboarding'
import { useCapture } from './capture'
import { readingMinutes, useVerseReader } from '@/lib/use-verse-reader'
import { currentLyric, durationLabel, lyricTimes, saveLastCantique, useCantiques, type Cantique } from '@/lib/cantiques'

/* Parcours en 4 étapes, reproduit d'après les maquettes (390 × 846) :
   Fais une pause · Lis ta Bible · Médite · Vis-le, puis l'écran de fin. */

const STEP_LABELS = ['Fais une pause', 'Lis ta Bible', 'Médite', 'Vis-le'] as const
const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }
/* Couleurs des étapes (identité RDV) : pause turquoise, Bible bleu, Médite indigo, Vis-le vert. */
const STEP_COLORS = ['#0AA7AB', '#0168FF', '#4F5BD5', '#12C981'] as const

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
  onVerses,
  countryId = 'ci',
  bookReading = null,
  onBookReading,
  thoughts = [],
  onSendThought,
  defaultVersion = 'LSG',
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
  /* Versets surlignés ou gardés pendant « Lis ta Bible », pour la réflexion du jour. */
  onVerses?: (verses: { ref: string; text: string }[]) => void
  countryId?: CountryId
  bookReading?: BookReading | null
  onBookReading?: (value: BookReading | null) => void
  thoughts?: JournalEntry[]
  onSendThought?: (thought: { text: string } | { audio: string; duration: string }) => void
  defaultVersion?: 'LSG' | 'BDS' | 'PDV'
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
      {step === 1 && <BibleStep med={med} dark={dark} defaultVersion={defaultVersion} onNext={next} onToast={setToast} onVerses={onVerses} />}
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
        <div className="pointer-events-none absolute inset-x-[16px] top-[calc(var(--status,47px)+77px)] z-[70] rounded-[16px] bg-[#0B1630]/95 px-[14px] py-[11px] text-center text-[13px] font-medium text-white shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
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
    <div className="absolute inset-x-0 top-0 z-10 h-[calc(var(--status,47px)+71px)]">
      <button
        type="button"
        onClick={onClose}
        aria-label="Quitter la méditation"
        className={cn(
          'absolute left-[16px] top-[calc(var(--status,47px)+5px)] grid size-[42px] place-items-center rounded-full active:scale-95',
          dark ? 'bg-[#1C2639] text-white' : 'bg-white text-[#030522] shadow-[0_2px_10px_-4px_rgba(15,30,60,0.25)]',
        )}
      >
        <X className="size-[20px]" strokeWidth={2.2} />
      </button>

      {/* Les 4 pastilles, chacune à la couleur de son étape ; seul le nom de l'étape en cours est écrit. */}
      <ol className="absolute left-1/2 top-[calc(var(--status,47px)+10px)] flex -translate-x-1/2 items-center">
        {STEP_LABELS.map((label, i) => {
          const done = i < step
          const current = i === step
          const color = STEP_COLORS[i]
          return (
            <li key={label} className="flex items-center">
              {i > 0 && (
                <span
                  aria-hidden
                  className="h-[3px] w-[22px] rounded-full"
                  style={{ background: i <= step ? STEP_COLORS[i - 1] : dark ? '#26324A' : '#DDE4EC', opacity: i <= step ? 0.55 : 1 }}
                />
              )}
              <button
                type="button"
                disabled={!done}
                onClick={() => onGo(i)}
                aria-label={done ? `Revenir à : ${label}` : `${label}${current ? ' (étape en cours)' : ''}`}
                aria-current={current ? 'step' : undefined}
                className={cn(
                  'grid size-[32px] place-items-center rounded-full text-[14px] font-bold text-white transition-colors',
                  !done && !current && (dark ? 'border-2 border-[#33405A] bg-transparent text-[#8C97AD]' : 'border-2 border-[#CBD4DF] bg-white text-[#7D8AA0]'),
                )}
                style={
                  done || current
                    ? { background: color, boxShadow: current ? `0 0 0 4px ${color}33` : undefined }
                    : undefined
                }
              >
                {done ? <Check className="size-[16px]" strokeWidth={3.2} /> : i + 1}
              </button>
            </li>
          )
        })}
      </ol>
      <p className={cn('absolute inset-x-0 top-[calc(var(--status,47px)+48px)] text-center text-[15px] font-bold tracking-[-0.01em]', dark ? 'text-white' : 'text-[#03031B]')}>
        {STEP_LABELS[Math.min(step, 3)]}
      </p>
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
        <div className="flex-1 px-[15px]" style={{ paddingTop: `calc(var(--status, 47px) + ${top - 47}px)` }}>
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
        style={{ top: `calc(var(--status, 47px) + ${top - 47}px)`, bottom: footerHeight, maskImage: SCROLL_MASK, WebkitMaskImage: SCROLL_MASK }}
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
    <PrimaryButton onClick={onNext}>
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
          {med.pauseLabel ?? 'Prière du jour'}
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
  { id: 'LSG', name: 'Louis Segond 1910' },
  { id: 'PDV', name: 'Parole de Vie' },
] as const

function BibleStep({
  med,
  dark,
  defaultVersion,
  onNext,
  onToast,
  onVerses,
}: {
  med: Meditation
  dark: boolean
  defaultVersion: 'LSG' | 'BDS' | 'PDV'
  onNext: () => void
  onToast: (m: string) => void
  onVerses?: (verses: { ref: string; text: string }[]) => void
}) {
  const [version, setVersion] = useState<(typeof VERSIONS)[number]['id']>(defaultVersion)
  const [color, setColor] = useState(COLORS[0])
  const [highlights, setHighlights] = useState<Record<number, Highlight>>(() =>
    med.id === 'today' ? { 24: { color: COLORS[0], range: [0, 55] as [number, number] } } : ({} as Record<number, Highlight>),
  )
  const [saved, setSaved] = useState(false)

  // Les versets surlignés (et le verset clé, si le jeune touche « Garder ») rejoignent la réflexion
  // du jour dans le journal. On n'envoie rien tant que le jeune n'a rien touché.
  const initial = useRef({ highlights, saved })
  useEffect(() => {
    if (highlights === initial.current.highlights && saved === initial.current.saved) return
    // « Jean 15.1-8 » → livre « Jean », chapitre 15 ; un verset peut donner son propre chapitre (passage sur deux chapitres).
    const [, book = med.passage, chapter = ''] = /^(.*?)\s+(\d+)[.:]/.exec(med.passage) ?? []
    const list = med.verses
      .filter((v) => highlights[v.n])
      .map((v) => {
        const [a, b] = highlights[v.n].range ?? [0, v.t.length]
        return { ref: `${book} ${v.c ?? chapter}.${v.n}`, text: v.t.slice(a, b).trim() }
      })
    if (saved && !list.some((v) => v.ref === med.keyVerse.ref)) list.push({ ref: med.keyVerse.ref, text: med.keyVerse.text })
    onVerses?.(list)
  }, [highlights, saved]) // eslint-disable-line react-hooks/exhaustive-deps
  const [speed, setSpeed] = useState<1 | 1.2>(1)
  const reader = useVerseReader(med.verses, speed)
  const verseRefs = useRef<(HTMLParagraphElement | null)[]>([])

  // Lecture enregistrée (fichier audio de l'équipe) : prioritaire sur la voix de synthèse.
  // Elle est liée à une version ; on suit le texte sans synchronisation verset par verset.
  const recording = med.audio?.LSG
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [rec, setRec] = useState<{ state: 'idle' | 'playing' | 'paused'; time: number; duration: number }>({
    state: 'idle',
    time: 0,
    duration: 0,
  })
  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed
  }, [speed])
  useEffect(() => {
    const el = audioRef.current
    return () => el?.pause()
  }, [])
  const recPlay = () => {
    const el = audioRef.current
    if (!el) return
    el.playbackRate = speed
    el.play().catch(() => onToast('La lecture n’a pas pu démarrer. Vérifie le volume, puis touche ▶ à nouveau.'))
  }
  const recStop = () => {
    const el = audioRef.current
    if (!el) return
    el.pause()
    el.currentTime = 0
    setRec((r) => ({ ...r, state: 'idle', time: 0 }))
  }

  // Si le téléphone refuse de lire, on le dit au lieu de s'arrêter sans un mot.
  useEffect(() => {
    if (reader.failures) onToast('La lecture n’a pas pu démarrer. Vérifie le volume, puis touche ▶ à nouveau.')
  }, [reader.failures, onToast])

  // L'écran suit la voix : le verset lu reste visible.
  useEffect(() => {
    if (reader.current === null) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    verseRefs.current[reader.current]?.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' })
  }, [reader.current])

  const versionName = VERSIONS.find((v) => v.id === version)!.name
  const ink = dark ? 'text-white' : 'text-[#00000E]'
  const muted = dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]'
  const card = dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-[#EFF0F4] bg-white'
  const state = recording ? rec.state : reader.state
  const canListen = recording ? true : reader.supported && version === 'LSG'
  const active = state !== 'idle'
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
  const total = rec.duration || recording?.seconds || 0
  const listenNote = recording
    ? active
      ? `${clock(rec.time)} / ${clock(total)}${rec.state === 'paused' ? ' · en pause' : ''}`
      : version !== 'LSG'
        ? 'Audio disponible en Louis Segond 1910'
        : `Lecture à voix haute · ${Math.max(1, Math.round(recording.seconds / 60))} min`
    : !reader.supported
      ? 'Pas disponible sur ce téléphone'
      : version !== 'LSG'
        ? 'Disponible en Louis Segond 1910'
        : active && reader.current !== null
          ? `Verset ${reader.current + 1} sur ${med.verses.length}${reader.state === 'paused' ? ' · en pause' : ''}`
          : `Lecture à voix haute · ${readingMinutes(med.verses, speed)} min`
  const progress = recording ? (total ? rec.time / total : 0) : reader.current !== null ? (reader.current + 1) / med.verses.length : 0

  return (
    <StepBody
      footerHeight={90}
      footer={
        <PrimaryButton
          onClick={() => {
            reader.stop()
            recStop()
            onNext()
          }}
        >
          Continuer vers Médite <ArrowRight className="size-[19px]" strokeWidth={2.4} />
        </PrimaryButton>
      }
    >
      {/* Versions */}
      <div role="tablist" aria-label="Version de la Bible" className={cn('mt-[16px] grid h-[40px] grid-cols-3 rounded-full p-[4px]', dark ? 'bg-[#1C2639]' : 'bg-[#EAEEF3]')}>
        {VERSIONS.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={version === v.id}
            onClick={() => {
              reader.stop()
              setVersion(v.id)
            }}
            className={cn(
              'rounded-full text-[14px] font-semibold transition-colors',
              version === v.id
                ? dark ? 'bg-[#121B2E] text-white' : 'bg-white text-[#111827] shadow-[0_1px_6px_-2px_rgba(15,30,60,0.2)]'
                : dark ? 'text-[#AAB4C8]' : 'text-[#4B5563]',
            )}
          >
            {v.id}
          </button>
        ))}
      </div>

      {/* Écouter : en haut, pour lire en écoutant */}
      <div className={cn('mt-[12px] overflow-hidden rounded-[18px] border', card)}>
        <div className="flex items-center gap-[12px] px-[12px] py-[11px]">
          <button
            type="button"
            disabled={!canListen}
            onClick={() => {
              if (!recording) return reader.state === 'playing' ? reader.pause() : reader.play()
              if (rec.state === 'playing') return audioRef.current?.pause()
              // L'audio est en Louis Segond 1910 : on affiche ce texte pour que le jeune puisse suivre.
              if (version !== 'LSG') setVersion('LSG')
              recPlay()
            }}
            aria-label={state === 'playing' ? 'Mettre la lecture en pause' : state === 'paused' ? 'Reprendre la lecture' : 'Écouter le passage'}
            className="grid size-[44px] shrink-0 place-items-center rounded-full bg-[#0168FF] text-white shadow-[0_6px_14px_-8px_#0168FF] transition-transform active:scale-95 disabled:bg-[#9DB4D6] disabled:shadow-none"
          >
            {state === 'playing' ? <Pause className="size-[18px] fill-current" strokeWidth={0} /> : <Play className="ml-[2px] size-[18px] fill-current" strokeWidth={0} />}
          </button>
          <div className="min-w-0 flex-1">
            <p className={cn('truncate text-[15px] font-semibold leading-[20px]', ink)}>{active ? 'En écoute' : 'Écouter le passage'}</p>
            <p className={cn('truncate text-[12.5px] leading-[17px] tabular-nums', muted)} aria-live="polite">
              {listenNote}
            </p>
          </div>
          {active && (
            <button
              type="button"
              onClick={recording ? recStop : reader.stop}
              aria-label="Arrêter la lecture"
              className={cn('grid size-[34px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#1C2639] text-[#AAB4C8]' : 'bg-[#F1F4F8] text-[#5E6B88]')}
            >
              <Square className="size-[12px] fill-current" strokeWidth={0} />
            </button>
          )}
          <div role="radiogroup" aria-label="Vitesse de lecture" className={cn('flex h-[32px] shrink-0 rounded-full p-[3px]', dark ? 'bg-[#1C2639]' : 'bg-[#F1F4F8]')}>
            {([1, 1.2] as const).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={speed === s}
                onClick={() => setSpeed(s)}
                className={cn(
                  'rounded-full px-[9px] text-[12.5px] font-semibold tabular-nums',
                  speed === s ? (dark ? 'bg-[#121B2E] text-[#7DB0FF]' : 'bg-white text-[#0168FF] shadow-[0_1px_4px_rgba(15,30,60,0.12)]') : muted,
                )}
              >
                {s === 1 ? '1×' : '1,2×'}
              </button>
            ))}
          </div>
        </div>
        {active && (recording || reader.current !== null) && (
          <div className={cn('h-[3px]', dark ? 'bg-[#1C2639]' : 'bg-[#EEF2F7]')} aria-hidden>
            <div className="h-full bg-[#0168FF] transition-[width] duration-500" style={{ width: `${progress * 100}%` }} />
          </div>
        )}
        {recording && (
          <audio
            ref={audioRef}
            src={recording.src}
            preload="metadata"
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration
              setRec((r) => ({ ...r, duration: Number.isFinite(d) ? d : 0 }))
            }}
            onPlay={() => setRec((r) => ({ ...r, state: 'playing' }))}
            onPause={(e) => {
              const el = e.currentTarget
              setRec((r) => ({ ...r, state: el.ended || el.currentTime === 0 ? 'idle' : 'paused' }))
            }}
            onTimeUpdate={(e) => {
              const t = e.currentTarget.currentTime
              setRec((r) => ({ ...r, time: t }))
            }}
            onEnded={(e) => {
              e.currentTarget.currentTime = 0
              setRec((r) => ({ ...r, state: 'idle', time: 0 }))
            }}
          />
        )}
      </div>

      {/* Texte biblique */}
      <article className={cn('mt-[12px] rounded-[18px] border px-[16px] pb-[14px] pt-[16px]', card)}>
        <h2 className={cn('text-[19px] font-bold leading-[24px]', ink)} style={SERIF}>
          {med.passage} — {versionName}
        </h2>
        {med.passageTitle && <p className={cn('mt-[4px] text-[14px] font-bold leading-[19px]', ink)}>{med.passageTitle}</p>}
        {med.passageIntro && (
          <p className={cn('mt-[8px] rounded-[12px] px-[12px] py-[9px] text-[13px] leading-[19px]', dark ? 'bg-[#1C2639] text-[#C9D3E6]' : 'bg-[#F3F6FA] text-[#46526C]')}>
            {med.passageIntro}
          </p>
        )}

        {version === 'LSG' ? (
          <div className="mt-[10px] space-y-[4px]">
            {med.verses.map((v, i) => {
              const h = highlights[v.n]
              const reading = reader.current === i
              const toggle = () =>
                setHighlights((all) => {
                  const nextAll = { ...all }
                  if (h) delete nextAll[v.n]
                  else nextAll[v.n] = { color }
                  return nextAll
                })
              const [a, b] = h?.range ?? [0, v.t.length]
              return [
                // Intertitre de la Bible (ex. « Avertissements contre les fausses doctrines »), avant le verset.
                v.h && (
                  <h3
                    key={`h-${v.c ?? 0}-${v.n}`}
                    className={cn('pb-[2px] text-[13.5px] font-bold leading-[19px] tracking-[-0.005em]', i > 0 ? 'pt-[12px]' : 'pt-[2px]', dark ? 'text-[#C9D3E6]' : 'text-[#33435F]')}
                  >
                    {v.h}
                  </h3>
                ),
                <p
                  key={`v-${v.c ?? 0}-${v.n}`}
                  ref={(el) => {
                    verseRefs.current[i] = el
                  }}
                  role="button"
                  tabIndex={0}
                  aria-current={reading ? 'true' : undefined}
                  onClick={toggle}
                  onKeyDown={(e) => e.key === 'Enter' && toggle()}
                  className={cn(
                    '-mx-[8px] cursor-pointer rounded-[10px] px-[8px] py-[3px] text-[16.5px] italic leading-[23px] transition-colors duration-300',
                    ink,
                    reading && (dark ? 'bg-[#0168FF]/20' : 'bg-[#0168FF]/[0.08]'),
                  )}
                  style={SERIF}
                >
                  {/* Au changement de chapitre, le numéro devient « 2.1 ». */}
                  <sup className={cn('mr-[3px] text-[10px] not-italic', reading && 'font-bold text-[#0168FF]')}>
                    {v.c && i > 0 && med.verses[i - 1].c !== v.c ? `${v.c}.${v.n}` : v.n}
                  </sup>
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
                </p>,
              ]
            })}
          </div>
        ) : (
          <p className={cn('mt-[12px] rounded-[12px] px-[12px] py-[14px] text-[13.5px] leading-[19px]', dark ? 'bg-[#1C2639] text-[#AAB4C8]' : 'bg-[#F5F7FA] text-[#5E7088]')}>
            Le texte de la {versionName} s’affichera ici. Il sera intégré avec l’accord de l’éditeur.
          </p>
        )}

        {/* Outils de surlignage */}
        <div className={cn('mt-[14px] flex items-center border-t pt-[12px]', dark ? 'border-[#1E2940]' : 'border-[#F1F2F5]')}>
          <div className="flex gap-[18px] pl-[3px]">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label="Couleur de surlignage"
                aria-pressed={color === c}
                onClick={() => setColor(c)}
                className={cn('size-[22px] rounded-full transition-transform', color === c && 'scale-110 ring-[2.5px] ring-offset-[2px]')}
                style={{ background: c, ['--tw-ring-color' as string]: c, ['--tw-ring-offset-color' as string]: dark ? '#121B2E' : '#fff' }}
              />
            ))}
          </div>
          <span className={cn('mx-[14px] h-[24px] w-px', dark ? 'bg-[#2A354B]' : 'bg-[#E5E7EB]')} />
          <button
            type="button"
            aria-label="Copier le passage"
            onClick={() => {
              void navigator.clipboard?.writeText(`${med.verses.map((v) => v.t).join(' ')} (${med.passage})`)
              onToast('Passage copié')
            }}
            className={cn('grid size-[36px] place-items-center', dark ? 'text-white' : 'text-[#0C172D]')}
          >
            <Copy className="size-[19px]" strokeWidth={1.9} />
          </button>
          <button
            type="button"
            aria-label="Garder ce passage"
            aria-pressed={saved}
            onClick={() => {
              setSaved((v) => !v)
              onToast(saved ? 'Retiré de ta réflexion du jour' : 'Gardé dans ta réflexion du jour')
            }}
            className={cn('ml-[8px] grid size-[36px] place-items-center', dark ? 'text-white' : 'text-[#0C172D]')}
          >
            <Bookmark className={cn('size-[19px]', saved && 'fill-current')} strokeWidth={1.9} />
          </button>
        </div>
        <p className={cn('mt-[8px] text-[12px] leading-[16px]', muted)}>Touche un verset pour le surligner.</p>
      </article>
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
  onNext,
}: {
  med: Meditation
  extra: ReturnType<typeof stepContent>
  dark: boolean
  reflection: string
  onReflection: (v: string) => void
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
          <PrimaryButton onClick={onNext}>
            {didSomething ? 'J’ai terminé ma réflexion' : 'Continuer vers Vis-le'} <ArrowRight className="size-[19px]" strokeWidth={2.4} />
          </PrimaryButton>
        }
      >
        {/* 1. Observe le texte : une carte blanche simple, les questions sont le contenu. */}
        <section className={cn('rounded-[22px] border px-[16px] pb-[16px] pt-[15px]', card)}>
          <h2 className={cn('text-[17px] font-bold leading-[22px] tracking-[-0.02em]', ink)}>Observe le texte</h2>
          <p className={cn('mt-[2px] text-[13.5px] leading-[19px]', muted)}>Après ta lecture, réfléchis à ces questions.</p>
          <ol className="mt-[12px] space-y-[14px]">
            {extra.bookQuestions.map((q, i) => (
              <li key={q} className="flex items-start gap-[12px]">
                <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-[#4F5BD5]/12 text-[13px] font-bold text-[#4F5BD5]">
                  {i + 1}
                </span>
                {/* Espace insécable avant « ? » : le point d'interrogation ne part pas seul à la ligne. */}
                <div className="min-w-0 pt-[2px]">
                <p className={cn('break-words text-[15px] font-medium leading-[21px] tracking-[-0.01em]', ink)}>
                  {q.replace(/ ([?!:;»])/g, ' $1')}
                </p>
                {extra.bookFollowUps[i] && (
                  // Le prolongement personnel de la question, écrit par l'équipe.
                  <p className={cn('mt-[5px] break-words text-[14px] leading-[20px]', muted)}>
                    <span className={cn('font-bold', dark ? 'text-[#9DA6FF]' : 'text-[#4F5BD5]')}>Et toi&nbsp;? </span>
                    {extra.bookFollowUps[i].replace(/ ([?!:;»])/g, ' $1')}
                  </p>
                )}
                </div>
              </li>
            ))}
          </ol>
          {answered ? (
            <div className="mt-[14px] flex items-center justify-between gap-[10px]">
              <p className={cn('flex items-center gap-[6px] text-[13px] font-semibold', dark ? 'text-[#3DD68C]' : 'text-[#047857]')}>
                <Check className="size-[15px]" strokeWidth={3} /> Réponses gardées dans ton journal
              </p>
              <button type="button" onClick={() => setBookOpen(true)} className={cn('shrink-0 text-[13.5px] font-semibold', dark ? 'text-[#9DA6FF]' : 'text-[#4F5BD5]')}>
                Modifier
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setBookOpen(true)}
              className={cn(
                'mt-[14px] flex h-[46px] w-full items-center justify-center gap-[8px] rounded-[14px] border text-[15px] font-semibold active:scale-[0.98]',
                dark ? 'border-[#33405A] text-[#C9CDEB]' : 'border-[#D9DEF5] text-[#4F5BD5]',
              )}
            >
              <PenLine className="size-[17px]" strokeWidth={2.3} /> Répondre aux questions
            </button>
          )}
        </section>

        {/* 2. RDV The Book : la seule carte forte de l'écran, sur le bleu nuit de RDV. */}
        <section className="relative mt-[12px] overflow-hidden rounded-[24px] bg-[linear-gradient(160deg,#2A2F7A_0%,#141A4D_55%,#001530_100%)] px-[16px] pb-[16px] pt-[16px] text-white">
          <span aria-hidden className="absolute -right-[60px] -top-[70px] size-[200px] rounded-full bg-[#4F5BD5]/35 blur-3xl" />
          <div className="relative flex items-center gap-[14px]">
            <Image
              src="/app/rdv-the-book.png"
              alt="Couverture de RDV The Book 2026"
              width={289}
              height={420}
              className="h-[118px] w-[82px] shrink-0 object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
            />
            <div className="min-w-0">
              <h2 className="text-[19px] font-bold leading-[23px] tracking-[-0.02em]">Termine ta méditation dans RDV The Book</h2>
              <p className="mt-[6px] text-[14px] leading-[19px] text-white/75">
                {extra.bookTitles?.length ? (
                  // Le livre est organisé par titres : on les cite plutôt qu'un numéro de page.
                  <>
                    Lis maintenant le commentaire du jour :{' '}
                    {extra.bookTitles.map((t, i) => (
                      <span key={t}>
                        {i > 0 && (i === extra.bookTitles!.length - 1 ? ' et ' : ', ')}
                        <span className="font-bold text-white">{`« ${t} »`}</span>
                      </span>
                    ))}
                    .
                  </>
                ) : (
                  <>
                    Le commentaire du jour se trouve à la <span className="whitespace-nowrap font-bold text-white">page {extra.bookPage}</span>.
                  </>
                )}
              </p>
            </div>
          </div>
          <BookChoice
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
          compact
          title="Qu’as-tu compris de ta méditation ?"
          hint="Écris quelques mots ou laisse une note vocale, si tu veux."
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
                    {extra.bookFollowUps[i] && (
                      <span className={cn('mt-[3px] block font-normal', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>Et toi ? {extra.bookFollowUps[i]}</span>
                    )}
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

/* « As-tu lu le commentaire ? », dans la carte bleu nuit de RDV The Book. Deux boutons neutres ;
   le bouton choisi se remplit (vert pour « Oui », blanc pour « Pas encore »), l'autre reste neutre.
   Toucher à nouveau le même bouton annule le choix. Le résultat s'affiche juste en dessous. */
function BookChoice({
  firstName,
  countryId,
  reading,
  onReading,
}: {
  firstName: string
  countryId: CountryId
  reading: BookReading | null
  onReading: (value: BookReading | null) => void
}) {
  const country = COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0]
  const ligue = useLigues()[country.id]
  const hasNumber = !!ligue && whatsappDigits(ligue.whatsapp).length >= 8
  const message = `Bonjour, je suis ${firstName}. J’utilise RDV The App et je n’ai pas encore RDV The Book. Comment puis-je me le procurer ?`
  const option =
    'flex h-[48px] min-w-0 items-center justify-center gap-[6px] rounded-[14px] px-[6px] text-[14.5px] font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] max-[379px]:text-[13.5px]'
  const neutral = 'bg-white/10 text-white ring-1 ring-inset ring-white/15'

  return (
    <div className="relative mt-[16px]">
      <p className="text-[15px] font-semibold text-white">As-tu lu le commentaire&nbsp;?</p>
      <div role="group" aria-label="As-tu lu le commentaire ?" className="mt-[10px] grid grid-cols-2 gap-[8px]">
        <button
          type="button"
          aria-pressed={reading === 'read'}
          onClick={() => onReading(reading === 'read' ? null : 'read')}
          className={cn(option, reading === 'read' ? 'bg-[#12C981] text-white shadow-[0_8px_18px_-10px_rgba(18,201,129,0.9)]' : neutral)}
        >
          <Check className="size-[17px] shrink-0" strokeWidth={2.8} />
          <span className="truncate">Oui, je l’ai lu</span>
        </button>
        <button
          type="button"
          aria-pressed={reading === 'noBook'}
          aria-expanded={reading === 'noBook'}
          onClick={() => onReading(reading === 'noBook' ? null : 'noBook')}
          className={cn(option, reading === 'noBook' ? 'bg-white text-[#1B2160]' : neutral)}
        >
          <span className="truncate">Pas encore le livre</span>
        </button>
      </div>

      {reading === 'read' && (
        <p role="status" className="mt-[12px] flex items-center gap-[7px] text-[13.5px] font-semibold text-[#7CF0BF] animate-in fade-in duration-200">
          <Check className="size-[15px]" strokeWidth={3} /> Bravo, ta lecture du jour est faite.
        </p>
      )}

      {reading === 'noBook' && (
        <div className="mt-[12px] rounded-[16px] bg-white/[0.08] p-[14px] ring-1 ring-inset ring-white/12 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="flex items-start gap-[11px]">
            <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsAppGlyph className="size-[19px]" />
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold leading-[20px]">Ta méditation compte quand même</p>
              <p className="mt-[2px] text-[13.5px] leading-[19px] text-white/70">La Ligue {country.ligue} peut t’aider à te procurer le livre.</p>
            </div>
          </div>
          {/* Toujours visible. Sans numéro enregistré pour la Ligue, WhatsApp s'ouvre avec le message
              déjà écrit et le jeune choisit à qui l'envoyer. */}
          <a
            href={whatsappLink(hasNumber ? ligue : undefined, message)}
            target="_blank"
            rel="noreferrer"
            className="mt-[12px] flex h-[46px] w-full items-center justify-center gap-[8px] rounded-[14px] bg-[#1DA851] px-[12px] text-[15px] font-semibold text-white active:scale-[0.98]"
          >
            <WhatsAppGlyph className="size-[19px] shrink-0" />
            <span className="truncate">Écrire à la Ligue {country.ligue}</span>
          </a>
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
  // La feuille de partage fabrique elle-même l'image, dans le format choisi.
  const [sharing, setSharing] = useState(false)
  const several = extra.challenges.length > 1

  return (
    <>
    <StepBody
      footerHeight={accepted ? 96 : 128}
      footer={
        accepted ? (
          <PrimaryButton onClick={onFinish}>
            Terminer mon rendez-vous <ArrowRight className="size-[19px]" strokeWidth={2.4} />
          </PrimaryButton>
        ) : (
          <>
            {/* Un seul geste : relever le défi termine aussi le rendez-vous. */}
            <PrimaryButton
              onClick={() => {
                onAccept()
                onFinish()
              }}
              color="#12B76F"
            >
              {several ? 'Je relève ces défis et je termine' : 'Je relève ce défi et je termine'}
            </PrimaryButton>
            <button type="button" onClick={onFinish} className={cn('mx-auto mt-[8px] block h-[36px] px-[12px] text-[15px] font-semibold', dark ? 'text-[#7DB0FF]' : 'text-[#1273F8]')}>
              {several ? 'Terminer sans les défis' : 'Terminer sans le défi'}
            </button>
          </>
        )
      }
    >
      {/* Le défi : c'est le contenu principal. « Ton défi du jour » n'est qu'une étiquette ; le rappel,
          qui concerne ce défi, vit dans la même carte. */}
      <section
        className={cn(
          'overflow-hidden rounded-[24px] transition-colors duration-300',
          accepted ? 'bg-[linear-gradient(160deg,#14B98A_0%,#0B8F6A_100%)] text-white' : dark ? 'bg-[#0E2A22]' : 'bg-[linear-gradient(180deg,#E2F7EE_0%,#EDFAF4_100%)]',
        )}
      >
        <div className="px-[18px] pb-[18px] pt-[18px]">
          <p className={cn('flex items-center gap-[7px] text-[12.5px] font-bold uppercase tracking-[0.08em]', accepted ? 'text-white/85' : 'text-[#0B9A68]')}>
            {accepted ? <Check className="size-[16px]" strokeWidth={3} /> : <Target className="size-[16px]" strokeWidth={2.4} />}
            {several ? (accepted ? 'Défis acceptés' : `Tes ${extra.challenges.length} défis du jour`) : accepted ? 'Défi accepté' : 'Ton défi du jour'}
          </p>
          {several ? (
            // Plusieurs défis : une liste numérotée. La phrase courte en gras, la précision en dessous.
            <>
              <p className={cn('mt-[6px] text-[14px] leading-[19px]', accepted ? 'text-white/80' : dark ? 'text-[#9FD9C2]' : 'text-[#2F6B55]')}>
                {extra.challenges.length === 2 ? 'Deux actions pour aujourd’hui' : `${extra.challenges.length} actions pour aujourd’hui`}
              </p>
              <ol className="mt-[12px] space-y-[14px]">
                {extra.challenges.map((c, i) => (
                  <li key={c.text} className="flex items-start gap-[12px]">
                    <span
                      className={cn(
                        'grid size-[28px] shrink-0 place-items-center rounded-full text-[14px] font-bold',
                        accepted ? 'bg-white/20 text-white' : 'bg-[#12B76F] text-white',
                      )}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0 pt-[2px]">
                      <p className={cn('break-words text-[17px] font-bold leading-[23px] tracking-[-0.015em]', accepted ? 'text-white' : ink)}>
                        {c.text.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ')}
                      </p>
                      {c.detail && (
                        <p className={cn('mt-[4px] break-words text-[14.5px] leading-[21px]', accepted ? 'text-white/85' : dark ? 'text-[#C9D3E6]' : 'text-[#33435F]')}>
                          {c.detail}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className={cn('mt-[10px] break-words text-[21px] font-bold leading-[28px] tracking-[-0.02em]', accepted ? 'text-white' : ink)}>{med.challenge}</p>
          )}
        </div>
        <div
          className={cn(
            'flex h-[58px] items-center gap-[12px] border-t px-[18px]',
            accepted ? 'border-white/20' : dark ? 'border-[#1C4A3B]' : 'border-[#CDEEDF]',
          )}
        >
          <Bell className={cn('size-[20px] shrink-0', accepted ? 'text-white' : 'text-[#0B9A68]')} strokeWidth={2.2} />
          <p className={cn('min-w-0 flex-1 truncate text-[15px] font-semibold', accepted ? 'text-white' : ink)}>Me le rappeler à {reminder.time}</p>
          <button
            type="button"
            role="switch"
            aria-checked={reminder.on}
            aria-label={`Rappel du défi à ${reminder.time}`}
            onClick={() => onReminder?.(!reminder.on)}
            className={cn(
              'relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors',
              reminder.on ? (accepted ? 'bg-white/35' : 'bg-[#12B76F]') : dark ? 'bg-[#2A354B]' : 'bg-[#C9D6CF]',
            )}
          >
            <span
              className="absolute top-[2px] size-[27px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] transition-[left]"
              style={{ left: reminder.on ? 22 : 2 }}
            />
          </button>
        </div>
      </section>

      {/* La prière pour finir le rendez-vous */}
      {med.prayerEnd && (
        <section className={cn('mt-[12px] rounded-[22px] border px-[18px] pb-[16px] pt-[14px]', dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.10)]')}>
          <p className="flex items-center gap-[7px] text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#0AA7AB]">
            <Leaves className="size-[15px]" /> Prière
          </p>
          <p className={cn('mt-[8px] text-[16.5px] leading-[25px]', dark ? 'text-[#E3F6F4]' : 'text-[#0B3B3A]')} style={SERIF}>
            {med.prayerEnd}
          </p>
        </section>
      )}

      {/* Le verset à partager : un aperçu de l'image, assez grand pour donner envie de la partager. */}
      <section className="relative mt-[12px] flex min-h-[clamp(200px,calc(100dvh-560px),330px)] flex-col overflow-hidden rounded-[24px] bg-[linear-gradient(165deg,#0B2A5C_0%,#001530_78%)] px-[20px] pb-[18px] pt-[18px] text-white">
        <span aria-hidden className="absolute -bottom-[70px] -left-[50px] size-[220px] rounded-full bg-[#0168FF]/25 blur-3xl" />
        <Leaves className="absolute -right-[20px] -top-[16px] size-[120px] text-white/[0.06]" />
        <div className="relative flex items-center justify-between gap-[10px]">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-white/60">Le verset à partager</p>
          <Image src="/app/logo-rdv-blanc.png" alt="RDV" width={1024} height={282} className="h-[15px] w-auto shrink-0" />
        </div>
        <div className="relative flex flex-1 flex-col justify-center py-[18px]">
          <p className="line-clamp-5 break-words text-[29px] leading-[37px]" style={SERIF}>
            {extra.storyVerse.text}
          </p>
          <p className="mt-[10px] flex items-center gap-[8px] text-[15px] font-semibold text-white/75">
            <span aria-hidden className="h-[2px] w-[18px] rounded-full bg-[#0AA7AB]" />
            {extra.storyVerse.ref}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSharing(true)}
          className="relative flex h-[48px] w-full items-center justify-center gap-[8px] rounded-full bg-white px-[16px] text-[15px] font-semibold text-[#001530] active:scale-[0.97]"
        >
          <Share className="size-[17px]" strokeWidth={2.3} /> Partager le verset
        </button>
      </section>
    </StepBody>
    {sharing && <StorySheet verse={extra.storyVerse} dark={dark} onClose={() => setSharing(false)} onToast={onToast} />}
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
      footerHeight={90}
      footer={<PrimaryButton onClick={onDone}>Retour à l’accueil</PrimaryButton>}
    >
      {/* Célébration et série réunies dans une seule carte */}
      <section className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(165deg,#0F3A7A_0%,#001530_72%)] px-[16px] pb-[14px] pt-[20px] [@media(max-height:760px)]:pt-[14px] text-center text-white">
        <span aria-hidden className="absolute left-1/2 top-[-70px] size-[240px] -translate-x-1/2 rounded-full bg-[#FF9F0A]/20 blur-3xl" />
        {/* Sur un écran peu haut, l'anneau de la série se fait plus petit pour que tout tienne. */}
        <div className="relative mx-auto w-fit origin-top [@media(max-height:760px)]:-mb-[18px] [@media(max-height:760px)]:scale-[0.8]">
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

      {/* Ta journée : ce qui reste à vivre aujourd'hui, réuni dans une seule carte */}
      <section className={cn('mt-[12px] overflow-hidden rounded-[22px] border', dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.12)]')}>
        <p className={cn('px-[16px] pt-[14px] text-[12.5px] font-bold uppercase tracking-[0.08em]', soft)}>Ta journée</p>
        <ul className={cn('divide-y', dark ? 'divide-[#1E2940]' : 'divide-[#EEF2F6]')}>
          <li className="flex gap-[12px] px-[16px] py-[10px]">
            <span className={cn('grid size-[38px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#0E2A22] text-[#3DD68C]' : 'bg-[#DDF7EE] text-[#0B9A68]')}>
              <Target className="size-[19px]" strokeWidth={2.3} />
            </span>
            <div className="min-w-0">
              <p className={cn('text-[12.5px] font-semibold', dark ? 'text-[#3DD68C]' : 'text-[#047857]')}>
                {(med.challenges?.length ?? 0) > 1
                  ? accepted ? 'Tes défis à vivre aujourd’hui' : 'Tes défis restent possibles aujourd’hui'
                  : accepted ? 'Ton défi à vivre aujourd’hui' : 'Ton défi reste possible aujourd’hui'}
              </p>
              {(med.challenges?.length ?? 0) > 1 ? (
                <ol className="mt-[2px] space-y-[3px]">
                  {med.challenges!.map((c, i) => (
                    <li key={c.text} className={cn('break-words text-[15px] font-bold leading-[21px] tracking-[-0.01em]', ink)}>
                      {i + 1}. {c.text}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className={cn('mt-[2px] break-words text-[15px] font-bold leading-[21px] tracking-[-0.01em]', ink)}>{med.challenge}</p>
              )}
              {challengeReminder.on && (
                <p className={cn('mt-[4px] flex items-center gap-[5px] text-[12.5px]', soft)}>
                  <Bell className="size-[12px]" strokeWidth={2.2} /> Rappel à {challengeReminder.time}
                </p>
              )}
            </div>
          </li>
          {reflected && (
            <li className="flex items-center gap-[12px] px-[16px] py-[10px]">
              <span className={cn('grid size-[38px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-[#E8F1FF] text-[#1273F8]')}>
                <PenLine className="size-[18px]" strokeWidth={2.2} />
              </span>
              <p className={cn('min-w-0 text-[14.5px] font-semibold leading-[20px]', ink)}>Ta réflexion est gardée dans ton journal</p>
            </li>
          )}
          <li className="flex items-center gap-[12px] px-[16px] py-[10px]">
            <span className={cn('grid size-[38px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#2A2116] text-[#FFC266]' : 'bg-[#FFF1DC] text-[#C76A00]')}>
              <Bell className="size-[18px]" strokeWidth={2.2} />
            </span>
            <p className={cn('min-w-0 text-[14.5px] font-semibold leading-[20px]', ink)}>
              {dailyReminder.on ? `Prochain rendez-vous demain à ${dailyReminder.time}` : 'Rappel quotidien désactivé'}
            </p>
          </li>
        </ul>
      </section>

      {/* Ensemble : les jeunes qui ont médité ce matin, et l'invitation à un ami juste là */}
      <section className={cn('mt-[12px] rounded-[22px] py-[12px] pl-[14px] pr-[12px]', dark ? 'bg-[#0F2A1E]' : 'bg-[linear-gradient(180deg,#E9F9F0_0%,#F2FBF6_100%)]')}>
        <div className="flex items-center gap-[11px]">
          <span className="flex shrink-0">
            {(['ci', 'cameroun', 'rdc'] as const).map((id, i) => (
              <span
                key={id}
                className={cn('grid size-[26px] place-items-center overflow-hidden rounded-full ring-2', dark ? 'ring-[#0F2A1E]' : 'ring-[#EEF9F3]', i > 0 && '-ml-[8px]')}
              >
                <Flag id={id} cover className="size-[26px] rounded-none ring-0" />
              </span>
            ))}
          </span>
          <p className={cn('min-w-0 flex-1 text-[13.5px] leading-[18px]', ink)}>
            Avec <b className="whitespace-nowrap">14 850 jeunes</b> de 14 pays ce matin
          </p>
          <a
            href={`https://wa.me/?text=${invite}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Inviter un ami sur WhatsApp"
            className="flex h-[40px] shrink-0 items-center gap-[6px] rounded-full bg-[#1DA851] px-[12px] text-[13.5px] font-semibold text-white active:scale-[0.97]"
          >
            <WhatsAppGlyph className="size-[17px]" /> Inviter
          </a>
        </div>
      </section>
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
