'use client'

import Image from 'next/image'
import {
  UploadCloud,
  Save,
  Send,
  FileText,
  Calendar,
  Sparkles,
  Share2,
  Printer,
  Bell,
  Clock,
  ArrowRight,
} from 'lucide-react'

const MONTHS_FR = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
]

/** "12", "Novembre", 2026 → "2026-11-12" (valeur d'un <input type="date">). */
function toIsoDate(day: number, month: string, year: number) {
  const m = MONTHS_FR.indexOf(month.trim().toLowerCase())
  const mm = String((m === -1 ? 0 : m) + 1).padStart(2, '0')
  return `${year}-${mm}-${String(day).padStart(2, '0')}`
}

interface EditorTopBandProps {
  title: string
  teaser: string
  publishDate: string
  selectedDay: number
  selectedMonth: string
  selectedYear: number
  featuredImage: string
  totalWords: number
  onTitleChange: (value: string) => void
  onTeaserChange: (value: string) => void
  onSelectDate: (day: number, month: string, year: number) => void
  onImageChange: (image: string) => void
  onOpenImageModal: () => void
  onOpenVerseCardModal?: () => void
  onOpenPrintModal?: () => void
  onOpenPushModal?: () => void
  onOpenBookImportModal?: () => void
  onSave: () => void
  onSaveAndClose: () => void
  onPublish: () => void
}

