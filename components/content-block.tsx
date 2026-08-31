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
  Bookmark,
  Music,
  BookOpen,
  Quote,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BlockKind } from '@/lib/meditation'
import { BLOCK_META } from '@/lib/meditation'

interface ContentBlockProps {
  kind: BlockKind
  value: string
  pageNumber?: string
  isFirst?: boolean
  isLast?: boolean
  onChange: (value: string) => void
  onPageNumberChange?: (page: string) => void
  onDelete: () => void
  onMoveUp?: () => void
  onMoveDown?: () => void
}

export function ContentBlock({
  kind,
  value,
  pageNumber = 'Page 248 · Méditation du 31 août',
  isFirst = false,
  isLast = false,
  onChange,
  onPageNumberChange,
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
    el.style.height = `${Math.max(el.scrollHeight, 44)}px`
  }, [value])

  return (
    <div
      className={cn(
        'group relative rounded-xl border bg-card p-3 transition-all duration-150',
        isFocused
          ? 'border-rdv-green shadow-xs ring-2 ring-rdv-green/15'
          : 'border-border/80 shadow-2xs hover:border-border hover:shadow-xs',
        kind === 'book-bridge' && 'border-amber-200/90 bg-amber-50/30',
        kind === 'bible' && 'border-emerald-200/80 bg-emerald-50/20',
      )}
    >
      {/* Header of Block: Minimalist badge & controls */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <IconComponent className="size-3.5 text-foreground/70" aria-hidden />
          <span className="text-[11px] font-bold text-foreground/80">{meta.label}</span>
        </div>

        {/* Action icons (reorder, delete) */}
        <div className="flex items-center gap-0.5 opacity-30 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          {onMoveUp && !isFirst && (
            <button
              type="button"
              onClick={onMoveUp}
              title="Monter"
              className="grid size-5.5 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre"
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
      {kind === 'book-bridge' ? (
        /* SPECIAL BOOK BRIDGE BLOCK (Bridge to RDV The Book) */
        <div className="space-y-2 rounded-lg border border-amber-200/80 bg-white p-3 shadow-2xs">
          <div className="flex items-center justify-between gap-2 border-b border-amber-100 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
              <Bookmark className="size-3.5 text-amber-700" />
              <span>Repère Guide Papier :</span>
            </div>
            <input
              type="text"
              defaultValue={pageNumber}
              onChange={(e) => onPageNumberChange?.(e.target.value)}
              placeholder="Ex : Page 248 · Méditation du 31 août"
              className="h-6.5 rounded-md border border-amber-200 bg-amber-50/50 px-2 text-[11px] font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[10.5px] font-semibold text-amber-900 mb-1">
              Amorce / Invitation à lire le commentaire dans le livre :
            </label>
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={meta.placeholder}
              rows={2}
              className="w-full resize-none rounded-md border border-amber-200/60 bg-amber-50/30 p-2 text-xs font-medium leading-relaxed text-amber-950 outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>
          <p className="text-[10px] text-amber-700 italic">
            📖 L&apos;application invite le jeune à ouvrir son guide pour lire le commentaire approfondi des auteurs.
          </p>
        </div>
      ) : kind === 'audio' ? (
        /* AUDIO / SILENCE BLOCK */
        <div className="rounded-lg border border-rose-200/80 bg-rose-50/30 p-2.5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#D1477A]">
            <Music className="size-3.5" />
            <span>Silence guidé ou Chant de louange</span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={1}
            className="w-full resize-none rounded-md border border-rose-100 bg-white p-2 text-xs font-medium text-foreground outline-none focus:border-[#D1477A]"
          />
        </div>
      ) : kind === 'media' ? (
        <div className="space-y-2">
          {value && value.startsWith('http') ? (
            <div className="relative overflow-hidden rounded-lg border border-border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt="Illustration du bloc"
                className="h-32 w-full object-cover"
                onError={(e) => {
                  ;(e.target as HTMLElement).style.display = 'none'
                }}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background/60 px-3 py-3 text-center">
              <ImageIcon className="size-4 text-muted-foreground/60 mb-1" />
              <p className="text-xs font-medium text-muted-foreground">Illustration visuelle 16:9</p>
            </div>
          )}

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="URL de l'image (ex: https://...)"
            className="w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-xs text-foreground outline-none focus:border-rdv-green"
          />
        </div>
      ) : kind === 'bible' ? (
        <div className="rounded-lg border-l-3 border-emerald-600 bg-emerald-50/40 p-2.5">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent font-serif text-[13px] font-semibold italic leading-relaxed text-emerald-950 outline-none placeholder:font-sans placeholder:not-italic placeholder:text-muted-foreground/50"
          />
        </div>
      ) : kind === 'question' ? (
        <div className="rounded-lg border-l-3 border-[#2F74C0] bg-blue-50/30 p-2.5">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-blue-950 outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
          />
        </div>
      ) : kind === 'exercice' ? (
        <div className="rounded-lg border-l-3 border-[#E8631A] bg-orange-50/30 p-2.5">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-orange-950 outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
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
          className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-foreground/90 outline-none placeholder:text-muted-foreground/50"
        />
      )}
    </div>
  )
}
