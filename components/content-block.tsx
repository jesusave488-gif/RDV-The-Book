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
  Headphones,
  Play,
  Pause,
  Volume2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BlockKind } from '@/lib/meditation'
import { BLOCK_META } from '@/lib/meditation'

interface ContentBlockProps {
  kind: BlockKind
  value: string
  pageNumber?: string
  audioUrl?: string
  isFirst?: boolean
  isLast?: boolean
  onChange: (value: string) => void
  onPageNumberChange?: (page: string) => void
  onAudioUrlChange?: (audioUrl: string) => void
  onDelete: () => void
  onMoveUp?: () => void
  onMoveDown?: () => void
}

export function ContentBlock({
  kind,
  value,
  pageNumber = 'Page 248 · Méditation du 31 août',
  audioUrl,
  isFirst = false,
  isLast = false,
  onChange,
  onPageNumberChange,
  onAudioUrlChange,
  onDelete,
  onMoveUp,
  onMoveDown,
}: ContentBlockProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const meta = BLOCK_META[kind] || BLOCK_META.text
  const IconComponent = meta.icon

  // Auto-resize textarea smoothly according to content
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(el.scrollHeight, 48)}px`
  }, [value])

  return (
    <div
      className={cn(
        'group relative rounded-2xl border bg-white p-3.5 sm:p-4 transition-all duration-200 shadow-xs',
        isFocused
          ? 'border-[#FF5C34] shadow-sm ring-2 ring-[#FF5C34]/15'
          : 'border-[#E8E4DD] hover:border-[#FF5C34]/40 hover:shadow-xs',
        kind === 'book-bridge' && 'border-[#FF5C34]/40 bg-[#FFF2EE]/40',
        kind === 'bible' && 'border-[#AEB8A0] bg-[#F3F6F0]/60',
        kind === 'audio' && 'border-[#351E28]/30 bg-[#F7EFF3]/50',
        kind === 'exercice' && 'border-[#FF5C34]/40 bg-[#FFF2EE]/40',
        kind === 'question' && 'border-[#D7EFFF] bg-[#F0F8FF]/50',
      )}
    >
      {/* Header of Block: Minimalist badge & controls */}
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#E8E4DD] pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#351E28]">
          <IconComponent className="size-4 text-[#FF5C34]" aria-hidden />
          <span className="text-[11px] font-black uppercase tracking-wide text-[#351E28]/80">
            {meta.label}
          </span>
        </div>

        {/* Action icons (reorder, delete) */}
        <div className="flex items-center gap-1 opacity-40 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          {onMoveUp && !isFirst && (
            <button
              type="button"
              onClick={onMoveUp}
              title="Monter"
              className="grid size-6 place-items-center rounded-lg text-[#6B5F64] hover:bg-[#FAF9F5] hover:text-[#351E28]"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre"
              className="grid size-6 place-items-center rounded-lg text-[#6B5F64] hover:bg-[#FAF9F5] hover:text-[#351E28]"
            >
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
          )}

          <span
            title="Glisser pour réorganiser"
            className="grid size-6 cursor-grab place-items-center rounded-lg text-[#6B5F64] hover:bg-[#FAF9F5] active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" aria-hidden />
          </span>

          <button
            type="button"
            onClick={onDelete}
            title="Supprimer ce bloc"
            className="grid size-6 place-items-center rounded-lg text-[#6B5F64] hover:bg-rose-50 hover:text-rose-600 transition-colors"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Editor Body Input depending on kind */}
      {kind === 'book-bridge' ? (
        <div className="rounded-xl border border-[#FF5C34]/40 bg-[#FFF2EE]/60 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FF5C34]">
            <Bookmark className="size-3.5 text-[#FF5C34]" />
            <span>Passerelle Guide Papier RDV</span>
          </div>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-xs font-medium leading-relaxed text-[#351E28] outline-none placeholder:text-[#6B5F64]/50"
          />

          <div className="flex items-center gap-2 pt-1 border-t border-[#FF5C34]/30 text-xs">
            <span className="text-[11px] font-bold text-[#FF5C34]">Page du livre :</span>
            <input
              type="text"
              value={pageNumber || ''}
              onChange={(e) => onPageNumberChange?.(e.target.value)}
              placeholder="ex: p. 42"
              className="w-20 rounded-lg border border-[#FF5C34]/40 bg-white px-2 py-0.5 text-xs font-bold text-[#351E28] outline-none focus:border-[#FF5C34]"
            />
          </div>
        </div>
      ) : kind === 'audio' ? (
        <div className="rounded-xl border border-[#351E28]/30 bg-[#F7EFF3]/50 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-black text-[#351E28]">
            <Music className="size-3.5 text-[#351E28]" />
            <span>Silence guidé ou Prière méditative</span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={1}
            className="w-full resize-none rounded-xl border border-[#E8E4DD] bg-white p-2.5 text-xs font-medium text-[#351E28] outline-none focus:border-[#351E28]"
          />
        </div>
      ) : kind === 'media' ? (
        <div className="space-y-2">
          {value && value.startsWith('http') ? (
            <div className="relative overflow-hidden rounded-xl border border-[#E8E4DD] bg-[#FAF9F5]">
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
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E8E4DD] bg-[#FAF9F5] px-3 py-3 text-center">
              <ImageIcon className="size-5 text-[#6B5F64]/60 mb-1" />
              <p className="text-xs font-medium text-[#6B5F64]">Illustration visuelle 16:9</p>
            </div>
          )}

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="URL de l'image (ex: https://...)"
            className="w-full rounded-xl border border-[#E8E4DD] bg-white px-3 py-2 text-xs text-[#351E28] outline-none focus:border-[#FF5C34]"
          />
        </div>
      ) : kind === 'bible' ? (
        <div className="rounded-xl border-l-4 border-[#47533B] bg-[#F3F6F0]/60 p-3.5 space-y-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent font-sans text-sm font-medium not-italic leading-relaxed text-[#47533B] outline-none placeholder:text-[#6B5F64]/50"
          />

          {/* Integrated Bible Audio Player Module */}
          <div className="rounded-2xl border border-[#AEB8A0]/60 bg-white p-3 space-y-2.5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-xl bg-[#F3F6F0] text-[#47533B]">
                  <Headphones className="size-3.5" />
                </span>
                <div>
                  <p className="text-xs font-black text-[#351E28]">Bible Audio · Parole lue</p>
                  <p className="text-[10px] text-[#6B5F64]">Lecture audio pour l&apos;application des jeunes</p>
                </div>
              </div>

              {/* Play / Pause Interactive Demo Button */}
              <button
                type="button"
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#351E28] px-3 py-1.5 text-xs font-black text-white shadow-xs hover:bg-[#FF5C34] transition-colors"
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="size-3 text-[#E9F056]" />
                    <span>01:14 / 01:45</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3 text-[#E9F056]" />
                    <span>Écouter (01:45)</span>
                  </>
                )}
              </button>
            </div>

            {/* Audio Waveform / progress bar */}
            {isPlayingAudio && (
              <div className="flex items-center gap-1 h-3 px-1">
                {[40, 75, 100, 60, 85, 30, 95, 50, 80, 65, 45, 90, 70, 35, 60, 80].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-[#E9F056] border border-[#351E28]/40 rounded-full animate-pulse"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${i * 80}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Audio URL Input */}
            <div className="flex items-center gap-2 pt-1 border-t border-[#E8E4DD]">
              <Volume2 className="size-3.5 text-[#6B5F64] shrink-0" />
              <input
                type="text"
                value={audioUrl || ''}
                onChange={(e) => onAudioUrlChange?.(e.target.value)}
                placeholder="URL audio MP3 (ex : https://.../jean15_s21.mp3)"
                className="w-full text-[11px] text-[#351E28] bg-transparent outline-none placeholder:text-[#6B5F64]/50"
              />
            </div>
          </div>
        </div>
      ) : kind === 'question' ? (
        <div className="rounded-xl border-l-4 border-[#1B4965] bg-[#F0F8FF]/60 p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#1B4965] outline-none placeholder:font-normal placeholder:text-[#6B5F64]/50"
          />
        </div>
      ) : kind === 'exercice' ? (
        <div className="rounded-xl border-l-4 border-[#FF5C34] bg-[#FFF2EE]/60 p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#FF5C34] outline-none placeholder:font-normal placeholder:text-[#6B5F64]/50"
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
          className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[#351E28] outline-none placeholder:text-[#6B5F64]/50"
        />
      )}
    </div>
  )
}
