'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import {
  Archive,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Flame,
  Hand,
  Headphones,
  LayoutDashboard,
  MessageCircle,
  Music,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Search,
  Send,
  Settings,
  Share2,
  Smartphone,
  Sparkles,
  Sun,
  Users,
  WifiOff,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  ARCHIVES,
  DEMO_ORDER,
  PAST_HIGHLIGHTS,
  PAST_REFLECTIONS,
  SCREEN_NOTES,
  TODAY,
  VISION_COUNTRIES,
  type ScreenId,
} from '@/lib/app-demo'

/* ------------------------------------------------------------------ */
/*  Types & constantes                                                 */
/* ------------------------------------------------------------------ */

type Tab = 'today' | 'archives' | 'journal' | 'settings'
type FlowStep = 'pause' | 'bible' | 'medite' | 'vis' | 'fin'

const TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: 'today', label: 'Aujourd’hui', icon: Sun },
  { id: 'archives', label: 'Archives', icon: Archive },
  { id: 'journal', label: 'Journal', icon: NotebookPen },
  { id: 'settings', label: 'Réglages', icon: Settings },
]

/** Une couleur par étape, identique à celle de l'éditeur de la plateforme. */
const STEPS: Record<
  Exclude<FlowStep, 'fin'>,
  { n: number; name: string; color: string; tint: string; icon: LucideIcon; minutes: number }
> = {
  pause: { n: 1, name: 'Fais une pause', color: '#0B918D', tint: '#E7FAFA', icon: Hand, minutes: 2 },
  bible: { n: 2, name: 'Lis la Bible', color: '#2F66DB', tint: '#ECF1FE', icon: BookOpen, minutes: 3 },
  medite: { n: 3, name: 'Médite', color: '#082253', tint: '#EDF1F8', icon: Compass, minutes: 4 },
  vis: { n: 4, name: 'Vis-le', color: '#047857', tint: '#E6F6EF', icon: Send, minutes: 1 },
}

const STEP_ORDER: Exclude<FlowStep, 'fin'>[] = ['pause', 'bible', 'medite', 'vis']

const TEXT_SIZES = [15, 17, 20] as const

type SettingsState = {
  dailyReminder: boolean
  reminderTime: string
  challengeReminder: boolean
  wifiOnlyAudio: boolean
  dataSaver: boolean
  country: string
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ApplicationPrototype() {
  const [tab, setTab] = useState<Tab>('today')
  const [flow, setFlow] = useState<FlowStep | null>(null)

  const [completed, setCompleted] = useState(false)
  const [textSize, setTextSize] = useState<0 | 1 | 2>(1)
  const [highlights, setHighlights] = useState<number[]>([])
  const [reflection, setReflection] = useState('')
  const [challengeAccepted, setChallengeAccepted] = useState(false)
  const [reminder, setReminder] = useState<string | null>(null)
  const [settings, setSettings] = useState<SettingsState>({
    dailyReminder: true,
    reminderTime: '06:30',
    challengeReminder: true,
    wifiOnlyAudio: true,
    dataSaver: true,
    country: 'Bénin',
  })
  const [toast, setToast] = useState<string | null>(null)

  const screen: ScreenId = flow ?? tab
  const streak = TODAY.baseStreak + (completed ? 1 : 0)

  // Lien direct vers un écran : /application?ecran=bible
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('ecran') as ScreenId | null
    if (id && id in SCREEN_NOTES) go(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  function go(id: ScreenId) {
    if (id === 'today' || id === 'archives' || id === 'journal' || id === 'settings') {
      setFlow(null)
      setTab(id)
    } else {
      if (id === 'fin') setCompleted(true)
      setFlow(id)
    }
  }

  function toggleHighlight(n: number) {
    setHighlights((prev) => (prev.includes(n) ? prev.filter((v) => v !== n) : [...prev, n].sort((a, b) => a - b)))
  }

  function finishFlow() {
    setCompleted(true)
    setFlow('fin')
  }

  return (
    <div className="landing prototype-stage min-h-dvh">
      <div className="lg:mx-auto lg:flex lg:min-h-dvh lg:max-w-[1180px] lg:items-center lg:justify-center lg:gap-14 lg:px-8 lg:py-10">
        {/* ---------------- Téléphone ---------------- */}
        <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#F2F3F7] text-[var(--ink)] lg:h-[812px] lg:w-[390px] lg:shrink-0 lg:rounded-[54px] lg:border-[11px] lg:border-[#16181E] lg:shadow-[0_50px_100px_-30px_rgba(11,22,48,0.45)]">
          <StatusBar dark={flow === 'fin'} />

          {toast && (
            <div
              role="status"
              className="absolute inset-x-4 top-4 z-50 flex items-center gap-2.5 rounded-2xl bg-[var(--ink)] px-4 py-3 text-[14px] font-medium text-white shadow-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 lg:top-12"
            >
              <Check className="size-4 shrink-0 text-[#4ADE80]" strokeWidth={2.5} aria-hidden />
              <span>{toast}</span>
            </div>
          )}

          {flow ? (
            <FlowShell
              key={flow}
              step={flow}
              onBack={() => {
                if (flow === 'fin') return go('today')
                const i = STEP_ORDER.indexOf(flow)
                if (i <= 0) setFlow(null)
                else setFlow(STEP_ORDER[i - 1])
              }}
              onClose={() => setFlow(null)}
              onNext={() => {
                if (flow === 'vis') return finishFlow()
                if (flow === 'fin') return go('today')
                setFlow(STEP_ORDER[STEP_ORDER.indexOf(flow) + 1])
              }}
            >
              {flow === 'pause' && <PauseScreen />}
              {flow === 'bible' && (
                <BibleScreen
                  textSize={textSize}
                  onTextSize={setTextSize}
                  highlights={highlights}
                  onToggle={toggleHighlight}
                  onAudio={() => setToast('Lecture audio du passage lancée')}
                />
              )}
              {flow === 'medite' && (
                <MediteScreen reflection={reflection} onReflection={setReflection} />
              )}
              {flow === 'vis' && (
                <VisScreen
                  accepted={challengeAccepted}
                  onAccept={() => setChallengeAccepted((v) => !v)}
                  reminder={reminder}
                  onReminder={(r) => {
                    setReminder(r)
                    setToast(r ? `Rappel du défi programmé à ${r}` : 'Pas de rappel pour ce défi')
                  }}
                />
              )}
              {flow === 'fin' && (
                <FinScreen
                  streak={streak}
                  verse={TODAY.verses[4]}
                  onToast={setToast}
                />
              )}
            </FlowShell>
          ) : (
            <>
              <div key={tab} className="min-h-0 flex-1 overflow-y-auto pb-28">
                {tab === 'today' && (
                  <TodayScreen
                    completed={completed}
                    streak={streak}
                    onStart={() => setFlow('pause')}
                  />
                )}
                {tab === 'archives' && (
                  <ArchivesScreen
                    onOpen={(title) => {
                      setToast(`« ${title} » ouverte`)
                      setFlow('pause')
                    }}
                  />
                )}
                {tab === 'journal' && (
                  <JournalScreen streak={streak} reflection={reflection} highlights={highlights} />
                )}
                {tab === 'settings' && (
                  <SettingsScreen
                    settings={settings}
                    onChange={(patch) => setSettings((s) => ({ ...s, ...patch }))}
                    textSize={textSize}
                    onTextSize={setTextSize}
                  />
                )}
              </div>
              <TabBar tab={tab} onChange={(t) => setTab(t)} />
            </>
          )}
        </div>

        {/* ---------------- Panneau présentateur (grand écran) ---------------- */}
        <PresenterPanel screen={screen} onJump={go} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Chrome du téléphone                                                */
/* ------------------------------------------------------------------ */

function StatusBar({ dark }: { dark: boolean }) {
  return (
    <div
      className={cn(
        'relative hidden h-11 shrink-0 items-center justify-between px-7 text-[14px] font-semibold lg:flex',
        dark ? 'bg-[#0B1630] text-white' : 'bg-[#F2F3F7] text-[var(--ink)]',
      )}
      aria-hidden
    >
      <span>07:30</span>
      <span className="absolute left-1/2 top-3 size-3 -translate-x-1/2 rounded-full bg-[#16181E]" />
      <span className="flex items-center gap-1.5">
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-[3px] rounded-[1px] bg-current" style={{ height: h }} />
          ))}
        </span>
        <span className="ml-1 h-[11px] w-[22px] rounded-[3px] border border-current p-[1.5px]">
          <span className="block h-full w-[70%] rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  )
}

function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav
      aria-label="Navigation principale"
      className="absolute inset-x-0 bottom-0 z-30 border-t border-[var(--hairline)] bg-white/85 pb-[max(env(safe-area-inset-bottom),8px)] backdrop-blur-xl lg:pb-5"
    >
      <ul className="grid grid-cols-4">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex h-14 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors active:scale-95',
                  active ? 'text-[#2F66DB]' : 'text-[var(--ink-3)]',
                )}
              >
                <Icon className="size-[22px]" strokeWidth={active ? 2.3 : 1.9} aria-hidden />
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/*  Accueil du jour                                                    */
/* ------------------------------------------------------------------ */

