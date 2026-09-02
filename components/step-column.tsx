'use client'

import { useState } from 'react'
import {
  Type,
  ImageIcon,
  BookText,
  HelpCircle,
  CheckCircle2,
  MoreHorizontal,
  Check,
  Bookmark,
  Music,
  Plus,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ContentBlock } from '@/components/content-block'
import type { Block, BlockKind } from '@/lib/meditation'

interface StepColumnProps {
  index: number
  title: string
  subtitle?: string
  icon: LucideIcon
  headerBg: string
  accentText: string
  accentBorder: string
  badgeBg: string
  stepNumberColor: string
  blocks: Block[]
  onTitleChange: (value: string) => void
  onAddBlock: (kind: BlockKind) => void
  onUpdateBlock: (blockId: string, value: string) => void
  onUpdatePageNumber?: (blockId: string, page: string) => void
  onUpdateAudioUrl?: (blockId: string, audioUrl: string) => void
  onDeleteBlock: (blockId: string) => void
  onMoveBlockUp: (index: number) => void
  onMoveDown: (index: number) => void
}

export function StepColumn({
  index,
  title,
  subtitle,
  icon: Icon,
  headerBg,
  accentText,
  accentBorder,
  badgeBg,
  stepNumberColor,
  blocks,
  onTitleChange,
  onAddBlock,
  onUpdateBlock,
  onUpdatePageNumber,
  onUpdateAudioUrl,
  onDeleteBlock,
  onMoveBlockUp,
  onMoveDown,
}: StepColumnProps) {
  const [showExtraKinds, setShowExtraKinds] = useState(false)
  const hasContent = blocks.some((b) => b.value.trim().length > 0)

  // Contextual primary buttons depending on step index
  const contextualButtons =
    index === 1
      ? [
          { label: 'Texte', kind: 'text' as BlockKind, icon: Type },
          { label: 'Silence / Audio', kind: 'audio' as BlockKind, icon: Music },
        ]
      : index === 2
      ? [
          { label: 'Passage biblique', kind: 'bible' as BlockKind, icon: BookText },
          { label: 'Texte', kind: 'text' as BlockKind, icon: Type },
        ]
      : index === 3
      ? [
          { label: 'Passerelle Livre RDV', kind: 'book-bridge' as BlockKind, icon: Bookmark },
          { label: 'Question Journal', kind: 'question' as BlockKind, icon: HelpCircle },
        ]
      : [
          { label: 'Défi concret', kind: 'exercice' as BlockKind, icon: CheckCircle2 },
          { label: 'Prière / Texte', kind: 'text' as BlockKind, icon: Type },
        ]

  return (
    <div className="flex h-full min-h-[560px] flex-col rounded-3xl border border-[#d2ebe0] bg-white shadow-xs transition-shadow hover:shadow-md overflow-hidden">
      {/* Step Header (Airy & Color-Coded) */}
      <div
        className={cn(
          'flex items-center justify-between border-b px-5 py-4 transition-colors',
          headerBg,
          accentBorder,
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-2xl bg-white text-xs font-black shadow-xs',
              stepNumberColor,
            )}
          >
            0{index}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#4e6b66]">
                Étape {index}
              </span>
              {hasContent ? (
                <span
                  title="Section remplie"
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[9.5px] font-bold text-[#004D43] shadow-2xs border border-[#27EAA6]/40"
                >
                  <Check className="size-2.5 text-[#27EAA6]" />
                  Rempli
                </span>
              ) : (
                <span className="text-[9.5px] font-bold text-[#4e6b66]/60 bg-white/60 px-1.5 py-0.2 rounded">
                  Vierge
                </span>
              )}
            </div>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              aria-label={`Titre de l'étape ${index}`}
              className={cn(
                'w-full truncate bg-transparent text-sm sm:text-base font-black tracking-tight leading-tight outline-none focus:underline',
                accentText,
              )}
            />
          </div>
        </div>

        <span className="ml-2 shrink-0 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#4e6b66] shadow-2xs">
          {blocks.length} {blocks.length > 1 ? 'blocs' : 'bloc'}
        </span>
      </div>

      {/* Internal Scrollable Content List */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-4 sm:p-5 max-h-[calc(100vh-280px)] min-h-[340px] scrollbar-thin">
        {blocks.length === 0 ? (
          /* CLEAN AIRY EMPTY STATE */
          <div className="flex h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d2ebe0] bg-[#F4FAF6]/40 p-6 text-center space-y-3">
            <div className="grid size-10 place-items-center rounded-2xl bg-white border border-[#d2ebe0] text-[#004D43] shadow-2xs">
              <Icon className="size-5 text-[#004D43]" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#183132]">Étape vierge</p>
              <p className="mt-0.5 text-[11px] text-[#4e6b66]">
                Commencez à composer cette étape ci-dessous.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAddBlock(contextualButtons[0]?.kind || 'text')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#d2ebe0] px-3 py-1.5 text-xs font-bold text-[#004D43] shadow-2xs hover:bg-[#EBFFF5] hover:border-[#004D43]/30 transition-all"
            >
              <Plus className="size-3.5 text-[#004D43]" />
              <span>Ajouter un bloc</span>
            </button>
          </div>
        ) : (
          blocks.map((block, idx) => (
            <ContentBlock
              key={block.id}
              kind={block.kind}
              value={block.value}
              pageNumber={block.pageNumber}
              audioUrl={block.audioUrl}
              isFirst={idx === 0}
              isLast={idx === blocks.length - 1}
              onChange={(val) => onUpdateBlock(block.id, val)}
              onPageNumberChange={(page) => onUpdatePageNumber?.(block.id, page)}
              onAudioUrlChange={(url) => onUpdateAudioUrl?.(block.id, url)}
              onDelete={() => onDeleteBlock(block.id)}
              onMoveUp={() => onMoveBlockUp(idx)}
              onMoveDown={() => onMoveDown(idx)}
            />
          ))
        )}
      </div>

      {/* Bottom "+ Ajouter" Quick Row */}
      <div className="mt-auto border-t border-[#d2ebe0] bg-[#F4FAF6]/60 p-3 sm:p-4">
        <div className="flex items-center gap-2">
          {contextualButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3 py-2 text-xs font-bold text-[#183132] transition-colors hover:border-[#004D43]/40 hover:bg-[#EBFFF5] hover:text-[#004D43] shadow-2xs"
            >
              <BtnIcon className="size-3.5 text-[#4e6b66]" aria-hidden />
              <span className="truncate">{label}</span>
            </button>
          ))}

          {/* More options button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExtraKinds((prev) => !prev)}
              title="Autres types de blocs"
              className={cn(
                'grid size-9 place-items-center rounded-2xl border border-[#d2ebe0] bg-white text-[#4e6b66] transition-colors hover:border-[#004D43] hover:bg-[#EBFFF5] hover:text-[#004D43] shadow-2xs',
                showExtraKinds && 'border-[#004D43] bg-[#EBFFF5] text-[#004D43]',
              )}
            >
              <MoreHorizontal className="size-4" aria-hidden />
            </button>

            {showExtraKinds && (
              <div className="absolute bottom-full right-0 z-30 mb-2 w-52 rounded-2xl border border-[#d2ebe0] bg-white p-2 shadow-xl animate-in zoom-in-95">
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('text')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#183132] hover:bg-[#F4FAF6]"
                >
                  <Type className="size-4 text-[#004D43]" />
                  <span>Texte standard</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('bible')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#004D43] hover:bg-[#EBFFF5]"
                >
                  <BookText className="size-4 text-[#004D43]" />
                  <span>Passage biblique</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('question')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#00705a] hover:bg-[#E6FCF5]"
                >
                  <HelpCircle className="size-4 text-[#27EAA6]" />
                  <span>Question Journal</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('exercice')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#183132] hover:bg-[#F5FFDF]"
                >
                  <CheckCircle2 className="size-4 text-[#004D43]" />
                  <span>Défi concret (Vis-le)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('book-bridge')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#B45309] hover:bg-[#FFF8E7]"
                >
                  <Bookmark className="size-4 text-amber-600" />
                  <span>Passerelle Livre RDV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('audio')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#5c60d8] hover:bg-[#F0F1FF]"
                >
                  <Music className="size-4 text-[#8F93FF]" />
                  <span>Silence / Prière</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('media')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#4e6b66] hover:bg-[#F4FAF6]"
                >
                  <ImageIcon className="size-4" />
                  <span>Illustration visuelle</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
