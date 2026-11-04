'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  Bell,
  Bookmark,
  Check,
  Copy,
  Guitar,
  Pause,
  PenLine,
  Piano,
  Play,
  Share,
  Share2,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { daysLabel, stepContent, type JournalEntry, type Meditation } from '@/lib/mobile-app-data'
import { Sheet } from './chrome'
import { ThoughtComposer } from './voice-note'
import { Flag } from './flags'
import { useCapture } from './capture'

/* Parcours en 4 étapes, reproduit d'après les maquettes (390 × 846) :
   Fais une pause · Lis ta Bible · Médite · Vis-le, puis l'écran de fin. */

const STEP_LABELS = ['Fais une pause', 'Lis ta Bible', 'Médite', 'Vis-le'] as const
const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }
const STEP_X = [47, 129, 210, 291] // centres des pastilles (px)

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

  useEffect(() => onEndReached(step === 4), [step, onEndReached])
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(id)
  }, [toast])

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
      <Stepper step={step} dark={dark} onGo={setStep} onClose={step === 4 ? finish : onClose} />

      {step === 0 && <PauseStep dark={dark} onNext={next} />}
      {step === 1 && <BibleStep med={med} dark={dark} defaultVersion={defaultVersion} onNext={next} onToast={setToast} />}
      {step === 2 && (
        <MediteStep
          med={med}
          extra={extra}
          dark={dark}
          reflection={reflection}
          onReflection={setReflection}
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
          reminder={challengeReminder}
          onReminder={onChallengeReminder}
          onDone={() => {
            setAccepted(true)
            next()
          }}
          onToast={setToast}
        />
      )}
      {step === 4 && (
        <EndStep med={med} dark={dark} streak={streak} firstName={firstName} history={history} dailyReminder={dailyReminder} reflected={reflected} accepted={accepted} onDone={finish} />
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
          style={{ left: STEP_X[i] + 22, width: STEP_X[i + 1] - STEP_X[i] - 44 }}
        />
      ))}
      <ol className="contents">
        {STEP_LABELS.map((label, i) => {
          const done = i < step
          const current = i === step
          return (
            <li key={label} className="absolute top-[60.5px] flex w-[80px] -translate-x-1/2 flex-col items-center" style={{ left: STEP_X[i] }}>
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
}: {
  children: React.ReactNode
  footer?: React.ReactNode
  footerHeight?: number
}) {
  const capture = useCapture()
  if (capture) {
    return (
      <>
        <div className="flex-1 px-[15px] pt-[118px]">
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
        className="absolute inset-x-0 top-[118px] overflow-y-auto px-[15px] [scrollbar-width:none]"
        style={{ bottom: footerHeight, maskImage: SCROLL_MASK, WebkitMaskImage: SCROLL_MASK }}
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

function PauseStep({ dark, onNext }: { dark: boolean; onNext: () => void }) {
  const capture = useCapture()
  const [duration, setDuration] = useState<60 | 120>(120)
  const [left, setLeft] = useState(102) // 01:42 comme sur la maquette
  const [running, setRunning] = useState(true)
  const [music, setMusic] = useState<'piano' | 'guitar' | null>('piano')
  const [inhale, setInhale] = useState(true)

  useEffect(() => {
    if (!running || capture) return
    const t = setInterval(() => setLeft((l) => (l <= 1 ? 0 : l - 1)), 1000)
    const b = setInterval(() => setInhale((v) => !v), 4000)
    return () => {
      clearInterval(t)
      clearInterval(b)
    }
  }, [running, capture])

  useEffect(() => {
    if (left === 0) setRunning(false)
  }, [left])

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  const ink = dark ? 'text-white' : 'text-[#000018]'

  return (
    <StepBody
      footerHeight={160}
      footer={
        <>
          <div
            className={cn(
              'flex h-[42px] items-center rounded-full border p-[3px]',
              dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-[#E4EAF0] bg-white shadow-[0_2px_10px_-6px_rgba(15,30,60,0.15)]',
            )}
          >
            {(
              [
                ['piano', 'Piano', Piano],
                ['guitar', 'Guitare', Guitar],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                aria-pressed={music === id}
                onClick={() => setMusic((m) => (m === id ? null : id))}
                className={cn(
                  'flex h-full items-center gap-[7px] rounded-full px-[14px] text-[13px] font-semibold',
                  music === id ? (dark ? 'bg-[#13294A] text-[#7DB0FF]' : 'bg-[#E6EFFE] text-[#004CFC]') : dark ? 'text-[#AAB4C8]' : 'text-[#4A607D]',
                )}
              >
                <Icon className="size-[17px]" strokeWidth={2.2} />
                {label}
              </button>
            ))}
            <span className={cn('mx-auto h-[22px] w-px', dark ? 'bg-[#2A354B]' : 'bg-[#E1E7EE]')} />
            {([60, 120] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={duration === d}
                onClick={() => {
                  setDuration(d)
                  setLeft(d)
                  setRunning(true)
                }}
                className={cn(
                  'h-full rounded-full px-[16px] text-[13px] font-semibold',
                  duration === d ? (dark ? 'bg-[#13294A] text-white' : 'bg-[#E5EFFE] text-[#2A3B55]') : dark ? 'text-[#AAB4C8]' : 'text-[#4A607D]',
                )}
              >
                {d / 60} min
              </button>
            ))}
          </div>
          <PrimaryButton onClick={onNext} color="#2C81F6" className="mt-[16px]">
            Je suis prêt(e) <ArrowRight className="size-[19px]" strokeWidth={2.4} />
          </PrimaryButton>
        </>
      }
    >
      <div className="text-center">
        <h2 className={cn('mt-[14px] text-[28px] font-extrabold leading-[34px] tracking-[-0.03em]', ink)}>Respire. Dieu est là.</h2>
        <p className={cn('mx-auto mt-[10px] max-w-[260px] text-[15.5px] leading-[21px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>
          Inspire… expire… laisse le bruit de la journée s’éloigner.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setRunning((r) => (left === 0 ? (setLeft(duration), true) : !r))}
        aria-label={running ? 'Mettre la respiration en pause' : 'Reprendre la respiration'}
        className="relative mx-auto mt-[20px] grid size-[292px] place-items-center"
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[#6EE7DF]/20 transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none"
          style={{ transform: `scale(${running && !inhale ? 0.9 : 1})` }}
        />
        <span
          aria-hidden
          className="absolute inset-[17px] rounded-full bg-[#5FE0D7]/45 transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none"
          style={{ transform: `scale(${running && !inhale ? 0.93 : 1})` }}
        />
        <span
          aria-hidden
          className={cn('absolute inset-[40px] rounded-full shadow-[inset_0_0_30px_rgba(46,211,198,0.25)]', dark ? 'bg-[#0F2A2C]' : 'bg-[#DFF8F6]')}
        />
        <span className="relative flex flex-col items-center">
          <Leaves className="size-[34px] text-[#3FD9CB]" />
          <span className="mt-[6px] text-[17px] font-semibold text-[#0AA7AB]">
            {left === 0 ? 'Amen' : !running ? 'En pause' : inhale ? 'Inspire' : 'Expire'}
          </span>
          <span className={cn('mt-[2px] text-[44px] font-extrabold tabular-nums tracking-[-0.02em]', ink)}>
            {mm}:{ss}
          </span>
        </span>
      </button>
    </StepBody>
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
  const card = dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.10)]'

  return (
    <>
      <StepBody
        footerHeight={118}
        footer={
          <>
            <PrimaryButton onClick={onNext} color="#0E75F9">
              J’ai terminé ma réflexion <ArrowRight className="size-[19px]" strokeWidth={2.4} />
            </PrimaryButton>
            <button type="button" onClick={onNext} className="mx-auto mt-[10px] block h-[30px] text-[14px] font-semibold text-[#006BFE]">
              Passer cette étape
            </button>
          </>
        }
      >
        {/* Mot de l'auteur */}
        <section className={cn('flex gap-[14px] rounded-[20px] border p-[13px]', card)}>
          <Image src="/app/author.jpg" alt="" width={54} height={54} className="size-[54px] shrink-0 rounded-full object-cover" />
          <div className="min-w-0">
            <h2 className={cn('text-[14.5px] font-bold leading-[19px]', ink)}>Le mot de l’auteur</h2>
            <p className={cn('mt-[3px] text-[13.5px] leading-[19px] tracking-[-0.01em]', ink)}>{extra.authorWord}</p>
            <p className={cn('mt-[6px] text-[12px] italic leading-[16px]', dark ? 'text-[#AAB4C8]' : 'text-[#4E5F81]')}>{extra.authorVerse}</p>
          </div>
        </section>

        {/* Renvoi au livre */}
        <section
          className={cn(
            'relative mt-[14px] overflow-hidden rounded-[20px] px-[16px] pb-[16px] pt-[18px]',
            dark ? 'bg-[#13213B]' : 'bg-[linear-gradient(160deg,#E4F1FD_0%,#EDF4FD_100%)]',
          )}
        >
          <Image
            src="/app/rdv-the-book.png"
            alt="Couverture de RDV The Book 2026"
            width={289}
            height={420}
            className="absolute right-[12px] top-[18px] h-[180px] w-[124px] object-contain drop-shadow-[0_10px_14px_rgba(15,40,90,0.28)]"
          />
          <h2 className={cn('relative max-w-[215px] text-[19px] font-extrabold leading-[23px] tracking-[-0.025em]', dark ? 'text-white' : 'text-[#03031B]')}>
            Termine ta méditation dans RDV The Book
          </h2>
          <span className={cn('relative mt-[9px] inline-flex rounded-full px-[10px] py-[3px] text-[12px] font-medium', dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-[#C7E0FE]/70 text-[#1262CA]')}>
            Page du jour · p. {extra.bookPage}
          </span>
          <ol className="relative mt-[12px] max-w-[205px] space-y-[10px]">
            {extra.bookQuestions.map((q, i) => (
              <li key={q} className="flex gap-[10px]">
                <span className={cn('grid size-[24px] shrink-0 place-items-center rounded-full text-[12px] font-bold', dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-[#C3DDFE] text-[#0A3E9E]')}>
                  {i + 1}
                </span>
                <span className={cn('text-[13px] leading-[18px] tracking-[-0.01em]', ink)}>{q}</span>
              </li>
            ))}
          </ol>
          {answered && (
            <p className={cn('relative mt-[12px] flex items-center gap-[6px] text-[12px] font-medium', dark ? 'text-[#3DD68C]' : 'text-[#047857]')}>
              <Check className="size-[13px]" strokeWidth={3} /> Réponses gardées dans ton journal
            </p>
          )}
          <button
            type="button"
            onClick={() => setBookOpen(true)}
            className={cn(
              'relative flex h-[44px] w-full items-center justify-center gap-[7px] rounded-full bg-[#0E76FA] text-[15px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(14,118,250,0.8)] active:scale-[0.98]',
              answered ? 'mt-[10px]' : 'mt-[18px]',
            )}
          >
            <PenLine className="size-[16px]" strokeWidth={2.4} /> {answered ? 'Modifier mes réponses' : 'Répondre aux questions'}
          </button>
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
        />
      </StepBody>

      {bookOpen && (
        <Sheet title={`RDV The Book · page ${extra.bookPage}`} dark={dark} onClose={() => setBookOpen(false)}>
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
            Tu as le livre papier ? Tu peux aussi écrire à la page {extra.bookPage}.
          </p>
        </Sheet>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 4 · Vis-le                                                          */
/* ------------------------------------------------------------------ */

function VisStep({
  med,
  extra,
  dark,
  reminder,
  onReminder,
  onDone,
  onToast,
}: {
  med: Meditation
  extra: ReturnType<typeof stepContent>
  dark: boolean
  reminder: { on: boolean; time: string }
  onReminder?: (on: boolean) => void
  onDone: () => void
  onToast: (m: string) => void
}) {
  const [accepted, setAccepted] = useState(false)
  const ink = dark ? 'text-white' : 'text-[#00000D]'

  async function share() {
    const text = `${extra.storyVerse.text} ${extra.storyVerse.ref} — RDV The App`
    try {
      if (navigator.share) {
        await navigator.share({ text })
        return
      }
    } catch {
      return
    }
    onToast('Image prête pour ta story 📲')
  }

  return (
    <StepBody>
      {/* Défi */}
      <section
        className={cn(
          'flex h-[215px] flex-col items-center rounded-[22px] px-[22px] pt-[18px] text-center',
          dark ? 'bg-[#0E2A22]' : 'bg-[linear-gradient(180deg,#E4F8F6_0%,#EEFBF7_100%)]',
        )}
      >
        <span className="relative grid size-[66px] place-items-center">
          {[0, 45, 90, 135, 180, 225, 270, 315].filter((a) => a !== 90 && a !== 135 && a !== 45).map((a) => (
            <span
              key={a}
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[3px] w-[9px] rounded-full bg-[#07D99F]"
              style={{ transform: `translate(-50%,-50%) rotate(${a}deg) translateX(-34px)` }}
            />
          ))}
          <span className={cn('grid size-[46px] place-items-center rounded-full', dark ? 'bg-[#123B30]' : 'bg-[#CFF5E8]')}>
            <Leaves className="size-[28px] text-[#12C48F]" />
          </span>
        </span>
        <p className="mt-[8px] text-[14.5px] font-semibold text-[#04BB9D]">Ton défi du jour</p>
        <p className={cn('mt-[8px] text-[21px] font-extrabold leading-[26px] tracking-[-0.02em]', ink)}>{med.challenge}</p>
      </section>

      <button
        type="button"
        onClick={() => {
          setAccepted(true)
          setTimeout(onDone, 900)
        }}
        className={cn(
          'mt-[15px] flex h-[56px] w-full items-center justify-center gap-[8px] rounded-full text-[17px] font-bold text-white transition-colors active:scale-[0.98]',
          accepted ? 'bg-[#0E9F76]' : 'bg-[#14C494] shadow-[0_10px_22px_-12px_rgba(20,196,148,0.9)]',
        )}
      >
        {accepted ? (
          <>
            <Check className="size-[20px]" strokeWidth={3} /> Défi relevé !
          </>
        ) : (
          <>
            Je relève ce défi ! <ArrowRight className="size-[20px]" strokeWidth={2.4} />
          </>
        )}
      </button>

      {/* Rappel */}
      <div
        className={cn(
          'mt-[17px] flex h-[65px] items-center gap-[14px] rounded-[20px] border pl-[12px] pr-[14px]',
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

      {/* Image-verset à partager */}
      <section className="relative mt-[15px] h-[265px] overflow-hidden rounded-[22px] bg-[linear-gradient(200deg,#3A82F4_0%,#2C6BE0_45%,#1E57BE_100%)] px-[20px] pt-[18px] text-white">
        <span aria-hidden className="absolute -right-[30px] top-[10px] h-[120px] w-[90px] rotate-[35deg] rounded-[60%_0] bg-white/[0.07]" />
        <span aria-hidden className="absolute -left-[26px] top-[120px] h-[110px] w-[80px] -rotate-[30deg] rounded-[60%_0] bg-white/[0.06]" />
        <span aria-hidden className="absolute right-[40px] bottom-[40px] h-[90px] w-[70px] rotate-[60deg] rounded-[60%_0] bg-white/[0.05]" />
        <div className="relative">
          <p className="flex items-center gap-[4px] text-[23px] font-extrabold leading-[24px] tracking-[-0.02em]">
            RDV <Leaves className="size-[24px] text-white" />
          </p>
          <p className="text-[13.5px] leading-[17px] text-white/90">The App</p>
        </div>
        <p className="relative mt-[20px] text-center text-[25px] italic leading-[31px]" style={SERIF}>
          {extra.storyVerse.text}
        </p>
        <span aria-hidden className="relative mx-auto mt-[14px] block h-px w-[24px] bg-white/50" />
        <p className="relative mt-[10px] text-center text-[15px] text-white/75">{extra.storyVerse.ref}</p>
        <button
          type="button"
          onClick={() => void share()}
          className="absolute inset-x-[21px] bottom-[18px] flex h-[49px] items-center justify-center gap-[10px] rounded-full bg-white/80 text-[15px] font-semibold text-[#0055FE] backdrop-blur active:scale-[0.98]"
        >
          <Share className="size-[19px]" strokeWidth={2.2} /> Partager en story
        </button>
      </section>
    </StepBody>
  )
}

/* ------------------------------------------------------------------ */
/* Fin (proposition, sans maquette)                                    */
/* ------------------------------------------------------------------ */

const WEEK = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const

function EndStep({
  med,
  dark,
  streak,
  firstName,
  history,
  dailyReminder,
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
  reflected: boolean
  accepted: boolean
  onDone: () => void
}) {
  const isToday = med.id === 'today'
  const ink = dark ? 'text-white' : 'text-[#03031B]'
  const soft = dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]'
  const card = dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.12)]'
  const invite = encodeURIComponent(
    isToday
      ? `J’ai fait mon rendez-vous avec Dieu ce matin 🙏 ${daysLabel(streak)} d’affilée ! « ${med.keyVerse.text} » (${med.keyVerse.ref}). Rejoins-moi sur RDV The App.`
      : `J’ai rattrapé ma méditation « ${med.title} » 🙏 « ${med.keyVerse.text} » (${med.keyVerse.ref}). Rejoins-moi sur RDV The App.`,
  )

  const lived = [
    { label: 'Silence', detail: '2 min avec Dieu', color: '#0B918D', tint: dark ? '#0F2A2C' : '#E3F8F6', done: true },
    { label: med.passage, detail: 'Lu en entier', color: '#2F66DB', tint: dark ? '#13294A' : '#E8EFFE', done: true },
    { label: 'Médite', detail: reflected ? 'Pensée gardée' : 'Question méditée', color: '#082253', tint: dark ? '#1A2540' : '#E9EEF6', done: true },
    { label: 'Défi', detail: accepted ? 'Relevé !' : 'À vivre aujourd’hui', color: '#047857', tint: dark ? '#0E2A22' : '#E1F6EC', done: accepted },
  ]

  return (
    <StepBody
      footerHeight={168}
      footer={
        <>
          <a
            href={`https://wa.me/?text=${invite}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-[46px] w-full items-center justify-center gap-[9px] rounded-full bg-[#22C35D] text-[15px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(34,195,93,0.9)] active:scale-[0.98]"
          >
            <Share2 className="size-[18px]" strokeWidth={2.2} /> Inviter un ami sur WhatsApp
          </a>
          <PrimaryButton onClick={onDone} className="mt-[10px]">
            Retour à l’accueil
          </PrimaryButton>
          <p className={cn('mt-[9px] flex items-center justify-center gap-[6px] text-[12px]', soft)}>
            <Bell className="size-[13px]" strokeWidth={2.2} />
            {dailyReminder.on ? `Prochain rendez-vous demain à ${dailyReminder.time}` : 'Rappel quotidien désactivé'}
          </p>
        </>
      }
    >
      {/* Célébration */}
      <div className="flex flex-col items-center text-center">
        <span className="relative mt-[4px] grid size-[96px] place-items-center">
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-[#12C981]/15 motion-safe:animate-ping motion-safe:[animation-duration:2.4s] motion-safe:[animation-iteration-count:2]"
          />
          <span aria-hidden className="absolute inset-[8px] rounded-full bg-[#12C981]/20" />
          <span className="relative grid size-[66px] place-items-center rounded-full bg-[linear-gradient(145deg,#1ED3A0,#0BB08C)] text-white shadow-[0_10px_24px_-10px_rgba(18,201,129,0.9)]">
            <Check className="size-[34px]" strokeWidth={3} />
          </span>
        </span>
        <h2 className={cn('mt-[10px] text-[27px] font-extrabold leading-[32px] tracking-[-0.03em]', ink)}>
          {isToday ? `Bravo ${firstName} !` : 'C’est rattrapé !'}
        </h2>
        <p className={cn('mt-[4px] text-[14.5px] leading-[20px]', soft)}>
          {isToday ? 'Ton rendez-vous avec Dieu est accompli.' : `${med.longDate} : ton rendez-vous est rattrapé.`}
        </p>
      </div>

      {/* Série */}
      <section className={cn('mt-[16px] rounded-[20px] border px-[14px] pb-[13px] pt-[12px]', card)}>
        <div className="flex items-center gap-[12px]">
          <span className={cn('grid size-[42px] shrink-0 place-items-center rounded-full text-[21px]', dark ? 'bg-[#3A2C10]' : 'bg-[#FFF1DC]')}>
            🔥
          </span>
          <div className="min-w-0 flex-1">
            <p className={cn('text-[16.5px] font-bold leading-[21px]', ink)}>{isToday ? `${daysLabel(streak)} d’affilée` : 'Ta série continue'}</p>
            <p className={cn('text-[12px] leading-[16px]', soft)}>
              {isToday
                ? history
                  ? '+1 aujourd’hui · record : 14 jours'
                  : 'Ton premier jour. Rendez-vous demain !'
                : `${daysLabel(streak)} d’affilée`}
            </p>
          </div>
        </div>
        <ol className="mt-[11px] grid grid-cols-7">
          {WEEK.map((d, i) => {
            const done = i === 4 || (history && i < 4)
            return (
              <li key={d} className="flex flex-col items-center gap-[5px]">
                <span className={cn('text-[10px]', i === 4 ? 'font-semibold text-[#1273F8]' : soft)}>{d}</span>
                <span
                  className={cn(
                    'grid size-[24px] place-items-center rounded-full',
                    done ? 'bg-[#69D5C2] text-white' : dark ? 'border border-[#2A354B] bg-[#1C2639]' : 'border border-[#E5E8EE] bg-[#F5F6F8]',
                    i === 4 && 'ring-[2.5px] ring-[#1273F8] ring-offset-[2px]',
                  )}
                  style={i === 4 ? { ['--tw-ring-offset-color' as string]: dark ? '#121B2E' : '#fff' } : undefined}
                >
                  {done && <Check className="size-[13px]" strokeWidth={3} />}
                </span>
              </li>
            )
          })}
        </ol>
      </section>

      {/* Ce que tu as vécu */}
      <h3 className={cn('mt-[16px] text-[14px] font-bold', ink)}>Ce que tu as vécu</h3>
      <ul className="mt-[8px] grid grid-cols-2 gap-[8px]">
        {lived.map((x) => (
          <li key={x.label} className={cn('flex items-center gap-[10px] rounded-[16px] border px-[10px] py-[9px]', card)}>
            <span className="grid size-[28px] shrink-0 place-items-center rounded-full" style={{ background: x.tint, color: x.color }}>
              {x.done ? <Check className="size-[15px]" strokeWidth={3} /> : <span className="size-[7px] rounded-full" style={{ background: x.color }} />}
            </span>
            <span className="min-w-0">
              <span className={cn('block truncate text-[12.5px] font-semibold leading-[16px]', ink)}>{x.label}</span>
              <span className={cn('block truncate text-[11px] leading-[14px]', soft)}>{x.detail}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* Communauté */}
      <div className={cn('mt-[14px] flex items-center justify-center gap-[10px] text-[12.5px]', soft)}>
        <span className="flex">
          {(['ci', 'cameroun', 'rdc', 'madagascar'] as const).map((id, i) => (
            <span
              key={id}
              className={cn('grid size-[22px] place-items-center overflow-hidden rounded-full ring-2', dark ? 'ring-[#0A1120]' : 'ring-[#F1F5F8]', i > 0 && '-ml-[6px]')}
            >
              <Flag id={id} cover className="size-[22px] rounded-none ring-0" />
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
