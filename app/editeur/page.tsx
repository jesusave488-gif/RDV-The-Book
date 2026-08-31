'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ChevronLeft,
  Pencil,
  Eye,
  Copy,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react'
import { EditorHeader } from '@/components/editor-header'
import { EditorSidebar } from '@/components/editor-sidebar'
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
  const [publishDate, setPublishDate] = useState('31 août 2026')
  const [featuredImage, setFeaturedImage] = useState('/meditation-featured.png')
  const [steps, setSteps] = useState<Step[]>(() => createStandard4Steps())
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  // Calculate completed sections (sections with at least one non-empty block)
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
    showToast('Enregistrement effectué. Redirection…')
    setTimeout(() => {
      window.location.href = '/'
    }, 700)
  }

  function handlePublish() {
    showToast('🎉 Méditation publiée avec succès pour le 31 août 2026 !')
  }

  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col">
      {/* Toast feedback banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-rdv-green/40 bg-card px-4 py-3 text-xs font-semibold text-foreground shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 text-rdv-green" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP BAR (Slim, fixed, z-20) */}
      <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1720px] items-center justify-between gap-4 px-3 py-2.5 sm:px-6">
          {/* Left: Back chevron + Logo + Title */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Retour aux méditations"
              className="grid size-8 place-items-center rounded-lg border border-border/70 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ChevronLeft className="size-4.5" aria-hidden />
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="grid size-7.5 place-items-center rounded-lg bg-rdv-green text-xs font-black text-white shadow-xs">
                R
              </span>
              <div className="leading-none">
                <p className="text-xs font-bold text-foreground">RDV The App</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Éditeur de méditation</p>
              </div>
            </div>
          </div>

          {/* Center: Progress Indicator */}
          <div className="hidden items-center gap-3 rounded-full border border-border/70 bg-card px-3.5 py-1 shadow-2xs md:flex">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-foreground">
                {completedSectionsCount} / {totalSectionsCount} sections remplies
              </span>
              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-rdv-green transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
            <span className="text-[10px] font-bold text-muted-foreground">
              {progressPercent}%
            </span>
          </div>

          {/* Right: Actions & status */}
          <div className="flex items-center gap-2.5">
            {/* Duplicate standard layout button */}
            <button
              type="button"
              onClick={handleDuplicateLayout}
              title="Réinitialiser ou cloner la structure standard 4 sections"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green"
            >
              <Copy className="size-3.5" aria-hidden />
              <span>Dupliquer la mise en page</span>
            </button>

            {/* Status Pill: Brouillon */}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rdv-orange-soft px-2.5 py-1 text-[11px] font-bold text-rdv-orange">
              <span className="size-1.5 rounded-full bg-rdv-orange animate-pulse" aria-hidden />
              Brouillon
            </span>

            {/* Edit / Preview segmented toggle */}
            <div className="flex items-center rounded-lg border border-border bg-muted/60 p-0.5">
              <button
                type="button"
                onClick={() => setView('edit')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                  view === 'edit'
                    ? 'bg-card text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Pencil className="size-3" aria-hidden />
                Éditeur
              </button>
              <button
                type="button"
                onClick={() => setView('preview')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                  view === 'preview'
                    ? 'bg-card text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Eye className="size-3" aria-hidden />
                Aperçu
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* BODY CONTENT */}
      {view === 'preview' ? (
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-8 sm:px-6">
          <div className="mb-6 text-center">
            <h2 className="text-base font-bold text-foreground">
              Aperçu fidèle de la méditation dans RDV The App
            </h2>
            <p className="text-xs text-muted-foreground">
              Simulation du rendu sur mobile pour les jeunes chrétiens francophones.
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
        <main className="mx-auto w-full max-w-[1720px] flex-1 px-3 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            {/* MAIN EDITING AREA (~70% width) */}
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              {/* Compact Header Block */}
              <EditorHeader
                title={title}
                teaser={teaser}
                wordCount={totalWords}
                onTitleChange={setTitle}
                onTeaserChange={setTeaser}
              />

              {/* CORE: FOUR COLUMNS SIDE BY SIDE (equal width) */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4 items-stretch">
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

            {/* RIGHT PANEL (~30% width, sticky) */}
            <EditorSidebar
              title={title}
              teaser={teaser}
              steps={steps}
              publishDate={publishDate}
              featuredImage={featuredImage}
              onDateChange={setPublishDate}
              onImageChange={setFeaturedImage}
              onSave={handleSave}
              onSaveAndClose={handleSaveAndClose}
              onPublish={handlePublish}
            />
          </div>
        </main>
      )}
    </div>
  )
}
