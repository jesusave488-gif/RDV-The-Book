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
  Bookmark,
  Music,
  BookOpen,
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
    el.style.height = `${Math.max(el.scrollHeight, 48)}px`
  }, [value])

  return (
    <div
      className={cn(
        'group relative rounded-2xl border bg-card p-3.5 transition-all duration-200',
        isFocused
          ? 'border-rdv-green/60 shadow-[0_4px_16px_rgba(63,138,46,0.12)] ring-2 ring-rdv-green/20'
          : 'border-border/80 shadow-[0_1px_3px_rgba(31,42,27,0.03)] hover:border-border hover:shadow-[0_2px_8px_rgba(31,42,27,0.06)]',
        kind === 'book-bridge' && 'bg-amber-50/30 border-amber-200/80',
      )}
    >
      {/* Header of Block: Kind badge & controls */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[11px] font-bold tracking-tight',
            kind === 'bible' && 'bg-[#E8F2E2] text-[#3F8A2E]',
            kind === 'question' && 'bg-[#E4EEFB] text-[#2F74C0]',
            kind === 'exercice' && 'bg-[#FDEADD] text-[#E8631A]',
            kind === 'book-bridge' && 'bg-amber-100 text-amber-900 font-black',
            kind === 'audio' && 'bg-rose-50 text-[#D1477A]',
            kind === 'media' && 'bg-purple-50 text-purple-700',
            kind === 'text' && 'bg-muted text-muted-foreground',
          )}
        >
          <IconComponent className="size-3.5" aria-hidden />
          {meta.label}
        </span>

        {/* Action icons (reorder, delete) */}
        <div className="flex items-center gap-0.5 opacity-40 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          {onMoveUp && !isFirst && (
            <button
              type="button"
              onClick={onMoveUp}
              title="Monter le bloc"
              className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre le bloc"
              className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
          )}

          <span
            title="Glisser pour réorganiser"
            className="grid size-6 cursor-grab place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" aria-hidden />
          </span>

          <button
            type="button"
            onClick={onDelete}
            title="Supprimer ce bloc"
            className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      {kind === 'book-bridge' ? (
        /* SPECIAL BOOK BRIDGE BLOCK (Bridge to RDV The Book) */
        <div className="space-y-2 rounded-xl border border-amber-300/80 bg-amber-50/60 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-900">
              <BookOpen className="size-3.5 text-amber-700" />
              <span>Repère Guide Papier :</span>
            </div>
            <input
              type="text"
              defaultValue={pageNumber}
              onChange={(e) => onPageNumberChange?.(e.target.value)}
              placeholder="Ex : Page 248 · Méditation du 31 août"
              className="h-7 w-52 rounded-md border border-amber-300/80 bg-white/90 px-2 text-[11px] font-bold text-amber-900 outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-[10.5px] font-semibold text-amber-800 mb-1">
              Phrase d&apos;amorce / invitation à lire le commentaire dans le livre :
            </label>
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={meta.placeholder}
              rows={2}
              className="w-full resize-none rounded-lg border border-amber-200/80 bg-white/95 p-2 text-xs font-medium leading-relaxed text-amber-950 outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>
          <p className="text-[10px] text-amber-700 italic">
            💡 L&apos;application invite le jeune à ouvrir son guide pour lire le commentaire approfondi des auteurs.
          </p>
        </div>
      ) : kind === 'audio' ? (
        /* AUDIO / SILENCE BLOCK */
        <div className="rounded-xl border-l-4 border-[#D1477A] bg-[#FCE7EF]/50 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#D1477A]">
            <Music className="size-3.5" />
            <span>Silence guidé ou Chant d&apos;adoration</span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-xs font-medium text-foreground outline-none placeholder:text-muted-foreground/50"
          />
        </div>
      ) : kind === 'media' ? (
        <div className="space-y-2.5">
          {value && value.startsWith('http') ? (
            <div className="relative overflow-hidden rounded-xl border border-border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt="Illustration du bloc"
                className="h-36 w-full object-cover"
                onError={(e) => {
                  ;(e.target as HTMLElement).style.display = 'none'
                }}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background/60 px-3 py-4 text-center">
              <ImageIcon className="mb-1 size-5 text-muted-foreground/60" aria-hidden />
              <p className="text-xs font-medium text-muted-foreground">
                Illustration visuelle / Média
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
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
          />
        </div>
      ) : kind === 'bible' ? (
        <div className="rounded-xl border-l-4 border-step-bible bg-[#F2F7EF] p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-medium italic leading-relaxed text-foreground outline-none placeholder:font-normal placeholder:not-italic placeholder:text-muted-foreground/50"
          />
        </div>
      ) : kind === 'question' ? (
        <div className="rounded-xl border-l-4 border-step-meditate bg-[#F3F7FD] p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-medium leading-relaxed text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
          />
        </div>
      ) : kind === 'exercice' ? (
        <div className="rounded-xl border-l-4 border-step-live bg-[#FEF6F0] p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-medium leading-relaxed text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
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
