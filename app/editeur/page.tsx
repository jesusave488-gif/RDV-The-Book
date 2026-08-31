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
  BookText,
  Sparkles,
  Download,
} from 'lucide-react'
import { EditorTopBand } from '@/components/editor-top-band'
import { StepColumn } from '@/components/step-column'
import {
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

  const [title, setTitle] = useState(() => {
    if (isNewParam) return ''
    return initialTitleParam || 'Choix radical'
  })

  const [teaser, setTeaser] = useState(() => {
    if (isNewParam) return ''
    return 'Quel est le choix le plus radical que tu aies fait récemment ? Suivre Jésus, c’est parfois tout laisser…'
  })

  const [selectedDay, setSelectedDay] = useState(() => {
    if (initialDayParam && !isNaN(Number(initialDayParam))) {
      return Number(initialDayParam)
    }
    return 31
  })

  const [selectedMonth, setSelectedMonth] = useState('Août')
  const [selectedYear, setSelectedYear] = useState(2026)
  const [featuredImage, setFeaturedImage] = useState('/meditation-featured.png')
  const [steps, setSteps] = useState<Step[]>(() => createStandard4Steps())
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [showImageModal, setShowImageModal] = useState(false)
  const [showBibleImportModal, setShowBibleImportModal] = useState(false)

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
    // Insert into Step 2 (Lis la Bible)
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
            value: `${refText} — « ${content} »`,
          },
        ],
      }))
      setShowBibleImportModal(false)
      showToast(`Passage biblique « ${refText} » inséré dans l'étape 2 !`)
    }
  }

  function handleDuplicateLayout() {
    setSteps(createStandard4Steps())
    showToast('Mise en page réinitialisée au modèle standard 4 étapes !')
  }

  function handleSave() {
    showToast(`Méditation « ${title || 'Sans titre'} » enregistrée avec succès.`)
  }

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

      {/* Bible Import Modal */}
      {showBibleImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-rdv-green-soft text-rdv-green">
                  <BookOpen className="size-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-foreground">Importer depuis Bibles</h3>
                  <p className="text-[11px] text-muted-foreground">Sélectionnez un passage clé pour l&apos;étape 2</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBibleImportModal(false)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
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
                  className="rounded-2xl border border-border bg-background p-3 hover:border-rdv-green hover:bg-rdv-green-soft/40 transition-colors cursor-pointer space-y-1 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground group-hover:text-rdv-green">
                      {p.ref}
                    </span>
                    <span className="text-[10px] font-bold text-rdv-green bg-card px-2 py-0.5 rounded shadow-2xs">
                      Insérer +
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 italic">
                    « {p.text} »
                  </p>
                </div>
              ))}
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
                href="/dashboard"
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
              <button
                type="button"
                onClick={() => setShowBibleImportModal(true)}
                title="Importer un passage depuis Bibles"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
              >
                <BookOpen className="size-3.5 text-rdv-green" />
                <span>Bibles</span>
              </button>

              <button
                type="button"
                onClick={handleDuplicateLayout}
                title="Réinitialiser au modèle standard 4 étapes"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
              >
                <Copy className="size-3.5" />
                <span>Gabarit 4 étapes</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN BODY CONTENT */}
      <main className="w-full flex-1 px-4 py-5 sm:px-6 lg:px-8 space-y-6">
        {/* ZONE 1 — TOP BAND (Full width, horizontal row with 3 balanced areas) */}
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
              Gabarit interactif 4 étapes · Passerelle active vers le livre papier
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
                onUpdatePageNumber={(blockId, page) =>
                  handleUpdatePageNumber(step.id, blockId, page)
                }
                onDeleteBlock={(blockId) => handleDeleteBlock(step.id, blockId)}
                onMoveBlockUp={(blockIdx) => handleMoveBlockUp(step.id, blockIdx)}
                onMoveDown={(blockIdx) => handleMoveBlockDown(step.id, blockIdx)}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-background text-sm font-semibold text-muted-foreground">
          Chargement de l&apos;éditeur…
        </div>
      }
    >
      <EditorContent />
    </Suspense>
  )
}
