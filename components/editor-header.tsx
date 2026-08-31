'use client'

import { Clock, FileText, Check } from 'lucide-react'

interface EditorHeaderProps {
  title: string
  teaser: string
  wordCount?: number
  onTitleChange: (value: string) => void
  onTeaserChange: (value: string) => void
}

export function EditorHeader({
  title,
  teaser,
  wordCount = 145,
  onTitleChange,
  onTeaserChange,
}: EditorHeaderProps) {
  return (
    <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-[0_1px_4px_rgba(31,42,27,0.04)] space-y-4">
      {/* Title Row */}
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1">
          <label htmlFor="med-title" className="sr-only">
            Titre de la méditation
          </label>
          <input
            id="med-title"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Titre de la méditation (ex: Choix radical)…"
            aria-label="Titre de la méditation"
            className="w-full rounded-xl bg-transparent text-2xl font-extrabold tracking-tight text-foreground outline-none transition-colors placeholder:text-muted-foreground/40 focus:bg-muted/40 focus:px-3 focus:ring-2 focus:ring-rdv-green/20 sm:text-3xl"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rdv-green-soft px-3 py-1 text-xs font-semibold text-rdv-green">
            <Check className="size-3.5" aria-hidden />
            Sauvegarde automatique
          </span>
        </div>
      </div>

      {/* Teaser Description Input */}
      <div>
        <label htmlFor="med-teaser" className="mb-1.5 block text-xs font-semibold text-muted-foreground">
          Teaser / Description d&apos;accroche
        </label>
        <textarea
          id="med-teaser"
          value={teaser}
          onChange={(e) => onTeaserChange(e.target.value)}
          rows={2}
          placeholder="Une phrase d'accroche pour interpeller le jeune lecteur…"
          aria-label="Teaser / description de la méditation"
          className="w-full resize-none rounded-2xl border border-border/80 bg-background/70 px-4 py-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-rdv-green focus:bg-card focus:ring-2 focus:ring-rdv-green/20"
        />
      </div>

      {/* Metadata bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/50 pt-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5 text-rdv-green" aria-hidden />
            Créé pour le 31 août 2026
          </span>
          <span className="text-border" aria-hidden>
            •
          </span>
          <span className="flex items-center gap-1.5">
            <FileText className="size-3.5 text-rdv-green" aria-hidden />
            {wordCount} mots (~2 min de lecture)
          </span>
        </div>

        <span className="text-xs font-medium text-muted-foreground/80">
          Gabarit quotidien 4 étapes • RDV The App
        </span>
      </div>
    </div>
  )
}