function TodayScreen({
  completed,
  streak,
  onStart,
}: {
  completed: boolean
  streak: number
  onStart: () => void
}) {
  return (
    <div className="px-5 pt-5 lg:pt-3">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wide text-[var(--ink-3)]">
            {TODAY.dateLabel}
          </p>
          <h1 className="mt-0.5 text-[32px] font-bold leading-tight tracking-[-0.02em]">Aujourd’hui</h1>
        </div>
        <span
          className="mb-1.5 flex items-center gap-1.5 rounded-full bg-[#FFF4E5] px-3 py-1.5 text-[13px] font-semibold text-[#A35400]"
          aria-label={`${streak} jours d’affilée`}
        >
          <Flame className="size-4 fill-[#FF9F0A] text-[#FF9F0A]" aria-hidden />
          {streak} jours
        </span>
      </header>

      {/* Carte du jour */}
      <article className="mt-5 overflow-hidden rounded-[26px] bg-white shadow-[0_12px_32px_-14px_rgba(11,22,48,0.25)]">
        <div className="relative h-[210px]">
          <Image src={TODAY.image} alt="" fill sizes="390px" preload className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            <WifiOff className="size-3" aria-hidden />
            Disponible hors ligne
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-white/75">
              Jour {TODAY.dayOfYear} · {TODAY.reference}
            </p>
            <h2 className="mt-1 text-[26px] font-bold leading-tight tracking-[-0.02em]">{TODAY.title}</h2>
          </div>
        </div>
        <div className="p-5">
          <p className="text-[16px] leading-relaxed text-[var(--ink-2)]">{TODAY.teaser}</p>

          {completed ? (
            <div className="mt-5 space-y-2.5">
              <p className="flex items-center gap-2 rounded-2xl bg-[#E6F6EF] px-4 py-3 text-[14px] font-semibold text-[#047857]">
                <Check className="size-4" strokeWidth={3} aria-hidden />
                Rendez-vous accompli aujourd’hui
              </p>
              <button
                type="button"
                onClick={onStart}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--hairline)] text-[16px] font-semibold text-[var(--ink)] transition active:scale-[0.98] active:bg-[var(--paper)]"
              >
                <RotateCcw className="size-4" aria-hidden />
                Relire ma méditation
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onStart}
              className="mt-5 flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#2F66DB] text-[17px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(47,102,219,0.8)] transition active:scale-[0.98] active:bg-[#2858BF]"
            >
              <Play className="size-4 fill-white" aria-hidden />
              Commencer
            </button>
          )}
        </div>
      </article>

      {/* Communauté silencieuse */}
      <p className="mt-4 flex items-center justify-center gap-2 text-[14px] text-[var(--ink-2)]">
        <Users className="size-4 shrink-0 text-[#2F66DB]" aria-hidden />
        <span>
          Tu médites avec <strong className="font-semibold text-[var(--ink)]">{TODAY.youthToday} jeunes</strong> aujourd’hui
        </span>
      </p>

      {/* Le chemin du jour */}
      <section aria-labelledby="chemin" className="mt-7">
        <div className="flex items-baseline justify-between">
          <h3 id="chemin" className="text-[20px] font-bold tracking-[-0.01em]">
            Ton chemin du jour
          </h3>
          <span className="text-[13px] text-[var(--ink-3)]">≈ 10 min</span>
        </div>
        <ol className="mt-3 overflow-hidden rounded-[22px] bg-white">
          {STEP_ORDER.map((id, i) => {
            const s = STEPS[id]
            const Icon = s.icon
            return (
              <li
                key={id}
                className={cn('flex items-center gap-3.5 px-4 py-3.5', i > 0 && 'border-t border-[var(--hairline)]')}
              >
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-xl"
                  style={{ background: s.tint, color: s.color }}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] font-semibold">{s.name}</p>
                  <p className="text-[13px] text-[var(--ink-3)]">{s.minutes} min</p>
                </div>
                {completed && <Check className="size-5 text-[#047857]" strokeWidth={2.5} aria-label="Fait" />}
              </li>
            )
          })}
        </ol>
      </section>

      {/* Communauté — vague ultérieure */}
      <section className="mt-5 rounded-[22px] border border-dashed border-[#C5D6FB] bg-[#F5F8FF] p-4">
        <p className="flex items-center gap-2 text-[14px] font-semibold text-[#2F66DB]">
          <Sparkles className="size-4" aria-hidden />
          Bientôt : la communauté
        </p>
        <p className="mt-1 text-[14px] leading-relaxed text-[var(--ink-2)]">
          Partager une réflexion, déposer un sujet de prière et prier pour les autres jeunes des 14 pays.
        </p>
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Parcours en 4 étapes                                               */
/* ------------------------------------------------------------------ */

