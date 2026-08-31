'use client'

import { useState } from 'react'
import { ChevronLeft, Pencil, Eye, Plus } from 'lucide-react'
import { EditorHeader } from '@/components/editor-header'
import { EditorSidebar } from '@/components/editor-sidebar'
import { StepColumn } from '@/components/step-column'
import { MeditationPreview } from '@/components/meditation-preview'
import {
  createInitialSteps,
  STEP_PALETTES,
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
  const [steps, setSteps] = useState<Step[]>(() => createInitialSteps())

  function updateStep(stepId: string, updater: (step: Step) => Step) {
    setSteps((prev) => prev.map((s) => (s.id === stepId ? updater(s) : s)))
  }

  function handleAddStep() {
    setSteps((prev) => {
      const palette = STEP_PALETTES[prev.length % STEP_PALETTES.length]
      return [
        ...prev,
        {
          id: uid('step'),
          title: 'Nouvelle étape',
          ...palette,
          blocks: [],
        },
      ]
    })
  }

  function handleDeleteStep(stepId: string) {
    setSteps((prev) => prev.filter((s) => s.id !== stepId))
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

  return (
    <main className="min-h-dvh bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <a
              href="/"
              aria-label="Retour aux méditations"
              className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ChevronLeft className="size-4.5" aria-hidden />
            </a>
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-rdv-green text-sm font-bold text-white">
                R
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-foreground">RDV The App</p>
                <p className="text-[11px] text-muted-foreground">Éditeur de méditation</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Edit / Preview toggle */}
            <div className="flex items-center rounded-lg border border-border bg-muted/50 p-0.5">
              <button
                type="button"
                onClick={() => setView('edit')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                  view === 'edit'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Pencil className="size-3.5" aria-hidden />
                Éditeur
              </button>
              <button
                type="button"
                onClick={() => setView('preview')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                  view === 'preview'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Eye className="size-3.5" aria-hidden />
                Aperçu
              </button>
            </div>

            <span className="hidden items-center gap-1.5 rounded-full bg-rdv-orange-soft px-3 py-1 text-[11px] font-medium text-rdv-orange sm:inline-flex">
              <span className="size-1.5 rounded-full bg-rdv-orange" aria-hidden />
              Brouillon
            </span>
          </div>
        </div>
      </header>

      {view === 'preview' ? (
        <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
          <div className="mb-4 text-center">
            <h2 className="text-sm font-semibold text-foreground">
              Aperçu dans l&apos;application
            </h2>
            <p className="text-xs text-muted-foreground">
              Voici comment cette méditation apparaîtra pour les utilisateurs.
            </p>
          </div>
          <MeditationPreview title={title} teaser={teaser} steps={steps} />
        </div>
      ) : (
        <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Left / main */}
            <div className="min-w-0 flex-1">
              <EditorHeader
                title={title}
                teaser={teaser}
                onTitleChange={setTitle}
                onTeaserChange={setTeaser}
              />

              <div className="mt-6">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <h2 className="mb-1 text-sm font-semibold text-foreground">
                      Les étapes de la méditation
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Organisez le contenu de chaque étape. Ajoutez autant d&apos;étapes
                      que nécessaire.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  {steps.map((step, i) => (
                    <StepColumn
                      key={step.id}
                      index={i + 1}
                      title={step.title}
                      icon={step.icon}
                      headerBg={step.headerBg}
                      accentText={step.accentText}
                      iconBg="bg-card"
                      blocks={step.blocks}
                      removable={steps.length > 1}
                      onTitleChange={(value) =>
                        updateStep(step.id, (s) => ({ ...s, title: value }))
                      }
                      onAddBlock={(kind) => handleAddBlock(step.id, kind)}
                      onUpdateBlock={(blockId, value) =>
                        handleUpdateBlock(step.id, blockId, value)
                      }
                      onDeleteBlock={(blockId) => handleDeleteBlock(step.id, blockId)}
                      onDeleteStep={() => handleDeleteStep(step.id)}
                    />
                  ))}

                  {/* Add step */}
                  <button
                    type="button"
                    onClick={handleAddStep}
                    className="flex items-center justify-center gap-2.5 rounded-3xl border-2 border-dashed border-border bg-card/30 px-4 py-6 text-muted-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green"
                  >
                    <span className="grid size-9 place-items-center rounded-full bg-muted">
                      <Plus className="size-5" aria-hidden />
                    </span>
                    <span className="text-sm font-medium">Ajouter une étape</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right / sidebar */}
            <EditorSidebar />
          </div>
        </div>
      )}
    </main>
  )
}
