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
  blocks: Block[]
  onTitleChange: (value: string) => void
  onAddBlock: (kind: BlockKind) => void
  onUpdateBlock: (blockId: string, value: string) => void
  onUpdatePageNumber?: (blockId: string, page: string) => void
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
  blocks,
  onTitleChange,
  onAddBlock,
  onUpdateBlock,
  onUpdatePageNumber,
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
          { label: 'Audio/Silence', kind: 'audio' as BlockKind, icon: Music },
        ]
      : index === 2
      ? [
          { label: 'Texte biblique', kind: 'bible' as BlockKind, icon: BookText },
          { label: 'Texte', kind: 'text' as BlockKind, icon: Type },
        ]
      : index === 3
      ? [
          { label: 'Passerelle Livre', kind: 'book-bridge' as BlockKind, icon: Bookmark },
          { label: 'Question Journal', kind: 'question' as BlockKind, icon: HelpCircle },
        ]
      : [
          { label: 'Défi concret', kind: 'exercice' as BlockKind, icon: CheckCircle2 },
          { label: 'Prière/Texte', kind: 'text' as BlockKind, icon: Type },
        ]

  return (
    <div className="flex h-full min-h-[580px] flex-col rounded-3xl border border-border/90 bg-card shadow-[0_1px_4px_rgba(31,42,27,0.04)] transition-all hover:shadow-[0_4px_16px_rgba(31,42,27,0.07)]">
      {/* Header of Column */}
      <div
        className={cn(
          'flex items-center justify-between border-b px-4 py-3.5 rounded-t-3xl',
          headerBg,
          accentBorder,
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              'grid size-8.5 shrink-0 place-items-center rounded-xl bg-card text-sm font-bold shadow-xs',
              accentText,
            )}
          >
            <Icon className="size-4.5" aria-hidden />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground/80">
                Étape {index}
              </span>
              {hasContent && (
                <span
                  title="Section complétée"
                  className="inline-flex items-center gap-0.5 rounded-full bg-card/90 px-2 py-0.5 text-[9.5px] font-bold text-rdv-green shadow-xs"
                >
                  <Check className="size-2.5" />
                  Rempli
                </span>
              )}
            </div>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              aria-label={`Titre de l'étape ${index}`}
              className={cn(
                'w-full truncate bg-transparent text-base font-bold leading-tight outline-none focus:underline',
                accentText,
              )}
            />
          </div>
        </div>

        <span className="ml-2 shrink-0 rounded-lg bg-card/95 px-2.5 py-1 text-xs font-bold text-foreground/80 shadow-2xs">
          {blocks.length} {blocks.length > 1 ? 'blocs' : 'bloc'}
        </span>
      </div>

      {/* Internal Scrollable Content List */}
      <div className="flex-1 space-y-3 overflow-y-auto p-3.5 max-h-[calc(100vh-230px)] min-h-[320px] scrollbar-thin">
        {blocks.length === 0 ? (
          <div className="flex h-44 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/80 p-5 text-center">
            <p className="text-sm font-medium text-muted-foreground">Aucun bloc rédigé</p>
            <p className="mt-1 text-xs text-muted-foreground/70">
              Ajoutez du contenu ci-dessous pour cette étape.
            </p>
          </div>
        ) : (
          blocks.map((block, idx) => (
            <ContentBlock
              key={block.id}
              kind={block.kind}
              value={block.value}
              pageNumber={block.pageNumber}
              isFirst={idx === 0}
              isLast={idx === blocks.length - 1}
              onChange={(val) => onUpdateBlock(block.id, val)}
              onPageNumberChange={(page) => onUpdatePageNumber?.(block.id, page)}
              onDelete={() => onDeleteBlock(block.id)}
              onMoveUp={() => onMoveBlockUp(idx)}
              onMoveDown={() => onMoveDown(idx)}
            />
          ))
        )}
      </div>

      {/* Bottom "+ Ajouter" Quick Row */}
      <div className="mt-auto border-t border-border/80 bg-background/50 p-3 rounded-b-3xl">
        <div className="flex items-center gap-1.5">
          {contextualButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2 py-2 text-xs font-semibold text-foreground/85 transition-all hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
            >
              <BtnIcon className="size-3.5 text-muted-foreground" aria-hidden />
              <span className="truncate">{label}</span>
            </button>
          ))}

          {/* More Blocks Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExtraKinds((prev) => !prev)}
              title="Autres types de blocs"
              className={cn(
                'grid size-8.5 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs',
                showExtraKinds && 'border-rdv-green bg-rdv-green-soft text-rdv-green',
              )}
            >
              <MoreHorizontal className="size-4" aria-hidden />
            </button>

            {showExtraKinds && (
              <div className="absolute bottom-full right-0 z-20 mb-2 w-48 rounded-2xl border border-border bg-popover p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('text')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-muted"
                >
                  <Type className="size-4" />
                  <span>Texte standard</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('book-bridge')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-amber-50 text-amber-900"
                >
                  <Bookmark className="size-4 text-amber-700" />
                  <span>Passerelle Livre RDV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('audio')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-rose-50 text-[#D1477A]"
                >
                  <Music className="size-4 text-[#D1477A]" />
                  <span>Audio / Silence</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('bible')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-emerald-50 text-emerald-800"
                >
                  <BookText className="size-4 text-emerald-600" />
                  <span>Passage biblique</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('question')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-blue-50 text-blue-800"
                >
                  <HelpCircle className="size-4 text-blue-600" />
                  <span>Question Journal</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('exercice')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-orange-50 text-orange-800"
                >
                  <CheckCircle2 className="size-4 text-orange-600" />
                  <span>Défi concret</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('media')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-purple-50 text-purple-800"
                >
                  <ImageIcon className="size-4 text-purple-600" />
                  <span>Image 16:9</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