function FlowShell({
  step,
  onBack,
  onClose,
  onNext,
  children,
}: {
  step: FlowStep
  onBack: () => void
  onClose: () => void
  onNext: () => void
  children: React.ReactNode
}) {
  const isFin = step === 'fin'
  const meta = isFin ? null : STEPS[step]
  const current = isFin ? 5 : meta!.n

  const nextLabel: Record<FlowStep, string> = {
    pause: 'Je suis prêt à lire',
    bible: 'J’ai lu, je médite',
    medite: 'Continuer vers Vis-le',
    vis: 'Terminer mon rendez-vous',
    fin: 'Retour à l’accueil',
  }

  return (
    <div className={cn('flex min-h-0 flex-1 flex-col', isFin ? 'bg-[#0B1630] text-white' : 'bg-[#F2F3F7]')}>
      {/* En-tête : où suis-je, comment sortir */}
      <header className="shrink-0 px-4 pb-3 pt-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Étape précédente"
            className={cn(
              'grid size-11 place-items-center rounded-full transition active:scale-95',
              isFin ? 'text-white/80 active:bg-white/10' : 'text-[var(--ink-2)] active:bg-[var(--ink)]/5',
            )}
          >
            <ChevronLeft className="size-6" aria-hidden />
          </button>
          <p className={cn('text-[14px] font-semibold', isFin ? 'text-white/80' : 'text-[var(--ink-2)]')}>
            {isFin ? 'Rendez-vous accompli' : `Étape ${meta!.n} sur 4`}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Quitter la méditation"
            className={cn(
              'grid size-11 place-items-center rounded-full transition active:scale-95',
              isFin ? 'text-white/80 active:bg-white/10' : 'text-[var(--ink-2)] active:bg-[var(--ink)]/5',
            )}
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1.5 px-1" aria-hidden>
          {STEP_ORDER.map((id) => (
            <span
              key={id}
              className="h-1 rounded-full transition-colors duration-300"
              style={{
                background:
                  STEPS[id].n <= current
                    ? isFin
                      ? '#4ADE80'
                      : STEPS[id].color
                    : isFin
                      ? 'rgba(255,255,255,0.15)'
                      : 'rgba(11,22,48,0.08)',
              }}
            />
          ))}
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-3 motion-safe:duration-300">
        {meta && (
          <div className="mb-4 mt-2 flex items-center gap-2.5">
            <span
              className="grid size-9 place-items-center rounded-xl"
              style={{ background: meta.tint, color: meta.color }}
            >
              <meta.icon className="size-[18px]" aria-hidden />
            </span>
            <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em]">{meta.name}</h1>
          </div>
        )}
        {children}
      </div>

      <footer
        className={cn(
          'shrink-0 border-t px-5 pb-[max(env(safe-area-inset-bottom),14px)] pt-3 lg:pb-6',
          isFin ? 'border-white/10 bg-[#0B1630]' : 'border-[var(--hairline)] bg-white/90 backdrop-blur-xl',
        )}
      >
        <button
          type="button"
          onClick={onNext}
          className={cn(
            'flex h-[52px] w-full items-center justify-center gap-2 rounded-full text-[17px] font-semibold transition active:scale-[0.98]',
            isFin ? 'bg-white text-[#0B1630]' : 'text-white',
          )}
          style={isFin ? undefined : { background: meta!.color }}
        >
          {nextLabel[step]}
          {!isFin && <ChevronRight className="size-5" aria-hidden />}
        </button>
      </footer>
    </div>
  )
}

