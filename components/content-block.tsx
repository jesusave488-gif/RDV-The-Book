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
    el.style.height = `${Math.max(el.scrollHeight, 46)}px`
  }, [value])

  return (
    <div
      className={cn(
        'group relative rounded-2xl border transition-all duration-300',
        isFocused
          ? 'border-rdv-green/70 bg-card shadow-[0_8px_24px_rgba(63,138,46,0.14)] ring-2 ring-rdv-green/20'
          : 'border-border/70 bg-card/90 shadow-[0_2px_8px_rgba(31,42,27,0.03)] hover:border-border hover:shadow-[0_4px_16px_rgba(31,42,27,0.06)] hover:bg-card',
        kind === 'book-bridge' &&
          'border-amber-300/80 bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 shadow-[0_4px_20px_rgba(245,158,11,0.08)]',
        kind === 'bible' &&
          'border-emerald-200/80 bg-gradient-to-br from-emerald-50/60 via-white to-emerald-50/30',
        kind === 'audio' &&
          'border-rose-200/80 bg-gradient-to-br from-rose-50/60 via-white to-rose-50/30',
        kind === 'question' &&
          'border-blue-200/80 bg-gradient-to-br from-blue-50/60 via-white to-blue-50/30',
        kind === 'exercice' &&
          'border-orange-200/80 bg-gradient-to-br from-orange-50/60 via-white to-orange-50/30',
      )}
    >
      {/* Top Header of Block */}
      <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-1.5">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-tight uppercase shadow-2xs',
            kind === 'bible' && 'bg-emerald-100/90 text-emerald-800',
            kind === 'question' && 'bg-blue-100/90 text-blue-800',
            kind === 'exercice' && 'bg-orange-100/90 text-orange-800',
            kind === 'book-bridge' && 'bg-amber-200/80 text-amber-950 font-black',
            kind === 'audio' && 'bg-rose-100/90 text-[#D1477A]',
            kind === 'media' && 'bg-purple-100/90 text-purple-800',
            kind === 'text' && 'bg-muted text-muted-foreground',
          )}
        >
          <IconComponent className="size-3" aria-hidden />
          <span>{meta.label}</span>
        </span>

        {/* Action icons (reorder, delete) */}
        <div className="flex items-center gap-0.5 opacity-40 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          {onMoveUp && !isFirst && (
            <button
              type="button"
              onClick={onMoveUp}
              title="Monter"
              className="grid size-6 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre"
              className="grid size-6 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
          )}

          <span
            title="Glisser pour réorganiser"
            className="grid size-6 cursor-grab place-items-center rounded-lg text-muted-foreground hover:bg-muted active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" aria-hidden />
          </span>

          <button
            type="button"
            onClick={onDelete}
            title="Supprimer"
            className="grid size-6 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Internal Content Area */}
      <div className="p-3 pt-0">
        {kind === 'book-bridge' ? (
          /* PASSERELLE ÉDITORIALE VERS LE LIVRE (Format Marque-page d'Or) */
          <div className="rounded-xl border border-amber-300/80 bg-white/95 p-3.5 shadow-2xs space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-amber-100 text-amber-800">
                  <Bookmark className="size-3.5" />
                </span>
                <span className="text-xs font-black text-amber-950">
                  Repère Guide Papier :
                </span>
              </div>
              <input
                type="text"
                defaultValue={pageNumber}
                onChange={(e) => onPageNumberChange?.(e.target.value)}
                placeholder="Ex : Page 248 · Méditation du 31 août"
                className="h-7 rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 text-xs font-bold text-amber-950 outline-none focus:border-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[10.5px] font-bold text-amber-900 mb-1">
                Amorce / Invitation à ouvrir le livre papier :
              </label>
              <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={meta.placeholder}
                rows={2}
                className="w-full resize-none rounded-lg border border-amber-200/80 bg-white p-2.5 text-xs font-medium leading-relaxed text-amber-950 outline-none focus:ring-2 focus:ring-amber-400/30"
              />
            </div>

            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-700">
              <Sparkles className="size-3 shrink-0 text-amber-600" />
              <span>
                L&apos;application invite le jeune à lire le commentaire approfondi dans son livre.
              </span>
            </div>
          </div>
        ) : kind === 'audio' ? (
          /* BLOC AUDIO & TEMPS DE SILENCE */
          <div className="rounded-xl border border-rose-200/80 bg-white/95 p-3 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D1477A]">
                <Music className="size-4" />
                <span>Silence guidé & Chant d&apos;ambiance</span>
              </div>
              {/* Mini visualizer animation bars */}
              <div className="flex items-end gap-1 h-3.5">
                <span className="w-1 bg-[#D1477A] rounded-full h-2 animate-pulse" />
                <span className="w-1 bg-[#D1477A] rounded-full h-3.5 animate-pulse delay-75" />
                <span className="w-1 bg-[#D1477A] rounded-full h-2.5 animate-pulse delay-150" />
              </div>
            </div>
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={meta.placeholder}
              rows={2}
              className="w-full resize-none rounded-lg border border-rose-100 bg-rose-50/40 p-2.5 text-xs font-medium text-foreground outline-none focus:border-[#D1477A]"
            />
          </div>
        ) : kind === 'bible' ? (
          /* BLOC CITATION BIBLIQUE */
          <div className="relative rounded-xl border border-emerald-200/80 bg-white/95 p-3.5 shadow-2xs">
            <Quote className="absolute right-3 top-3 size-5 text-emerald-200/60 pointer-events-none" />
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={meta.placeholder}
              rows={2}
              className="w-full resize-none bg-transparent text-xs sm:text-[13px] font-serif font-semibold italic leading-relaxed text-emerald-950 outline-none placeholder:font-sans placeholder:not-italic placeholder:text-muted-foreground/50"
            />
          </div>
        ) : kind === 'question' ? (
          /* BLOC QUESTION JOURNAL */
          <div className="rounded-xl border border-blue-200/80 bg-white/95 p-3.5 shadow-2xs">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={meta.placeholder}
              rows={2}
              className="w-full resize-none bg-transparent text-xs sm:text-[13px] font-semibold leading-relaxed text-blue-950 outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
            />
          </div>
        ) : kind === 'exercice' ? (
          /* BLOC DÉFI CONCRET DU JOUR */
          <div className="rounded-xl border border-orange-200/80 bg-white/95 p-3.5 shadow-2xs space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#E8631A]">
              <CheckCircle2 className="size-3.5" />
              <span>Action concrète (Rappel de 14h dans l&apos;app)</span>
            </div>
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={meta.placeholder}
              rows={2}
              className="w-full resize-none bg-transparent text-xs sm:text-[13px] font-semibold leading-relaxed text-orange-950 outline-none placeholder:font-normal placeholder:text-muted-foreground/50"
            />
          </div>
        ) : kind === 'media' ? (
          <div className="space-y-2 rounded-xl border border-purple-200/80 bg-white/95 p-3 shadow-2xs">
            {value && value.startsWith('http') ? (
              <div className="relative overflow-hidden rounded-xl border border-border bg-muted">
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
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background/60 px-3 py-3 text-center">
                <ImageIcon className="size-4 text-purple-600 mb-1" />
                <p className="text-xs font-semibold text-purple-900">Illustration 16:9</p>
              </div>
            )}
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="URL de l'image (ex: https://...)"
              className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground outline-none focus:border-rdv-green"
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
            className="w-full resize-none bg-transparent text-xs sm:text-[13px] leading-relaxed text-foreground/90 outline-none placeholder:text-muted-foreground/50"
          />
        )}
      </div>
    </div>
  )
}
