'use client'

import { useState, useMemo, useEffect } from 'react'
import Image from 'next/image'
import {
  Volume2,
  Share2,
  Bookmark,
  Heart,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Sun,
  Moon,
  MessageCircle,
  ShieldCheck,
  Headphones,
  Play,
  Pause,
  Clock,
  Music,
  ChevronDown,
  ChevronUp,
  X,
  Flame,
  Check,
  Bell,
  Mic,
  Smile,
  Send,
  Target,
  Palette,
  RotateCcw,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Step, Block } from '@/lib/meditation'

interface MeditationPreviewProps {
  title: string
  teaser: string
  steps: Step[]
  publishDate?: string
  featuredImage?: string
  onOpenVerseCard?: () => void
}

export function MeditationPreview({
  title = 'Choix radical',
  teaser = 'Quel est le choix le plus radical que tu aies fait récemment ?',
  steps,
  publishDate = '31 août 2026',
  featuredImage = '/meditation-featured.png',
  onOpenVerseCard,
}: MeditationPreviewProps) {
  // Mobile App Navigation: Step 1, 2, 3, 4, or 'victory'
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 'victory'>(1)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [sizeMode, setSizeMode] = useState<'compact' | 'standard'>('compact')

  // Step 1 States (Fais une pause)
  const [pauseDuration, setPauseDuration] = useState<'1' | '2'>('2')
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(120)
  const [activeAmbiance, setActiveAmbiance] = useState<'piano' | 'guitare'>('piano')

  // Step 2 States (Lis la Bible)
  const [isContextOpen, setIsContextOpen] = useState(false)
  const [isPlayingBibleAudio, setIsPlayingBibleAudio] = useState(false)
  const [fontSizeLevel, setFontSizeLevel] = useState<'sm' | 'base' | 'lg'>('base')
  const [highlightedVerses, setHighlightedVerses] = useState<number[]>([])

  // Step 3 States (Médite & Comprends)
  const [mirrorAngle, setMirrorAngle] = useState<'god' | 'me' | 'life'>('god')
  const [journalNote, setJournalNote] = useState('')
  const [isAuthorCommentOpen, setIsAuthorCommentOpen] = useState(false)
  const [isRecordingVoice, setIsRecordingVoice] = useState(false)

  // Step 4 States (Vis-le & Agis)
  const [isDefiAccepted, setIsDefiAccepted] = useState(false)
  const [isReminderSet, setIsReminderSet] = useState(false)

  // Toast feedback inside preview
  const [inAppToast, setInAppToast] = useState<string | null>(null)

  function showInAppToast(msg: string) {
    setInAppToast(msg)
    setTimeout(() => {
      setInAppToast((c) => (c === msg ? null : c))
    }, 2800)
  }

  // Timer countdown simulation
  useEffect(() => {
    if (!isTimerRunning) return
    const interval = setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false)
          showInAppToast('✨ Pause terminée ! Ton esprit est disposé.')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [isTimerRunning])

  function toggleTimer() {
    if (timerSecondsLeft === 0) {
      setTimerSecondsLeft(pauseDuration === '1' ? 60 : 120)
    }
    setIsTimerRunning(!isTimerRunning)
  }

  // Extract primary elements from steps
  const step1 = steps[0] || { blocks: [] }
  const step2 = steps[1] || { blocks: [] }
  const step3 = steps[2] || { blocks: [] }
  const step4 = steps[3] || { blocks: [] }

  const startPrayerBlock = step1.blocks.find((b) => b.kind === 'prayer')
  const bibleBlock = step2.blocks.find((b) => b.kind === 'bible')
  const contextBlock = step2.blocks.find((b) => b.kind === 'context-15s')
  const mirrorBlock = step3.blocks.find((b) => b.kind === 'spiritual-mirror')
  const questionBlock = step3.blocks.find((b) => b.kind === 'question')
  const bookBridgeBlock = step3.blocks.find((b) => b.kind === 'book-bridge')
  const defiBlock = step4.blocks.find((b) => b.kind === 'exercice')
  const finalPrayerBlock = step4.blocks.find((b) => b.kind === 'prayer')

  const bibleReference = bibleBlock?.reference || 'Jean 15.1-8'
  const bibleText =
    bibleBlock?.value ||
    `1 « C'est moi qui suis le vrai cep, et mon Père est le vigneron.\n2 Tout sarment qui est en moi et qui ne porte pas de fruit, il l'enlève; et tout sarment qui porte du fruit, il l'émonde afin qu'il porte encore plus de fruit.\n3 Déjà vous êtes purs, à cause de la parole que je vous ai annoncée.\n4 Demeurez en moi et je demeurerai en vous. Tout comme le sarment ne peut pas porter de fruit par lui-même, sans demeurer attaché au cep, vous non plus vous ne le pouvez pas, si vous ne demeurez pas en moi.\n5 Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.\n6 Si quelqu'un ne demeure pas en moi, il est jeté dehors comme le sarment et il sèche; puis on ramasse les sarments, on les jette au feu et ils brûlent.\n7 Si vous demeurez en moi et que mes paroles demeurent en vous, demandez ce que vous voudrez et cela vous sera accordé.\n8 Ce qui manifeste la gloire de mon Père, c'est que vous portiez beaucoup de fruit et que vous soyez mes disciples. »`

  // Format timer mm:ss
  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  // Parse verses into list
  const verseLines = useMemo(() => {
    return bibleText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
  }, [bibleText])

  return (
    <div className="flex flex-col items-center justify-center py-1 select-none">
      {/* Top Controls: Quick Step Selector + Size Toggle */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5 w-full max-w-[340px]">
        <div className="flex items-center gap-0.5 rounded-2xl border border-[#CED3DD] bg-white p-0.5 shadow-2xs">
          {[
            { id: 1 as const, label: '1. Pause' },
            { id: 2 as const, label: '2. Bible' },
            { id: 3 as const, label: '3. Médite' },
            { id: 4 as const, label: '4. Agis' },
            { id: 'victory' as const, label: '🏆 Fin' },
          ].map((tab) => (
            <button
              key={String(tab.id)}
              type="button"
              onClick={() => setCurrentStep(tab.id)}
              className={cn(
                'rounded-xl px-2 py-0.5 text-[10px] font-bold transition-all',
                currentStep === tab.id
                  ? 'bg-[#3C76F1] text-[#ECF1FE] shadow-2xs'
                  : 'text-[#6B7A98] hover:text-[#082253]',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Size switcher */}
        <div className="flex items-center rounded-xl border border-[#CED3DD] bg-white p-0.5 text-[9px] font-bold shadow-2xs">
          <button
            type="button"
            onClick={() => setSizeMode('compact')}
            className={cn(
              'rounded-lg px-2 py-0.5 transition-colors',
              sizeMode === 'compact' ? 'bg-[#3C76F1] text-white' : 'text-[#6B7A98] hover:text-[#082253]',
            )}
            title="Format compact pour écran d'ordinateur"
          >
            Compact 📱
          </button>
          <button
            type="button"
            onClick={() => setSizeMode('standard')}
            className={cn(
              'rounded-lg px-2 py-0.5 transition-colors',
              sizeMode === 'standard' ? 'bg-[#3C76F1] text-white' : 'text-[#6B7A98] hover:text-[#082253]',
            )}
            title="Format réel de smartphone"
          >
            Plein 🖥️
          </button>
        </div>
      </div>

      {/* Realistic Smartphone Shell (Dark Forest Green #04112A) */}
      <div
        className={cn(
          'relative overflow-hidden transition-all duration-300 shadow-[0_20px_50px_rgba(0,128,82,0.25)] bg-[#082253] text-[#ECF1FE]',
          sizeMode === 'compact'
            ? 'w-full max-w-[310px] rounded-[2rem] border-[6px] border-[#04112A]'
            : 'w-full max-w-[360px] rounded-[2.6rem] border-[8px] border-[#04112A]',
        )}
      >
        {/* Dynamic Island / Top Notch */}
        <div
          className={cn(
            'relative flex items-center justify-between px-5 bg-[#082253] text-white font-semibold border-b border-[#0D3823]/60 transition-all',
            sizeMode === 'compact' ? 'h-6 text-[9.5px]' : 'h-7 text-[10.5px]',
          )}
        >
          <span>06:30</span>
          <div
            className={cn(
              'rounded-full bg-black/80',
              sizeMode === 'compact' ? 'h-2 w-12' : 'h-2.5 w-16',
            )}
          />
          <div className="flex items-center gap-1">
            <span className="text-[8px] font-bold">5G</span>
            <div className="h-2 w-3 rounded-xs border border-white/80 p-0.5">
              <div className="h-full w-full rounded-2xs bg-white" />
            </div>
          </div>
        </div>

        {/* Scrollable Mobile App Body */}
        <div
          className={cn(
            'flex flex-col overflow-y-auto scrollbar-none bg-[#082253] text-[#ECF1FE] transition-all',
            sizeMode === 'compact' ? 'h-[470px]' : 'h-[580px]',
          )}
        >
          {/* STICKY TOP APP HEADER */}
          <div className="sticky top-0 z-20 bg-[#082253]/95 backdrop-blur-md px-3.5 py-2 border-b border-[#0D3823] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-[#ECF1FE]/70 hover:text-white"
                title="Fermer"
              >
                <X className="size-3.5" />
              </button>
              <div className="truncate">
                <p className="text-[11.5px] font-black text-white truncate max-w-[150px]">
                  {title || 'Choix radical'}{' '}
                  <span className="text-[#CED3DD] font-normal text-[10px]">
                    ({bibleReference})
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (onOpenVerseCard) onOpenVerseCard()
                  else showInAppToast('🎨 Génération de carte WhatsApp ouverte')
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[#0D3823] border border-[#10CFC9]/40 px-2.5 py-1 text-[10px] font-bold text-[#10CFC9] hover:bg-[#134933] transition-colors"
              >
                <Palette className="size-3 text-[#10CFC9]" />
                <span>Partager en image</span>
              </button>

              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={cn(
                  'grid size-7 place-items-center rounded-full border transition-colors',
                  soundEnabled
                    ? 'border-[#10CFC9]/40 text-[#10CFC9] bg-[#0D3823]'
                    : 'border-[#0D3823] text-white/40 bg-[#04112A]',
                )}
                title="Son d'ambiance"
              >
                <Volume2 className="size-3" />
              </button>
            </div>
          </div>

          {/* 4-SEGMENT PROGRESS STEPPER (when not in victory screen) */}
          {currentStep !== 'victory' && (
            <div className="px-4 pt-2.5 pb-1 space-y-1.5 border-b border-[#0D3823]/50">
              <div className="flex items-center justify-between text-[10.5px] font-extrabold uppercase tracking-wider text-[#10CFC9]">
                <span>ÉTAPE {currentStep} SUR 4</span>
                <span className="text-white/80 font-bold">
                  {currentStep === 1
                    ? '1. Fais une pause'
                    : currentStep === 2
                    ? '2. Lis la Bible'
                    : currentStep === 3
                    ? '3. Médite & Comprends'
                    : '4. Vis-le & Agis'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 h-1">
                {[1, 2, 3, 4].map((seg) => (
                  <div
                    key={seg}
                    className={cn(
                      'h-full rounded-full transition-all duration-300',
                      seg <= currentStep ? 'bg-[#10CFC9]' : 'bg-[#0D3823]',
                    )}
                  />
                ))}
              </div>
            </div>
          )}

          {/* MAIN STEP CONTENT SCROLL AREA */}
          <div className="flex-1 p-4 space-y-4 text-xs">
            {/* ============================================================ */}
            {/* ÉTAPE 1 : FAIS UNE PAUSE */}
            {/* ============================================================ */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* Top Duration & Volume Pill */}
                <div className="flex items-center justify-between bg-[#082819] rounded-2xl p-2 border border-[#0D3823]">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="size-3 text-[#10CFC9]" />
                    <span className="text-[10.5px] font-bold text-white">
                      ÉTAPE 1 SUR 4 · Fais une pause
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-xl bg-[#082253] p-0.5 border border-[#0D3823]">
                      <button
                        type="button"
                        onClick={() => {
                          setPauseDuration('1')
                          setTimerSecondsLeft(60)
                        }}
                        className={cn(
                          'rounded-lg px-2 py-0.5 text-[10px] font-bold transition-colors',
                          pauseDuration === '1'
                            ? 'bg-[#10CFC9] text-[#04112A]'
                            : 'text-white/60',
                        )}
                      >
                        1 min
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPauseDuration('2')
                          setTimerSecondsLeft(120)
                        }}
                        className={cn(
                          'rounded-lg px-2 py-0.5 text-[10px] font-bold transition-colors',
                          pauseDuration === '2'
                            ? 'bg-[#10CFC9] text-[#04112A]'
                            : 'text-white/60',
                        )}
                      >
                        2 min
                      </button>
                    </div>

                    <span className="text-[10px] font-bold text-white/60 flex items-center gap-1">
                      <Volume2 className="size-3" />
                      45%
                    </span>
                  </div>
                </div>

                {/* Big Title & Intro */}
                <div className="text-center space-y-1.5 pt-1">
                  <h2 className="text-xl font-black text-white tracking-tight">
                    Fais une pause
                  </h2>
                  <p className="text-[11px] leading-relaxed text-[#ECF1FE]/75 px-3">
                    Prends une inspiration profonde. Éloigne les notifications et le bruit
                    ambiant. Ce rendez-vous est entre toi et le Créateur de l&apos;univers.
                  </p>
                </div>

                {/* Circular Timer Ring */}
                <div className="flex flex-col items-center justify-center py-2">
                  <div
                    onClick={toggleTimer}
                    className="relative grid size-36 place-items-center rounded-full border-4 border-[#0D3823] bg-[#04112A] shadow-[0_0_30px_rgba(30,198,119,0.15)] cursor-pointer active:scale-95 transition-transform"
                  >
                    <div className="absolute inset-1 rounded-full border-2 border-dashed border-[#10CFC9]/30" />
                    <div className="text-center space-y-0.5">
                      <p className="text-2xl font-black font-mono tracking-tight text-[#10CFC9]">
                        {formatTimer(timerSecondsLeft)}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#CED3DD]">
                        {pauseDuration} MIN
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-white/70 text-center font-medium">
                    Prends un moment de calme pour déposer tes pensées devant Dieu.
                  </p>
                </div>

                {/* Ambiance d'adoration (5 univers) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-[#10CFC9] flex items-center gap-1.5">
                      <Music className="size-3" />
                      AMBIANCE D&apos;ADORATION • 5 UNIVERS
                    </span>
                    <span className="text-white/60 text-[10px]">Piano Doux</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveAmbiance('piano')}
                      className={cn(
                        'rounded-2xl border p-2.5 text-left transition-all space-y-1',
                        activeAmbiance === 'piano'
                          ? 'border-[#10CFC9] bg-[#082819] ring-1 ring-[#10CFC9]'
                          : 'border-[#0D3823] bg-[#04112A] opacity-70',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base">🎹</span>
                        {activeAmbiance === 'piano' && (
                          <span className="rounded-full bg-[#10CFC9] px-1.5 py-0.2 text-[9px] font-black text-[#04112A]">
                            ACTIF
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-bold text-white leading-tight">Piano Doux</p>
                      <p className="text-[9.5px] text-white/60 leading-tight">
                        Mélodie apaisante pour calmer l&apos;esprit
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveAmbiance('guitare')}
                      className={cn(
                        'rounded-2xl border p-2.5 text-left transition-all space-y-1',
                        activeAmbiance === 'guitare'
                          ? 'border-[#10CFC9] bg-[#082819] ring-1 ring-[#10CFC9]'
                          : 'border-[#0D3823] bg-[#04112A] opacity-70',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base">🎸</span>
                        {activeAmbiance === 'guitare' && (
                          <span className="rounded-full bg-[#10CFC9] px-1.5 py-0.2 text-[9px] font-black text-[#04112A]">
                            ACTIF
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-bold text-white leading-tight">Guitare Acoustique</p>
                      <p className="text-[9.5px] text-white/60 leading-tight">
                        Arpèges d&apos;adoration chaleureux
                      </p>
                    </button>
                  </div>
                </div>

                {/* Button Commencer la pause */}
                <button
                  type="button"
                  onClick={toggleTimer}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#3C76F1] py-3 text-xs font-black text-white hover:bg-[#10CFC9] hover:text-[#04112A] transition-colors shadow-md"
                >
                  {isTimerRunning ? (
                    <>
                      <Pause className="size-3.5 fill-current" />
                      <span>Mettre en pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="size-3.5 fill-current" />
                      <span>Commencer la pause ({pauseDuration} min)</span>
                    </>
                  )}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="text-[11px] font-bold text-[#10CFC9] hover:underline"
                  >
                    Je suis déjà prêt(e) • Aller au texte biblique →
                  </button>
                </div>

                {/* Prière pour commencer card */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-3.5 space-y-1.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#10CFC9]">
                    Prière pour commencer
                  </p>
                  <p className="text-[11px] leading-relaxed italic text-white/90">
                    «{' '}
                    {startPrayerBlock?.value ||
                      'Seigneur, me voici devant toi ce matin. Calme mon esprit agité et dépose ta paix en moi. Que ton Esprit dispose mon cœur à écouter ta Parole. Amen.'}{' '}
                    »
                  </p>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* ÉTAPE 2 : LIS LA BIBLE */}
            {/* ============================================================ */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* Reference Card with Version & Font size */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-3.5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-black text-white">{bibleReference}</h3>
                        <span className="rounded-full bg-[#3C76F1] px-2 py-0.2 text-[9.5px] font-black text-[#ECF1FE]">
                          SEGOND 21
                        </span>
                      </div>
                      <p className="text-[10px] text-white/60">
                        Ligue pour la Lecture de la Bible
                      </p>
                    </div>

                    {/* Font size picker */}
                    <div className="flex items-center rounded-xl bg-[#082253] p-0.5 border border-[#0D3823] text-[10px] font-bold">
                      <button
                        type="button"
                        onClick={() => setFontSizeLevel('sm')}
                        className={cn(
                          'px-2 py-0.5 rounded-lg',
                          fontSizeLevel === 'sm' ? 'bg-[#3C76F1] text-white' : 'text-white/60',
                        )}
                      >
                        A-
                      </button>
                      <button
                        type="button"
                        onClick={() => setFontSizeLevel('base')}
                        className={cn(
                          'px-2 py-0.5 rounded-lg',
                          fontSizeLevel === 'base' ? 'bg-[#3C76F1] text-white' : 'text-white/60',
                        )}
                      >
                        A
                      </button>
                      <button
                        type="button"
                        onClick={() => setFontSizeLevel('lg')}
                        className={cn(
                          'px-2 py-0.5 rounded-lg',
                          fontSizeLevel === 'lg' ? 'bg-[#3C76F1] text-white' : 'text-white/60',
                        )}
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  {/* Context in 15 seconds Accordion */}
                  <div className="rounded-xl border border-[#0D3823] bg-[#082253] p-2.5 transition-all">
                    <button
                      type="button"
                      onClick={() => setIsContextOpen(!isContextOpen)}
                      className="w-full flex items-center justify-between text-[11px] font-bold text-white"
                    >
                      <span className="flex items-center gap-1.5 text-[#10CFC9]">
                        <span>💡</span>
                        <span>Le contexte en 15 secondes</span>
                      </span>
                      <span className="text-[10px] text-white/60 flex items-center gap-1">
                        <span>{isContextOpen ? 'Masquer' : 'Découvrir'}</span>
                        {isContextOpen ? (
                          <ChevronUp className="size-3" />
                        ) : (
                          <ChevronDown className="size-3" />
                        )}
                      </span>
                    </button>
                    {isContextOpen && (
                      <p className="mt-2 text-[11px] leading-relaxed text-[#ECF1FE]/85 pt-2 border-t border-[#0D3823]">
                        {contextBlock?.value ||
                          'Jésus partage ses toutes dernières recommandations à ses disciples avant d’aller à la croix. Pour leur faire comprendre le secret de la persévérance, il utilise la métaphore viticole du cep et des sarments, bien familière en Israël.'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Audio Player Pill */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsPlayingBibleAudio(!isPlayingBibleAudio)}
                      className="grid size-9 place-items-center rounded-xl bg-[#3C76F1] text-white hover:bg-[#10CFC9] hover:text-[#04112A] transition-colors"
                    >
                      {isPlayingBibleAudio ? (
                        <Pause className="size-4 fill-current" />
                      ) : (
                        <Play className="size-4 fill-current ml-0.5" />
                      )}
                    </button>
                    <div>
                      <p className="text-[11px] font-bold text-white flex items-center gap-1.5">
                        <Headphones className="size-3 text-[#10CFC9]" />
                        <span>Écouter le passage</span>
                      </p>
                      <p className="text-[9.5px] text-white/60">
                        {isPlayingBibleAudio
                          ? 'Lecture en cours · Voix narrative'
                          : 'Speech audio intégré • Ferme les yeux et écoute'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Verses reader helper */}
                <div className="flex items-center justify-between text-[10.5px] text-white/60 border-b border-[#0D3823] pb-1.5">
                  <span className="flex items-center gap-1">
                    <Bookmark className="size-3 text-[#10CFC9]" />
                    <span>Touche un verset pour choisir un surlignage</span>
                  </span>
                  <span className="text-[#10CFC9] font-bold">
                    {highlightedVerses.length} surligné(s)
                  </span>
                </div>

                {/* Biblical Verses List */}
                <div
                  className={cn(
                    'space-y-3 font-serif leading-relaxed text-[#ECF1FE]',
                    fontSizeLevel === 'sm' && 'text-xs',
                    fontSizeLevel === 'base' && 'text-[13px]',
                    fontSizeLevel === 'lg' && 'text-[15px]',
                  )}
                >
                  {verseLines.map((line, idx) => {
                    const verseNum = idx + 1
                    const isHighlighted = highlightedVerses.includes(verseNum)

                    return (
                      <p
                        key={idx}
                        onClick={() => {
                          setHighlightedVerses((prev) =>
                            prev.includes(verseNum)
                              ? prev.filter((v) => v !== verseNum)
                              : [...prev, verseNum],
                          )
                        }}
                        className={cn(
                          'p-2 rounded-xl transition-colors cursor-pointer',
                          isHighlighted ? 'bg-[#3C76F1]/30 border-l-2 border-[#10CFC9]' : 'hover:bg-[#04112A]',
                        )}
                      >
                        <span className="font-sans text-[10px] font-black text-[#10CFC9] mr-2">
                          {verseNum}
                        </span>
                        {/* Interactive Keywords with dotted underlines */}
                        <span>
                          {line.replace(/^\d+\s*/, '')}
                        </span>
                      </p>
                    )
                  })}
                </div>

                {/* Lexicon Tip */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-3 text-[10.5px] text-white/70 flex items-start gap-2">
                  <span className="text-[#10CFC9]">💡</span>
                  <span>
                    <strong>Astuce vocabulaire :</strong> Les mots soulignés de pointillés (ex: <em>cep, sarment</em>) peuvent être touchés pour ouvrir le lexique jeune !
                  </span>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* ÉTAPE 3 : MÉDITE & COMPRENDS */}
            {/* ============================================================ */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="space-y-1">
                  <h2 className="text-lg font-black text-white tracking-tight leading-snug">
                    Que dit ce texte à ton cœur aujourd&apos;hui ?
                  </h2>
                  <p className="text-[11px] leading-relaxed text-[#ECF1FE]/75">
                    Prends un instant pour laisser résonner la Parole de Dieu à travers le
                    miroir spirituel en 3 regards.
                  </p>
                </div>

                {/* LE MIROIR SPIRITUEL (3 REGARDS) */}
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#10CFC9] flex items-center gap-1.5">
                    <span>🪞</span>
                    <span>LE MIROIR SPIRITUEL (CHOISIS UN REGARD) · 3 angles</span>
                  </p>

                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'god' as const, icon: '👑', label: 'Sur Dieu', sub: 'Dieu & Son Cœur' },
                      { id: 'me' as const, icon: '🪞', label: 'Sur moi', sub: 'Mon Cœur & Vérité' },
                      { id: 'life' as const, icon: '💡', label: 'Pour ma vie', sub: 'Ma Journée & Action' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setMirrorAngle(tab.id)}
                        className={cn(
                          'rounded-2xl border p-2 text-center transition-all',
                          mirrorAngle === tab.id
                            ? 'border-[#10CFC9] bg-[#082819] ring-1 ring-[#10CFC9]'
                            : 'border-[#0D3823] bg-[#04112A] opacity-70',
                        )}
                      >
                        <span className="text-sm">{tab.icon}</span>
                        <p className="text-[11px] font-bold text-white mt-0.5">{tab.label}</p>
                        <p className="text-[8.5px] text-white/60">{tab.sub}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Spiritual Angle Card */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#3C76F1] px-2.5 py-0.5 text-[9.5px] font-black text-white">
                      {mirrorAngle === 'god'
                        ? '👑 REGARD SUR DIEU'
                        : mirrorAngle === 'me'
                        ? '🪞 REGARD SUR MOI'
                        : '💡 POUR MA VIE'}
                    </span>
                    <span className="text-[10px] text-white/60 font-medium">Question directrice</span>
                  </div>

                  <p className="text-xs font-bold text-white leading-relaxed">
                    {mirrorAngle === 'god'
                      ? '« Qu’est-ce que ce texte me révèle sur l’amour, la fidélité ou la grandeur de Dieu ? »'
                      : mirrorAngle === 'me'
                      ? '« En quoi mon attitude ou mes pensées ont-elles besoin d’être émondées par le Père ? »'
                      : '« Comment vais-je demeurer concrètement attaché à Jésus dans mes études ou mon travail ? »'}
                  </p>

                  <div className="rounded-xl bg-[#082253] p-3 border border-[#0D3823] space-y-1">
                    <span className="text-[10px] font-bold text-[#10CFC9] flex items-center gap-1">
                      <span>💡</span>
                      <span>Clé pour aujourd&apos;hui :</span>
                    </span>
                    <p className="text-[11px] text-[#ECF1FE]/85 leading-relaxed">
                      {mirrorBlock?.todayKey ||
                        'Dieu n’est pas un juge distant : Il est le bon Vigneron et Jésus est le cep fidèle. Il ne t’attend pas au tournant, Il t’invite à demeurer branché à Sa source de vie.'}
                    </p>
                  </div>
                </div>

                {/* Mon Espace d'expression (Journal) */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <MessageCircle className="size-3 text-[#10CFC9]" />
                      <span>Mon espace d&apos;expression</span>
                    </span>
                    <span className="text-[#10CFC9] font-bold text-[10px]">
                      • ✓ Sauvegardé dans ton Journal
                    </span>
                  </div>

                  <textarea
                    rows={3}
                    value={journalNote}
                    onChange={(e) => setJournalNote(e.target.value)}
                    placeholder={
                      questionBlock?.value ||
                      '• Pense à une situation récente où tu as manqué de patience ou agi par tes propres forces…'
                    }
                    className="w-full rounded-xl border border-[#0D3823] bg-[#082253] p-2.5 text-xs text-white placeholder:text-white/40 outline-none focus:border-[#10CFC9]"
                  />

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => showInAppToast('💡 Piste : Jésus est la vigne véritable.')}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#082819] px-2.5 py-1 text-[10px] font-bold text-[#FFBB38] border border-[#FFBB38]/30"
                    >
                      <span>💡 ✨ Besoin d&apos;une piste ?</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsRecordingVoice(!isRecordingVoice)
                        showInAppToast(
                          isRecordingVoice ? 'Note vocale sauvegardée' : 'Enregistrement vocal 60s…',
                        )
                      }}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[10px] font-bold border transition-colors',
                        isRecordingVoice
                          ? 'bg-rose-950/70 border-rose-500 text-rose-300 animate-pulse'
                          : 'bg-[#082819] border-[#0D3823] text-[#10CFC9]',
                      )}
                    >
                      <Mic className="size-3" />
                      <span>{isRecordingVoice ? 'Arrêter (0:14)' : 'Note vocale (60s max)'}</span>
                    </button>
                  </div>
                </div>

                {/* Éclairage de l'Auteur RDV (Guide papier LLB) */}
                <div className="rounded-2xl border border-[#FF4040]/40 bg-[#2b160e]/50 p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FFBB38] flex items-center gap-1">
                      <span>📖</span>
                      <span>L&apos;ÉCLAIRAGE DE L&apos;AUTEUR RDV</span>
                    </span>
                    <span className="rounded-full bg-[#FF4040] px-2 py-0.2 text-[9px] font-bold text-white">
                      Guide papier LLB
                    </span>
                  </div>

                  <p className="text-[11.5px] font-serif italic text-white/95 leading-relaxed bg-black/20 p-2.5 rounded-xl border border-white/10">
                    « {bookBridgeBlock?.authorQuote ||
                      '« Le secret d’une vie féconde n’est pas l’activisme fébrile, mais la fidélité de la communion. »'} »
                  </p>

                  <div className="text-[10px] text-[#FFBB38] font-bold flex items-center gap-1.5">
                    <span>📌</span>
                    <span>
                      Envie d&apos;aller plus loin ? Ouvre ton guide papier RDV à la{' '}
                      <strong>{bookBridgeBlock?.pageNumber || 'page 42'}</strong> pour le
                      commentaire théologique intégral.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsAuthorCommentOpen(!isAuthorCommentOpen)}
                    className="w-full flex items-center justify-between pt-2 border-t border-[#FF4040]/30 text-[10px] font-bold text-white/80"
                  >
                    <span>Lire le commentaire complet de l&apos;auteur</span>
                    {isAuthorCommentOpen ? (
                      <ChevronUp className="size-3" />
                    ) : (
                      <ChevronDown className="size-3" />
                    )}
                  </button>

                  {isAuthorCommentOpen && (
                    <p className="text-[10.5px] leading-relaxed text-white/85 pt-1">
                      {bookBridgeBlock?.value ||
                        'Jésus rappelle à ses disciples que la vigne a besoin de la sève pour produire du fruit. Dans un monde axé sur la performance, notre première vocation est de demeurer attachés au Seigneur par la prière et la fidélité.'}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* ÉTAPE 4 : VIS-LE & AGIS */}
            {/* ============================================================ */}
            {currentStep === 4 && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#3C76F1] px-2.5 py-0.5 text-[10px] font-bold text-[#ECF1FE]">
                      ✨ 4/4 • VIS-LE
                    </span>
                    <span className="text-[10px] text-white/60 font-medium">
                      Engagement quotidien
                    </span>
                  </div>
                  <h2 className="text-lg font-black text-white tracking-tight leading-snug">
                    Passe à l&apos;action aujourd&apos;hui
                  </h2>
                  <p className="text-[11px] leading-relaxed text-[#ECF1FE]/75">
                    La Parole de Dieu prend racine lorsqu&apos;elle transforme tes attitudes, tes
                    paroles et tes actes concrets.
                  </p>
                </div>

                {/* Mon défi concret du jour */}
                <div className="rounded-2xl border border-[#10CFC9]/60 bg-[#04112A] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="grid size-7 place-items-center rounded-xl bg-[#3C76F1] text-white">
                        <Target className="size-3.5 text-[#10CFC9]" />
                      </span>
                      <div>
                        <p className="text-xs font-black text-white">
                          Ton action pratique pour aujourd&apos;hui
                        </p>
                        <p className="text-[9.5px] text-white/60">Mon défi concret du jour</p>
                      </div>
                    </div>
                    <span className="text-base">🎯</span>
                  </div>

                  <p className="text-xs font-medium text-white leading-relaxed bg-[#082253] p-3 rounded-xl border border-[#0D3823]">
                    {defiBlock?.value ||
                      'Aujourd’hui, identifie une activité ou une conversation où tu as l’habitude d’agir en pilote automatique. Avant de t’y engager, murmure une courte prière de 5 secondes : « Jésus, je reste branché à toi dans cette situation. »'}
                  </p>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsDefiAccepted(!isDefiAccepted)
                        showInAppToast(
                          !isDefiAccepted ? '✓ Défi accepté pour aujourd’hui !' : 'Défi désactivé',
                        )
                      }}
                      className={cn(
                        'w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all shadow-xs',
                        isDefiAccepted
                          ? 'bg-[#10CFC9] text-[#04112A]'
                          : 'bg-[#3C76F1] text-white hover:bg-[#10CFC9] hover:text-[#04112A]',
                      )}
                    >
                      <Check className="size-3.5" />
                      <span>
                        {isDefiAccepted ? 'Défi accepté avec foi !' : "J'accepte le défi du jour"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsReminderSet(!isReminderSet)
                        showInAppToast(
                          !isReminderSet ? '🔔 Rappel programmé à 14h00 sur ton téléphone' : 'Rappel annulé',
                        )
                      }}
                      className={cn(
                        'w-full flex items-center justify-center gap-2 rounded-xl border py-2 text-[11px] font-bold transition-colors',
                        isReminderSet
                          ? 'border-[#FFBB38] text-[#FFBB38] bg-[#FFBB38]/10'
                          : 'border-[#0D3823] text-white/70 hover:text-white',
                      )}
                    >
                      <Bell className="size-3 text-[#FFBB38]" />
                      <span>
                        {isReminderSet ? 'Rappel fixé à 14h00 ✓' : '🔔 ⏰ Me rappeler ce défi à 14h00'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Prions ensemble (Prière finale guidée) */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-black uppercase tracking-wider text-[#10CFC9] flex items-center gap-1.5">
                      <span>🙏</span>
                      <span>PRIONS ENSEMBLE</span>
                    </span>
                    <span className="text-[9.5px] text-white/60">Recueillement</span>
                  </div>

                  <p className="text-xs leading-relaxed italic text-white/95 bg-[#082253] p-3.5 rounded-xl border border-[#0D3823]">
                    «{' '}
                    {finalPrayerBlock?.value ||
                      '« Père céleste, merci d’être le sage Vigneron de ma vie. Même quand la taille est inconfortable, je choisis de te faire confiance. Jésus, je veux demeurer en toi aujourd’hui : à l’école, à l’université, au bureau et dans ma famille. Que ma vie porte un fruit d’amour et de paix. Amen. »'}{' '}
                    »
                  </p>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* ÉCRAN DE VICTOIRE SPIRITUELLE & PARTAGE */}
            {/* ============================================================ */}
            {currentStep === 'victory' && (
              <div className="space-y-4 animate-in zoom-in-95 duration-300">
                {/* Celebration Icon */}
                <div className="flex flex-col items-center justify-center pt-3 text-center space-y-2">
                  <div className="grid size-16 place-items-center rounded-full bg-[#04112A] border-2 border-[#10CFC9] shadow-[0_0_35px_rgba(30,198,119,0.3)]">
                    <span className="text-2xl">🎉</span>
                  </div>
                  <span className="rounded-full bg-[#3C76F1] px-3 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                    ✨ Victoire Spirituelle
                  </span>
                  <h2 className="text-lg font-black text-white leading-tight">
                    Gloire à Dieu ! Ton rendez-vous du jour est validé.
                  </h2>
                  <p className="text-[11px] text-white/70 leading-relaxed px-4">
                    Tu as pris ce temps précieux pour nourrir ton âme et renouveler tes forces
                    devant Dieu.
                  </p>
                </div>

                {/* Streak Card (🔥 Série de 9 jours) */}
                <div className="rounded-2xl border border-[#FFBB38]/40 bg-gradient-to-r from-[#2b1c05] to-[#1a1102] p-3.5 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#FFBB38]/20 text-lg text-[#FFBB38]">
                    🔥
                  </span>
                  <div>
                    <p className="text-xs font-black text-[#FFBB38]">
                      Série de 9 jours consécutifs
                    </p>
                    <p className="text-[10px] text-white/80">
                      Fidélité remarquable • Ton habitude spirituelle grandit chaque jour !
                    </p>
                  </div>
                </div>

                {/* Community Presence Card */}
                <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-3.5 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#3C76F1] text-white">
                    <Heart className="size-4 fill-white text-white" />
                  </span>
                  <div>
                    <p className="text-xs font-black text-white">
                      14 850 jeunes ont médité aujourd&apos;hui avec toi à travers l&apos;Afrique
                      francophone
                    </p>
                    <p className="text-[10px] text-[#CED3DD]">
                      Unis dans la même foi et la prière de Dakar à Abidjan et Kinshasa 🌍
                    </p>
                  </div>
                </div>

                {/* WhatsApp Status Card Section */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="font-black text-[#10CFC9] flex items-center gap-1">
                      <BookOpen className="size-3" />
                      <span>VISUEL STATUT WHATSAPP</span>
                    </span>
                    <span className="text-white/60 font-bold">Format carré • 1 clic</span>
                  </div>

                  {/* Embedded Card Preview */}
                  <div className="rounded-2xl border border-[#0D3823] bg-[#04112A] p-4 text-center space-y-3">
                    <span className="inline-block rounded-full bg-[#082253] px-3 py-1 text-[9.5px] font-black tracking-wider text-[#10CFC9] border border-[#0D3823]">
                      RDV • LIGUE POUR LA LECTURE DE LA BIBLE
                    </span>

                    <p className="text-xs font-serif italic text-white leading-relaxed px-2">
                      « Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je
                      demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire. »
                    </p>

                    <p className="text-[11px] font-black text-[#10CFC9] tracking-widest">
                      — JEAN 15.5
                    </p>

                    <div className="pt-2 border-t border-[#0D3823] flex items-center justify-between text-[9.5px] text-white/50">
                      <span>Personnaliser en image 🎨</span>
                      <span>9:16 &amp; 1:1</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenVerseCard) onOpenVerseCard()
                        else showInAppToast('🎨 Verse Card Modal ouvert !')
                      }}
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#3C76F1] py-2.5 text-xs font-black text-white hover:bg-[#10CFC9] hover:text-[#04112A] transition-colors shadow-md"
                    >
                      <Palette className="size-3.5" />
                      <span>Personnaliser &amp; Partager en image (9:16 &amp; Thèmes)</span>
                    </button>

                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `« Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit. » (Jean 15.5)\n\nMéditation du jour sur RDV The App ✨`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#10CFC9] py-2.5 text-xs font-black text-[#04112A] hover:bg-[#19b068] transition-colors"
                    >
                      <MessageCircle className="size-3.5 fill-[#04112A]" />
                      <span>Partager sur mon statut WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setCurrentStep(1)
                        showInAppToast('Retour à l’accueil de la méditation')
                      }}
                      className="w-full text-center py-2 text-[11px] font-bold text-white/60 hover:text-white"
                    >
                      Terminer et retourner à l&apos;accueil
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* STICKY BOTTOM NAVIGATION BAR (when not in victory screen) */}
          {currentStep !== 'victory' && (
            <div className="sticky bottom-0 z-20 bg-[#082253]/95 backdrop-blur-md p-3 border-t border-[#0D3823] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  if (currentStep > 1) setCurrentStep((currentStep - 1) as 1 | 2 | 3)
                }}
                disabled={currentStep === 1}
                className="px-3 py-2 text-xs font-bold text-white/60 hover:text-white disabled:opacity-30 transition-colors"
              >
                &lt; Précédent
              </button>

              <button
                type="button"
                onClick={() => {
                  if (currentStep === 1) setCurrentStep(2)
                  else if (currentStep === 2) setCurrentStep(3)
                  else if (currentStep === 3) setCurrentStep(4)
                  else if (currentStep === 4) setCurrentStep('victory')
                }}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#3C76F1] px-4 py-2 text-xs font-black text-white hover:bg-[#10CFC9] hover:text-[#04112A] transition-colors shadow-md"
              >
                <span>
                  {currentStep === 1
                    ? 'Lire la Bible (2/4)'
                    : currentStep === 2
                    ? 'J’ai lu le passage • Méditer (Étape 3)'
                    : currentStep === 3
                    ? 'C’est clair pour moi • Passer à l’action (4/4)'
                    : '✨ Dire Amen & Valider 🙏'}
                </span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Floating in-app simulation toast */}
        {inAppToast && (
          <div className="absolute bottom-16 left-4 right-4 z-50 rounded-2xl bg-[#10CFC9] px-3.5 py-2 text-center text-xs font-black text-[#04112A] shadow-xl animate-in fade-in slide-in-from-bottom-2">
            {inAppToast}
          </div>
        )}
      </div>
    </div>
  )
}