function PauseScreen() {
  const [seconds, setSeconds] = useState(60)
  const [running, setRunning] = useState(false)
  const [songOn, setSongOn] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((s) => (s <= 1 ? 0 : s - 1)), 1000)
    return () => clearInterval(id)
  }, [running])

  useEffect(() => {
    if (seconds === 0) setRunning(false)
  }, [seconds])

  const progress = 1 - seconds / 60
  const r = 54
  const c = 2 * Math.PI * r
  const label = `0:${String(seconds).padStart(2, '0')}`

  return (
    <div className="space-y-5">
      <p className="text-[17px] leading-relaxed text-[var(--ink-2)]">{TODAY.pause.intro}</p>

      {/* Silence guidé */}
      <section className="flex flex-col items-center rounded-[26px] bg-[#E7FAFA] px-5 py-6">
        <div className="relative size-[132px]">
          <svg viewBox="0 0 132 132" className="size-full -rotate-90" aria-hidden>
            <circle cx="66" cy="66" r={r} fill="none" stroke="rgba(11,145,141,0.15)" strokeWidth="8" />
            <circle
              cx="66"
              cy="66"
              r={r}
              fill="none"
              stroke="#0B918D"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - progress)}
              className="transition-[stroke-dashoffset] duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <span className="text-[30px] font-bold tabular-nums tracking-tight text-[#0A6E6B]" aria-live="polite">
              {seconds === 0 ? 'Amen' : label}
            </span>
          </div>
        </div>
        <p className="mt-3 text-[15px] font-semibold text-[#0A6E6B]">
          {seconds === 0 ? 'Ton cœur est prêt.' : 'Une minute de silence'}
        </p>
        <button
          type="button"
          onClick={() => {
            if (seconds === 0) {
              setSeconds(60)
              setRunning(true)
            } else setRunning((v) => !v)
          }}
          className="mt-4 flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-[#0A6E6B] shadow-xs transition active:scale-95"
        >
          {running ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          {running ? 'Pause' : seconds === 0 ? 'Recommencer' : seconds < 60 ? 'Reprendre' : 'Commencer le silence'}
        </button>
      </section>

      {/* Chant facultatif */}
      <button
        type="button"
        onClick={() => setSongOn((v) => !v)}
        aria-pressed={songOn}
        className="flex w-full items-center gap-3.5 rounded-[22px] bg-white p-4 text-left transition active:scale-[0.99]"
      >
        <span
          className={cn(
            'grid size-11 shrink-0 place-items-center rounded-full transition-colors',
            songOn ? 'bg-[#0B918D] text-white' : 'bg-[#E7FAFA] text-[#0B918D]',
          )}
        >
          {songOn ? <Pause className="size-4" aria-hidden /> : <Music className="size-4" aria-hidden />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold">{TODAY.pause.song.title}</span>
          <span className="block text-[13px] text-[var(--ink-3)]">
            {songOn ? 'En lecture…' : `Facultatif · ${TODAY.pause.song.duration} · ${TODAY.pause.song.size}`}
          </span>
        </span>
        {songOn && (
          <span className="flex h-5 items-end gap-[3px]" aria-hidden>
            {[0, 0.2, 0.4, 0.1].map((d) => (
              <span key={d} className="eq-bar h-full w-[3px] rounded-full bg-[#0B918D]" style={{ animationDelay: `${d}s` }} />
            ))}
          </span>
        )}
      </button>

      {/* Prière d'ouverture */}
      <section className="rounded-[22px] bg-white p-5">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">Prière pour commencer</p>
        <p className="mt-2 font-serif text-[19px] italic leading-relaxed">« {TODAY.pause.prayer} »</p>
      </section>
    </div>
  )
}

function BibleScreen({
  textSize,
  onTextSize,
  highlights,
  onToggle,
  onAudio,
}: {
  textSize: 0 | 1 | 2
  onTextSize: (v: 0 | 1 | 2) => void
  highlights: number[]
  onToggle: (n: number) => void
  onAudio: () => void
}) {
  const [contextOpen, setContextOpen] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold text-[#2F66DB]">
          {TODAY.reference} <span className="font-normal text-[var(--ink-3)]">· {TODAY.version}</span>
        </p>
        <TextSizeControl value={textSize} onChange={onTextSize} />
      </div>

      {/* Contexte en 15 s */}
      <div className="rounded-[20px] bg-[#ECF1FE]">
        <button
          type="button"
          onClick={() => setContextOpen((v) => !v)}
          aria-expanded={contextOpen}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left"
        >
          <span className="flex items-center gap-2 text-[15px] font-semibold text-[#2F66DB]">
            <Sparkles className="size-4" aria-hidden />
            Le contexte en 15 secondes
          </span>
          <ChevronDown
            className={cn('size-5 text-[#2F66DB] transition-transform', contextOpen && 'rotate-180')}
            aria-hidden
          />
        </button>
        {contextOpen && (
          <p className="px-4 pb-4 text-[15px] leading-relaxed text-[var(--ink-2)]">{TODAY.context}</p>
        )}
      </div>

      <button
        type="button"
        onClick={onAudio}
        className="flex h-11 items-center gap-2 rounded-full border border-[var(--hairline)] bg-white px-4 text-[14px] font-semibold text-[var(--ink-2)] transition active:scale-95"
      >
        <Headphones className="size-4 text-[#2F66DB]" aria-hidden />
        Écouter le passage · 2 min
      </button>

      {/* Passage */}
      <div className="rounded-[22px] bg-white p-3">
        {TODAY.verses.map((v) => {
          const on = highlights.includes(v.n)
          return (
            <button
              key={v.n}
              type="button"
              onClick={() => onToggle(v.n)}
              aria-pressed={on}
              className={cn(
                'block w-full rounded-xl px-2.5 py-2 text-left leading-[1.65] transition-colors',
                on ? 'bg-[#FFF1BF]' : 'active:bg-[var(--ink)]/[0.04]',
              )}
              style={{ fontSize: TEXT_SIZES[textSize] }}
            >
              <sup className="mr-1 text-[0.65em] font-bold text-[#2F66DB]">{v.n}</sup>
              {v.text}
            </button>
          )
        })}
      </div>
      <p className="text-center text-[13px] text-[var(--ink-3)]">
        Touche un verset pour le surligner. Il sera gardé dans ton journal.
      </p>
    </div>
  )
}

function TextSizeControl({ value, onChange }: { value: 0 | 1 | 2; onChange: (v: 0 | 1 | 2) => void }) {
  return (
    <div className="flex rounded-full bg-[var(--ink)]/[0.05] p-0.5" role="radiogroup" aria-label="Taille du texte">
      {([0, 1, 2] as const).map((s) => (
        <button
          key={s}
          type="button"
          role="radio"
          aria-checked={value === s}
          aria-label={['Petit', 'Moyen', 'Grand'][s]}
          onClick={() => onChange(s)}
          className={cn(
            'grid h-9 w-10 place-items-center rounded-full font-semibold transition',
            value === s ? 'bg-white text-[var(--ink)] shadow-xs' : 'text-[var(--ink-3)]',
          )}
          style={{ fontSize: [13, 16, 19][s] }}
        >
          A
        </button>
      ))}
    </div>
  )
}

function MediteScreen({
  reflection,
  onReflection,
}: {
  reflection: string
  onReflection: (v: string) => void
}) {
  const [saved, setSaved] = useState(false)
  const [commentOpen, setCommentOpen] = useState(false)

  useEffect(() => {
    if (!reflection.trim()) {
      setSaved(false)
      return
    }
    setSaved(false)
    const id = setTimeout(() => setSaved(true), 700)
    return () => clearTimeout(id)
  }, [reflection])

  return (
    <div className="space-y-5">
      {/* Questions */}
      <section className="space-y-2.5">
        {TODAY.questions.map((q, i) => (
          <div key={i} className="flex gap-3 rounded-[20px] bg-white p-4">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#EDF1F8] text-[13px] font-bold text-[#082253]">
              {i + 1}
            </span>
            <p className="text-[16px] font-medium leading-relaxed">{q}</p>
          </div>
        ))}
      </section>

      {/* Réponse personnelle */}
      <section>
        <label htmlFor="reflexion" className="text-[15px] font-semibold">
          Ta réflexion
        </label>
        <textarea
          id="reflexion"
          rows={4}
          value={reflection}
          onChange={(e) => onReflection(e.target.value)}
          placeholder="Écris ce que tu ressens, même en deux lignes…"
          className="mt-2 w-full resize-none rounded-[20px] border border-[var(--hairline)] bg-white p-4 text-[16px] leading-relaxed outline-none transition placeholder:text-[var(--ink-3)] focus:border-[#082253]/40 focus:ring-4 focus:ring-[#082253]/5"
        />
        <p className="mt-1.5 flex h-5 items-center gap-1.5 text-[13px] text-[var(--ink-3)]" aria-live="polite">
          {saved ? (
            <>
              <Check className="size-3.5 text-[#047857]" strokeWidth={3} aria-hidden />
              Enregistré dans ton journal, sur ton téléphone
            </>
          ) : (
            'Visible par toi seul.'
          )}
        </p>
      </section>

      {/* Commentaire du jour */}
      <section className="overflow-hidden rounded-[24px] bg-[#082253] text-white">
        <div className="p-5">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-white/60">Le commentaire du jour</p>
          {commentOpen ? (
            <div className="mt-2 space-y-3">
              {TODAY.commentary.full.map((p, i) => (
                <p key={i} className="text-[16px] leading-relaxed text-white/90">
                  {p}
                </p>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-[17px] leading-relaxed text-white/90">{TODAY.commentary.excerpt}</p>
          )}
          <button
            type="button"
            onClick={() => setCommentOpen((v) => !v)}
            aria-expanded={commentOpen}
            className="mt-3 flex h-10 items-center gap-1.5 text-[15px] font-semibold text-[#9DBBFF]"
          >
            {commentOpen ? 'Réduire' : 'Lire tout le commentaire'}
            <ChevronDown className={cn('size-4 transition-transform', commentOpen && 'rotate-180')} aria-hidden />
          </button>
        </div>
        <div className="flex items-center gap-3 border-t border-white/10 bg-white/[0.06] px-5 py-3.5">
          <BookOpen className="size-5 shrink-0 text-[#9DBBFF]" aria-hidden />
          <p className="text-[14px] leading-snug text-white/80">
            Pour aller plus loin, ouvre ton <strong className="text-white">RDV The Book</strong> à la page{' '}
            {TODAY.commentary.bookPage}.
          </p>
        </div>
      </section>
    </div>
  )
}

function VisScreen({
  accepted,
  onAccept,
  reminder,
  onReminder,
}: {
  accepted: boolean
  onAccept: () => void
  reminder: string | null
  onReminder: (r: string | null) => void
}) {
  const options = ['12:00', '14:00', '17:00']

  return (
    <div className="space-y-5">
      <section className="rounded-[24px] bg-[#E6F6EF] p-5">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#047857]">Ton défi du jour</p>
        <p className="mt-2 text-[18px] font-medium leading-relaxed">{TODAY.challenge}</p>
        <button
          type="button"
          onClick={onAccept}
          aria-pressed={accepted}
          className={cn(
            'mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full text-[16px] font-semibold transition active:scale-[0.98]',
            accepted ? 'bg-[#047857] text-white' : 'bg-white text-[#047857]',
          )}
        >
          {accepted && <Check className="size-4" strokeWidth={3} aria-hidden />}
          {accepted ? 'Défi accepté' : 'Je relève le défi'}
        </button>
      </section>

      {accepted && (
        <section className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1">
          <p className="flex items-center gap-2 text-[15px] font-semibold">
            <Bell className="size-4 text-[#047857]" aria-hidden />
            Me le rappeler à
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Heure du rappel">
            {options.map((o) => (
              <button
                key={o}
                type="button"
                role="radio"
                aria-checked={reminder === o}
                onClick={() => onReminder(o)}
                className={cn(
                  'h-11 rounded-full px-5 text-[15px] font-semibold tabular-nums transition active:scale-95',
                  reminder === o ? 'bg-[var(--ink)] text-white' : 'bg-white text-[var(--ink-2)]',
                )}
              >
                {o}
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={reminder === null}
              onClick={() => onReminder(null)}
              className={cn(
                'h-11 rounded-full px-5 text-[15px] font-semibold transition active:scale-95',
                reminder === null ? 'bg-[var(--ink)] text-white' : 'bg-white text-[var(--ink-2)]',
              )}
            >
              Pas de rappel
            </button>
          </div>
        </section>
      )}

      <section className="rounded-[22px] bg-white p-5">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">Prions ensemble</p>
        <p className="mt-2 font-serif text-[19px] italic leading-relaxed">« {TODAY.finalPrayer} »</p>
      </section>
    </div>
  )
}

function FinScreen({
  streak,
  verse,
  onToast,
}: {
  streak: number
  verse: { n: number; text: string }
  onToast: (m: string) => void
}) {
  const ref = `Jean 15.${verse.n}`
  const shareText = `« ${verse.text} » (${ref})\n\nMa méditation du jour avec RDV The App.`

  async function shareImage() {
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: 'RDV The App', text: shareText })
        return
      }
    } catch {
      return
    }
    onToast('Image-verset enregistrée dans ta galerie')
  }

  async function copyVerse() {
    try {
      await navigator.clipboard.writeText(shareText)
      onToast('Verset copié')
    } catch {
      onToast('Verset copié')
    }
  }

  return (
    <div className="space-y-6 pt-2 text-center">
      <div className="flex flex-col items-center">
        <span className="grid size-16 place-items-center rounded-full bg-[#4ADE80]/15 motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-500">
          <Check className="size-8 text-[#4ADE80]" strokeWidth={3} aria-hidden />
        </span>
        <h1 className="mt-4 text-[28px] font-bold tracking-[-0.02em]">Bravo, c’est fait !</h1>
        <p className="mt-2 flex items-center gap-1.5 text-[16px] text-white/75">
          <Flame className="size-4 fill-[#FF9F0A] text-[#FF9F0A]" aria-hidden />
          <span>
            <strong className="font-semibold text-white">{streak} jours</strong> d’affilée
          </span>
        </p>
        <p className="mt-1 text-[14px] text-white/55">
          Comme {TODAY.youthToday} jeunes dans 14 pays aujourd’hui
        </p>
      </div>

      {/* Image-verset partageable */}
      <figure className="relative mx-auto aspect-square w-full max-w-[290px] overflow-hidden rounded-[26px] bg-gradient-to-br from-[#2F66DB] via-[#1E3F9A] to-[#082253] p-6 text-left shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]">
        <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-[#10CFC9]/30 blur-2xl" aria-hidden />
        <blockquote className="relative font-serif text-[19px] italic leading-snug text-white">
          « {verse.text} »
        </blockquote>
        <figcaption className="absolute inset-x-6 bottom-5 flex items-center justify-between text-[12px] font-semibold text-white/75">
          <span>{ref}</span>
          <span className="flex items-center gap-1.5">
            <span className="grid size-5 place-items-center rounded-md bg-white text-[10px] font-bold text-[#082253]">R</span>
            RDV The App
          </span>
        </figcaption>
      </figure>

      <div className="space-y-2.5 text-left">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#128C7E] text-[17px] font-semibold text-white transition active:scale-[0.98]"
        >
          <MessageCircle className="size-5" aria-hidden />
          Partager sur WhatsApp
        </a>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={shareImage}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 text-[15px] font-semibold text-white transition active:scale-[0.98]"
          >
            <Share2 className="size-4" aria-hidden />
            Autres apps
          </button>
          <button
            type="button"
            onClick={copyVerse}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 text-[15px] font-semibold text-white transition active:scale-[0.98]"
          >
            <Copy className="size-4" aria-hidden />
            Copier
          </button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Archives                                                           */
/* ------------------------------------------------------------------ */

function ArchivesScreen({ onOpen }: { onOpen: (title: string) => void }) {
  const [query, setQuery] = useState('')
  const [onlyMissed, setOnlyMissed] = useState(false)

  const q = query.trim().toLowerCase()
  const items = ARCHIVES.filter(
    (a) =>
      (!onlyMissed || a.status === 'missed') &&
      (!q || a.title.toLowerCase().includes(q) || a.reference.toLowerCase().includes(q)),
  )
  const missedCount = ARCHIVES.filter((a) => a.status === 'missed').length

  return (
    <div className="px-5 pt-5 lg:pt-3">
      <h1 className="text-[32px] font-bold tracking-[-0.02em]">Archives</h1>

      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-3)]" aria-hidden />
        <label htmlFor="archives-search" className="sr-only">
          Rechercher une méditation
        </label>
        <input
          id="archives-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Titre ou passage (ex. Josué)"
          className="h-11 w-full rounded-2xl bg-[var(--ink)]/[0.05] pl-10 pr-4 text-[16px] outline-none placeholder:text-[var(--ink-3)] focus:bg-white focus:ring-2 focus:ring-[#2F66DB]/30"
        />
      </div>

      <div className="mt-3 flex gap-2" role="radiogroup" aria-label="Filtre">
        {[
          { id: false, label: 'Toutes' },
          { id: true, label: `À rattraper (${missedCount})` },
        ].map((f) => (
          <button
            key={String(f.id)}
            type="button"
            role="radio"
            aria-checked={onlyMissed === f.id}
            onClick={() => setOnlyMissed(f.id)}
            className={cn(
              'h-9 rounded-full px-4 text-[14px] font-semibold transition',
              onlyMissed === f.id ? 'bg-[var(--ink)] text-white' : 'bg-[var(--ink)]/[0.05] text-[var(--ink-2)]',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-[13px] font-semibold uppercase tracking-wide text-[var(--ink-3)]">Janvier 2027</p>
      {items.length === 0 ? (
        <div className="mt-3 rounded-[22px] bg-white p-6 text-center">
          <p className="text-[15px] font-semibold">Aucune méditation trouvée</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setOnlyMissed(false)
            }}
            className="mt-2 h-10 text-[15px] font-semibold text-[#2F66DB]"
          >
            Effacer la recherche
          </button>
        </div>
      ) : (
        <ul className="mt-2 overflow-hidden rounded-[22px] bg-white">
          {items.map((a, i) => (
            <li key={a.id} className={cn(i > 0 && 'border-t border-[var(--hairline)]')}>
              <button
                type="button"
                onClick={() => onOpen(a.title)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition active:bg-[var(--ink)]/[0.03]"
              >
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-full',
                    a.status === 'done' ? 'bg-[#E6F6EF] text-[#047857]' : 'bg-[#FFF4E5] text-[#A35400]',
                  )}
                >
                  {a.status === 'done' ? (
                    <Check className="size-4" strokeWidth={3} aria-label="Méditée" />
                  ) : (
                    <RotateCcw className="size-4" aria-label="Manquée" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[16px] font-semibold">{a.title}</span>
                  <span className="block text-[13px] text-[var(--ink-3)]">
                    {a.date} · {a.reference}
                  </span>
                </span>
                {a.status === 'missed' ? (
                  <span className="rounded-full bg-[#FFF4E5] px-3 py-1 text-[13px] font-semibold text-[#A35400]">
                    Rattraper
                  </span>
                ) : (
                  <ChevronRight className="size-4 text-[var(--ink-3)]" aria-hidden />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Journal                                                            */
/* ------------------------------------------------------------------ */

function JournalScreen({
  streak,
  reflection,
  highlights,
}: {
  streak: number
  reflection: string
  highlights: number[]
}) {
  const [view, setView] = useState<'reflexions' | 'versets'>('reflexions')

  const reflections = [
    ...(reflection.trim()
      ? [{ id: 'today', date: 'Aujourd’hui', reference: TODAY.reference, text: reflection.trim() }]
      : []),
    ...PAST_REFLECTIONS,
  ]
  const verses = [
    ...highlights.map((n) => ({
      reference: `Jean 15.${n}`,
      text: TODAY.verses.find((v) => v.n === n)?.text ?? '',
    })),
    ...PAST_HIGHLIGHTS,
  ]
  const daysDone = ARCHIVES.filter((a) => a.status === 'done').length + (streak > TODAY.baseStreak ? 1 : 0)

  return (
    <div className="px-5 pt-5 lg:pt-3">
      <h1 className="text-[32px] font-bold tracking-[-0.02em]">Mon journal</h1>

      <dl className="mt-4 grid grid-cols-3 gap-2.5">
        {[
          { label: 'Série', value: streak, icon: <Flame className="size-4 fill-[#FF9F0A] text-[#FF9F0A]" aria-hidden /> },
          { label: 'Jours médités', value: daysDone, icon: <Check className="size-4 text-[#047857]" strokeWidth={3} aria-hidden /> },
          { label: 'Versets', value: verses.length, icon: <Sparkles className="size-4 text-[#2F66DB]" aria-hidden /> },
        ].map((s) => (
          <div key={s.label} className="rounded-[20px] bg-white p-3.5">
            <dt className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--ink-3)]">
              {s.icon}
              {s.label}
            </dt>
            <dd className="mt-1 text-[26px] font-bold tabular-nums tracking-tight">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid grid-cols-2 rounded-full bg-[var(--ink)]/[0.05] p-1" role="tablist">
        {(
          [
            { id: 'reflexions', label: 'Réflexions' },
            { id: 'versets', label: 'Versets surlignés' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={view === t.id}
            onClick={() => setView(t.id)}
            className={cn(
              'h-9 rounded-full text-[14px] font-semibold transition',
              view === t.id ? 'bg-white text-[var(--ink)] shadow-xs' : 'text-[var(--ink-3)]',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-2.5">
        {view === 'reflexions'
          ? reflections.map((r) => (
              <li key={r.id} className="rounded-[22px] bg-white p-4">
                <p className="text-[13px] font-semibold text-[var(--ink-3)]">
                  {r.date} · {r.reference}
                </p>
                <p className="mt-1.5 text-[16px] leading-relaxed">{r.text}</p>
              </li>
            ))
          : verses.map((v, i) => (
              <li key={`${v.reference}-${i}`} className="rounded-[22px] border-l-4 border-[#FFD34D] bg-white p-4">
                <p className="font-serif text-[17px] italic leading-relaxed">« {v.text} »</p>
                <p className="mt-1.5 text-[13px] font-semibold text-[#2F66DB]">{v.reference}</p>
              </li>
            ))}
      </ul>
      <p className="mt-4 text-center text-[13px] text-[var(--ink-3)]">Ton journal reste sur ton téléphone.</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Réglages                                                           */
/* ------------------------------------------------------------------ */

function SettingsScreen({
  settings,
  onChange,
  textSize,
  onTextSize,
}: {
  settings: SettingsState
  onChange: (patch: Partial<SettingsState>) => void
  textSize: 0 | 1 | 2
  onTextSize: (v: 0 | 1 | 2) => void
}) {
  return (
    <div className="px-5 pt-5 lg:pt-3">
      <h1 className="text-[32px] font-bold tracking-[-0.02em]">Réglages</h1>

      <SettingsGroup title="Rappels">
        <SettingsRow label="Rappel quotidien" hint="« Ton rendez-vous du jour t’attend »">
          <Switch checked={settings.dailyReminder} onChange={(v) => onChange({ dailyReminder: v })} label="Rappel quotidien" />
        </SettingsRow>
        {settings.dailyReminder && (
          <SettingsRow label="Heure du rappel">
            <input
              type="time"
              value={settings.reminderTime}
              onChange={(e) => onChange({ reminderTime: e.target.value })}
              aria-label="Heure du rappel"
              className="h-9 rounded-lg bg-[var(--ink)]/[0.05] px-2 text-[15px] font-semibold tabular-nums outline-none"
            />
          </SettingsRow>
        )}
        <SettingsRow label="Rappel du défi">
          <Switch
            checked={settings.challengeReminder}
            onChange={(v) => onChange({ challengeReminder: v })}
            label="Rappel du défi"
          />
        </SettingsRow>
      </SettingsGroup>

      <SettingsGroup title="Lecture">
        <SettingsRow label="Taille du texte">
          <TextSizeControl value={textSize} onChange={onTextSize} />
        </SettingsRow>
        <SettingsRow label="Traduction">
          <span className="text-[15px] text-[var(--ink-3)]">Segond 21</span>
        </SettingsRow>
      </SettingsGroup>

      <SettingsGroup title="Données mobiles" footer="Recommandé si ton forfait est limité.">
        <SettingsRow label="Économie de données" hint="Images allégées">
          <Switch checked={settings.dataSaver} onChange={(v) => onChange({ dataSaver: v })} label="Économie de données" />
        </SettingsRow>
        <SettingsRow label="Audio en Wi-Fi uniquement">
          <Switch
            checked={settings.wifiOnlyAudio}
            onChange={(v) => onChange({ wifiOnlyAudio: v })}
            label="Audio en Wi-Fi uniquement"
          />
        </SettingsRow>
      </SettingsGroup>

      <SettingsGroup title="Mon pays">
        <SettingsRow label="Pays">
          <select
            value={settings.country}
            onChange={(e) => onChange({ country: e.target.value })}
            aria-label="Pays"
            className="h-9 rounded-lg bg-[var(--ink)]/[0.05] px-2 text-[15px] font-semibold outline-none"
          >
            {VISION_COUNTRIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </SettingsRow>
      </SettingsGroup>

      <SettingsGroup title="À propos">
        <SettingsRow label="RDV The Book" hint="Ligue pour la Lecture de la Bible">
          <ChevronRight className="size-4 text-[var(--ink-3)]" aria-hidden />
        </SettingsRow>
        <SettingsRow label="Version">
          <span className="text-[15px] text-[var(--ink-3)]">2.0 · prototype</span>
        </SettingsRow>
      </SettingsGroup>
    </div>
  )
}

function SettingsGroup({
  title,
  footer,
  children,
}: {
  title: string
  footer?: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-6">
      <h2 className="px-1 text-[13px] font-semibold uppercase tracking-wide text-[var(--ink-3)]">{title}</h2>
      <div className="mt-2 overflow-hidden rounded-[20px] bg-white [&>*+*]:border-t [&>*+*]:border-[var(--hairline)]">
        {children}
      </div>
      {footer && <p className="mt-1.5 px-1 text-[13px] text-[var(--ink-3)]">{footer}</p>}
    </section>
  )
}

function SettingsRow({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[56px] items-center justify-between gap-3 px-4 py-2.5">
      <div className="min-w-0">
        <p className="text-[16px]">{label}</p>
        {hint && <p className="text-[13px] text-[var(--ink-3)]">{hint}</p>}
      </div>
      {children}
    </div>
  )
}

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors duration-200',
        checked ? 'bg-[#34C759]' : 'bg-[var(--ink)]/[0.12]',
      )}
    >
      <span
        className={cn(
          'absolute left-[2px] top-[2px] size-[27px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-transform duration-200',
          checked && 'translate-x-5',
        )}
      />
    </button>
  )
}

/* ------------------------------------------------------------------ */
/*  Panneau présentateur                                               */
/* ------------------------------------------------------------------ */

function PresenterPanel({ screen, onJump }: { screen: ScreenId; onJump: (id: ScreenId) => void }) {
  const note = SCREEN_NOTES[screen]
  const index = DEMO_ORDER.indexOf(screen)

  return (
    <aside className="hidden w-full max-w-[460px] text-[var(--ink)] lg:block" aria-label="Notes de présentation">
      <p className="text-[13px] font-semibold uppercase tracking-wider text-[#2F66DB]">
        RDV The App · Prototype de l’application du jeune
      </p>

      <div key={screen} className="mt-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300">
        <p className="text-[14px] font-medium text-[var(--ink-3)]">
          Écran {index + 1} / {DEMO_ORDER.length}
        </p>
        <h2 className="mt-1 text-[40px] font-bold leading-[1.05] tracking-[-0.03em]">{note.label}</h2>
        <p className="mt-2 font-serif text-[22px] italic text-[#2F66DB]">{note.promise}</p>
        <p className="mt-4 text-[17px] leading-relaxed text-[var(--ink-2)]">{note.what}</p>

        <ul className="mt-5 space-y-2.5">
          {note.ux.map((u) => (
            <li key={u} className="flex gap-3 text-[16px] leading-relaxed">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#2F66DB]" aria-hidden />
              {u}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t border-[var(--hairline)] pt-5">
        <p className="text-[13px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">Parcours de démo</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {DEMO_ORDER.map((id, i) => (
            <button
              key={id}
              type="button"
              onClick={() => onJump(id)}
              aria-current={id === screen ? 'step' : undefined}
              className={cn(
                'h-9 rounded-full px-3.5 text-[13px] font-semibold transition active:scale-95',
                id === screen
                  ? 'bg-[var(--ink)] text-white'
                  : 'bg-white text-[var(--ink-2)] shadow-[0_1px_2px_rgba(11,22,48,0.06)] hover:text-[var(--ink)]',
              )}
            >
              {i + 1}. {SCREEN_NOTES[id].label.replace(/^\d · /, '')}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4 text-[14px]">
          <Link href="/dashboard" className="flex items-center gap-1.5 font-semibold text-[#2F66DB] hover:underline">
            <LayoutDashboard className="size-4" aria-hidden />
            Voir la plateforme éditoriale
          </Link>
          <span className="flex items-center gap-1.5 text-[var(--ink-3)]">
            <Smartphone className="size-4" aria-hidden />
            S’ouvre aussi sur un vrai téléphone
          </span>
        </div>
      </div>
    </aside>
  )
}
