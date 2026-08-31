'use client'

import Image from 'next/image'
import {
  UploadCloud,
  QrCode,
  Save,
  Send,
  FileCheck,
  Clock,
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
  onOpenPreview: () => void
  onSave: () => void
  onSaveAndClose: () => void
  onPublish: () => void
}

function QrMiniPreview() {
  const cells = [
    1, 1, 1, 1, 1, 0, 1, 1, 1, 1,
    1, 0, 0, 0, 1, 0, 1, 0, 0, 1,
    1, 0, 1, 0, 1, 1, 0, 1, 0, 1,
    1, 0, 1, 0, 1, 0, 1, 0, 0, 1,
    1, 1, 1, 1, 1, 0, 1, 1, 1, 1,
    0, 0, 0, 0, 0, 1, 0, 0, 0, 0,
    1, 0, 1, 1, 0, 1, 1, 0, 1, 1,
    1, 1, 0, 1, 1, 0, 1, 1, 0, 1,
    1, 0, 0, 0, 1, 1, 0, 1, 0, 0,
    1, 1, 1, 1, 1, 0, 1, 1, 1, 1,
  ]

  return (
    <div className="grid size-full grid-cols-10 gap-0.5 p-1">
      {cells.map((c, i) => (
        <span
          key={i}
          className={c ? 'rounded-[0.5px] bg-[#1F2A1B]' : 'bg-transparent'}
          aria-hidden
        />
      ))}
    </div>
  )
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
  onOpenPreview,
  onSave,
  onSaveAndClose,
  onPublish,
}: EditorTopBandProps) {
  return (
    <div className="rounded-3xl border border-border/80 bg-card p-4 sm:p-5 shadow-[0_2px_8px_rgba(31,42,27,0.04)]">
      <div className="flex flex-col xl:flex-row items-stretch gap-4 xl:gap-5">
        {/* AREA 1: LEFT (~28-30% - Compact title & shorter teaser) */}
        <div className="flex w-full xl:w-[320px] xl:max-w-[340px] shrink-0 flex-col justify-between space-y-2.5">
          {/* Title */}
          <div>
            <label
              htmlFor="med-title-input"
              className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Titre de la méditation
            </label>
            <input
              id="med-title-input"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Sans titre…"
              aria-label="Titre de la méditation"
              className="w-full rounded-xl bg-transparent text-2xl font-extrabold tracking-tight text-foreground outline-none transition-all placeholder:text-muted-foreground/40 focus:bg-muted/40 focus:px-2 focus:ring-1 focus:ring-rdv-green/25"
            />
          </div>

          {/* Teaser (Compact width & height) */}
          <div>
            <label
              htmlFor="med-teaser-input"
              className="mb-1 block text-[10px] font-semibold text-muted-foreground"
            >
              Teaser / Description d&apos;accroche
            </label>
            <textarea
              id="med-teaser-input"
              value={teaser}
              onChange={(e) => onTeaserChange(e.target.value)}
              rows={2}
              placeholder="Une phrase d'accroche pour interpeller…"
              aria-label="Teaser de la méditation"
              className="w-full resize-none rounded-xl border border-border/80 bg-background/80 px-3 py-2 text-xs leading-relaxed text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-rdv-green focus:bg-card focus:ring-1 focus:ring-rdv-green/20"
            />
          </div>

          {/* Meta line */}
          <div className="flex flex-wrap items-center gap-2 border-t border-border/50 pt-1.5 text-[10.5px] text-muted-foreground">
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

        {/* AREA 2: CENTER (Calendar - shifted left next to teaser) */}
        <div className="w-full xl:w-[235px] shrink-0">
          <MiniCalendar
            selectedDay={selectedDay}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            onSelectDate={onSelectDate}
          />
        </div>

        {/* AREA 3: RIGHT (Expanded Media space + Actions - takes remaining flex-1 space) */}
        <div className="flex flex-1 min-w-[320px] flex-col justify-between gap-3">
          {/* Top Row: Generous Image à la une + QR Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Image à la une (Larger & more prominent) */}
            <div
              onClick={onOpenImageModal}
              title="Modifier l'image à la une"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-muted/40 transition-all hover:border-rdv-green/50 hover:shadow-md sm:col-span-7"
            >
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Image à la une"
                width={300}
                height={150}
                className="h-24 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-card/95 px-2.5 py-1.5 text-xs font-bold text-foreground shadow-xs">
                  <UploadCloud className="size-3.5 text-rdv-green" />
                  Remplacer l&apos;image
                </span>
              </div>
              <div className="absolute bottom-1.5 left-2 flex items-center gap-1 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                <ImageIcon className="size-3" />
                <span>Image à la une (16:9)</span>
              </div>
            </div>

            {/* QR Code Preview Box */}
            <div
              onClick={onOpenPreview}
              title="Scanner ou cliquer pour prévisualiser sur smartphone"
              className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-border/80 bg-background/80 p-2.5 transition-all hover:border-rdv-green/40 hover:bg-rdv-green-soft/40 sm:col-span-5"
            >
              <div className="size-16 shrink-0 rounded-xl border border-border/80 bg-card shadow-2xs">
                <QrMiniPreview />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="flex items-center gap-1 text-xs font-bold text-foreground group-hover:text-rdv-green">
                  <QrCode className="size-3.5 text-rdv-green" />
                  Prévisualiser
                </p>
                <p className="mt-1 text-[10px] leading-tight text-muted-foreground">
                  Scanner pour voir sur l&apos;application mobile RDV
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Row: Actions Buttons + Status */}
          <div className="flex flex-col sm:flex-row items-center gap-2 pt-1 border-t border-border/40">
            <div className="flex w-full sm:w-auto flex-1 items-center gap-2">
              {/* Enregistrer (Green) */}
              <button
                type="button"
                onClick={onSave}
                className="inline-flex h-9.5 flex-1 items-center justify-center gap-1.5 rounded-xl bg-rdv-green px-3.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
              >
                <Save className="size-3.5" />
                <span>Enregistrer</span>
              </button>

              {/* Enregistrer et fermer (Green outline) */}
              <button
                type="button"
                onClick={onSaveAndClose}
                className="inline-flex h-9.5 flex-1 items-center justify-center gap-1.5 rounded-xl border border-rdv-green/40 bg-rdv-green-soft px-3 text-xs font-semibold text-rdv-green transition-all hover:bg-rdv-green-soft/80 active:scale-[0.98]"
              >
                <FileCheck className="size-3.5" />
                <span>Enregistrer & fermer</span>
              </button>
            </div>

            <div className="flex w-full sm:w-auto items-center gap-2">
              {/* Publier (Orange, Prominent) */}
              <button
                type="button"
                onClick={onPublish}
                className="inline-flex h-9.5 items-center justify-center gap-2 rounded-xl bg-rdv-orange px-4 text-xs font-bold text-white shadow-[0_3px_12px_rgba(232,99,26,0.32)] transition-all hover:bg-rdv-orange/90 hover:shadow-[0_4px_16px_rgba(232,99,26,0.4)] active:scale-[0.98]"
              >
                <Send className="size-3.5" />
                <span>Publier la méditation</span>
              </button>

              {/* Status pill */}
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-background px-2.5 py-2 text-[11px] font-bold text-rdv-orange">
                <span className="size-1.5 rounded-full bg-rdv-orange animate-pulse" />
                Brouillon
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
