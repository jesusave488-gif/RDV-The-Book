'use client'

import { useRef, useEffect } from 'react'
import { GripVertical, Trash2, ImageIcon, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ContentBlockProps {
  kind: string
  kindIcon: LucideIcon
  accentText: string
  isMedia?: boolean
  value: string
  onChange: (value: string) => void
  onDelete: () => void
}

export function ContentBlock({
  kind,
  kindIcon: KindIcon,
  accentText,
  isMedia = false,
  value,
  onChange,
  onDelete,
}: ContentBlockProps) {
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [value])

  return (
    <div className="group relative rounded-xl border border-border bg-card p-3 shadow-[0_1px_2px_rgba(31,42,27,0.04)] transition-shadow hover:shadow-[0_4px_16px_rgba(31,42,27,0.08)]">
      <div className="mb-2 flex items-center justify-between">
        <span
          className={cn('inline-flex items-center gap-1.5 text-[11px] font-medium', accentText)}
        >
          <KindIcon className="size-3.5" aria-hidden />
          {kind}
        </span>
        <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            aria-label="Déplacer le bloc"
            className="grid size-6 cursor-grab place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label="Supprimer le bloc"
            className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {isMedia ? (
        <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-background/60 px-3 py-6 text-center transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft">
          <ImageIcon className="size-5 text-muted-foreground" aria-hidden />
          <span className="text-[11px] font-medium text-muted-foreground">
            {value || 'Cliquez pour ajouter une image'}
          </span>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="URL ou légende de l'image"
            className="mt-1 w-full rounded-md border border-border bg-card px-2 py-1 text-[11px] text-foreground outline-none focus:ring-2 focus:ring-rdv-green/20"
            onClick={(e) => e.preventDefault()}
          />
        </label>
      ) : (
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={2}
          placeholder="Écrivez le contenu de ce bloc…"
          className="w-full resize-none overflow-hidden bg-transparent text-[13px] leading-relaxed text-foreground/85 outline-none placeholder:text-muted-foreground/50"
        />
      )}
    </div>
  )
}
