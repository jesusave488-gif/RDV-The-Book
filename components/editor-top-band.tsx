'use client'

import Image from 'next/image'
import {
  UploadCloud,
  Save,
  Send,
  FileCheck,
  FileText,
  Check,
  ImageIcon,
} from 'lucide-react'
import { MiniCalendar } from '@/components/mini-calendar'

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
  onSave,
  onSaveAndClose,
  onPublish,
}: EditorTopBandProps) {
  return (
    <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-[0_2px_8px_rgba(31,42,27,0.04)]">
      <div className="flex flex-col lg:flex-row items-stretch gap-6">
        {/* AREA 1: LEFT (~38%) — Meditation info */}
        <div className="flex w-full lg:w-[38%] flex-col justify-between space-y-3">
          {/* Title */}
          <div>
            <label
              htmlFor="med-title-input"
              className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              TITRE DE LA MÉDITATION
            </label>
            <input
              id="med-title-input"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Sans titre…"
              aria-label="Titre de la méditation"
              className="w-full rounded-xl bg-transparent text-2xl font-extrabold tracking-tight text-foreground outline-none transition-all placeholder:text-muted-foreground/40 focus:bg-muted/40 focus:px-2.5 focus:ring-2 focus:ring-rdv-green/25 sm:text-3xl"
            />
          </div>

          {/* Teaser */}
          <div>
            <label
              htmlFor="med-teaser-input"
              className="mb-1 block text-[10.5px] font-semibold text-muted-foreground"
            >
              Teaser / description d&apos;accroche
            </label>
            <textarea
              id="med-teaser-input"
              value={teaser}
              onChange={(e) => onTeaserChange(e.target.value)}
              rows={3}
              placeholder="Une phrase d'accroche pour interpeller le jeune lecteur…"
              aria-label="Teaser de la méditation"
              className="w-full min-h-[76px] resize-none rounded-xl border border-border/80 bg-background/80 px-3.5 py-2.5 text-xs leading-relaxed text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-rdv-green focus:bg-card focus:ring-2 focus:ring-rdv-green/20"
            />
          </div>

          {/* Meta line */}
          <div className="flex items-center gap-2 border-t border-border/50 pt-2 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1 font-medium">
              <FileText className="size-3 text-rdv-green" />
              {totalWords} mots (~2 min)
            </span>
            <span className="text-border">•</span>
            <span className="flex items-center gap-1 font-medium text-rdv-green">
              <Check className="size-3" />
              Auto-sauvegardé ✓
            </span>
          </div>
        </div>

        {/* AREA 2: CENTER (~32%) — Publication date */}
        <div className="w-full lg:w-[32%] flex flex-col">
          <MiniCalendar
            selectedDay={selectedDay}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            onSelectDate={onSelectDate}
          />
        </div>

        {/* AREA 3: RIGHT (~30%) — Featured image + actions */}
        <div className="flex w-full lg:w-[30%] flex-col justify-between gap-3">
          {/* Top of right: SQUARE 1:1 image thumbnail card + label */}
          <div className="flex items-center gap-3 rounded-2xl border border-border/80 bg-background/60 p-2.5 shadow-2xs">
            {/* Square 1:1 thumbnail */}
            <div
              onClick={onOpenImageModal}
              title="Modifier l'image à la une"
              className="group relative size-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-border bg-muted/50 transition-all hover:border-rdv-green hover:shadow-xs"
            >
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Image à la une"
                fill
                sizes="80px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <UploadCloud className="size-4 text-white" />
              </div>
            </div>

            {/* Image description & trigger */}
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Image à la une
              </p>
              <p className="text-xs font-semibold text-foreground truncate">
                {title || 'Méditation'}.png
              </p>
              <button
                type="button"
                onClick={onOpenImageModal}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-rdv-green hover:underline"
              >
                <UploadCloud className="size-3" />
                Remplacer l&apos;image
              </button>
            </div>
          </div>

          {/* Action buttons in a clean vertical stack */}
          <div className="flex flex-col gap-2">
            {/* Enregistrer (Green, Primary) */}
            <button
              type="button"
              onClick={onSave}
              className="inline-flex h-9.5 w-full items-center justify-center gap-2 rounded-xl bg-rdv-green px-4 text-xs font-semibold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.99]"
            >
              <Save className="size-3.5" />
              <span>Enregistrer</span>
            </button>

            {/* Enregistrer et fermer (Green outline) */}
            <button
              type="button"
              onClick={onSaveAndClose}
              className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-rdv-green/40 bg-rdv-green-soft px-4 text-xs font-semibold text-rdv-green transition-all hover:bg-rdv-green-soft/80 active:scale-[0.99]"
            >
              <FileCheck className="size-3.5" />
              <span>Enregistrer et fermer</span>
            </button>

            {/* Publier la méditation (Orange, Prominent) */}
            <button
              type="button"
              onClick={onPublish}
              className="inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-xl bg-rdv-orange px-4 text-xs font-bold text-white shadow-[0_3px_12px_rgba(232,99,26,0.3)] transition-all hover:bg-rdv-orange/90 hover:shadow-[0_4px_16px_rgba(232,99,26,0.4)] active:scale-[0.99]"
            >
              <Send className="size-3.5" />
              <span>Publier la méditation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
