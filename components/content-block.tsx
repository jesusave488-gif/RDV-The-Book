'use client'

import { useRef, useEffect, useState } from 'react'
import {
  GripVertical,
  Trash2,
  ChevronUp,
  ChevronDown,
  ImageIcon,
  BookText,
  HelpCircle,
  CheckCircle2,
  Type,
  ExternalLink,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BlockKind } from '@/lib/meditation'
import { BLOCK_META } from '@/lib/meditation'

interface ContentBlockProps {
  kind: BlockKind
  value: string
  isFirst?: boolean
  isLast?: boolean
  onChange: (value: string) => void
  onDelete: () => void
  onMoveUp?: () => void
  onMoveDown?: () => void
}

export function ContentBlock({
  kind,
  value,
  isFirst = false,
  isLast = false,
  onChange,
  onDelete,
  onMoveUp,
  onMoveDown,
}: ContentBlockProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const meta = BLOCK_META[kind] || BLOCK_META.text
  const IconComponent = meta.icon

  // Auto-resize textarea according to content
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(el.scrollHeight, 48)}px`
  }, [value])

  return (
    <div
      className={cn(
        'group relative rounded-xl border bg-card p-2.5 transition-all duration-150',
        isFocused
          ? 'border-rdv-green/50 shadow-[0_2px_8px_rgba(63,138,46,0.12)] ring-1 ring-rdv-green/30'
          : 'border-border/80 shadow-[0_1px_2px_rgba(31,42,27,0.03)] hover:border-border hover:shadow-[0_2px_6px_rgba(31,42,27,0.06)]',
      )}
    >
      {/* Header of Block: Kind pill & quick controls */}
      <div className="mb-1.5 flex items-center justify-between gap-1.5">
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10.5px] font-semibold tracking-tight',
            kind === 'bible' && 'bg-step-bible-soft text-step-bible',
            kind === 'question' && 'bg-step-meditate-soft text-step-meditate',
            kind === 'exercice' && 'bg-step-live-soft text-step-live',
            kind === 'media' && 'bg-purple-50 text-purple-700',
            kind === 'text' && 'bg-muted text-muted-foreground',
          )}
        >
          <IconComponent className="size-3" aria-hidden />
          {meta.label}
        </span>

        {/* Action icons (compact Linear style) */}
        <div className="flex items-center gap-0.5 opacity-40 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          {onMoveUp && !isFirst && (
            <button
              type="button"
              onClick={onMoveUp}
              title="Monter le bloc"
              className="grid size-5.5 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre le bloc"
              className="grid size-5.5 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
          )}

          <span
            title="Glisser pour réorganiser"
            className="grid size-5.5 cursor-grab place-items-center rounded text-muted-foreground hover:bg-muted active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" aria-hidden />
          </span>

          <button
            type="button"
            onClick={onDelete}
            title="Supprimer ce bloc"
            className="grid size-5.5 place-items-center rounded text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      {kind === 'media' ? (
        <div className="space-y-2">
          {value && value.startsWith('http') ? (
            <div className="relative overflow-hidden rounded-lg border border-border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt="Illustration du bloc"
                className="h-28 w-full object-cover"
                onError={(e) => {
                  ;(e.target as HTMLElement).style.display = 'none'
                }}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background/80 px-2 py-3 text-center">
              <ImageIcon className="mb-1 size-5 text-muted-foreground/60" aria-hidden />
              <p className="text-[11px] font-medium text-muted-foreground">
                Média / Illustration visuelle
              </p>
            </div>
          )}

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="URL de l'image (ex: https://...)"
            className="w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-rdv-green focus:ring-1 focus:ring-rdv-green/30"
          />
        </div>
      ) : kind === 'bible' ? (
        <div className="rounded-lg border-l-3 border-step-bible bg-[#F2F7EF] p-2">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[12.5px] font-medium italic leading-relaxed text-foreground/90 outline-none placeholder:font-normal placeholder:not-italic placeholder:text-muted-foreground/50"
          />
        </div>
      ) : kind === 'question' ? (
        <div className="rounded-lg border-l-3 border-step-meditate bg-[#F3F7FD] p-2">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[12.5px] font-medium leading-relaxed text-foreground/90 outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
          />
        </div>
      ) : kind === 'exercice' ? (
        <div className="rounded-lg border-l-3 border-step-live bg-[#FEF6F0] p-2">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[12.5px] font-medium leading-relaxed text-foreground/90 outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
          />
        </div>
      ) : (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={meta.placeholder}
          rows={2}
          className="w-full resize-none bg-transparent text-[12.5px] leading-relaxed text-foreground/90 outline-none placeholder:text-muted-foreground/50"
        />
      )}
    </div>
  )
}
