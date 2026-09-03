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
import {
  PANAFRICAN_COUNTRIES,
  DEFAULT_AUTHORS,
  type EditorialStatus,
} from '@/lib/editorial'

interface EditorTopBandProps {
  title: string
  teaser: string
  publishDate: string
  selectedDay: number
  selectedMonth: string
  selectedYear: number
  featuredImage: string
  totalWords: number
  status?: EditorialStatus
  authorName?: string
  countryCode?: string
  onTitleChange: (value: string) => void
  onTeaserChange: (value: string) => void
  onSelectDate: (day: number, month: string, year: number) => void
  onImageChange: (image: string) => void
  onStatusChange?: (status: EditorialStatus) => void
  onAuthorChange?: (author: string) => void
  onCountryChange?: (country: string) => void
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
  selectedYear,
  featuredImage,
  totalWords,
  status = 'Brouillon',
  authorName = 'Pasteur Marc K.',
  countryCode = 'CI',
  onTitleChange,
  onTeaserChange,
  onSelectDate,
  onImageChange,
  onStatusChange,
  onAuthorChange,
  onCountryChange,
  onOpenImageModal,
  onOpenVerseCardModal,
  onOpenPrintModal,
  onOpenPushModal,
  onSave,
  onSaveAndClose,
  onPublish,
}: EditorTopBandProps) {
  const currentCountry = PANAFRICAN_COUNTRIES.find((c) => c.code === countryCode) || PANAFRICAN_COUNTRIES[7] // CI default
  return (
    <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
        {/* LEFT & CENTER: Spacious Title & Teaser Input */}
        <div className="flex-1 w-full space-y-4">
          {/* Top Kicker Label */}
          <div className="flex items-center gap-2">
            <span className="text-[10.5px] font-black uppercase tracking-widest text-[#004D43] bg-[#EBFFF5] px-3 py-0.5 rounded-md border border-[#27EAA6]/30">
              Titre de la méditation
            </span>
            <span className="text-xs text-[#4e6b66]">· Édition officielle RDV</span>
          </div>

          {/* Large Aeonik Title Input */}
          <input
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Saisissez le titre de la méditation…"
            aria-label="Titre de la méditation"
            className="w-full text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132] placeholder:text-[#4e6b66]/30 outline-none border-none bg-transparent p-0"
          />

          {/* Teaser Description Input */}
          <div>
            <label
              htmlFor="med-teaser-input"
              className="mb-1.5 block text-xs font-bold text-[#183132]"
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
              className="w-full resize-none rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/40 p-3.5 text-xs sm:text-sm leading-relaxed text-[#183132] outline-none transition-all placeholder:text-[#4e6b66]/40 focus:border-[#004D43] focus:bg-white focus:ring-2 focus:ring-[#004D43]/15"
            />
          </div>

          {/* Author, Country & Editorial Workflow Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/70 p-3.5">
            {/* 1. Country selection */}
            <div>
              <label htmlFor="country-select" className="block text-[10.5px] font-bold uppercase tracking-wider text-[#4e6b66] mb-1">
                Pays Rédacteur
              </label>
              <div className="flex items-center gap-2">
                <span className="text-base" aria-hidden>{currentCountry?.flag}</span>
                <select
                  id="country-select"
                  value={countryCode}
                  onChange={(e) => onCountryChange?.(e.target.value)}
                  className="w-full text-xs font-bold text-[#183132] bg-white border border-[#d2ebe0] rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#004D43]"
                >
                  {PANAFRICAN_COUNTRIES.filter((c) => c.code !== 'ALL').map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 2. Author selection */}
            <div>
              <label htmlFor="author-select" className="block text-[10.5px] font-bold uppercase tracking-wider text-[#4e6b66] mb-1">
                Auteur Assigné
              </label>
              <input
                id="author-select"
                value={authorName}
                onChange={(e) => onAuthorChange?.(e.target.value)}
                placeholder="Nom de l'auteur…"
                className="w-full text-xs font-bold text-[#183132] bg-white border border-[#d2ebe0] rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#004D43]"
              />
            </div>

            {/* 3. Status workflow selector */}
            <div>
              <label htmlFor="status-select" className="block text-[10.5px] font-bold uppercase tracking-wider text-[#4e6b66] mb-1">
                Statut Éditorial
              </label>
              <select
                id="status-select"
                value={status}
                onChange={(e) => onStatusChange?.(e.target.value as EditorialStatus)}
                className={`w-full text-xs font-black rounded-xl px-2.5 py-1.5 border focus:outline-none ${
                  status === 'Publié'
                    ? 'bg-[#EBFFF5] text-[#004D43] border-[#27EAA6]/50'
                    : status === 'Validé'
                    ? 'bg-[#E6FCF5] text-[#00705a] border-[#27EAA6]/40'
                    : status === 'En relecture'
                    ? 'bg-[#F0F1FF] text-[#5c60d8] border-[#8F93FF]/40'
                    : 'bg-[#FFF8E7] text-[#B45309] border-amber-200'
                }`}
              >
                <option value="Brouillon">🟡 Brouillon (En rédaction)</option>
                <option value="En relecture">🔵 En relecture (Comité national)</option>
                <option value="Validé">🟢 Validé (Prêt à programmer)</option>
                <option value="Publié">🚀 Publié (Diffusé sur l'app)</option>
              </select>
            </div>
          </div>

          {/* Metadata Pill Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#4e6b66]">
            {/* Publication Date Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d2ebe0] bg-[#F4FAF6] px-3.5 py-1.5 font-bold text-[#183132]">
              <Calendar className="size-3.5 text-[#004D43]" />
              <span>Diffusion : {publishDate}</span>
            </div>

            {/* Word count */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d2ebe0] bg-[#F4FAF6] px-3.5 py-1.5 font-semibold text-[#183132]">
              <FileText className="size-3.5 text-[#004D43]" />
              <span>{totalWords} mots (~{Math.max(1, Math.round(totalWords / 120))} min)</span>
            </div>

            {/* Audit log indicator */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#27EAA6]/40 bg-[#EBFFF5] px-3.5 py-1.5 font-bold text-[#004D43]">
              <span className="size-2 rounded-full bg-[#27EAA6] animate-pulse" />
              <span>{authorName} · {currentCountry?.name}</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Image thumbnail & Clean Primary CTA Buttons */}
        <div className="w-full lg:w-80 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[#d2ebe0] pt-4 lg:pt-0 lg:pl-6 shrink-0">
          {/* Featured Image Row */}
          <div
            onClick={onOpenImageModal}
            className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 p-2.5 transition-all hover:border-[#004D43]/40 hover:bg-[#EBFFF5]"
            title="Modifier l'image à la une"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[#d2ebe0] bg-white">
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
              <p className="text-xs font-bold text-[#183132] truncate">
                {title || 'Méditation'}.png
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#004D43] group-hover:underline mt-0.5">
                <UploadCloud className="size-3 text-[#004D43]" />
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
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#004D43] px-5 text-xs sm:text-sm font-bold text-[#D0FF71] shadow-md shadow-[#004D43]/20 transition-all duration-200 hover:bg-[#183132] hover:shadow-lg active:scale-[0.99]"
            >
              <Send className="size-4 text-[#D0FF71] transition-transform group-hover:translate-x-0.5" />
              <span>Publier pour le {selectedDay} {selectedMonth.toLowerCase()}</span>
            </button>

            {/* Save Draft Button */}
            <button
              type="button"
              onClick={onSave}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#d2ebe0] bg-white px-4 text-xs font-bold text-[#183132] shadow-2xs transition-all hover:bg-[#EBFFF5] hover:border-[#004D43]/30 hover:text-[#004D43] active:scale-[0.99]"
            >
              <Save className="size-3.5 text-[#004D43]" />
              <span>Enregistrer le brouillon</span>
            </button>

            {/* Generate WhatsApp Verse Card */}
            {onOpenVerseCardModal && (
              <button
                type="button"
                onClick={onOpenVerseCardModal}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] px-4 text-xs font-bold text-[#004D43] transition-all hover:bg-[#EBFFF5]/80 active:scale-[0.99]"
              >
                <Share2 className="size-3.5 text-[#004D43]" />
                <span>Carte Verset WhatsApp</span>
              </button>
            )}

            {/* Quick Utility Strip: Print A4 & Push Scheduler */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {onOpenPrintModal && (
                <button
                  type="button"
                  onClick={onOpenPrintModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#d2ebe0] bg-white px-2.5 text-[11px] font-bold text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43] transition-all active:scale-[0.99]"
                >
                  <Printer className="size-3 text-[#004D43]" />
                  <span>Fiche A4 / PDF</span>
                </button>
              )}

              {onOpenPushModal && (
                <button
                  type="button"
                  onClick={onOpenPushModal}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#d2ebe0] bg-white px-2.5 text-[11px] font-bold text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43] transition-all active:scale-[0.99]"
                >
                  <Bell className="size-3 text-[#004D43]" />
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
