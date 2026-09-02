'use client'

import { useState, useMemo, useEffect, Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  ChevronLeft,
  Copy,
  CheckCircle2,
  X,
  BookOpen,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Calendar as CalendarIcon,
  Smartphone,
  Share2,
} from 'lucide-react'
import { EditorTopBand } from '@/components/editor-top-band'
import { StepColumn } from '@/components/step-column'
import { MeditationPreview } from '@/components/meditation-preview'
import { VerseCardModal } from '@/components/verse-card-modal'
import { PrintMeditationModal } from '@/components/print-meditation-modal'
import { PushNotificationModal } from '@/components/push-notification-modal'
import { SeriesModal } from '@/components/series-modal'
import {
  createEmpty4Steps,
  createStandard4Steps,
  uid,
  type Step,
  type BlockKind,
  THEMATIC_SERIES_LIST,
  type ThematicSeries,
} from '@/lib/meditation'

function EditorContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialTitleParam = searchParams.get('title')
  const isNewParam = searchParams.get('new') === 'true'
  const initialDayParam = searchParams.get('day')
  const initialMonthParam = searchParams.get('month')

  // If new=true, everything is completely blank (Vierge)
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

  // Pristine empty steps if blank mode, filled steps if editing existing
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
  const [showSeriesModal, setShowSeriesModal] = useState(false)
  const [currentSeries, setCurrentSeries] = useState<ThematicSeries | null>(() => THEMATIC_SERIES_LIST[0])
  const [currentSeriesEpisode, setCurrentSeriesEpisode] = useState(3)
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null)

  const publishDate = `${selectedDay} ${selectedMonth.toLowerCase()} ${selectedYear}`

  // Primary verse extraction for the social card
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

  // Calculate completed sections (sections with at least 1 non-empty block)
  const completedSectionsCount = useMemo(() => {
    return steps.filter((s) => s.blocks.some((b) => b.value.trim().length > 0)).length
  }, [steps])

  const totalSectionsCount = steps.length
  const progressPercent = Math.round(
    (completedSectionsCount / Math.max(totalSectionsCount, 1)) * 100,
  )

  // Calculate total word count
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
      showToast(`Passage biblique et audio « ${refText} » insérés dans l'étape 2 !`)
    }
  }

  function handleResetToEmpty() {
    setSteps(createEmpty4Steps())
    showToast('Toutes les étapes ont été remises à zéro (mode vierge).')
  }

  function handleSave() {
    showToast(`Méditation « ${title || 'Sans titre'} » enregistrée en brouillon.`)
  }

  // Keyboard Shortcut: Ctrl+S / Cmd+S to save draft instantly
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
    showToast(`🎉 Méditation « ${title || 'Sans titre'} » publiée avec succès pour le ${publishDate} !`)
  }

  function handleDateChange(day: number, month: string, year: number) {
    setSelectedDay(day)
    setSelectedMonth(month)
    setSelectedYear(year)
    showToast(`Date de publication définie au ${day} ${month.toLowerCase()} ${year}`)
  }

  return (
    <div className="min-h-dvh bg-[#F4FAF6] text-[#183132] flex flex-col selection:bg-[#D0FF71] selection:text-[#004D43]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#27EAA6]/50 bg-white px-5 py-3.5 text-xs font-bold text-[#183132] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#004D43]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Featured Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-[#183132]">Visuel à la une</h3>
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative mb-4 overflow-hidden rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]">
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Aperçu image à la une"
                width={400}
                height={200}
                className="h-44 w-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-[#183132]">
                URL de l&apos;image
              </label>
              <input
                type="text"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://..."
                className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3.5 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="h-11 w-full rounded-2xl bg-[#004D43] text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
              >
                Valider l&apos;image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bible Import Modal */}
      {showBibleImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <BookOpen className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#183132]">Importer depuis les Bibles</h3>
                  <p className="text-[11px] text-[#4e6b66]">Sélectionnez un passage biblique pour l&apos;étape 2</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBibleImportModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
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
                  className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 p-3.5 hover:border-[#004D43] hover:bg-[#EBFFF5] transition-all cursor-pointer space-y-1.5 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#183132] group-hover:text-[#004D43]">
                      {p.ref}
                    </span>
                    <span className="text-[10px] font-bold text-[#004D43] bg-white px-2 py-0.5 rounded-md border border-[#27EAA6]/30 shadow-2xs">
                      Insérer +
                    </span>
                  </div>
                  <p className="text-xs text-[#4e6b66] line-clamp-2 not-italic font-sans leading-relaxed">
                    « {p.text} »
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE SMARTPHONE PREVIEW MODAL */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xl animate-in zoom-in-95 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#d2ebe0] pb-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <Smartphone className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#183132]">Aperçu Mobile Réel (Smartphone)</h3>
                  <p className="text-[10.5px] text-[#4e6b66]">Rendu exact sur l&apos;application des jeunes</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <MeditationPreview
              title={title}
              teaser={teaser}
              steps={steps}
              publishDate={publishDate}
              featuredImage={featuredImage}
            />
          </div>
        </div>
      )}

      {/* VERSE CARD GENERATOR MODAL FOR WHATSAPP */}
      <VerseCardModal
        isOpen={showVerseCardModal}
        onClose={() => setShowVerseCardModal(false)}
        verseText={primaryVerse.text}
        verseReference={primaryVerse.ref}
        meditationTitle={title || 'Méditation du jour'}
        publishDate={publishDate}
        onToast={showToast}
      />

      {/* TOP NAVIGATION BAR (Spacious, Minimalist, Elegant) */}
      <header className="sticky top-0 z-40 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3 sm:px-6 lg:px-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-4">
          {/* Left: Back Link & Breadcrumb */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              aria-label="Retour au tableau de bord"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3 py-1.5 text-xs font-bold text-[#183132] shadow-2xs hover:bg-[#EBFFF5] hover:border-[#004D43]/30 transition-all"
            >
              <ChevronLeft className="size-4 text-[#004D43]" />
              <span>Tableau de bord</span>
            </Link>

            <span className="text-xs text-[#4e6b66] hidden sm:inline">/</span>
            <span className="text-xs font-bold text-[#183132] hidden sm:inline">
              {isBlankMode ? 'Nouvelle composition (Vierge)' : `Édition · ${title || 'Méditation'}`}
            </span>
          </div>

          {/* Center: Progress & Status Pill */}
          <div className="flex items-center gap-3 rounded-full border border-[#d2ebe0] bg-white px-4 py-1.5 shadow-2xs">
            <span className="text-xs font-bold text-[#183132]">
              {completedSectionsCount} / {totalSectionsCount} étapes rédigées
            </span>
            <div className="h-2 w-20 overflow-hidden rounded-full bg-[#F4FAF6]">
              <div
                className="h-full bg-gradient-to-r from-[#27EAA6] to-[#004D43] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-black text-[#004D43]">
              {progressPercent}%
            </span>
          </div>

          {/* Right: Quick Tools */}
          <div className="flex items-center gap-2.5">
            {/* Auto-saved indicator */}
            {lastSavedTime && (
              <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-bold text-[#004D43] bg-[#EBFFF5] px-2.5 py-1 rounded-xl border border-[#27EAA6]/40">
                <span className="size-1.5 rounded-full bg-[#27EAA6] animate-pulse" />
                Sauvegardé {lastSavedTime}
              </span>
            )}

            {/* Mobile Preview CTA */}
            <button
              type="button"
              onClick={() => setShowPreviewModal(true)}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#004D43] px-3.5 py-1.5 text-xs font-bold text-[#D0FF71] hover:bg-[#183132] transition-colors shadow-2xs"
            >
              <Smartphone className="size-3.5 text-[#D0FF71]" />
              <span>Aperçu Mobile</span>
            </button>

            {/* Verse Card CTA */}
            <button
              type="button"
              onClick={() => setShowVerseCardModal(true)}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] px-3 py-1.5 text-xs font-bold text-[#004D43] hover:bg-[#EBFFF5]/80 transition-colors shadow-2xs"
              title="Générer le visuel du verset pour statuts WhatsApp"
            >
              <Share2 className="size-3.5 text-[#004D43]" />
              <span className="hidden md:inline">Carte WhatsApp</span>
            </button>

            {/* Bible modal CTA */}
            <button
              type="button"
              onClick={() => setShowBibleImportModal(true)}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3 py-1.5 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5] transition-colors shadow-2xs"
            >
              <BookOpen className="size-3.5 text-[#004D43]" />
              <span className="hidden md:inline">Bibles</span>
            </button>

            <button
              type="button"
              onClick={handleResetToEmpty}
              title="Vider toutes les étapes pour repartir de zéro"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3 py-1.5 text-xs font-semibold text-[#4e6b66] hover:bg-rose-50 hover:text-rose-600 transition-colors shadow-2xs"
            >
              <span>Vider</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN BODY CONTENT (Airy, Spacious, Breath of Fresh Air) */}
      <main className="mx-auto w-full max-w-[1560px] flex-1 px-4 py-6 sm:px-6 lg:px-8 space-y-8">
        {/* ZONE 1 — AIRY TOP COMPOSITION CARD */}
        <EditorTopBand
          title={title}
          teaser={teaser}
          publishDate={publishDate}
          selectedDay={selectedDay}
          selectedMonth={selectedMonth}
          selectedYear={selectedYear}
          featuredImage={featuredImage}
          totalWords={totalWords}
          seriesTitle={currentSeries?.title}
          seriesEpisode={currentSeriesEpisode}
          seriesTotal={currentSeries?.totalDays}
          onTitleChange={setTitle}
          onTeaserChange={setTeaser}
          onSelectDate={handleDateChange}
          onImageChange={setFeaturedImage}
          onOpenImageModal={() => setShowImageModal(true)}
          onOpenVerseCardModal={() => setShowVerseCardModal(true)}
          onOpenSeriesModal={() => setShowSeriesModal(true)}
          onOpenPrintModal={() => setShowPrintModal(true)}
          onOpenPushModal={() => setShowPushModal(true)}
          onSave={handleSave}
          onSaveAndClose={handleSaveAndClose}
          onPublish={handlePublish}
        />

        {/* ZONE 2 — THE 4 STEP WORKSPACE (Generous spacing, Chiron Color coding) */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#d2ebe0] pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                Les 4 Étapes de la Méditation Quotidienne
              </h2>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Chaque étape guide le jeune pas à pas, de la prière initiale au défi pratique du jour.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#4e6b66]">
              <span className="size-2 rounded-full bg-[#27EAA6]" />
              <span>Format standardisé Ligue pour la Lecture de la Bible</span>
            </div>
          </div>

          {/* 4 Step Columns Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 items-stretch w-full">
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
      </main>

      {/* 1. Modal Aperçu Smartphone Réel */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-3xl bg-white/95 p-4 sm:p-6 shadow-2xl animate-in zoom-in-95 my-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#d2ebe0] mb-2">
              <div className="flex items-center gap-2">
                <Smartphone className="size-4 text-[#004D43]" />
                <span className="text-xs font-bold text-[#183132]">Simulateur Application Mobile RDV</span>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="grid size-7 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>
            <MeditationPreview
              title={title}
              teaser={teaser}
              steps={steps}
              publishDate={publishDate}
              featuredImage={featuredImage}
              seriesTitle={currentSeries?.title}
              seriesEpisode={currentSeriesEpisode}
              seriesTotal={currentSeries?.totalDays}
            />
          </div>
        </div>
      )}

      {/* 2. Modal Carte Verset WhatsApp */}
      <VerseCardModal
        isOpen={showVerseCardModal}
        onClose={() => setShowVerseCardModal(false)}
        verseText={primaryVerse.text}
        verseReference={primaryVerse.ref}
        meditationTitle={title || 'Méditation du jour'}
        publishDate={publishDate}
        onToast={showToast}
      />

      {/* 3. Modal Fiche Imprimable A4 / PDF */}
      <PrintMeditationModal
        isOpen={showPrintModal}
        onClose={() => setShowPrintModal(false)}
        title={title}
        teaser={teaser}
        publishDate={publishDate}
        steps={steps}
      />

      {/* 4. Modal Programmation des Notifications Push & WhatsApp */}
      <PushNotificationModal
        isOpen={showPushModal}
        onClose={() => setShowPushModal(false)}
        meditationTitle={title}
        verseReference={primaryVerse.ref}
        challengeText={steps[3]?.blocks[0]?.value}
        publishDate={publishDate}
        onToast={showToast}
      />

      {/* 5. Modal Gestionnaire de Séries Thématiques */}
      <SeriesModal
        isOpen={showSeriesModal}
        onClose={() => setShowSeriesModal(false)}
        currentSeriesId={currentSeries?.id}
        currentSeriesEpisode={currentSeriesEpisode}
        onSelectSeries={(series, ep) => {
          setCurrentSeries(series)
          setCurrentSeriesEpisode(ep)
        }}
        onToast={showToast}
      />
    </div>
  )
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-[#F4FAF6] text-sm font-semibold text-[#4e6b66]">
          Chargement de l&apos;éditeur…
        </div>
      }
    >
      <EditorContent />
    </Suspense>
  )
}
