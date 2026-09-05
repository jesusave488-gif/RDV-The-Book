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
    <div className="rounded-3xl border border-[#CED3DD]/70 bg-white p-6 sm:p-8 shadow-soft space-y-6">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
        {/* LEFT & CENTER: Spacious Title & Teaser Input */}
        <div className="flex-1 w-full space-y-4">
          {/* Top Kicker Label */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-black uppercase tracking-widest text-[#3C76F1] bg-[#ECF1FE] px-3 py-0.5 rounded-md border border-[#C5D6FB]">
                Titre de la méditation
              </span>
              <span className="text-xs text-[#6B7A98]">· Édition officielle RDV</span>
            </div>

            {onOpenBookImportModal && (
              <button
                type="button"
                onClick={onOpenBookImportModal}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#C5D6FB] bg-[#ECF1FE] px-3 py-1 text-xs font-bold text-[#3C76F1] shadow-2xs transition-all hover:bg-[#3C76F1] hover:text-white"
              >
                <Sparkles className="size-3.5 text-[#10CFC9]" />
                <span>Import rapide Livre</span>
              </button>
            )}
          </div>

          {/* Soft Light-Blue Container for Title & Teaser */}
          <div className="rounded-2xl border border-[#C5D6FB] bg-gradient-to-b from-[#ECF1FE] to-[#ECF1FE]/50 p-4 sm:p-5 shadow-soft space-y-3 transition-all focus-within:border-[#3C76F1] focus-within:ring-2 focus-within:ring-[#3C76F1]/15">
            {/* Large Title Input */}
            <div>
              <label htmlFor="meditation-title-input" className="block text-[10.5px] font-extrabold uppercase tracking-wider text-[#3C76F1] mb-1">
                Titre principal
              </label>
              <input
                id="meditation-title-input"
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Saisissez le titre de la méditation…"
                aria-label="Titre de la méditation"
                className="w-full text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#082253] placeholder:text-[#6B7A98]/60 outline-none bg-transparent p-0"
              />
            </div>

            {/* Teaser Description Input */}
            <div>
              <label htmlFor="meditation-teaser-input" className="block text-[10.5px] font-bold text-[#394E75] mb-1">
                Phrase d&apos;accroche (teaser)
              </label>
              <textarea
                id="meditation-teaser-input"
                value={teaser}
                onChange={(e) => onTeaserChange(e.target.value)}
                placeholder="Écrivez une phrase d'accroche percutante pour interpeller le jeune aujourd'hui…"
                rows={2}
                className="w-full resize-none text-xs sm:text-sm leading-relaxed text-[#082253] placeholder:text-[#6B7A98]/60 outline-none border border-[#C5D6FB] rounded-xl p-3 bg-white/90 focus:bg-white focus:border-[#3C76F1] transition-all shadow-2xs"
              />
            </div>
          </div>

          {/* Meta Indicators */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#6B7A98]">
            {/* Publication Date Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CED3DD]/70 bg-[#F5F8FA] px-3.5 py-1.5 font-bold text-[#082253]">
              <Calendar className="size-3.5 text-[#3C76F1]" />
              <span>Diffusion : {publishDate}</span>
            </div>

            {/* Word count */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CED3DD]/70 bg-[#F5F8FA] px-3.5 py-1.5 font-semibold text-[#082253]">
              <FileText className="size-3.5 text-[#3C76F1]" />
              <span>{totalWords} mots (~{Math.max(1, Math.round(totalWords / 120))} min)</span>
            </div>

            {/* Auto-saved indicator */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CED3DD]/70 bg-[#F5F8FA] px-3.5 py-1.5 font-bold text-[#082253]">
              <span className="size-2 rounded-full bg-[#00C781] animate-pulse" />
              <span>Sauvegardé automatiquement</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Image thumbnail & Clean Primary CTA Buttons */}
        <div className="w-full lg:w-80 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[#CED3DD]/70 pt-4 lg:pt-0 lg:pl-6 shrink-0">
          {/* Featured Image Row */}
          <div
            onClick={onOpenImageModal}
            className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-[#CED3DD]/70 bg-[#F5F8FA] p-2.5 transition-all hover:border-[#3C76F1]/50 hover:bg-[#ECF1FE]"
            title="Modifier l'image à la une"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[#CED3DD]/80 bg-white">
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
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B7A98]">
                Visuel à la une
              </p>
              <p className="text-xs font-bold text-[#082253] truncate">
                {title || 'Méditation'}.png
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3C76F1] group-hover:underline mt-0.5">
                <UploadCloud className="size-3 text-[#3C76F1]" />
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
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3C76F1] to-[#305EC1] px-5 text-xs sm:text-sm font-bold text-white shadow-soft transition-all duration-200 hover:from-[#305EC1] hover:to-[#244791] hover:shadow-medium active:scale-[0.99] hover-lift"
            >
              <Send className="size-4 text-white transition-transform group-hover:translate-x-0.5" />
              <span>Publier pour le {selectedDay} {selectedMonth.toLowerCase()}</span>
            </button>

            {/* Save Draft Button */}
            <button
              type="button"
              onClick={onSave}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#CED3DD] bg-white px-4 text-xs font-bold text-[#082253] shadow-2xs transition-all hover:bg-[#F5F8FA] hover:border-[#3C76F1]/50 hover:text-[#3C76F1] active:scale-[0.99]"
            >
              <Save className="size-3.5 text-[#3C76F1]" />
              <span>Enregistrer le brouillon</span>
            </button>

            {/* Quick Import from Book */}
            {onOpenBookImportModal && (
              <button
                type="button"
                onClick={onOpenBookImportModal}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-[#C5D6FB] bg-[#ECF1FE] px-4 text-xs font-bold text-[#3C76F1] transition-all hover:bg-[#D8E4FC] active:scale-[0.99]"
              >
                <Sparkles className="size-3.5 text-[#3C76F1]" />
                <span>Importer depuis le Livre RDV</span>
              </button>
            )}

            {/* Generate WhatsApp Verse Card */}
            {onOpenVerseCardModal && (
              <button
                type="button"
                onClick={onOpenVerseCardModal}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-[#C5D6FB] bg-[#ECF1FE] px-4 text-xs font-bold text-[#3C76F1] transition-all hover:bg-[#D8E4FC] active:scale-[0.99]"
              >
                <Share2 className="size-3.5 text-[#3C76F1]" />
                <span>Carte Verset WhatsApp</span>
              </button>
            )}

            {/* Quick Utility Strip: Print A4 & Push Scheduler */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {onOpenPrintModal && (
                <button
                  type="button"
                  onClick={onOpenPrintModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#CED3DD] bg-white px-2.5 text-[11px] font-bold text-[#394E75] hover:bg-[#F5F8FA] hover:text-[#3C76F1] transition-all active:scale-[0.99]"
                >
                  <Printer className="size-3 text-[#3C76F1]" />
                  <span>Fiche A4 / PDF</span>
                </button>
              )}

              {onOpenPushModal && (
                <button
                  type="button"
                  onClick={onOpenPushModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#CED3DD] bg-white px-2.5 text-[11px] font-bold text-[#394E75] hover:bg-[#F5F8FA] hover:text-[#3C76F1] transition-all active:scale-[0.99]"
                >
                  <Bell className="size-3 text-[#3C76F1]" />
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
