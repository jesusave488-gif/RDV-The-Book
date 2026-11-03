'use client'

import { useState, useMemo, useEffect, Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  ChevronLeft,
  CheckCircle2,
  X,
  BookOpen,
  Sparkles,
  Smartphone,
  Share2,
  SplitSquareVertical,
  Columns,
  Check,
  Eye,
} from 'lucide-react'
import { EditorTopBand } from '@/components/editor-top-band'
import { StepColumn } from '@/components/step-column'
import { MeditationPreview } from '@/components/meditation-preview'
import { VerseCardModal } from '@/components/verse-card-modal'
import { PrintMeditationModal } from '@/components/print-meditation-modal'
import { PushNotificationModal } from '@/components/push-notification-modal'
import { BookImportModal } from '@/components/book-import-modal'
import {
  createEmpty4Steps,
  createStandard4Steps,
  uid,
  type Step,
  type BlockKind,
} from '@/lib/meditation'

function EditorContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialTitleParam = searchParams.get('title')
  const isNewParam = searchParams.get('new') === 'true'
  const initialDayParam = searchParams.get('day')
  const initialMonthParam = searchParams.get('month')

  const isBlankMode = isNewParam || !initialTitleParam

  const [title, setTitle] = useState(() => {
    if (isBlankMode) return ''
    return initialTitleParam || ''
  })

  const [teaser, setTeaser] = useState(() => {
    if (isBlankMode) return ''
    return 'Quel est le choix le plus radical que tu aies fait récemment ? Suivre Jésus, c’est parfois tout laisser…'
  })

  const [selectedDay, setSelectedDay] = useState(() => {
    if (initialDayParam && !isNaN(Number(initialDayParam))) {
      return Number(initialDayParam)
    }
    return 31
  })

  const [selectedMonth, setSelectedMonth] = useState(() => {
    if (initialMonthParam) return initialMonthParam
    return 'Août'
  })

  const [selectedYear, setSelectedYear] = useState(2026)
  const [featuredImage, setFeaturedImage] = useState('/meditation-featured.png')

  // Live Studio Split View toggle (Apple Xcode style)
  const [isStudioSplit, setIsStudioSplit] = useState(false)

  const [steps, setSteps] = useState<Step[]>(() => {
    if (isBlankMode) {
      return createEmpty4Steps()
    }
    return createStandard4Steps(initialTitleParam, Number(initialDayParam) || 31)
  })

  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [showImageModal, setShowImageModal] = useState(false)
  const [showBibleImportModal, setShowBibleImportModal] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)
  const [showVerseCardModal, setShowVerseCardModal] = useState(false)
  const [showPrintModal, setShowPrintModal] = useState(false)
  const [showPushModal, setShowPushModal] = useState(false)
  const [showBookImportModal, setShowBookImportModal] = useState(false)
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null)

  const publishDate = `${selectedDay} ${selectedMonth.toLowerCase()} ${selectedYear}`

  const primaryVerse = useMemo(() => {
    const bibleStep = steps[1]
    const bibleBlock = bibleStep?.blocks.find((b) => b.kind === 'bible')
    if (bibleBlock && bibleBlock.value.trim()) {
      const parts = bibleBlock.value.split(/—|«|»/)
      return {
        ref: bibleBlock.reference || parts[0]?.trim() || 'Jean 15:5',
        text: parts[1]?.trim() || bibleBlock.value,
      }
    }
    return {
      ref: 'Jean 15:5',
      text: 'Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit.',
    }
  }, [steps])

  // Anti-loss LocalStorage Auto-save
  useEffect(() => {
    if (typeof window === 'undefined') return
    const timer = setTimeout(() => {
      try {
        const draftKey = `rdv_draft_${selectedDay}_${selectedMonth}_${selectedYear}`
        const draft = {
          title,
          teaser,
          selectedDay,
          selectedMonth,
          selectedYear,
          steps,
          savedAt: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        }
        localStorage.setItem(draftKey, JSON.stringify(draft))
        setLastSavedTime(draft.savedAt)
      } catch (err) {
        console.error(err)
      }
    }, 1200)

    return () => clearTimeout(timer)
  }, [title, teaser, selectedDay, selectedMonth, selectedYear, steps])

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  const completedSectionsCount = useMemo(() => {
    return steps.filter((s) => s.blocks.some((b) => b.value.trim().length > 0)).length
  }, [steps])

  const totalSectionsCount = steps.length
  const progressPercent = Math.round(
    (completedSectionsCount / Math.max(totalSectionsCount, 1)) * 100,
  )

  const totalWords = useMemo(() => {
    let count = (title + ' ' + teaser).trim().split(/\s+/).filter(Boolean).length
    for (const step of steps) {
      for (const b of step.blocks) {
        count += b.value.trim().split(/\s+/).filter(Boolean).length
      }
    }
    return count
  }, [title, teaser, steps])

  function updateStep(stepId: string, updater: (step: Step) => Step) {
    setSteps((prev) => prev.map((s) => (s.id === stepId ? updater(s) : s)))
  }

  function handleAddBlock(stepId: string, kind: BlockKind) {
    updateStep(stepId, (s) => ({
      ...s,
      blocks: [
        ...s.blocks,
        {
          id: uid('block'),
          kind,
          value: '',
          pageNumber: kind === 'book-bridge' ? `Page ${selectedDay * 8} · RDV The Book` : undefined,
        },
      ],
    }))
  }

  function handleUpdateBlock(stepId: string, blockId: string, value: string) {
    updateStep(stepId, (s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.id === blockId ? { ...b, value } : b)),
    }))
  }

  function handleUpdatePageNumber(stepId: string, blockId: string, pageNumber: string) {
    updateStep(stepId, (s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.id === blockId ? { ...b, pageNumber } : b)),
    }))
  }

  function handleUpdateAudioUrl(stepId: string, blockId: string, audioUrl: string) {
    updateStep(stepId, (s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.id === blockId ? { ...b, audioUrl } : b)),
    }))
  }

  function handleDeleteBlock(stepId: string, blockId: string) {
    updateStep(stepId, (s) => ({
      ...s,
      blocks: s.blocks.filter((b) => b.id !== blockId),
    }))
  }

  function handleMoveBlockUp(stepId: string, blockIndex: number) {
    if (blockIndex <= 0) return
    updateStep(stepId, (s) => {
      const newBlocks = [...s.blocks]
      const temp = newBlocks[blockIndex]
      newBlocks[blockIndex] = newBlocks[blockIndex - 1]
      newBlocks[blockIndex - 1] = temp
      return { ...s, blocks: newBlocks }
    })
  }

  function handleMoveBlockDown(stepId: string, blockIndex: number) {
    updateStep(stepId, (s) => {
      if (blockIndex >= s.blocks.length - 1) return s
      const newBlocks = [...s.blocks]
      const temp = newBlocks[blockIndex]
      newBlocks[blockIndex] = newBlocks[blockIndex + 1]
      newBlocks[blockIndex + 1] = temp
      return { ...s, blocks: newBlocks }
    })
  }

  function handleImportBiblePassage(refText: string, content: string) {
    const bibleStep = steps[1]
    if (bibleStep) {
      updateStep(bibleStep.id, (s) => ({
        ...s,
        blocks: [
          ...s.blocks,
          {
            id: uid('block'),
            kind: 'bible',
            reference: refText,
            audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
            value: `${refText} — « ${content} »`,
          },
        ],
      }))
      setShowBibleImportModal(false)
      showToast(`Passage biblique « ${refText} » inséré dans l’étape 2.`)
    }
  }

  function handleBookImport(data: { title: string; teaser: string; steps: Step[] }) {
    setTitle(data.title)
    setTeaser(data.teaser)
    setSteps(data.steps)
    setShowBookImportModal(false)
    showToast('Méditation importée depuis le livre RDV avec succès.')
  }

  function handleResetToEmpty() {
    setSteps(createEmpty4Steps())
    showToast('Toutes les étapes ont été remises à zéro.')
  }

  function handleSave() {
    showToast(`Méditation « ${title || 'Sans titre'} » enregistrée en brouillon.`)
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        handleSave()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [title])

  function handleSaveAndClose() {
    showToast('Enregistrement effectué. Retour au tableau de bord…')
    setTimeout(() => {
      router.push('/dashboard')
    }, 600)
  }

  function handlePublish() {
    showToast(`🎉 Méditation « ${title || 'Sans titre'} » publiée pour le ${publishDate} !`)
  }

  function handleDateChange(day: number, month: string, year: number) {
    setSelectedDay(day)
    setSelectedMonth(month)
    setSelectedYear(year)
    showToast(`Date définie au ${day} ${month.toLowerCase()} ${year}`)
  }

  return (
    <div className="landing min-h-dvh bg-[#FBFBFD] text-[var(--ink)] flex flex-col selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--ink)] px-5 py-2.5 text-[13px] font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <Check className="size-4 text-[#1DB954]" strokeWidth={2.5} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar Apple Glassmorphism */}
      <header className="glass-nav sticky top-0 z-40 px-5 py-3">
        <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-4">
          {/* Left: Back & Breadcrumb */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              aria-label="Retour au tableau de bord"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] hover:border-[var(--ink)]/20 shadow-2xs"
            >
              <ChevronLeft className="size-3.5" />
              <span>Tableau de bord</span>
            </Link>

            <span className="text-[12px] text-[var(--ink-3)] hidden sm:inline">/</span>
            <span className="text-[12px] font-semibold text-[var(--ink)] truncate max-w-[200px] hidden sm:inline">
              {title || 'Nouvelle méditation'}
            </span>
          </div>

          {/* Center: Completion Pill */}
          <div className="flex items-center gap-2.5 rounded-full border border-[var(--hairline)] bg-white/80 px-4 py-1.5 shadow-2xs backdrop-blur-md">
            <span className="text-[12px] font-medium text-[var(--ink-2)]">
              {completedSectionsCount} / {totalSectionsCount} étapes
            </span>
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#F0F2F6]">
              <div
                className="h-full bg-[#3C76F1] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-[11px] font-bold text-[#3C76F1]">
              {progressPercent}%
            </span>
          </div>

          {/* Right: Quick Action Controls */}
          <div className="flex items-center gap-2">
            {/* Autosave status */}
            {lastSavedTime && (
              <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#1E824C] bg-[#E9F7EF] px-3 py-1 rounded-full">
                <span className="size-1.5 rounded-full bg-[#1DB954]" />
                Enregistré {lastSavedTime}
              </span>
            )}

            {/* Studio Split View Toggle (Desktop only) */}
            <button
              type="button"
              onClick={() => setIsStudioSplit((prev) => !prev)}
              className={`hidden lg:inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                isStudioSplit
                  ? 'bg-[var(--ink)] text-white shadow-xs'
                  : 'border border-[var(--hairline)] bg-white text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
              title="Afficher l'iPhone en direct à côté de l'éditeur"
            >
              <SplitSquareVertical className="size-3.5" />
              <span>Studio iPhone {isStudioSplit ? 'Activé' : 'Split'}</span>
            </button>

            {/* Mobile Preview Modal Trigger */}
            <button
              type="button"
              onClick={() => setShowPreviewModal(true)}
              className="inline-flex lg:hidden items-center gap-1.5 rounded-full bg-[#3C76F1] px-3.5 py-1.5 text-[12px] font-medium text-white shadow-xs"
            >
              <Smartphone className="size-3.5" />
              <span>Aperçu</span>
            </button>

            {/* Bibles Modal Trigger */}
            <button
              type="button"
              onClick={() => setShowBibleImportModal(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white px-3 py-1.5 text-[12px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--paper)]"
            >
              <BookOpen className="size-3.5 text-[#3C76F1]" />
              <span className="hidden md:inline">Bibles</span>
            </button>

            <button
              type="button"
              onClick={handleResetToEmpty}
              title="Vider les étapes pour repartir à zéro"
              className="inline-flex items-center rounded-full border border-[var(--hairline)] bg-white px-3 py-1.5 text-[12px] font-medium text-[var(--ink-3)] hover:text-[#FF4040] hover:bg-[#FFF4E5]"
            >
              <span>Vider</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Body */}
      <main className="mx-auto w-full max-w-[1560px] flex-1 px-5 py-7 sm:px-8 sm:py-8">
        <div className={`grid gap-8 items-start ${isStudioSplit ? 'lg:grid-cols-12' : 'grid-cols-1'}`}>
          
          {/* Left Column: Top Band + 4 Steps Workspace */}
          <div className={`space-y-7 ${isStudioSplit ? 'lg:col-span-8' : 'w-full'}`}>
            {/* Top Composition Band */}
            <EditorTopBand
              title={title}
              teaser={teaser}
              publishDate={publishDate}
              selectedDay={selectedDay}
              selectedMonth={selectedMonth}
              selectedYear={selectedYear}
              featuredImage={featuredImage}
              totalWords={totalWords}
              onTitleChange={setTitle}
              onTeaserChange={setTeaser}
              onSelectDate={handleDateChange}
              onImageChange={setFeaturedImage}
              onOpenImageModal={() => setShowImageModal(true)}
              onOpenVerseCardModal={() => setShowVerseCardModal(true)}
              onOpenPrintModal={() => setShowPrintModal(true)}
              onOpenPushModal={() => setShowPushModal(true)}
              onOpenBookImportModal={() => setShowBookImportModal(true)}
              onSave={handleSave}
              onSaveAndClose={handleSaveAndClose}
              onPublish={handlePublish}
            />

            {/* 4 Step Columns Workspace */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                <div>
                  <h2 className="headline text-[22px] sm:text-[26px] tracking-tight text-[var(--ink)]">
                    Les 4 Étapes Pédagogiques
                  </h2>
                  <p className="text-[13px] text-[var(--ink-3)] mt-0.5">
                    Structure guidée : Pause, Bible, Médite et Vis-le.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[12px] text-[var(--ink-2)]">
                  <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
                  <span>Gabarit officiel LLB</span>
                </div>
              </div>

              {/* Responsive Columns Grid */}
              <div
                className={`grid gap-5 items-stretch ${
                  isStudioSplit
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
                }`}
              >
                {steps.map((step, i) => (
                  <StepColumn
                    key={step.id}
                    index={i + 1}
                    title={step.title}
                    subtitle={step.subtitle}
                    icon={step.icon}
                    headerBg={step.headerBg}
                    accentText={step.accentText}
                    accentBorder={step.accentBorder}
                    badgeBg={step.badgeBg}
                    stepNumberColor={step.stepNumberColor}
                    blocks={step.blocks}
                    onTitleChange={(val) =>
                      updateStep(step.id, (s) => ({ ...s, title: val }))
                    }
                    onAddBlock={(kind) => handleAddBlock(step.id, kind)}
                    onUpdateBlock={(blockId, val) =>
                      handleUpdateBlock(step.id, blockId, val)
                    }
                    onUpdatePageNumber={(blockId, page) =>
                      handleUpdatePageNumber(step.id, blockId, page)
                    }
                    onUpdateAudioUrl={(blockId, url) =>
                      handleUpdateAudioUrl(step.id, blockId, url)
                    }
                    onDeleteBlock={(blockId) => handleDeleteBlock(step.id, blockId)}
                    onMoveBlockUp={(blockIdx) => handleMoveBlockUp(step.id, blockIdx)}
                    onMoveDown={(blockIdx) => handleMoveBlockDown(step.id, blockIdx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive iPhone Simulator in Studio Split Mode */}
          {isStudioSplit && (
            <div className="hidden lg:block lg:col-span-4 sticky top-20">
              <div className="rounded-[32px] border border-[var(--hairline)] bg-white p-5 shadow-[0_12px_40px_-12px_rgba(11,22,48,0.08)]">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--hairline)] mb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#00C781] animate-pulse" />
                    <span className="text-[12px] font-semibold text-[var(--ink)]">
                      Aperçu iPhone en Direct
                    </span>
                  </div>
                  <Link
                    href="/application"
                    target="_blank"
                    className="text-[11px] font-medium text-[#3C76F1] hover:underline"
                  >
                    Ouvrir l’app complète ↗
                  </Link>
                </div>

                <div className="flex justify-center">
                  <div className="w-full max-w-[340px]">
                    <MeditationPreview
                      title={title}
                      teaser={teaser}
                      steps={steps}
                      publishDate={publishDate}
                      featuredImage={featuredImage}
                      onOpenVerseCard={() => setShowVerseCardModal(true)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Featured Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[28px] border border-[var(--hairline)] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-[var(--ink)]">Visuel à la une</h3>
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="grid size-8 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative mb-4 overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--paper)]">
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Aperçu visuel"
                width={400}
                height={200}
                className="h-44 w-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-[12px] font-semibold text-[var(--ink-2)]">
                URL de l&apos;image
              </label>
              <input
                type="text"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://..."
                className="h-11 w-full rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] px-3.5 text-[13px] text-[var(--ink)] outline-none focus:border-[#3C76F1] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="h-11 w-full rounded-full bg-[#3C76F1] text-[13px] font-medium text-white shadow-xs hover:bg-[#2F66DB] transition-all"
              >
                Valider l’image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bible Import Modal */}
      {showBibleImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-[28px] border border-[var(--hairline)] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--hairline)] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#ECF1FE] text-[#3C76F1]">
                  <BookOpen className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-[16px] font-bold text-[var(--ink)]">Importer un texte biblique</h3>
                  <p className="text-[12px] text-[var(--ink-3)]">Passages clés Segond 21 pour l’étape 2</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBibleImportModal(false)}
                className="grid size-8 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {[
                {
                  ref: 'Jean 15:1-8 (Segond 21)',
                  text: 'Moi, je suis le vrai cep, et mon Père est le vigneron. Tout sarment qui est en moi et qui ne porte pas de fruit, il le retranche ; et tout sarment qui porte du fruit, il l’émonde afin qu’il porte encore plus de fruit.',
                },
                {
                  ref: 'Romains 8:31-39 (Segond 21)',
                  text: 'Que dirons-nous donc de plus ? Si Dieu est pour nous, qui sera contre nous ? Rien ne pourra nous séparer de l’amour de Dieu manifesté en Jésus-Christ notre Seigneur.',
                },
                {
                  ref: 'Psaumes 23:1-6 (Segond 21)',
                  text: 'L’Éternel est mon berger : je ne manquerai de rien. Il me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.',
                },
                {
                  ref: 'Matthieu 6:25-34 (Segond 21)',
                  text: 'Ne vous inquiétez pas pour votre vie de ce que vous mangerez... Cherchez premièrement le royaume et la justice de Dieu, et toutes ces choses vous seront données par-dessus.',
                },
              ].map((p, i) => (
                <div
                  key={i}
                  onClick={() => handleImportBiblePassage(p.ref, p.text)}
                  className="rounded-2xl border border-[var(--hairline)] bg-white p-3.5 hover:border-[#3C76F1] hover:bg-[#FBFBFD] transition-all cursor-pointer space-y-1.5 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[var(--ink)]">
                      {p.ref}
                    </span>
                    <span className="text-[11px] font-semibold text-[#3C76F1]">
                      Insérer +
                    </span>
                  </div>
                  <p className="text-[12px] text-[var(--ink-2)] line-clamp-2 leading-relaxed">
                    « {p.text} »
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Smartphone Mobile Screen */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="relative w-auto max-w-[420px] rounded-[32px] border border-[var(--hairline)] bg-white p-4 shadow-2xl animate-in zoom-in-95 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-2 mb-2">
              <span className="text-[13px] font-bold text-[var(--ink)]">Aperçu Smartphone</span>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="grid size-7 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-3.5" />
              </button>
            </div>

            <MeditationPreview
              title={title}
              teaser={teaser}
              steps={steps}
              publishDate={publishDate}
              featuredImage={featuredImage}
              onOpenVerseCard={() => {
                setShowPreviewModal(false)
                setShowVerseCardModal(true)
              }}
            />
          </div>
        </div>
      )}

      {/* Modals Auxiliaires (WhatsApp, Print, Push, Book) */}
      <VerseCardModal
        isOpen={showVerseCardModal}
        onClose={() => setShowVerseCardModal(false)}
        verseText={primaryVerse.text}
        verseReference={primaryVerse.ref}
        meditationTitle={title || 'Méditation du jour'}
        publishDate={publishDate}
        onToast={showToast}
      />

      <PrintMeditationModal
        isOpen={showPrintModal}
        onClose={() => setShowPrintModal(false)}
        title={title}
        teaser={teaser}
        publishDate={publishDate}
        steps={steps}
      />

      <PushNotificationModal
        isOpen={showPushModal}
        onClose={() => setShowPushModal(false)}
        meditationTitle={title}
        verseReference={primaryVerse.ref}
        challengeText={steps[3]?.blocks[0]?.value}
        publishDate={publishDate}
        onToast={showToast}
      />

      <BookImportModal
        isOpen={showBookImportModal}
        onClose={() => setShowBookImportModal(false)}
        onImport={handleBookImport}
      />
    </div>
  )
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-[#FBFBFD] text-[13px] font-medium text-[var(--ink-3)]">
          Chargement de l’espace éditeur…
        </div>
      }
    >
      <EditorContent />
    </Suspense>
  )
}
