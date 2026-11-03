'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  Check,
  Copy,
  Guitar,
  Mic,
  Pause,
  Piano,
  Play,
  Share,
  Share2,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { stepContent, type Meditation } from '@/lib/mobile-app-data'
import { Sheet } from './chrome'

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
  onEndReached,
  onClose,
  onComplete,
}: {
  med: Meditation
  dark: boolean
  streak: number
  onEndReached: (ended: boolean) => void
  onClose: () => void
  onComplete: (reflection: string) => void
}) {
  const [step, setStep] = useState(0) // 0..3 = étapes, 4 = fin
  const [reflection, setReflection] = useState('')
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => onEndReached(step === 4), [step, onEndReached])
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(id)
  }, [toast])

  const extra = stepContent(med)
  const next = () => setStep((s) => Math.min(4, s + 1))

  if (step === 4) return <EndScreen med={med} streak={streak} onDone={() => onComplete(reflection.trim())} />

  return (
    <div
      className={cn(
        'absolute inset-0 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200',
        dark ? 'bg-[#0A1120]' : 'bg-[linear-gradient(180deg,#F6F9FB_0%,#F1F5F8_60%,#EBF1F5_100%)]',
      )}
    >
      <Stepper step={step} dark={dark} onGo={setStep} onClose={onClose} />

      {step === 0 && <PauseStep dark={dark} onNext={next} />}
      {step === 1 && <BibleStep med={med} dark={dark} onNext={next} onToast={setToast} />}
      {step === 2 && (
        <MediteStep
          med={med}
          extra={extra}
          dark={dark}
          reflection={reflection}
          onReflection={setReflection}
          onNext={next}
        />
      )}
      {step === 3 && <VisStep med={med} extra={extra} dark={dark} onDone={next} onToast={setToast} />}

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
  const [duration, setDuration] = useState<60 | 120>(120)
  const [left, setLeft] = useState(102) // 01:42 comme sur la maquette
  const [running, setRunning] = useState(true)
  const [music, setMusic] = useState<'piano' | 'guitar' | null>('piano')
  const [inhale, setInhale] = useState(true)

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setLeft((l) => (l <= 1 ? 0 : l - 1)), 1000)
    const b = setInterval(() => setInhale((v) => !v), 4000)
    return () => {
      clearInterval(t)
      clearInterval(b)
    }
  }, [running])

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
  onNext,
  onToast,
}: {
  med: Meditation
  dark: boolean
  onNext: () => void
  onToast: (m: string) => void
}) {
  const [version, setVersion] = useState<(typeof VERSIONS)[number]['id']>('S21')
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
  onNext,
}: {
  med: Meditation
  extra: ReturnType<typeof stepContent>
  dark: boolean
  reflection: string
  onReflection: (v: string) => void
  onNext: () => void
}) {
  const [bookOpen, setBookOpen] = useState(false)
  const [recording, setRecording] = useState(false)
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
            alt="Couverture de RDV The Book"
            width={194}
            height={274}
            className="absolute right-[6px] top-[16px] h-[190px] w-[135px] object-contain"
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
          <button
            type="button"
            onClick={() => setBookOpen(true)}
            className="relative mt-[18px] flex h-[44px] w-full items-center justify-center gap-[6px] rounded-full bg-[#0E76FA] text-[15px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(14,118,250,0.8)] active:scale-[0.98]"
          >
            Ouvrir RDV The Book <ArrowUpRight className="size-[17px]" strokeWidth={2.4} />
          </button>
        </section>

        {/* Pensée pour le journal */}
        <section className={cn('mt-[14px] rounded-[20px] border px-[14px] pb-[14px] pt-[13px]', card)}>
          <h2 className={cn('text-[14px] font-bold', ink)}>Garder une pensée dans mon journal</h2>
          <div className="mt-[10px] flex items-center gap-[10px]">
            <input
              value={reflection}
              onChange={(e) => onReflection(e.target.value)}
              placeholder="Qu’est-ce que Dieu te dit aujourd’hui ?"
              className={cn(
                'h-[52px] min-w-0 flex-1 rounded-[18px] px-[14px] text-[13.5px] outline-none focus:ring-2 focus:ring-[#0E75F9]/40',
                dark ? 'bg-[#1C2639] text-white placeholder:text-[#7E8AA3]' : 'bg-[#EEF1F5] text-[#03031B] placeholder:text-[#6B7A90]',
              )}
            />
            <button
              type="button"
              onClick={() => {
                if (recording && !reflection) onReflection('Note vocale · 0:12')
                setRecording((r) => !r)
              }}
              aria-label={recording ? 'Arrêter l’enregistrement' : 'Dicter une note vocale'}
              className={cn(
                'grid size-[51px] shrink-0 place-items-center rounded-full text-white transition-colors',
                recording ? 'animate-pulse bg-[#EF4444]' : 'bg-[#22C3BE]',
              )}
            >
              <Mic className="size-[22px]" strokeWidth={2.2} />
            </button>
          </div>
          {reflection && (
            <p className="mt-[8px] flex items-center gap-[6px] text-[12px] text-[#047857]">
              <Check className="size-[13px]" strokeWidth={3} /> Sera gardée dans ton journal
            </p>
          )}
        </section>
      </StepBody>

      {bookOpen && (
        <Sheet title={`RDV The Book · page ${extra.bookPage}`} dark={dark} onClose={() => setBookOpen(false)}>
          <div className={cn('rounded-[14px] border px-[16px] py-[14px]', dark ? 'border-[#2A354B] bg-[#0A1120]' : 'border-[#EDE6D6] bg-[#FFFCF5]')}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A35400]">{med.longDate}</p>
            <p className={cn('mt-[4px] text-[18px] font-bold', ink)} style={SERIF}>
              {med.title}
            </p>
            <p className={cn('text-[12.5px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>{med.passage}</p>
            <ol className="mt-[10px] space-y-[10px]">
              {extra.bookQuestions.map((q, i) => (
                <li key={q}>
                  <p className={cn('text-[13.5px] font-semibold', ink)}>
                    {i + 1}. {q}
                  </p>
                  <div className={cn('mt-[8px] space-y-[10px]', dark ? 'border-[#2A354B]' : 'border-[#E7DFCB]')}>
                    <div className="h-px bg-current opacity-15" />
                    <div className="h-px bg-current opacity-15" />
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className={cn('mt-[10px] text-[12px] leading-[17px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>
            Tu as le livre papier ? Ouvre-le à la page {extra.bookPage} et écris tes réponses directement dedans.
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
  onDone,
  onToast,
}: {
  med: Meditation
  extra: ReturnType<typeof stepContent>
  dark: boolean
  onDone: () => void
  onToast: (m: string) => void
}) {
  const [accepted, setAccepted] = useState(false)
  const [reminder, setReminder] = useState(true)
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
          <p className={cn('text-[14.5px] font-bold leading-[19px]', ink)}>Me le rappeler à 14h00</p>
          <p className={cn('text-[12.5px] leading-[17px]', dark ? 'text-[#AAB4C8]' : 'text-[#616F88]')}>
            {reminder ? 'Notification push activée' : 'Pas de rappel'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={reminder}
          aria-label="Rappel du défi à 14h00"
          onClick={() => setReminder((r) => !r)}
          className={cn('relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors', reminder ? 'bg-[#19C88B]' : dark ? 'bg-[#2A354B]' : 'bg-[#D7DDE5]')}
        >
          <span
            className="absolute top-[2px] size-[27px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] transition-[left]"
            style={{ left: reminder ? 22 : 2 }}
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
/* Fin                                                                 */
/* ------------------------------------------------------------------ */

function EndScreen({ med, streak, onDone }: { med: Meditation; streak: number; onDone: () => void }) {
  const [copied, setCopied] = useState(false)
  const shareText = encodeURIComponent(`« ${med.keyVerse.text} » ${med.keyVerse.ref} — médité avec RDV The App`)
  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-[#0B1630] px-[20px] pb-[40px] pt-[70px] text-white animate-in fade-in duration-200">
      <div className="flex flex-1 flex-col items-center text-center">
        <span className="grid size-[64px] place-items-center rounded-full bg-[#12C981]">
          <Check className="size-[32px]" strokeWidth={3} />
        </span>
        <h2 className="mt-[18px] text-[28px] font-bold tracking-[-0.02em]">Bravo, c’est fait !</h2>
        <p className="mt-[6px] text-[15px] text-white/75">
          {med.id === 'today' ? `🔥 ${streak} jours d’affilée · comme 14 850 jeunes ce matin` : `${med.longDate} · rendez-vous rattrapé`}
        </p>

        <figure className="mt-[26px] w-full rounded-[22px] bg-gradient-to-br from-[#3A82F4] via-[#2C6BE0] to-[#1E57BE] p-[22px] text-left">
          <blockquote className="text-[19px] italic leading-[27px]" style={SERIF}>
            « {med.keyVerse.text} »
          </blockquote>
          <figcaption className="mt-[12px] text-[13px] font-semibold text-white/80">{med.keyVerse.ref}</figcaption>
        </figure>

        <a
          href={`https://wa.me/?text=${shareText}`}
          target="_blank"
          rel="noreferrer"
          className="mt-[18px] flex h-[48px] w-full items-center justify-center gap-[8px] rounded-full bg-[#128C7E] text-[15px] font-semibold"
        >
          <Share2 className="size-[18px]" /> Partager sur WhatsApp
        </a>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(decodeURIComponent(shareText))
            setCopied(true)
          }}
          className="mt-[10px] flex h-[44px] w-full items-center justify-center gap-[8px] rounded-full bg-white/10 text-[14px] font-medium"
        >
          {copied ? <Check className="size-[16px]" /> : <Copy className="size-[16px]" />}
          {copied ? 'Copié' : 'Copier le verset'}
        </button>
      </div>
      <button type="button" onClick={onDone} className="h-[48px] w-full rounded-full bg-white text-[15px] font-semibold text-[#0B1630]">
        Retour à l’accueil
      </button>
    </div>
  )
}

/* Trois feuilles : l'emblème du parcours (pause, défi, logo). */
function Leaves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 3.5c2.3 2.5 3.4 5.2 3.4 7.9S14.3 16.9 12 19c-2.3-2.1-3.4-4.9-3.4-7.6S9.7 6 12 3.5Z" />
      <path d="M2.8 9.2c3.2.1 5.8 1.4 7.6 3.6 1.2 1.6 1.7 3.7 1.4 5.9-2.6-.2-4.9-1.4-6.6-3.5-1.5-1.8-2.3-3.8-2.4-6Z" opacity=".85" />
      <path d="M21.2 9.2c-3.2.1-5.8 1.4-7.6 3.6-1.2 1.6-1.7 3.7-1.4 5.9 2.6-.2 4.9-1.4 6.6-3.5 1.5-1.8 2.3-3.8 2.4-6Z" opacity=".85" />
    </svg>
  )
}
