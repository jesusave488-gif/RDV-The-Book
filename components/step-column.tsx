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
          { label: 'Audio / Silence', kind: 'audio' as BlockKind, icon: Music },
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
          { label: 'Prière', kind: 'text' as BlockKind, icon: Type },
        ]

  return (
    <div className="flex h-full min-h-[580px] flex-col rounded-2xl border border-border/80 bg-card shadow-xs transition-shadow hover:shadow-sm">
      {/* Top Header */}
      <div
        className={cn(
          'flex items-center justify-between border-b px-4 py-3 rounded-t-2xl',
          headerBg,
          accentBorder,
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              'grid size-7.5 shrink-0 place-items-center rounded-lg bg-card text-xs font-black shadow-2xs',
              accentText,
            )}
          >
            0{index}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Étape {index}
              </span>
              {hasContent && (
                <span
                  title="Section remplie"
                  className="inline-flex items-center gap-0.5 rounded-full bg-card px-1.5 py-0.2 text-[9px] font-bold text-rdv-green shadow-2xs"
                >
                  <Check className="size-2.5" />
                  Prêt
                </span>
              )}
            </div>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              aria-label={`Titre de l'étape ${index}`}
              className={cn(
                'w-full truncate bg-transparent text-sm font-bold leading-tight outline-none focus:underline',
                accentText,
              )}
            />
          </div>
        </div>

        <span className="ml-2 shrink-0 rounded-md bg-card/90 px-2 py-0.5 text-[11px] font-semibold text-muted-foreground shadow-2xs">
          {blocks.length} {blocks.length > 1 ? 'blocs' : 'bloc'}
        </span>
      </div>

      {/* Internal Scrollable Content List */}
      <div className="flex-1 space-y-3 overflow-y-auto p-3.5 max-h-[calc(100vh-240px)] min-h-[320px] scrollbar-thin">
        {blocks.length === 0 ? (
          <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-border/80 p-4 text-center">
            <p className="text-xs font-semibold text-muted-foreground">Aucun bloc rédigé</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground/70">
              Ajoutez du contenu ci-dessous.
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
      <div className="mt-auto border-t border-border/70 bg-card p-3 rounded-b-2xl">
        <div className="flex items-center gap-1.5">
          {contextualButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border/80 bg-background px-2.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
            >
              <BtnIcon className="size-3.5 text-muted-foreground" aria-hidden />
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
                'grid size-8.5 place-items-center rounded-xl border border-border/80 bg-background text-muted-foreground transition-colors hover:border-rdv-green hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs',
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-foreground hover:bg-muted"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-amber-950 hover:bg-amber-50"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-[#D1477A] hover:bg-rose-50"
                >
                  <Music className="size-4" />
                  <span>Audio / Silence</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('bible')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-emerald-900 hover:bg-emerald-50"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-blue-900 hover:bg-blue-50"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-orange-950 hover:bg-orange-50"
                >
                  <CheckCircle2 className="size-4 text-orange-600" />
                  <span>Défi concret (Vis-le)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('media')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-purple-900 hover:bg-purple-50"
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
