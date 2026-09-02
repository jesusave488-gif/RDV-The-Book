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
          ? 'border-[#004D43] shadow-sm ring-2 ring-[#004D43]/15'
          : 'border-[#d2ebe0] hover:border-[#004D43]/40 hover:shadow-xs',
        kind === 'book-bridge' && 'border-amber-200 bg-[#FFFDF5]',
        kind === 'bible' && 'border-[#B8F5D8] bg-[#F7FDF9]',
        kind === 'audio' && 'border-[#D3D6FF] bg-[#F9F9FF]',
        kind === 'exercice' && 'border-[#E0FFA6] bg-[#FCFFF5]',
        kind === 'question' && 'border-[#A2F4D7] bg-[#F4FEFA]',
      )}
    >
      {/* Header of Block: Minimalist badge & controls */}
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#d2ebe0]/50 pb-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#183132]">
          <IconComponent className="size-4 text-[#004D43]" aria-hidden />
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#183132]/80">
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
              className="grid size-6 place-items-center rounded-lg text-[#4e6b66] hover:bg-[#F4FAF6] hover:text-[#183132]"
            >
              <ChevronUp className="size-3.5" aria-hidden />
            </button>
          )}

          {onMoveDown && !isLast && (
            <button
              type="button"
              onClick={onMoveDown}
              title="Descendre"
              className="grid size-6 place-items-center rounded-lg text-[#4e6b66] hover:bg-[#F4FAF6] hover:text-[#183132]"
            >
              <ChevronDown className="size-3.5" aria-hidden />
            </button>
          )}

          <span
            title="Glisser pour réorganiser"
            className="grid size-6 cursor-grab place-items-center rounded-lg text-[#4e6b66] hover:bg-[#F4FAF6] active:cursor-grabbing"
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

      {/* Editor Content Area */}
      {kind === 'book-bridge' ? (
        /* SPECIAL BOOK BRIDGE BLOCK */
        <div className="space-y-2.5 rounded-xl border border-amber-200/80 bg-[#FFF8E7]/50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
              <Bookmark className="size-3.5 text-amber-700" />
              <span>Repère Guide Papier :</span>
            </div>
            <input
              type="text"
              value={pageNumber}
              onChange={(e) => onPageNumberChange?.(e.target.value)}
              placeholder="Ex : Page 248 · Méditation du 31 août"
              className="h-7 rounded-lg border border-amber-200 bg-white px-2.5 text-xs font-bold text-amber-950 outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-amber-900 mb-1">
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
              className="w-full resize-none rounded-xl border border-amber-200/70 bg-white p-2.5 text-xs font-medium leading-relaxed text-amber-950 outline-none focus:border-amber-500"
            />
          </div>
          <p className="text-[10.5px] text-amber-800 italic">
            📖 L&apos;application invite le jeune à ouvrir son guide pour lire le commentaire approfondi des auteurs.
          </p>
        </div>
      ) : kind === 'audio' ? (
        /* AUDIO / SILENCE BLOCK */
        <div className="rounded-xl border border-[#D3D6FF] bg-[#F0F1FF]/40 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#5c60d8]">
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
            className="w-full resize-none rounded-xl border border-[#D3D6FF]/60 bg-white p-2.5 text-xs font-medium text-[#183132] outline-none focus:border-[#5c60d8]"
          />
        </div>
      ) : kind === 'media' ? (
        <div className="space-y-2">
          {value && value.startsWith('http') ? (
            <div className="relative overflow-hidden rounded-xl border border-[#d2ebe0] bg-[#F4FAF6]">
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
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#d2ebe0] bg-[#F4FAF6] px-3 py-3 text-center">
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
            className="w-full rounded-xl border border-[#d2ebe0] bg-white px-3 py-2 text-xs text-[#183132] outline-none focus:border-[#004D43]"
          />
        </div>
      ) : kind === 'bible' ? (
        <div className="rounded-xl border-l-4 border-[#004D43] bg-[#EBFFF5]/40 p-3.5 space-y-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent font-sans text-sm font-medium not-italic leading-relaxed text-[#004D43] outline-none placeholder:text-[#4e6b66]/50"
          />

          {/* Integrated Bible Audio Player Module */}
          <div className="rounded-2xl border border-[#27EAA6]/40 bg-white p-3 space-y-2.5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <Headphones className="size-3.5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#183132]">Bible Audio · Parole lue</p>
                  <p className="text-[10px] text-[#4e6b66]">Lecture audio pour l&apos;application des jeunes</p>
                </div>
              </div>

              {/* Play / Pause Interactive Demo Button */}
              <button
                type="button"
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#004D43] px-3 py-1.5 text-xs font-bold text-[#D0FF71] shadow-2xs hover:bg-[#183132] transition-colors"
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="size-3 text-[#D0FF71]" />
                    <span>01:14 / 01:45</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3 text-[#D0FF71]" />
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
                    className="flex-1 bg-[#27EAA6] rounded-full animate-pulse"
                    style={{
                      height: `${h}%`,
                      animationDelay: `${i * 80}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Audio URL Input */}
            <div className="flex items-center gap-2 pt-1 border-t border-[#d2ebe0]/50">
              <Volume2 className="size-3.5 text-[#4e6b66] shrink-0" />
              <input
                type="text"
                value={audioUrl || ''}
                onChange={(e) => onAudioUrlChange?.(e.target.value)}
                placeholder="URL audio MP3 (ex : https://.../jean15_s21.mp3)"
                className="w-full text-[11px] text-[#183132] bg-transparent outline-none placeholder:text-[#4e6b66]/50"
              />
            </div>
          </div>
        </div>
      ) : kind === 'question' ? (
        <div className="rounded-xl border-l-4 border-[#27EAA6] bg-[#E6FCF5]/40 p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#00705a] outline-none placeholder:font-normal placeholder:text-[#4e6b66]/50"
          />
        </div>
      ) : kind === 'exercice' ? (
        <div className="rounded-xl border-l-4 border-[#D0FF71] bg-[#F5FFDF]/40 p-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={meta.placeholder}
            rows={2}
            className="w-full resize-none bg-transparent text-[13px] font-semibold leading-relaxed text-[#183132] outline-none placeholder:font-normal placeholder:text-[#4e6b66]/50"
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
          className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[#183132] outline-none placeholder:text-[#4e6b66]/50"
        />
      )}
    </div>
  )
}
