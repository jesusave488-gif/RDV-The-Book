'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ChevronLeft,
  Pencil,
  Eye,
  Copy,
  CheckCircle2,
  Calendar,
  ChevronRight,
  UploadCloud,
  Save,
  Send,
  Sparkles,
  Check,
  ImageIcon,
  X,
  FileText,
} from 'lucide-react'
import { EditorTopBand } from '@/components/editor-top-band'
import { StepColumn } from '@/components/step-column'
import { MeditationPreview } from '@/components/meditation-preview'
import {
  createStandard4Steps,
  uid,
  type Step,
  type BlockKind,
} from '@/lib/meditation'
import { cn } from '@/lib/utils'

type ViewMode = 'edit' | 'preview'

export default function Page() {
  const [view, setView] = useState<ViewMode>('edit')
  const [title, setTitle] = useState('Choix radical')
  const [teaser, setTeaser] = useState(
    'Quel est le choix le plus radical que tu aies fait récemment ? Suivre Jésus, c’est parfois tout laisser…',
  )
  const [selectedDay, setSelectedDay] = useState(31)
  const [selectedMonth, setSelectedMonth] = useState('Août')
  const [selectedYear, setSelectedYear] = useState(2026)
  const [featuredImage, setFeaturedImage] = useState('/meditation-featured.png')
  const [steps, setSteps] = useState<Step[]>(() => createStandard4Steps())
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [showImageModal, setShowImageModal] = useState(false)

  const publishDate = `${selectedDay} ${selectedMonth.toLowerCase()} ${selectedYear}`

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
      blocks: [...s.blocks, { id: uid('block'), kind, value: '' }],
    }))
  }

  function handleUpdateBlock(stepId: string, blockId: string, value: string) {
    updateStep(stepId, (s) => ({
      ...s,
      blocks: s.blocks.map((b) => (b.id === blockId ? { ...b, value } : b)),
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

  function handleDuplicateLayout() {
    setSteps(createStandard4Steps())
    showToast('Mise en page réinitialisée au modèle standard 4 étapes !')
  }

  function handleSave() {
    showToast('Méditation enregistrée avec succès.')
  }

  function handleSaveAndClose() {
    showToast('Enregistrement effectué. Redirection vers le tableau de bord…')
    setTimeout(() => {
      window.location.href = '/'
    }, 600)
  }

  function handlePublish() {
    showToast(`🎉 Méditation publiée avec succès pour le ${publishDate} !`)
  }

  function handleDateChange(day: number, month: string, year: number) {
    setSelectedDay(day)
    setSelectedMonth(month)
    setSelectedYear(year)
    showToast(`Date de publication définie au ${day} ${month.toLowerCase()} ${year}`)
  }

  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-rdv-green/40 bg-card px-5 py-3.5 text-xs font-semibold text-foreground shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-rdv-green" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Featured Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">Image à la une</h3>
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative mb-4 overflow-hidden rounded-2xl border border-border bg-muted">
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Aperçu image à la une"
                width={400}
                height={200}
                className="h-44 w-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-muted-foreground">
                URL de l&apos;image ou sélection
              </label>
              <input
                type="text"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://..."
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
              />
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="h-10 w-full rounded-xl bg-rdv-green text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
              >
                Valider l&apos;image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FIXED SLIM TOP BAR */}
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/95 backdrop-blur-md shadow-2xs">
        <div className="w-full px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left: Back + Brand Title */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                aria-label="Retour aux méditations"
                className="grid size-8.5 place-items-center rounded-xl border border-border/80 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <ChevronLeft className="size-4.5" aria-hidden />
              </Link>

              <div className="flex items-center gap-2.5">
                <span className="grid size-7.5 place-items-center rounded-lg bg-rdv-green text-xs font-black text-white shadow-xs">
                  R
                </span>
                <div className="leading-none">
                  <p className="text-xs font-bold text-foreground">RDV The App</p>
                  <p className="text-[10px] text-muted-foreground">Éditeur de méditation</p>
                </div>
              </div>
            </div>

            {/* Center: Live Progress Bar */}
            <div className="flex items-center gap-2.5 rounded-full border border-border/80 bg-card px-4 py-1 shadow-2xs">
              <span className="text-[11px] font-semibold text-foreground">
                {completedSectionsCount} / {totalSectionsCount} sections remplies
              </span>
              <div className="h-2 w-28 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-rdv-green transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-[10.5px] font-bold text-rdv-green">
                ({progressPercent}%)
              </span>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2.5">
              {/* Duplicate layout */}
              <button
                type="button"
                onClick={handleDuplicateLayout}
                title="Réinitialiser au modèle standard 4 étapes"
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
              >
                <Copy className="size-3.5" />
                <span>Gabarit 4 étapes</span>
              </button>

              {/* Edit / Preview segmented toggle */}
              <div className="flex items-center rounded-xl border border-border bg-muted/60 p-0.5">
                <button
                  type="button"
                  onClick={() => setView('edit')}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
                    view === 'edit'
                      ? 'bg-card text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Pencil className="size-3" />
                  Éditeur
                </button>
                <button
                  type="button"
                  onClick={() => setView('preview')}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
                    view === 'preview'
                      ? 'bg-card text-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Eye className="size-3" />
                  Aperçu
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* BODY CONTENT */}
      {view === 'preview' ? (
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-8 sm:px-6">
          <div className="mb-6 text-center">
            <h2 className="text-lg font-bold text-foreground">
              Aperçu Mobile de la méditation dans RDV The App
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Rendu final interactif visible par les jeunes chrétiens.
            </p>
          </div>
          <MeditationPreview
            title={title}
            teaser={teaser}
            steps={steps}
            publishDate={publishDate}
            featuredImage={featuredImage}
          />
        </main>
      ) : (
        <main className="w-full flex-1 px-4 py-5 sm:px-6 lg:px-8 space-y-6">
          {/* ZONE 1 — TOP BAND (Full width, horizontal row with 3 areas) */}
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
            onOpenPreview={() => setView('preview')}
            onSave={handleSave}
            onSaveAndClose={handleSaveAndClose}
            onPublish={handlePublish}
          />

          {/* ZONE 2 — THE 4 STEP COLUMNS (Full width, 4 equal columns spanning 100%) */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-foreground">
                Les 4 étapes de la méditation quotidienne
              </h2>
              <span className="text-xs text-muted-foreground">
                Gabarit interactif 4 étapes • Glisser pour réorganiser
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2 xl:grid-cols-4 items-stretch w-full">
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
                  blocks={step.blocks}
                  onTitleChange={(val) =>
                    updateStep(step.id, (s) => ({ ...s, title: val }))
                  }
                  onAddBlock={(kind) => handleAddBlock(step.id, kind)}
                  onUpdateBlock={(blockId, val) =>
                    handleUpdateBlock(step.id, blockId, val)
                  }
                  onDeleteBlock={(blockId) => handleDeleteBlock(step.id, blockId)}
                  onMoveBlockUp={(blockIdx) => handleMoveBlockUp(step.id, blockIdx)}
                  onMoveBlockDown={(blockIdx) => handleMoveBlockDown(step.id, blockIdx)}
                />
              ))}
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
