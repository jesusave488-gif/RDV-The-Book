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
    <div className="landing flex h-full min-h-[580px] flex-col rounded-[28px] border border-[var(--hairline)] bg-white shadow-[0_4px_20px_-4px_rgba(11,22,48,0.04)] transition-all duration-300 hover:shadow-[0_16px_36px_-8px_rgba(11,22,48,0.08)] overflow-hidden">
      {/* Step Header (Airy & Color-Coded with Apple softness) */}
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
              'grid size-8 shrink-0 place-items-center rounded-xl bg-white text-[12px] font-bold shadow-xs',
              stepNumberColor,
            )}
          >
            0{index}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/90">
                Étape {index}
              </span>
              {hasContent ? (
                <span
                  title="Section remplie"
                  className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-white border border-white/30"
                >
                  <Check className="size-2.5 text-white" />
                  Rempli
                </span>
              ) : (
                <span className="text-[10px] font-medium text-white/80 bg-black/15 px-2 py-0.5 rounded-full border border-white/20">
                  À rédiger
                </span>
              )}
            </div>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              aria-label={`Titre de l'étape ${index}`}
              className={cn(
                'w-full truncate bg-transparent text-[15px] font-bold tracking-tight leading-tight outline-none focus:underline placeholder:text-white/60 text-white',
                accentText,
              )}
            />
          </div>
        </div>

        <span className="ml-2 shrink-0 rounded-full bg-white/20 backdrop-blur-xs px-2.5 py-0.5 text-[11px] font-semibold text-white border border-white/25">
          {blocks.length} {blocks.length > 1 ? 'blocs' : 'bloc'}
        </span>
      </div>

      {/* Internal Scrollable Content List */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-4 sm:p-5 max-h-[calc(100vh-280px)] min-h-[340px] scrollbar-thin bg-white">
        {blocks.length === 0 ? (
          /* Clean Empty State */
          <div className="flex h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--hairline)] bg-[var(--paper)] p-6 text-center space-y-3">
            <div className="grid size-10 place-items-center rounded-2xl bg-white border border-[var(--hairline)] text-[#3C76F1] shadow-xs">
              <Icon className="size-5 text-[#3C76F1]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[var(--ink)]">Étape vierge</p>
              <p className="mt-0.5 text-[11px] text-[var(--ink-3)]">
                Composez cette étape ci-dessous.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAddBlock(contextualButtons[0]?.kind || 'text')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[var(--hairline)] px-3.5 py-1.5 text-[12px] font-medium text-[#3C76F1] shadow-2xs hover:border-[#3C76F1] transition-all"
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
      <div className="mt-auto border-t border-[var(--hairline)] bg-[var(--paper)] p-3">
        <div className="flex items-center gap-1.5">
          {contextualButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[var(--ink-2)] transition-all hover:border-[#3C76F1] hover:text-[#3C76F1] shadow-2xs"
            >
              <BtnIcon className="size-3 text-[var(--ink-3)]" aria-hidden />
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
                'grid size-8 place-items-center rounded-full border border-[var(--hairline)] bg-white text-[var(--ink-3)] transition-all hover:border-[#3C76F1] hover:text-[#3C76F1] shadow-2xs',
                showExtraKinds && 'border-[#3C76F1] text-[#3C76F1]',
              )}
            >
              <MoreHorizontal className="size-3.5" aria-hidden />
            </button>

            {showExtraKinds && (
              <div className="absolute bottom-10 right-0 z-30 w-48 rounded-2xl border border-[var(--hairline)] bg-white p-2 shadow-xl animate-in zoom-in-95">
                <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--ink-3)]">
                  Types de blocs
                </p>
                <div className="space-y-0.5">
                  {[
                    { label: 'Texte simple', kind: 'text' as BlockKind, icon: Type },
                    { label: 'Passage biblique', kind: 'bible' as BlockKind, icon: BookText },
                    { label: 'Prière', kind: 'prayer' as BlockKind, icon: Hand },
                    { label: 'Défi pratique', kind: 'exercice' as BlockKind, icon: CheckCircle2 },
                    { label: 'Question réflexion', kind: 'question' as BlockKind, icon: HelpCircle },
                    { label: 'Audio narration', kind: 'audio' as BlockKind, icon: Music },
                    { label: 'Miroir Spirituel', kind: 'spiritual-mirror' as BlockKind, icon: Compass },
                    { label: 'Contexte 15s', kind: 'context-15s' as BlockKind, icon: Sparkles },
                    { label: 'Page Livre RDV', kind: 'book-bridge' as BlockKind, icon: Bookmark },
                    { label: 'Image / Illustration', kind: 'image' as BlockKind, icon: ImageIcon },
                  ].map(({ label, kind, icon: ItemIcon }) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => {
                        onAddBlock(kind)
                        setShowExtraKinds(false)
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-[12px] font-medium text-[var(--ink-2)] hover:bg-[var(--paper)] hover:text-[#3C76F1] transition-colors"
                    >
                      <ItemIcon className="size-3.5 text-[var(--ink-3)]" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
