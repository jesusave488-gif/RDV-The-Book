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
        'group relative rounded-2xl border bg-white p-3.5 sm:p-4 transition-all duration-200 shadow-soft',
        isFocused
          ? 'border-[#3C76F1] shadow-medium ring-2 ring-[#3C76F1]/20'
          : 'border-[#CED3DD]/80 hover:border-[#3C76F1]/50 hover:shadow-medium hover-lift',
        kind === 'book-bridge' && 'border-[#C5D6FB] bg-[#F5F8FA]',
        kind === 'bible' && 'border-[#C5D6FB] bg-[#F5F8FA]',
        kind === 'audio' && 'border-[#C5D6FB] bg-[#ECF1FE]/40',
        kind === 'exercice' && 'border-[#FFBB38]/40 bg-[#FFD688]/10',
        kind === 'question' && 'border-[#58DDD9]/60 bg-[#E7FAFA]/40',
      )}
    >
      {/* Header of Block: Minimalist badge & controls */}
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#CED3DD]/60 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#082253]">
          <IconComponent className="size-4 text-[#3C76F1]" aria-hidden />
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#394E75]">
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
              className="grid size-6 place-items-center rounded-lg text-[#394E75] hover:bg-[#ECF1FE] hover:text-[#3C76F1] transition-colors"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre"
              className="grid size-6 place-items-center rounded-lg text-[#394E75] hover:bg-[#ECF1FE] hover:text-[#3C76F1] transition-colors"
            >
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
          )}

          <span
            title="Glisser pour réorganiser"
            className="grid size-6 cursor-grab place-items-center rounded-lg text-[#6B7A98] hover:bg-[#ECF1FE] active:cursor-grabbing"
          >
            <GripVertical className="size-3.5" aria-hidden />
          </span>

          <button
            type="button"
            onClick={onDelete}
            title="Supprimer ce bloc"
            className="grid size-6 place-items-center rounded-lg text-[#6B7A98] hover:bg-[#FF8C8C]/20 hover:text-[#FF4040] transition-colors"
          >
            <Trash2 className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Editor Body Input depending on kind */}
      {kind === 'book-bridge' ? (
        <div className="rounded-xl border border-[#C5D6FB] bg-white p-3.5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold text-[#082253]">
            <Bookmark className="size-3.5 text-[#3C76F1]" />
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
            className="w-full resize-none bg-transparent text-xs font-medium leading-relaxed text-[#082253] outline-none placeholder:text-[#6B7A98]"
          />

          <div className="flex items-center gap-2 pt-1 border-t border-[#CED3DD]/60 text-xs">
            <span className="text-[11px] font-bold text-[#394E75]">Page du livre :</span>
            <input
              type="text"
              value={pageNumber || ''}
              onChange={(e) => onPageNumberChange?.(e.target.value)}
              placeholder="ex: p. 42"
              className="w-24 rounded-lg border border-[#CED3DD] bg-white px-2 py-0.5 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1]"
            />
          </div>
        </div>
      ) : kind === 'audio' ? (
        <div className="rounded-xl border border-[#C5D6FB] bg-[#ECF1FE]/40 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#3C76F1]">
            <Music className="size-3.5 text-[#3C76F1]" />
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
            className="w-full resize-none rounded-xl border border-[#C5D6FB] bg-white p-2.5 text-xs font-medium text-[#082253] outline-none focus:border-[#3C76F1]"
          />
        </div>
      ) : kind === 'media' ? (
        <div className="space-y-2">
          {value && value.startsWith('http') ? (
            <div className="relative overflow-hidden rounded-xl border border-[#CED3DD] bg-[#F5F8FA]">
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
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CED3DD] bg-[#F5F8FA] px-3 py-3 text-center">
              <ImageIcon className="size-5 text-[#6B7A98] mb-1" />
              <p className="text-xs font-medium text-[#6B7A98]">Illustration visuelle 16:9</p>
            </div>
          )}

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="URL de l'image (ex: https://...)"
            className="w-full rounded-xl border border-[#CED3DD] bg-white px-3 py-2 text-xs text-[#082253] outline-none focus:border-[#3C76F1]"
          />
        </div>
      ) : kind === 'bible' ? (
        <div className="rounded-xl border-l-4 border-[#3C76F1] bg-white p-3.5 space-y-3 shadow-soft border border-[#CED3DD]/70">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent font-sans text-sm font-medium not-italic leading-relaxed text-[#082253] outline-none placeholder:text-[#6B7A98]"
          />

          {/* Integrated Bible Audio Player Module */}
          <div className="rounded-2xl border border-[#C5D6FB]/70 bg-[#ECF1FE]/50 p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-xl bg-white text-[#3C76F1] shadow-2xs">
                  <Headphones className="size-3.5 text-[#3C76F1]" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#082253]">Bible Audio · Parole lue</p>
                  <p className="text-[10px] text-[#6B7A98]">Lecture audio pour l&apos;application des jeunes</p>
                </div>
              </div>

              {/* Play / Pause Interactive Demo Button */}
              <button
                type="button"
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#3C76F1] px-3.5 py-1.5 text-xs font-bold text-white shadow-soft hover:bg-[#305EC1] transition-all hover-lift"
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="size-3 text-white" />
                    <span>01:14 / 01:45</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3 text-white" />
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
                    className="flex-1 bg-[#3C76F1] rounded-full animate-pulse"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${i * 80}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Audio URL Input */}
            <div className="flex items-center gap-2 pt-1 border-t border-[#C5D6FB]/50">
              <Volume2 className="size-3.5 text-[#394E75] shrink-0" />
              <input
                type="text"
                value={audioUrl || ''}
                onChange={(e) => onAudioUrlChange?.(e.target.value)}
                placeholder="URL audio MP3 (ex : https://.../jean15_s21.mp3)"
                className="w-full text-[11px] text-[#082253] bg-transparent outline-none placeholder:text-[#6B7A98]"
              />
            </div>
          </div>
        </div>
      ) : kind === 'question' ? (
        <div className="rounded-xl border-l-4 border-[#3C76F1] bg-white p-3.5 shadow-2xs border border-[#CED3DD]/70">
          <div className="flex items-center gap-1.5 mb-1.5 text-[11px] font-bold text-[#305EC1]">
            <span>❓</span>
            <span>Question Journal (Espace d&apos;expression)</span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#082253] outline-none placeholder:font-normal placeholder:text-[#6B7A98]"
          />
        </div>
      ) : kind === 'context-15s' ? (
        <div className="rounded-xl border border-[#58DDD9]/50 bg-white p-3.5 space-y-2 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0DA6A1]">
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
            className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[#082253] outline-none placeholder:text-[#6B7A98]"
          />
        </div>
      ) : kind === 'spiritual-mirror' ? (
        <div className="rounded-xl border border-[#58DDD9]/50 bg-white p-3.5 space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#082253] flex items-center gap-1.5">
              <span>🪞</span>
              <span>Question directrice du Miroir Spirituel</span>
            </span>
            <span className="text-[10px] font-bold text-[#0DA6A1] bg-[#E7FAFA] px-2 py-0.5 rounded-full border border-[#58DDD9]/40">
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
            className="w-full resize-none rounded-xl border border-[#CED3DD] bg-[#F5F8FA] p-2.5 text-[13px] font-bold text-[#082253] outline-none placeholder:font-normal placeholder:text-[#6B7A98] focus:bg-white focus:border-[#10CFC9]"
          />
        </div>
      ) : kind === 'prayer' ? (
        <div className="rounded-xl border border-[#66DDB3]/50 bg-white p-3.5 space-y-2 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#00C781]">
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
            className="w-full resize-none bg-transparent font-serif italic text-[13px] leading-relaxed text-[#082253] outline-none placeholder:text-[#6B7A98]"
          />
        </div>
      ) : kind === 'exercice' ? (
        <div className="rounded-xl border-l-4 border-[#FFBB38] bg-white p-3.5 space-y-2 shadow-2xs border border-[#CED3DD]/70">
          <div className="flex items-center justify-between text-xs font-bold text-[#082253]">
            <span className="flex items-center gap-1.5">
              <span>🎯</span>
              <span>Action pratique pour aujourd’hui (Défi concret)</span>
            </span>
            <span className="text-[10.5px] bg-[#FFD688]/20 text-[#E6A832] px-2.5 py-0.5 rounded-full border border-[#FFBB38]/40">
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
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#394E75] outline-none placeholder:font-normal placeholder:text-[#6B7A98]"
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
          className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[#082253] outline-none placeholder:text-[#6B7A98]"
        />
      )}
    </div>
  )
}
