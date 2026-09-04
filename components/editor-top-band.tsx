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
  Calendar,
  Sparkles,
  Share2,
  Printer,
  Bell,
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
  return (
    <div className="rounded-3xl border border-[#CCF2D2] bg-white p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
        {/* LEFT & CENTER: Spacious Title & Teaser Input */}
        <div className="flex-1 w-full space-y-4">
          {/* Top Kicker Label */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-black uppercase tracking-widest text-[#008052] bg-[#ECF9EE] px-3 py-0.5 rounded-md border border-[#CCF2D2]">
                Titre de la méditation
              </span>
              <span className="text-xs text-[#4e6b66]">· Édition officielle RDV</span>
            </div>

            {onOpenBookImportModal && (
              <button
                type="button"
                onClick={onOpenBookImportModal}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#1EC677] bg-[#ECF9EE] px-3 py-1 text-xs font-bold text-[#008052] shadow-2xs transition-all hover:bg-[#008052] hover:text-white"
              >
                <Sparkles className="size-3.5 text-[#1EC677]" />
                <span>Import rapide Livre</span>
              </button>
            )}
          </div>

          {/* Large Aeonik Title Input */}
          <input
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Saisissez le titre de la méditation…"
            aria-label="Titre de la méditation"
            className="w-full text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0D4029] placeholder:text-[#4e6b66]/30 outline-none border-none bg-transparent p-0"
          />

          {/* Teaser Description Input */}
          <div>
            <label
              htmlFor="med-teaser-input"
              className="mb-1.5 block text-xs font-bold text-[#0D4029]"
            >
              Phrase d&apos;accroche / Teaser (court résumé pour l&apos;application mobile)
            </label>
            <textarea
              id="med-teaser-input"
              value={teaser}
              onChange={(e) => onTeaserChange(e.target.value)}
              rows={2}
              placeholder="Une phrase d'accroche pour interpeller le jeune lecteur dès l'ouverture…"
              aria-label="Teaser de la méditation"
              className="w-full resize-none rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/40 p-3.5 text-xs sm:text-sm leading-relaxed text-[#0D4029] outline-none transition-all placeholder:text-[#4e6b66]/40 focus:border-[#008052] focus:bg-white focus:ring-2 focus:ring-[#008052]/15"
            />
          </div>

          {/* Metadata Pill Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#4e6b66]">
            {/* Publication Date Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CCF2D2] bg-[#ECF9EE] px-3.5 py-1.5 font-bold text-[#0D4029]">
              <Calendar className="size-3.5 text-[#008052]" />
              <span>Diffusion : {publishDate}</span>
            </div>

            {/* Word count */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CCF2D2] bg-[#ECF9EE] px-3.5 py-1.5 font-semibold text-[#0D4029]">
              <FileText className="size-3.5 text-[#008052]" />
              <span>{totalWords} mots (~{Math.max(1, Math.round(totalWords / 120))} min)</span>
            </div>

            {/* Auto-saved indicator */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CCF2D2] bg-[#ECF9EE] px-3.5 py-1.5 font-bold text-[#008052]">
              <span className="size-2 rounded-full bg-[#1EC677] animate-pulse" />
              <span>Sauvegardé automatiquement</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Image thumbnail & Clean Primary CTA Buttons */}
        <div className="w-full lg:w-80 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[#CCF2D2] pt-4 lg:pt-0 lg:pl-6 shrink-0">
          {/* Featured Image Row */}
          <div
            onClick={onOpenImageModal}
            className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/60 p-2.5 transition-all hover:border-[#008052]/40 hover:bg-[#ECF9EE]"
            title="Modifier l'image à la une"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[#CCF2D2] bg-white">
              <Image
                src={featuredImage || '/meditation-featured.png'}
                alt="Image à la une"
                fill
                sizes="64px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <UploadCloud className="size-4 text-white" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#4e6b66]">
                Visuel à la une
              </p>
              <p className="text-xs font-bold text-[#0D4029] truncate">
                {title || 'Méditation'}.png
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#008052] group-hover:underline mt-0.5">
                <UploadCloud className="size-3 text-[#008052]" />
                Remplacer l&apos;image
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5">
            {/* Primary Publish CTA */}
            <button
              type="button"
              onClick={onPublish}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#008052] px-5 text-xs sm:text-sm font-bold text-[#ECF9EE] shadow-md shadow-[#008052]/20 transition-all duration-200 hover:bg-[#0D4029] hover:shadow-lg active:scale-[0.99]"
            >
              <Send className="size-4 text-[#1EC677] transition-transform group-hover:translate-x-0.5" />
              <span>Publier pour le {selectedDay} {selectedMonth.toLowerCase()}</span>
            </button>

            {/* Save Draft Button */}
            <button
              type="button"
              onClick={onSave}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#CCF2D2] bg-white px-4 text-xs font-bold text-[#0D4029] shadow-2xs transition-all hover:bg-[#ECF9EE] hover:border-[#008052]/30 hover:text-[#008052] active:scale-[0.99]"
            >
              <Save className="size-3.5 text-[#008052]" />
              <span>Enregistrer le brouillon</span>
            </button>

            {/* Quick Import from Book */}
            {onOpenBookImportModal && (
              <button
                type="button"
                onClick={onOpenBookImportModal}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-[#1EC677] bg-[#ECF9EE] px-4 text-xs font-bold text-[#008052] transition-all hover:bg-[#CCF2D2] active:scale-[0.99]"
              >
                <Sparkles className="size-3.5 text-[#008052]" />
                <span>Importer depuis le Livre RDV</span>
              </button>
            )}

            {/* Generate WhatsApp Verse Card */}
            {onOpenVerseCardModal && (
              <button
                type="button"
                onClick={onOpenVerseCardModal}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE] px-4 text-xs font-bold text-[#008052] transition-all hover:bg-[#CCF2D2]/50 active:scale-[0.99]"
              >
                <Share2 className="size-3.5 text-[#008052]" />
                <span>Carte Verset WhatsApp</span>
              </button>
            )}

            {/* Quick Utility Strip: Print A4 & Push Scheduler */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {onOpenPrintModal && (
                <button
                  type="button"
                  onClick={onOpenPrintModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#CCF2D2] bg-white px-2.5 text-[11px] font-bold text-[#0D4029] hover:bg-[#ECF9EE] hover:text-[#008052] transition-all active:scale-[0.99]"
                >
                  <Printer className="size-3 text-[#008052]" />
                  <span>Fiche A4 / PDF</span>
                </button>
              )}

              {onOpenPushModal && (
                <button
                  type="button"
                  onClick={onOpenPushModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#CCF2D2] bg-white px-2.5 text-[11px] font-bold text-[#0D4029] hover:bg-[#ECF9EE] hover:text-[#008052] transition-all active:scale-[0.99]"
                >
                  <Bell className="size-3 text-[#008052]" />
                  <span>Rappels Push</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
