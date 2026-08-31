'use client'

import { Clock } from 'lucide-react'

interface EditorHeaderProps {
  title: string
  teaser: string
  onTitleChange: (value: string) => void
  onTeaserChange: (value: string) => void
}

export function EditorHeader({
  title,
  teaser,
  onTitleChange,
  onTeaserChange,
}: EditorHeaderProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(31,42,27,0.05)] sm:p-6">
      <div className="mb-4">
        <label
          htmlFor="med-title"
          className="mb-1.5 block text-xs font-medium text-muted-foreground"
        >
          Titre de la méditation
        </label>
        <input
          id="med-title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className="w-full rounded-lg border border-transparent bg-transparent px-0 py-1 text-2xl font-bold tracking-tight text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-transparent focus:px-3 focus:ring-2 focus:ring-rdv-green/30 sm:text-3xl"
          placeholder="Sans titre"
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="med-teaser"
          className="mb-1.5 block text-xs font-medium text-muted-foreground"
        >
          Teaser / description
        </label>
        <textarea
          id="med-teaser"
          value={teaser}
          onChange={(e) => onTeaserChange(e.target.value)}
          rows={2}
          className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground/90 outline-none transition-colors focus:border-rdv-green/40 focus:ring-2 focus:ring-rdv-green/20"
          placeholder="Une courte accroche pour donner envie de méditer…"
        />
      </div>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock className="size-3.5" aria-hidden />
        Créé le 31 août 2026
        <span className="text-border">·</span>
        Dernière modification il y a quelques minutes
      </p>
    </div>
  )
}
