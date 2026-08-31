'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Calendar,
  UploadCloud,
  QrCode,
  Save,
  Send,
  FileCheck,
  Clock,
  FileText,
  Check,
  Sparkles,
} from 'lucide-react'
import { MiniCalendar } from '@/components/mini-calendar'
import { cn } from '@/lib/utils'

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
  // 10x10 QR pixel mock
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
    <div className="rounded-3xl border border-border/80 bg-card p-5 sm:p-6 shadow-[0_2px_8px_rgba(31,42,27,0.04)] transition-all">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* AREA 1: LEFT (~40% -> 5 cols on 12-grid) */}
        <div className="flex flex-col justify-between lg:col-span-5 space-y-3.5">
          {/* Title */}
          <div>
            <label
              htmlFor="med-title-input"
              className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Titre de la méditation
            </label>
            <input
              id="med-title-input"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Sans titre…"
              aria-label="Titre de la méditation"
              className="w-full rounded-xl bg-transparent text-2xl font-extrabold tracking-tight text-foreground outline-none transition-all placeholder:text-muted-foreground/40 focus:bg-muted/40 focus:px-3 focus:ring-2 focus:ring-rdv-green/25 sm:text-3xl"
            />
          </div>

          {/* Teaser */}
          <div>
            <label
              htmlFor="med-teaser-input"
              className="mb-1 block text-[11px] font-semibold text-muted-foreground"
            >
              Teaser / Description d&apos;accroche
            </label>
            <textarea
              id="med-teaser-input"
              value={teaser}
              onChange={(e) => onTeaserChange(e.target.value)}
              rows={2}
              placeholder="Une phrase d'accroche percutante pour interpeller le jeune chrétien…"
              aria-label="Teaser de la méditation"
              className="w-full resize-none rounded-2xl border border-border/80 bg-background/80 px-3.5 py-2.5 text-xs leading-relaxed text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-rdv-green focus:bg-card focus:ring-2 focus:ring-rdv-green/20"
            />
          </div>

          {/* Meta line */}
          <div className="flex flex-wrap items-center gap-3 border-t border-border/50 pt-2 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1 font-medium">
              <Clock className="size-3 text-rdv-green" />
              Créé pour le {selectedDay} {selectedMonth.toLowerCase()} {selectedYear}
            </span>
            <span className="text-border">•</span>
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

        {/* AREA 2: CENTER (~30% -> 3.5 cols on 12-grid) */}
        <div className="lg:col-span-3.5">
          <MiniCalendar
            selectedDay={selectedDay}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            onSelectDate={onSelectDate}
          />
        </div>

        {/* AREA 3: RIGHT (~30% -> 3.5 cols on 12-grid) */}
        <div className="flex flex-col justify-between lg:col-span-3.5 gap-3.5">
          {/* Top of right: Image + QR preview */}
          <div className="grid grid-cols-2 gap-2.5">
            {/* Image à la une */}
            <div
              onClick={onOpenImageModal}
              title="Modifier l'image à la une"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-muted/40 transition-all hover:border-rdv-green/40 hover:shadow-xs"
            >
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Image à la une"
                width={180}
                height={95}
                className="h-20 w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="inline-flex items-center gap-1 rounded-md bg-card/95 px-2 py-1 text-[10px] font-bold text-foreground shadow-xs">
                  <UploadCloud className="size-3 text-rdv-green" />
                  Modifier
                </span>
              </div>
              <span className="absolute bottom-1 left-1.5 rounded-md bg-black/60 px-1.5 py-0.5 text-[9px] font-bold text-white backdrop-blur-xs">
                Image 16:9
              </span>
            </div>

            {/* QR Code Preview Box */}
            <div
              onClick={onOpenPreview}
              title="Scanner ou cliquer pour prévisualiser sur smartphone"
              className="group flex cursor-pointer items-center gap-2 rounded-2xl border border-border/80 bg-background/80 p-2 transition-all hover:border-rdv-green/40 hover:bg-rdv-green-soft/40"
            >
              <div className="size-14 shrink-0 rounded-xl border border-border/80 bg-card shadow-2xs">
                <QrMiniPreview />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="flex items-center gap-1 text-[11px] font-bold text-foreground group-hover:text-rdv-green">
                  <QrCode className="size-3 text-rdv-green" />
                  Prévisualiser
                </p>
                <p className="mt-0.5 text-[9.5px] leading-tight text-muted-foreground">
                  Scanner pour voir sur l&apos;app
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons Grouped & Status */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {/* Enregistrer (Green) */}
              <button
                type="button"
                onClick={onSave}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-rdv-green px-3 text-xs font-semibold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
              >
                <Save className="size-3.5" />
                <span>Enregistrer</span>
              </button>

              {/* Enregistrer et fermer (Green outline) */}
              <button
                type="button"
                onClick={onSaveAndClose}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-rdv-green/40 bg-rdv-green-soft px-3 text-xs font-semibold text-rdv-green transition-all hover:bg-rdv-green-soft/80 active:scale-[0.98]"
              >
                <FileCheck className="size-3.5" />
                <span>Enregistrer & fermer</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {/* Publier (Orange, Prominent) */}
              <button
                type="button"
                onClick={onPublish}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-rdv-orange px-4 text-xs font-bold text-white shadow-[0_3px_12px_rgba(232,99,26,0.32)] transition-all hover:bg-rdv-orange/90 hover:shadow-[0_4px_16px_rgba(232,99,26,0.4)] active:scale-[0.98]"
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
