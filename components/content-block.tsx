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
        'group relative rounded-2xl border bg-white p-3.5 sm:p-4 transition-all duration-200 shadow-2xs',
        isFocused
          ? 'border-[#008052] shadow-sm ring-2 ring-[#008052]/15'
          : 'border-[#CCF2D2] hover:border-[#008052]/40 hover:shadow-xs',
        kind === 'book-bridge' && 'border-[#FFD600]/40 bg-[#FDF8CB]/40',
        kind === 'bible' && 'border-[#CCF2D2] bg-[#ECF9EE]/50',
        kind === 'audio' && 'border-[#F7BDFE]/60 bg-[#FDE8FF]/30',
        kind === 'exercice' && 'border-[#FFD600]/50 bg-[#FDF8CB]/40',
        kind === 'question' && 'border-[#B0E9E5] bg-[#E5FFF9]/40',
      )}
    >
      {/* Header of Block: Minimalist badge & controls */}
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#CCF2D2]/50 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0D4029]">
          <IconComponent className="size-4 text-[#008052]" aria-hidden />
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#0D4029]/80">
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
              className="grid size-6 place-items-center rounded-lg text-[#4e6b66] hover:bg-[#ECF9EE] hover:text-[#0D4029]"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre"
              className="grid size-6 place-items-center rounded-lg text-[#4e6b66] hover:bg-[#ECF9EE] hover:text-[#0D4029]"
            >
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
          )}

          <span
            title="Glisser pour réorganiser"
            className="grid size-6 cursor-grab place-items-center rounded-lg text-[#4e6b66] hover:bg-[#ECF9EE] active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" aria-hidden />
          </span>

          <button
            type="button"
            onClick={onDelete}
            title="Supprimer ce bloc"
            className="grid size-6 place-items-center rounded-lg text-[#4e6b66] hover:bg-rose-50 hover:text-rose-600 transition-colors"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Editor Body Input depending on kind */}
      {kind === 'book-bridge' ? (
        <div className="rounded-xl border border-[#FFD600]/40 bg-[#FDF8CB]/60 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#BA4627]">
            <Bookmark className="size-3.5 text-[#BA4627]" />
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
            className="w-full resize-none bg-transparent text-xs font-medium leading-relaxed text-[#BA4627] outline-none placeholder:text-[#BA4627]/50"
          />

          <div className="flex items-center gap-2 pt-1 border-t border-[#FFD600]/30 text-xs">
            <span className="text-[11px] font-bold text-[#BA4627]">Page du livre :</span>
            <input
              type="text"
              value={pageNumber || ''}
              onChange={(e) => onPageNumberChange?.(e.target.value)}
              placeholder="ex: p. 42"
              className="w-20 rounded-lg border border-[#FFD600]/50 bg-white px-2 py-0.5 text-xs font-bold text-[#BA4627] outline-none focus:border-[#BA4627]"
            />
          </div>
        </div>
      ) : kind === 'audio' ? (
        <div className="rounded-xl border border-[#F7BDFE]/60 bg-[#FDE8FF]/40 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#250A2D]">
            <Music className="size-3.5 text-[#250A2D]" />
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
            className="w-full resize-none rounded-xl border border-[#F7BDFE]/60 bg-white p-2.5 text-xs font-medium text-[#250A2D] outline-none focus:border-[#250A2D]"
          />
        </div>
      ) : kind === 'media' ? (
        <div className="space-y-2">
          {value && value.startsWith('http') ? (
            <div className="relative overflow-hidden rounded-xl border border-[#CCF2D2] bg-[#ECF9EE]">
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
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CCF2D2] bg-[#ECF9EE]/40 px-3 py-3 text-center">
              <ImageIcon className="size-5 text-[#4e6b66]/60 mb-1" />
              <p className="text-xs font-medium text-[#4e6b66]">Illustration visuelle 16:9</p>
            </div>
          )}

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="URL de l'image (ex: https://...)"
            className="w-full rounded-xl border border-[#CCF2D2] bg-white px-3 py-2 text-xs text-[#0D4029] outline-none focus:border-[#008052]"
          />
        </div>
      ) : kind === 'bible' ? (
        <div className="rounded-xl border-l-4 border-[#008052] bg-[#ECF9EE]/60 p-3.5 space-y-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent font-sans text-sm font-medium not-italic leading-relaxed text-[#008052] outline-none placeholder:text-[#4e6b66]/50"
          />

          {/* Integrated Bible Audio Player Module */}
          <div className="rounded-2xl border border-[#CCF2D2] bg-white p-3 space-y-2.5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-xl bg-[#ECF9EE] text-[#008052]">
                  <Headphones className="size-3.5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#0D4029]">Bible Audio · Parole lue</p>
                  <p className="text-[10px] text-[#4e6b66]">Lecture audio pour l&apos;application des jeunes</p>
                </div>
              </div>

              {/* Play / Pause Interactive Demo Button */}
              <button
                type="button"
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#008052] px-3 py-1.5 text-xs font-bold text-[#ECF9EE] shadow-2xs hover:bg-[#0D4029] transition-colors"
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="size-3 text-[#1EC677]" />
                    <span>01:14 / 01:45</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3 text-[#1EC677]" />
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
                    className="flex-1 bg-[#1EC677] rounded-full animate-pulse"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${i * 80}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Audio URL Input */}
            <div className="flex items-center gap-2 pt-1 border-t border-[#CCF2D2]/50">
              <Volume2 className="size-3.5 text-[#4e6b66] shrink-0" />
              <input
                type="text"
                value={audioUrl || ''}
                onChange={(e) => onAudioUrlChange?.(e.target.value)}
                placeholder="URL audio MP3 (ex : https://.../jean15_s21.mp3)"
                className="w-full text-[11px] text-[#0D4029] bg-transparent outline-none placeholder:text-[#4e6b66]/50"
              />
            </div>
          </div>
        </div>
      ) : kind === 'question' ? (
        <div className="rounded-xl border-l-4 border-[#00464F] bg-[#E5FFF9]/50 p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#00464F] outline-none placeholder:font-normal placeholder:text-[#4e6b66]/50"
          />
        </div>
      ) : kind === 'context-15s' ? (
        <div className="rounded-xl border border-[#1EC677]/60 bg-[#ECF9EE]/60 p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#008052]">
            <span>💡</span>
            <span>Le contexte en 15 secondes (Pour les jeunes)</span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[#0D4029] outline-none placeholder:text-[#4e6b66]/50"
          />
        </div>
      ) : kind === 'spiritual-mirror' ? (
        <div className="rounded-xl border border-[#B0E9E5] bg-[#E5FFF9]/50 p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#00464F] flex items-center gap-1.5">
              <span>🪞</span>
              <span>Question directrice du Miroir Spirituel</span>
            </span>
            <span className="text-[10px] font-bold text-[#00464F] bg-white px-2 py-0.5 rounded-full border border-[#B0E9E5]">
              👑 Sur Dieu
            </span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none rounded-xl border border-[#B0E9E5] bg-white p-2.5 text-[13px] font-bold text-[#00464F] outline-none placeholder:font-normal placeholder:text-[#4e6b66]/50"
          />
        </div>
      ) : kind === 'prayer' ? (
        <div className="rounded-xl border border-[#1EC677]/60 bg-[#ECF9EE]/70 p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#008052]">
            <span>🙏</span>
            <span>Prière guidée (Prière pour commencer ou Prions ensemble)</span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent font-serif italic text-[13px] leading-relaxed text-[#0D4029] outline-none placeholder:text-[#4e6b66]/50"
          />
        </div>
      ) : kind === 'exercice' ? (
        <div className="rounded-xl border-l-4 border-[#FFD600] bg-[#FDF8CB]/50 p-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#BA4627]">
            <span className="flex items-center gap-1.5">
              <span>🎯</span>
              <span>Action pratique pour aujourd’hui (Défi concret)</span>
            </span>
            <span className="text-[10.5px] bg-white px-2 py-0.5 rounded-full border border-[#FFD600]">
              ⏰ Rappel 14h00
            </span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#BA4627] outline-none placeholder:font-normal placeholder:text-[#4e6b66]/50"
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
          className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[#0D4029] outline-none placeholder:text-[#4e6b66]/50"
        />
      )}
    </div>
  )
}
