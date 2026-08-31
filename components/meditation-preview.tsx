'use client'

import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Step } from '@/lib/meditation'
import { BLOCK_META } from '@/lib/meditation'

interface MeditationPreviewProps {
  title: string
  teaser: string
  steps: Step[]
}

export function MeditationPreview({ title, teaser, steps }: MeditationPreviewProps) {
  return (
    <div className="flex justify-center py-4">
      {/* Phone frame */}
      <div className="w-full max-w-[380px] overflow-hidden rounded-[2.5rem] border-[10px] border-foreground/90 bg-background shadow-[0_20px_60px_rgba(31,42,27,0.25)]">
        {/* Status bar / notch */}
        <div className="relative flex h-8 items-center justify-center bg-foreground/90">
          <span className="h-1.5 w-16 rounded-full bg-background/40" aria-hidden />
        </div>

        <div className="max-h-[600px] overflow-y-auto">
          {/* Hero */}
          <div className="bg-rdv-green px-5 pb-6 pt-6 text-white">
            <p className="text-[11px] font-medium uppercase tracking-wider text-white/70">
              Méditation du jour
            </p>
            <h1 className="mt-1 text-2xl font-bold leading-tight text-balance">
              {title || 'Sans titre'}
            </h1>
            {teaser && (
              <p className="mt-2 text-[13px] leading-relaxed text-white/85 text-pretty">
                {teaser}
              </p>
            )}
          </div>

          {/* Steps */}
          <div className="space-y-5 px-4 py-5">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <section key={step.id}>
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <span
                      className={cn(
                        'grid size-8 place-items-center rounded-full',
                        step.headerBg,
                      )}
                    >
                      <Icon className={cn('size-4', step.accentText)} aria-hidden />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                        Étape {i + 1}
                      </p>
                      <h2 className={cn('text-sm font-bold', step.accentText)}>
                        {step.title || 'Étape'}
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-2.5 border-l-2 border-border pl-4">
                    {step.blocks.length === 0 && (
                      <p className="text-[12px] italic text-muted-foreground/60">
                        Aucun contenu pour cette étape.
                      </p>
                    )}
                    {step.blocks.map((block) => {
                      if (block.kind === 'media') {
                        return (
                          <div
                            key={block.id}
                            className="flex aspect-video items-center justify-center gap-2 rounded-xl bg-muted text-muted-foreground"
                          >
                            <ImageIcon className="size-4" aria-hidden />
                            <span className="text-[12px]">
                              {block.value || 'Image'}
                            </span>
                          </div>
                        )
                      }
                      const isScripture = block.kind === 'bible'
                      return (
                        <div key={block.id}>
                          <p
                            className={cn(
                              'text-[13px] leading-relaxed',
                              isScripture
                                ? 'rounded-lg bg-step-bible-soft px-3 py-2 font-medium italic text-foreground/90'
                                : 'text-foreground/80',
                            )}
                          >
                            {block.value || (
                              <span className="italic text-muted-foreground/50">
                                {BLOCK_META[block.kind].label}…
                              </span>
                            )}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>

          {/* Footer CTA */}
          <div className="px-4 pb-6">
            <button
              type="button"
              className="w-full rounded-xl bg-rdv-orange py-3 text-sm font-semibold text-white"
            >
              Marquer comme terminé
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
