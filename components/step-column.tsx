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
  Sparkles,
  Compass,
  Hand,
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

  // Contextual primary buttons aligned with mobile app flow
  const contextualButtons =
    index === 1
      ? [
          { label: 'Prière début', kind: 'prayer' as BlockKind, icon: Hand },
          { label: 'Texte calme', kind: 'text' as BlockKind, icon: Type },
          { label: 'Ambiance audio', kind: 'audio' as BlockKind, icon: Music },
        ]
      : index === 2
      ? [
          { label: 'Passage biblique', kind: 'bible' as BlockKind, icon: BookText },
          { label: 'Contexte 15s', kind: 'context-15s' as BlockKind, icon: Sparkles },
          { label: 'Texte d’aide', kind: 'text' as BlockKind, icon: Type },
        ]
      : index === 3
      ? [
          { label: 'Miroir Spirituel', kind: 'spiritual-mirror' as BlockKind, icon: Compass },
          { label: 'Question Journal', kind: 'question' as BlockKind, icon: HelpCircle },
          { label: 'Éclairage Auteur', kind: 'book-bridge' as BlockKind, icon: Bookmark },
        ]
      : [
          { label: 'Défi 14h', kind: 'exercice' as BlockKind, icon: CheckCircle2 },
          { label: 'Prions ensemble', kind: 'prayer' as BlockKind, icon: Hand },
          { label: 'Texte', kind: 'text' as BlockKind, icon: Type },
        ]

  return (
    <div className="flex h-full min-h-[560px] flex-col rounded-3xl border border-[#CED3DD]/80 bg-white shadow-soft transition-all duration-300 hover:shadow-medium hover-lift overflow-hidden">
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
              'grid size-9 shrink-0 place-items-center rounded-2xl bg-white text-xs font-black shadow-soft',
              stepNumberColor,
            )}
          >
            0{index}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/90">
                Étape {index}
              </span>
              {hasContent ? (
                <span
                  title="Section remplie"
                  className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-xs px-2 py-0.5 text-[9.5px] font-bold text-white shadow-2xs border border-white/30"
                >
                  <Check className="size-2.5 text-white" />
                  Rempli
                </span>
              ) : (
                <span className="text-[9.5px] font-bold text-white/80 bg-black/15 px-1.5 py-0.5 rounded border border-white/20">
                  Vierge
                </span>
              )}
            </div>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              aria-label={`Titre de l'étape ${index}`}
              className={cn(
                'w-full truncate bg-transparent text-sm sm:text-base font-black tracking-tight leading-tight outline-none focus:underline placeholder:text-white/60 text-white',
                accentText,
              )}
            />
          </div>
        </div>

        <span className="ml-2 shrink-0 rounded-full bg-white/20 backdrop-blur-xs px-2.5 py-1 text-[11px] font-extrabold text-white shadow-2xs border border-white/25">
          {blocks.length} {blocks.length > 1 ? 'blocs' : 'bloc'}
        </span>
      </div>

      {/* Internal Scrollable Content List */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-4 sm:p-5 max-h-[calc(100vh-280px)] min-h-[340px] scrollbar-thin bg-white">
        {blocks.length === 0 ? (
          /* CLEAN AIRY EMPTY STATE */
          <div className="flex h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CED3DD] bg-[#F5F8FA]/60 p-6 text-center space-y-3">
            <div className="grid size-10 place-items-center rounded-2xl bg-white border border-[#CED3DD] text-[#3C76F1] shadow-soft">
              <Icon className="size-5 text-[#3C76F1]" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#082253]">Étape vierge</p>
              <p className="mt-0.5 text-[11px] text-[#6B7A98]">
                Commencez à composer cette étape ci-dessous.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAddBlock(contextualButtons[0]?.kind || 'text')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#C5D6FB] px-3.5 py-1.5 text-xs font-bold text-[#3C76F1] shadow-2xs hover:bg-[#ECF1FE] hover:border-[#3C76F1] transition-all hover-lift"
            >
              <Plus className="size-3.5 text-[#3C76F1]" />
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
      <div className="mt-auto border-t border-[#CED3DD]/70 bg-[#F5F8FA]/80 p-3 sm:p-4">
        <div className="flex items-center gap-2">
          {contextualButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-[#CED3DD] bg-white px-3 py-2 text-xs font-bold text-[#082253] transition-all hover:border-[#3C76F1] hover:bg-[#ECF1FE] hover:text-[#3C76F1] shadow-2xs hover-lift"
            >
              <BtnIcon className="size-3.5 text-[#394E75]" aria-hidden />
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
                'grid size-9 place-items-center rounded-2xl border border-[#CED3DD] bg-white text-[#394E75] transition-all hover:border-[#3C76F1] hover:bg-[#ECF1FE] hover:text-[#3C76F1] shadow-2xs',
                showExtraKinds && 'border-[#3C76F1] bg-[#ECF1FE] text-[#3C76F1]',
              )}
            >
              <MoreHorizontal className="size-4" aria-hidden />
            </button>

            {showExtraKinds && (
              <div className="absolute bottom-full right-0 z-30 mb-2 w-56 rounded-2xl border border-[#CED3DD] bg-white p-2 shadow-xl animate-in zoom-in-95">
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('text')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#082253] hover:bg-[#F5F8FA] transition-colors"
                >
                  <Type className="size-4 text-[#3C76F1]" />
                  <span>Texte standard</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('bible')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#305EC1] hover:bg-[#ECF1FE] transition-colors"
                >
                  <BookText className="size-4 text-[#3C76F1]" />
                  <span>Passage biblique</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('question')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#0DA6A1] hover:bg-[#E7FAFA] transition-colors"
                >
                  <HelpCircle className="size-4 text-[#10CFC9]" />
                  <span>Question Journal</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('exercice')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#E6A832] hover:bg-[#FFD688]/20 transition-colors"
                >
                  <CheckCircle2 className="size-4 text-[#FFBB38]" />
                  <span>Défi concret (Vis-le)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('book-bridge')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#082253] hover:bg-[#EDF1F8] transition-colors"
                >
                  <Bookmark className="size-4 text-[#3C76F1]" />
                  <span>Passerelle Livre RDV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('audio')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#3C76F1] hover:bg-[#ECF1FE] transition-colors"
                >
                  <Music className="size-4 text-[#6391F4]" />
                  <span>Silence / Prière</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('media')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#394E75] hover:bg-[#F5F8FA] transition-colors"
                >
                  <ImageIcon className="size-4 text-[#6B7A98]" />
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
