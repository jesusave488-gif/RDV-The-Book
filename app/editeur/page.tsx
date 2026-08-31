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
  const [showImageModal, setShowImageModal] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)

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

  function handlePublish() {
    showToast('🎉 Méditation publiée avec succès pour le 31 août 2026 !')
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

      {/* COMPACT HORIZONTAL TOP BAR (Sticky) */}
      <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 backdrop-blur-md shadow-2xs">
        <div className="w-full px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Row 1: Nav, Controls & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left: Back + Brand + Progress */}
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
                <div className="leading-none hidden sm:block">
                  <p className="text-xs font-bold text-foreground">RDV The App</p>
                  <p className="text-[10px] text-muted-foreground">Éditeur de méditation</p>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="hidden items-center gap-2 rounded-full border border-border/80 bg-card px-3 py-1 shadow-2xs md:flex">
                <span className="text-[11px] font-semibold text-foreground">
                  {completedSectionsCount} / {totalSectionsCount} sections
                </span>
                <div className="h-1.5 w-18 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-rdv-green transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="text-[10px] font-bold text-rdv-green">
                  {progressPercent}%
                </span>
              </div>
            </div>

            {/* Right: Date, Image, Status, Toggle & Save/Publish Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {/* Date de publication */}
              <div className="flex items-center gap-1 rounded-xl border border-border/80 bg-card px-2 py-1 shadow-2xs">
                <Calendar className="size-3.5 text-rdv-green" />
                <input
                  type="text"
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                  className="w-22 bg-transparent text-xs font-bold text-foreground outline-none"
                />
              </div>

              {/* Image à la une thumbnail button */}
              <button
                type="button"
                onClick={() => setShowImageModal(true)}
                title="Modifier l'image à la une"
                className="group flex items-center gap-1.5 rounded-xl border border-border/80 bg-card p-1 pr-2.5 text-xs font-semibold text-foreground shadow-2xs transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft"
              >
                <div className="relative size-6 overflow-hidden rounded-lg border border-border">
                  <Image
                    src={featuredImage || '/meditation-featured.png'}
                    alt="Miniature"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-[11px] hidden sm:inline">Image à la une</span>
              </button>

              {/* Status pill */}
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-rdv-orange-soft px-2.5 py-1 text-[11px] font-bold text-rdv-orange">
                <span className="size-1.5 rounded-full bg-rdv-orange animate-pulse" />
                Brouillon
              </span>

              {/* Duplicate template */}
              <button
                type="button"
                onClick={handleDuplicateLayout}
                title="Réinitialiser au modèle standard 4 étapes"
                className="hidden xl:inline-flex items-center gap-1 rounded-xl border border-border/80 bg-card px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
              >
                <Copy className="size-3.5" />
                <span>Gabarit</span>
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

              {/* Action: Enregistrer (Green) */}
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-xl bg-rdv-green px-3 text-xs font-semibold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
              >
                <Save className="size-3.5" />
                <span>Enregistrer</span>
              </button>

              {/* Action: Publier la méditation (Orange) */}
              <button
                type="button"
                onClick={handlePublish}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-xl bg-rdv-orange px-3.5 text-xs font-bold text-white shadow-[0_3px_10px_rgba(232,99,26,0.3)] transition-all hover:bg-rdv-orange/90 active:scale-[0.98]"
              >
                <Send className="size-3.5" />
                <span>Publier</span>
              </button>
            </div>
          </div>

          {/* Row 2: Compact Title & Teaser Inline Zone */}
          {view === 'edit' && (
            <div className="mt-2.5 pt-2.5 border-t border-border/60 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
              <div className="flex flex-1 flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
                <input
                  id="med-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Titre de la méditation…"
                  aria-label="Titre de la méditation"
                  className="rounded-lg bg-transparent text-lg font-black tracking-tight text-foreground outline-none transition-colors placeholder:text-muted-foreground/40 focus:bg-muted/40 focus:px-2 focus:ring-1 focus:ring-rdv-green/20 sm:text-xl w-full sm:w-auto sm:min-w-[200px]"
                />

                <span className="hidden sm:inline text-border">•</span>

                <input
                  id="med-teaser"
                  value={teaser}
                  onChange={(e) => setTeaser(e.target.value)}
                  placeholder="Teaser / description d'accroche pour les jeunes chrétiens…"
                  aria-label="Teaser de la méditation"
                  className="flex-1 rounded-lg border border-transparent bg-background/80 px-2.5 py-1 text-xs text-foreground/90 outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-border focus:bg-card focus:ring-1 focus:ring-rdv-green/20"
                />
              </div>

              <div className="flex items-center gap-3 shrink-0 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1 font-medium">
                  <FileText className="size-3 text-rdv-green" />
                  {totalWords} mots (~2 min)
                </span>
                <span className="text-border">•</span>
                <span className="flex items-center gap-1 font-medium text-rdv-green">
                  <Check className="size-3" />
                  Auto-sauvegardé
                </span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* MAIN BODY AREA */}
      {view === 'preview' ? (
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-8 sm:px-6">
          <div className="mb-6 text-center">
            <h2 className="text-lg font-bold text-foreground">
              Aperçu Mobile de la méditation dans RDV The App
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Rendu final interactif visible par les jeunes utilisateurs.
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
        <main className="w-full flex-1 px-4 py-4 sm:px-6 lg:px-8">
          {/* FOUR STEP COLUMNS SPANNING 100% FULL WIDTH */}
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
        </main>
      )}
    </div>
  )
}
