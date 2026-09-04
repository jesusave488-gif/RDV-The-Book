'use client'

import Image from 'next/image'
import {
  UploadCloud,
  Save,
  Send,
  FileText,
  Calendar,
  Share2,
  Printer,
  Bell,
} from 'lucide-react'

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
  featuredImage,
  totalWords,
  onTitleChange,
  onTeaserChange,
  onOpenImageModal,
  onOpenVerseCardModal,
  onOpenPrintModal,
  onOpenPushModal,
  onSave,
  onPublish,
}: EditorTopBandProps) {
  return (
    <div className="rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
        {/* LEFT & CENTER: Spacious Title & Teaser Input */}
        <div className="flex-1 w-full space-y-4">
          {/* Top Kicker Label */}
          <div className="flex items-center gap-2">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-[#351E28] bg-[#FBFDEB] px-3 py-0.5 rounded-md border border-[#E9F056]">
              Titre de la méditation
            </span>
            <span className="text-xs text-[#6B5F64]">· Édition officielle RDV 2026</span>
          </div>

          {/* Large Title Input */}
          <input
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Saisissez le titre de la méditation…"
            aria-label="Titre de la méditation"
            className="w-full text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#351E28] placeholder:text-[#6B5F64]/30 outline-none border-none bg-transparent p-0"
          />

          {/* Teaser Description Input */}
          <div>
            <label
              htmlFor="med-teaser-input"
              className="mb-1.5 block text-xs font-bold text-[#351E28]"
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
              className="w-full resize-none rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] p-3.5 text-xs sm:text-sm leading-relaxed text-[#351E28] outline-none transition-all placeholder:text-[#6B5F64]/40 focus:border-[#FF5C34] focus:bg-white focus:ring-2 focus:ring-[#FF5C34]/15"
            />
          </div>

          {/* Metadata Pill Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#6B5F64]">
            {/* Publication Date Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E4DD] bg-[#FAF9F5] px-3.5 py-1.5 font-bold text-[#351E28]">
              <Calendar className="size-3.5 text-[#FF5C34]" />
              <span>Diffusion : {publishDate}</span>
            </div>

            {/* Word count */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E4DD] bg-[#FAF9F5] px-3.5 py-1.5 font-semibold text-[#351E28]">
              <FileText className="size-3.5 text-[#47533B]" />
              <span>{totalWords} mots (~{Math.max(1, Math.round(totalWords / 120))} min)</span>
            </div>

            {/* Auto-saved indicator */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E4DD] bg-[#FAF9F5] px-3.5 py-1.5 font-bold text-[#351E28]">
              <span className="size-2 rounded-full bg-[#E9F056] border border-[#351E28]/40 animate-pulse" />
              <span>Sauvegardé automatiquement</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Image thumbnail & Clean Primary CTA Buttons */}
        <div className="w-full lg:w-80 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[#E8E4DD] pt-4 lg:pt-0 lg:pl-6 shrink-0">
          {/* Featured Image Row */}
          <div
            onClick={onOpenImageModal}
            className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] p-2.5 transition-all hover:border-[#FF5C34] hover:bg-white"
            title="Modifier l'image à la une"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[#E8E4DD] bg-white">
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
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B5F64]">
                Visuel à la une
              </p>
              <p className="text-xs font-bold text-[#351E28] truncate">
                {title || 'Méditation'}.png
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF5C34] group-hover:underline mt-0.5">
                <UploadCloud className="size-3 text-[#FF5C34]" />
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
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5C34] px-5 text-xs sm:text-sm font-black text-white shadow-md shadow-[#FF5C34]/20 transition-all duration-200 hover:bg-[#E84920] active:scale-[0.99]"
            >
              <Send className="size-4 text-[#E9F056] transition-transform group-hover:translate-x-0.5" />
              <span>Publier pour le {selectedDay} {selectedMonth.toLowerCase()}</span>
            </button>

            {/* Save Draft Button */}
            <button
              type="button"
              onClick={onSave}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#E8E4DD] bg-white px-4 text-xs font-bold text-[#351E28] shadow-xs transition-all hover:bg-[#FAF9F5] hover:border-[#351E28] active:scale-[0.99]"
            >
              <Save className="size-3.5 text-[#351E28]" />
              <span>Enregistrer le brouillon</span>
            </button>

            {/* Generate WhatsApp Verse Card */}
            {onOpenVerseCardModal && (
              <button
                type="button"
                onClick={onOpenVerseCardModal}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-[#E9F056] bg-[#FBFDEB] px-4 text-xs font-black text-[#351E28] transition-all hover:bg-[#E9F056] active:scale-[0.99]"
              >
                <Share2 className="size-3.5 text-[#351E28]" />
                <span>Carte Verset WhatsApp</span>
              </button>
            )}

            {/* Quick Utility Strip: Print A4 & Push Scheduler */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {onOpenPrintModal && (
                <button
                  type="button"
                  onClick={onOpenPrintModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#E8E4DD] bg-white px-2.5 text-[11px] font-bold text-[#351E28] hover:bg-[#FAF9F5] transition-all active:scale-[0.99]"
                >
                  <Printer className="size-3 text-[#FF5C34]" />
                  <span>Fiche A4 / PDF</span>
                </button>
              )}

              {onOpenPushModal && (
                <button
                  type="button"
                  onClick={onOpenPushModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#E8E4DD] bg-white px-2.5 text-[11px] font-bold text-[#351E28] hover:bg-[#FAF9F5] transition-all active:scale-[0.99]"
                >
                  <Bell className="size-3 text-[#FF5C34]" />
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
