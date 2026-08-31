'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Calendar,
  UploadCloud,
  Save,
  Send,
  X,
  FileCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Smartphone,
  Volume2,
  Share2,
  Bookmark,
  ImageIcon,
  Check,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Step } from '@/lib/meditation'

interface EditorSidebarProps {
  title: string
  teaser: string
  steps: Step[]
  publishDate: string
  featuredImage: string
  onDateChange: (date: string) => void
  onImageChange: (image: string) => void
  onSave: () => void
  onSaveAndClose: () => void
  onPublish: () => void
}

export function EditorSidebar({
  title,
  teaser,
  steps,
  publishDate,
  featuredImage,
  onDateChange,
  onImageChange,
  onSave,
  onSaveAndClose,
  onPublish,
}: EditorSidebarProps) {
  const [activePreviewStep, setActivePreviewStep] = useState(0)
  const currentStep = steps[activePreviewStep] || steps[0]

  return (
    <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-18 lg:w-[340px] xl:w-[370px] lg:shrink-0 lg:self-start">
      {/* 1. Realistic Live Phone Mockup */}
      <div className="rounded-2xl border border-border/80 bg-card p-3.5 shadow-[0_2px_12px_rgba(31,42,27,0.06)]">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Smartphone className="size-4 text-rdv-green" />
            <span className="text-xs font-bold text-foreground">Aperçu Mobile en direct</span>
          </div>
          <span className="rounded-full bg-rdv-green-soft px-2 py-0.5 text-[10px] font-bold text-rdv-green">
            Live preview
          </span>
        </div>

        {/* Smartphone casing */}
        <div className="relative mx-auto w-full max-w-[320px] overflow-hidden rounded-[2rem] border-[6px] border-[#182315] bg-[#F7F9F5] shadow-xl">
          {/* Dynamic Island / Notch */}
          <div className="relative flex h-6 w-full items-center justify-between bg-[#182315] px-4 text-[9px] font-semibold text-white">
            <span>09:41</span>
            <div className="h-3 w-16 rounded-full bg-black/90" />
            <div className="flex items-center gap-1">
              <span className="text-[8px]">5G</span>
              <div className="h-2 w-3.5 rounded-sm border border-white/80 p-0.5">
                <div className="h-full w-full rounded-2xs bg-white" />
              </div>
            </div>
          </div>

          {/* Phone Screen Internal Content */}
          <div className="h-[280px] overflow-y-auto bg-[#F7F9F5] p-3 text-left scrollbar-thin">
            {/* App Topbar in Phone */}
            <div className="mb-2.5 flex items-center justify-between text-[#1F2A1B]">
              <div className="flex items-center gap-1.5">
                <span className="grid size-5.5 place-items-center rounded-md bg-rdv-green text-[10px] font-black text-white">
                  R
                </span>
                <div>
                  <p className="text-[10px] font-bold leading-none">RDV Méditation</p>
                  <p className="text-[8px] text-[#6B7A63]">{publishDate || '31 août 2026'}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[#6B7A63]">
                <Volume2 className="size-3.5 hover:text-rdv-green cursor-pointer" />
                <Bookmark className="size-3.5 hover:text-rdv-green cursor-pointer" />
                <Share2 className="size-3.5 hover:text-rdv-green cursor-pointer" />
              </div>
            </div>

            {/* Title & Teaser banner */}
            <div className="mb-2.5 rounded-xl bg-rdv-green p-2.5 text-white shadow-xs">
              <span className="text-[8.5px] font-bold uppercase tracking-wider text-white/75">
                Méditation du jour
              </span>
              <h4 className="text-xs font-bold leading-tight line-clamp-2">
                {title || 'Titre de la méditation'}
              </h4>
              {teaser && (
                <p className="mt-1 text-[10px] leading-tight text-white/90 line-clamp-2">
                  {teaser}
                </p>
              )}
            </div>

            {/* Step navigation tabs in phone */}
            <div className="mb-2 grid grid-cols-4 gap-1">
              {steps.map((st, i) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActivePreviewStep(i)}
                  className={cn(
                    'rounded-md py-1 text-center text-[9px] font-bold transition-colors',
                    activePreviewStep === i
                      ? 'bg-rdv-green text-white shadow-xs'
                      : 'bg-card text-muted-foreground border border-border/80 hover:bg-muted',
                  )}
                >
                  {i + 1}. {st.title.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Active Step preview box */}
            {currentStep && (
              <div className="rounded-xl border border-border bg-card p-2 shadow-2xs">
                <div className="mb-1.5 flex items-center gap-1.5">
                  <span
                    className={cn(
                      'grid size-5 place-items-center rounded-md text-[10px] font-bold',
                      currentStep.headerBg,
                      currentStep.accentText,
                    )}
                  >
                    {activePreviewStep + 1}
                  </span>
                  <p className={cn('text-[11px] font-bold', currentStep.accentText)}>
                    {currentStep.title}
                  </p>
                </div>

                <div className="space-y-1.5">
                  {currentStep.blocks.length === 0 ? (
                    <p className="text-[10px] italic text-muted-foreground">
                      Aucun contenu dans cette section.
                    </p>
                  ) : (
                    currentStep.blocks.map((b) => {
                      if (b.kind === 'bible') {
                        return (
                          <div
                            key={b.id}
                            className="rounded-md border-l-2 border-step-bible bg-step-bible-soft/60 p-1.5 text-[9.5px] italic text-foreground leading-snug"
                          >
                            {b.value || 'Passage biblique…'}
                          </div>
                        )
                      }
                      if (b.kind === 'question') {
                        return (
                          <div
                            key={b.id}
                            className="rounded-md border-l-2 border-step-meditate bg-step-meditate-soft/60 p-1.5 text-[9.5px] font-medium text-foreground leading-snug"
                          >
                            ❓ {b.value || 'Question de réflexion…'}
                          </div>
                        )
                      }
                      if (b.kind === 'exercice') {
                        return (
                          <div
                            key={b.id}
                            className="rounded-md border-l-2 border-step-live bg-step-live-soft/60 p-1.5 text-[9.5px] font-medium text-foreground leading-snug"
                          >
                            ⚡ {b.value || 'Action concrète du jour…'}
                          </div>
                        )
                      }
                      return (
                        <p
                          key={b.id}
                          className="text-[10px] leading-snug text-foreground/80"
                        >
                          {b.value || 'Texte du paragraphe…'}
                        </p>
                      )
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bottom indicator bar */}
          <div className="flex h-3 items-center justify-center bg-[#F7F9F5]">
            <div className="h-1 w-20 rounded-full bg-foreground/20" />
          </div>
        </div>
      </div>

      {/* 2. Metadata: Date & Image */}
      <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-[0_1px_3px_rgba(31,42,27,0.04)] space-y-4">
        {/* Date Picker */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground">
              Date de publication
            </label>
            <span className="text-[10.5px] font-medium text-rdv-green bg-rdv-green-soft px-1.5 py-0.5 rounded">
              Jour 243 / 365
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="relative flex-1">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-rdv-green" />
              <input
                type="text"
                value={publishDate}
                onChange={(e) => onDateChange(e.target.value)}
                placeholder="Ex: 31 août 2026"
                className="h-9 w-full rounded-xl border border-border bg-background pl-8 pr-2 text-xs font-medium text-foreground outline-none transition-colors focus:border-rdv-green focus:ring-1 focus:ring-rdv-green/30"
              />
            </div>
            <button
              type="button"
              title="Jour précédent"
              className="grid size-9 place-items-center rounded-xl border border-border bg-background text-muted-foreground hover:border-rdv-green/40 hover:text-foreground"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              title="Jour suivant"
              className="grid size-9 place-items-center rounded-xl border border-border bg-background text-muted-foreground hover:border-rdv-green/40 hover:text-foreground"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Featured Image */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground">
              Image à la une
            </label>
            <span className="text-[10.5px] text-muted-foreground">16:9 recommandé</span>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-border bg-muted/40 transition-colors hover:border-rdv-green/40">
            <Image
              src={featuredImage || '/meditation-featured.png'}
              alt="Image à la une de la méditation"
              width={340}
              height={140}
              className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-md hover:bg-muted"
              >
                <UploadCloud className="size-3.5 text-rdv-green" />
                Remplacer l&apos;image
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Action Buttons Stacked */}
      <div className="flex flex-col gap-2 rounded-2xl border border-border/80 bg-card p-4 shadow-[0_1px_3px_rgba(31,42,27,0.04)]">
        {/* Enregistrer (Primary green) */}
        <button
          type="button"
          onClick={onSave}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-rdv-green text-sm font-semibold text-white shadow-xs transition-colors hover:bg-rdv-green/90 active:scale-[0.99]"
        >
          <Save className="size-4" aria-hidden />
          Enregistrer
        </button>

        {/* Enregistrer et fermer (Green outline) */}
        <button
          type="button"
          onClick={onSaveAndClose}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-rdv-green/40 bg-rdv-green-soft text-sm font-semibold text-rdv-green transition-colors hover:bg-rdv-green-soft/80"
        >
          <FileCheck className="size-4" aria-hidden />
          Enregistrer et fermer
        </button>

        {/* Publier (Vibrant RDV Orange, Prominent) */}
        <button
          type="button"
          onClick={onPublish}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rdv-orange text-sm font-bold text-white shadow-[0_4px_14px_rgba(232,99,26,0.35)] transition-all hover:bg-rdv-orange/90 active:scale-[0.99]"
        >
          <Send className="size-4" aria-hidden />
          Publier
        </button>

        {/* Fermer (Subtle) */}
        <Link
          href="/"
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden />
          Fermer sans enregistrer
        </Link>
      </div>
    </aside>
  )
}