export function EditorTopBand({
  title,
  teaser,
  publishDate,
  selectedDay,
  selectedMonth,
  selectedYear,
  featuredImage,
  totalWords,
  onTitleChange,
  onTeaserChange,
  onSelectDate,
  onImageChange,
  onOpenImageModal,
  onOpenVerseCardModal,
  onOpenPrintModal,
  onOpenPushModal,
  onOpenBookImportModal,
  onSave,
  onSaveAndClose,
  onPublish,
}: EditorTopBandProps) {
  const readTimeMinutes = Math.max(1, Math.round(totalWords / 120))

  return (
    <div className="landing rounded-[28px] border border-[var(--hairline)] bg-white p-6 sm:p-8 shadow-[0_4px_24px_-4px_rgba(11,22,48,0.04)] space-y-6">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
        
        {/* Titre & Accroche */}
        <div className="flex-1 w-full space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3C76F1]">
                Composition du jour
              </span>
              <span className="text-[var(--ink-3)]">·</span>
              <span className="text-[12px] font-medium text-[var(--ink-2)]">
                Diffusion dans 14 pays
              </span>
            </div>

            {onOpenBookImportModal && (
              <button
                type="button"
                onClick={onOpenBookImportModal}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 py-1 text-[12px] font-medium text-[#3C76F1] transition-all hover:bg-white hover:shadow-xs"
              >
                <Sparkles className="size-3.5 text-[#10CFC9]" />
                <span>Importer du livre RDV</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            {/* Grand Titre inspiré Apple */}
            <div>
              <label htmlFor="meditation-title-input" className="sr-only">
                Titre de la méditation
              </label>
              <input
                id="meditation-title-input"
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Titre de la méditation…"
                className="headline w-full text-[28px] sm:text-[34px] lg:text-[40px] tracking-tight text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none bg-transparent p-0"
              />
            </div>

            {/* Teaser Description Input */}
            <div>
              <label htmlFor="meditation-teaser-input" className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)] mb-1.5">
                Phrase d&apos;accroche pour la jeunesse
              </label>
              <textarea
                id="meditation-teaser-input"
                value={teaser}
                onChange={(e) => onTeaserChange(e.target.value)}
                placeholder="Quel est le choix le plus radical que tu aies fait récemment ? Suivre Jésus, c’est parfois tout laisser…"
                rows={2}
                className="w-full resize-none text-[14px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none border border-[var(--hairline)] rounded-2xl p-3.5 bg-[#FBFBFD] focus:bg-white focus:border-[#3C76F1] focus:ring-4 focus:ring-[#3C76F1]/10 transition-all"
              />
            </div>
          </div>

          {/* Badges métadonnées discrets */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[12px]">
            <label
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--paper)] py-0.5 pl-3 pr-1.5 font-medium text-[var(--ink-2)] transition-colors focus-within:border-[#3C76F1] hover:bg-white"
              title={`Programmé le ${publishDate}`}
            >
              <Calendar className="size-3.5 text-[#3C76F1]" aria-hidden />
              <span>Programmé le</span>
              <input
                type="date"
                aria-label="Date de publication"
                value={toIsoDate(selectedDay, selectedMonth, selectedYear)}
                onChange={(e) => {
                  const [y, m, d] = e.target.value.split('-').map(Number)
                  if (y && m && d) onSelectDate(d, MONTHS_FR[m - 1], y)
                }}
                className="rounded-full bg-transparent px-1.5 py-0.5 font-semibold text-[var(--ink)] outline-none"
              />
            </label>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 py-1 font-medium text-[var(--ink-2)]">
              <FileText className="size-3.5 text-[#3C76F1]" />
              <span>{totalWords} mots (~{readTimeMinutes} min de lecture)</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-3 py-1 font-medium text-[#1E824C]">
              <span className="size-1.5 rounded-full bg-[#1DB954]" />
              <span>Sauvegarde active</span>
            </div>
          </div>
        </div>

        {/* Colonne latérale Actions & Visuel */}
        <div className="w-full lg:w-76 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-4 lg:pt-0 lg:pl-6 shrink-0">
          {/* Vignette visuelle */}
          <div
            onClick={onOpenImageModal}
            className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] p-2.5 transition-all hover:border-[#3C76F1] hover:bg-white"
            title="Modifier l'image à la une"
          >
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-[var(--hairline)] bg-white">
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Image à la une"
                fill
                sizes="56px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <UploadCloud className="size-4 text-white" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
                Visuel à la une
              </p>
              <p className="truncate text-[12px] font-semibold text-[var(--ink)]">
                {title || 'Image-méditation'}.jpg
              </p>
              <span className="text-[11px] font-medium text-[#3C76F1] group-hover:underline">
                Remplacer l’image
              </span>
            </div>
          </div>

          {/* Boutons d'action Apple */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onPublish}
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#3C76F1] px-5 text-[14px] font-medium text-white shadow-[0_4px_16px_-4px_rgba(60,118,241,0.5)] transition-all hover:bg-[#2F66DB] active:scale-[0.98]"
            >
              <Send className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              <span>Publier pour le {selectedDay} {selectedMonth.toLowerCase()}</span>
            </button>

            <button
              type="button"
              onClick={onSave}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[var(--hairline)] bg-white px-4 text-[13px] font-medium text-[var(--ink-2)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--ink)] active:scale-[0.98]"
            >
              <Save className="size-3.5 text-[#3C76F1]" />
              <span>Enregistrer le brouillon</span>
            </button>

            <div className="grid grid-cols-3 gap-2 pt-1">
              {onOpenVerseCardModal && (
                <button
                  type="button"
                  onClick={onOpenVerseCardModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 text-[11px] font-medium text-[var(--ink-2)] hover:bg-white"
                >
                  <Share2 className="size-3 text-[#3C76F1]" />
                  <span>WhatsApp</span>
                </button>
              )}

              {onOpenPushModal && (
                <button
                  type="button"
                  onClick={onOpenPushModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 text-[11px] font-medium text-[var(--ink-2)] hover:bg-white"
                >
                  <Bell className="size-3 text-[#3C76F1]" />
                  <span>Push</span>
                </button>
              )}

              {onOpenPrintModal && (
                <button
                  type="button"
                  onClick={onOpenPrintModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 text-[11px] font-medium text-[var(--ink-2)] hover:bg-white"
                >
                  <Printer className="size-3 text-[#3C76F1]" />
                  <span>Imprimer</span>
                </button>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
