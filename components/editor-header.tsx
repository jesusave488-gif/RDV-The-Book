'use client'

import { Clock, FileText, Sparkles, Check } from 'lucide-react'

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
    <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-[0_1px_3px_rgba(31,42,27,0.04)]">
      <div className="flex flex-col gap-3">
        {/* Title row */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <input
              id="med-title"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Titre de la méditation…"
              aria-label="Titre de la méditation"
              className="w-full rounded-lg bg-transparent text-xl font-bold tracking-tight text-foreground outline-none transition-colors placeholder:text-muted-foreground/40 focus:bg-muted/40 focus:px-2 focus:ring-2 focus:ring-rdv-green/20 sm:text-2xl"
            />
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[11px] font-medium text-rdv-green">
              <Check className="size-3" aria-hidden />
              Auto-enregistré
            </span>
          </div>
        </div>

        {/* Teaser textarea */}
        <div>
          <textarea
            id="med-teaser"
            value={teaser}
            onChange={(e) => onTeaserChange(e.target.value)}
            rows={2}
            placeholder="Teaser / description : une accroche courte et percutante pour donner envie aux jeunes chrétiens de méditer ce texte…"
            aria-label="Teaser / description de la méditation"
            className="w-full resize-none rounded-xl border border-border/70 bg-background/80 px-3 py-2 text-xs leading-relaxed text-foreground/90 outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-rdv-green focus:bg-card focus:ring-2 focus:ring-rdv-green/20"
          />
        </div>

        {/* Small metadata bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Clock className="size-3 text-muted-foreground/70" aria-hidden />
              Créé le 31 août 2026
            </span>
            <span className="text-border" aria-hidden>
              •
            </span>
            <span className="flex items-center gap-1">
              <FileText className="size-3 text-muted-foreground/70" aria-hidden />
              {wordCount} mots (~2 min)
            </span>
          </div>

          <span className="italic text-muted-foreground/80">
            Édition pour l&apos;application mobile RDV
          </span>
        </div>
      </div>
    </div>
  )
}
