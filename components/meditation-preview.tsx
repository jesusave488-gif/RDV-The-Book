'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Volume2,
  Share2,
  Bookmark,
  Heart,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Step } from '@/lib/meditation'

interface MeditationPreviewProps {
  title: string
  teaser: string
  steps: Step[]
  publishDate?: string
  featuredImage?: string
}

export function MeditationPreview({
  title,
  teaser,
  steps,
  publishDate = '31 août 2026',
  featuredImage = '/meditation-featured.png',
}: MeditationPreviewProps) {
  const [activeStepTab, setActiveStepTab] = useState<number | 'all'>('all')

  return (
    <div className="flex flex-col items-center justify-center py-4">
      {/* Step filter in preview mode */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-border bg-card p-1.5 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveStepTab('all')}
          className={cn(
            'rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors',
            activeStepTab === 'all'
              ? 'bg-rdv-green text-white shadow-xs'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          Tout afficher
        </button>
        {steps.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setActiveStepTab(idx)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors',
              activeStepTab === idx
                ? 'bg-rdv-green text-white shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span>{idx + 1}.</span>
            <span>{st.title}</span>
          </button>
        ))}
      </div>

      {/* Realistic Smartphone Showcase Frame */}
      <div className="w-full max-w-[400px] overflow-hidden rounded-[2.8rem] border-[10px] border-[#182315] bg-[#F7F9F5] shadow-[0_25px_70px_rgba(31,42,27,0.28)]">
        {/* Dynamic Island / Top Notch */}
        <div className="relative flex h-9 items-center justify-between bg-[#182315] px-6 text-[11px] font-semibold text-white">
          <span>09:41</span>
          <div className="h-3.5 w-20 rounded-full bg-black" />
          <div className="flex items-center gap-1.5">
            <span className="text-[9px]">5G</span>
            <div className="h-2.5 w-4 rounded-sm border border-white/80 p-0.5">
              <div className="h-full w-full rounded-2xs bg-white" />
            </div>
          </div>
        </div>

        {/* Scrollable Mobile App Body */}
        <div className="max-h-[640px] overflow-y-auto scrollbar-thin">
          {/* Mobile Header Bar */}
          <div className="flex items-center justify-between bg-card px-4 py-3 border-b border-border/60">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-lg bg-rdv-green text-xs font-black text-white">
                R
              </span>
              <div>
                <p className="text-xs font-bold text-foreground">RDV The App</p>
                <p className="text-[10px] text-muted-foreground">{publishDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <button
                type="button"
                className="grid size-7 place-items-center rounded-full bg-muted/80 hover:text-rdv-green"
              >
                <Volume2 className="size-3.5" />
              </button>
              <button
                type="button"
                className="grid size-7 place-items-center rounded-full bg-muted/80 hover:text-rdv-green"
              >
                <Bookmark className="size-3.5" />
              </button>
              <button
                type="button"
                className="grid size-7 place-items-center rounded-full bg-muted/80 hover:text-rdv-green"
              >
                <Share2 className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="relative bg-rdv-green px-5 py-6 text-white">
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Méditation du jour
              </span>
              <span className="text-[11px] text-white/80">3 min de lecture</span>
            </div>

            <h1 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
              {title || 'Titre de la méditation'}
            </h1>

            {teaser && (
              <p className="mt-2 text-xs leading-relaxed text-white/90">
                {teaser}
              </p>
            )}

            {/* Audio Bar Pill */}
            <div className="mt-4 flex items-center justify-between rounded-xl bg-black/20 p-2 text-xs backdrop-blur-xs">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-white text-rdv-green">
                  ▶
                </span>
                <span className="text-[11px] font-medium">Écouter la méditation audio</span>
              </div>
              <span className="text-[10px] text-white/80 font-mono">03:45</span>
            </div>
          </div>

          {/* Steps Flow */}
          <div className="space-y-4 p-4">
            {steps
              .filter((_, idx) => activeStepTab === 'all' || activeStepTab === idx)
              .map((step, i) => {
                const StepIcon = step.icon
                return (
                  <div
                    key={step.id}
                    className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs"
                  >
                    {/* Step Card Header */}
                    <div
                      className={cn(
                        'flex items-center gap-2.5 border-b px-3.5 py-2.5',
                        step.headerBg,
                        step.accentBorder,
                      )}
                    >
                      <span
                        className={cn(
                          'grid size-7 place-items-center rounded-lg bg-card shadow-2xs font-bold text-xs',
                          step.accentText,
                        )}
                      >
                        <StepIcon className="size-4" />
                      </span>
                      <div>
                        <p className="text-[9.5px] font-bold uppercase tracking-wider text-muted-foreground/80">
                          Étape {i + 1}
                        </p>
                        <h3 className={cn('text-xs font-bold leading-none', step.accentText)}>
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Step Content Blocks */}
                    <div className="space-y-2.5 p-3.5">
                      {step.blocks.length === 0 ? (
                        <p className="text-xs italic text-muted-foreground">
                          Aucun contenu rédigé pour cette étape.
                        </p>
                      ) : (
                        step.blocks.map((block) => {
                          if (block.kind === 'bible') {
                            return (
                              <div
                                key={block.id}
                                className="rounded-xl border-l-3 border-step-bible bg-[#F2F7EF] p-3 shadow-2xs"
                              >
                                <div className="mb-1 flex items-center gap-1 text-[10px] font-bold text-step-bible">
                                  <BookOpen className="size-3" />
                                  <span>Texte biblique</span>
                                </div>
                                <p className="text-xs font-medium not-italic font-sans leading-relaxed text-[#183132]">
                                  {block.value}
                                </p>
                              </div>
                            )
                          }

                          if (block.kind === 'question') {
                            return (
                              <div
                                key={block.id}
                                className="rounded-xl border-l-3 border-step-meditate bg-[#F3F7FD] p-3 shadow-2xs"
                              >
                                <p className="text-xs font-semibold leading-relaxed text-step-meditate">
                                  ❓ {block.value}
                                </p>
                              </div>
                            )
                          }

                          if (block.kind === 'exercice') {
                            return (
                              <div
                                key={block.id}
                                className="rounded-xl border-l-3 border-step-live bg-[#FEF6F0] p-3 shadow-2xs"
                              >
                                <div className="mb-1 flex items-center gap-1 text-[10px] font-bold text-step-live">
                                  <CheckCircle2 className="size-3" />
                                  <span>Action du jour</span>
                                </div>
                                <p className="text-xs font-semibold leading-relaxed text-foreground">
                                  {block.value}
                                </p>
                              </div>
                            )
                          }

                          if (block.kind === 'media') {
                            return (
                              <div
                                key={block.id}
                                className="overflow-hidden rounded-xl border border-border"
                              >
                                {block.value.startsWith('http') ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={block.value}
                                    alt="Illustration de la méditation"
                                    className="h-36 w-full object-cover"
                                  />
                                ) : (
                                  <div className="flex h-28 items-center justify-center bg-muted text-xs text-muted-foreground">
                                    {block.value || 'Image'}
                                  </div>
                                )}
                              </div>
                            )
                          }

                          return (
                            <p
                              key={block.id}
                              className="text-xs leading-relaxed text-foreground/85"
                            >
                              {block.value}
                            </p>
                          )
                        })
                      )}
                    </div>
                  </div>
                )
              })}
          </div>

          {/* Bottom Completion Button in Mobile */}
          <div className="p-4 pt-1">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-rdv-orange py-3 text-xs font-bold text-white shadow-md"
            >
              <Heart className="size-3.5 fill-white" />
              J&apos;ai terminé ma méditation
            </button>
          </div>
        </div>

        {/* Bottom Home Indicator */}
        <div className="flex h-4 items-center justify-center bg-[#F7F9F5]">
          <div className="h-1 w-24 rounded-full bg-foreground/30" />
        </div>
      </div>
    </div>
  )
}
