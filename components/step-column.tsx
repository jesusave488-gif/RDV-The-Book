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
  const [isHovered, setIsHovered] = useState(false)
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
          { label: 'Passage biblique', kind: 'bible' as BlockKind, icon: BookText },
          { label: 'Texte', kind: 'text' as BlockKind, icon: Type },
        ]
      : index === 3
      ? [
          { label: 'Passerelle Livre', kind: 'book-bridge' as BlockKind, icon: Bookmark },
          { label: 'Question Journal', kind: 'question' as BlockKind, icon: HelpCircle },
        ]
      : [
          { label: 'Défi concret', kind: 'exercice' as BlockKind, icon: CheckCircle2 },
          { label: 'Prière', kind: 'text' as BlockKind, icon: Type },
        ]

  // Number formatted with leading zero
  const stepNumber = String(index).padStart(2, '0')

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group relative flex h-full min-h-[600px] flex-col rounded-[32px] border bg-card/90 backdrop-blur-xl transition-all duration-300',
        isHovered
          ? 'border-border -translate-y-1.5 shadow-[0_16px_40px_rgba(31,42,27,0.09)]'
          : 'border-border/80 shadow-[0_4px_20px_rgba(31,42,27,0.04)]',
      )}
    >
      {/* Top Accent Gradient Bar */}
      <div
        className={cn(
          'relative flex items-center justify-between border-b px-5 py-4 rounded-t-[31px] transition-colors',
          headerBg,
          accentBorder,
        )}
      >
        <div className="flex min-w-0 items-center gap-3.5">
          {/* Phase Number Badge */}
          <span
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-2xl bg-card text-xs font-black shadow-xs tracking-tighter',
              accentText,
            )}
          >
            {stepNumber}
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground/90">
                Phase {index}
              </span>
              {hasContent && (
                <span
                  title="Section complétée"
                  className="inline-flex items-center gap-1 rounded-full bg-card/90 px-2 py-0.5 text-[9.5px] font-bold text-rdv-green shadow-xs"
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
                'w-full truncate bg-transparent text-base font-extrabold leading-tight outline-none focus:underline',
                accentText,
              )}
            />
          </div>
        </div>

        {/* Count of blocks pill */}
        <span className="ml-2 shrink-0 rounded-xl bg-card/95 px-2.5 py-1 text-[11px] font-extrabold text-foreground/80 shadow-2xs">
          {blocks.length} {blocks.length > 1 ? 'blocs' : 'bloc'}
        </span>
      </div>

      {/* Internal Scrollable Blocks Feed */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-4 max-h-[calc(100vh-250px)] min-h-[340px] scrollbar-thin">
        {blocks.length === 0 ? (
          <div className="flex h-52 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-border/70 p-6 text-center bg-muted/20">
            <Icon className={cn('size-7 mb-2 opacity-40', accentText)} />
            <p className="text-xs font-bold text-foreground">Aucun bloc pour cette phase</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Utilisez les boutons ci-dessous pour composer cette étape.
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

      {/* Bottom Quick-Action Toolbar */}
      <div className="mt-auto border-t border-border/70 bg-card/80 backdrop-blur-sm p-3.5 rounded-b-[31px]">
        <div className="flex items-center gap-2">
          {contextualButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-border/80 bg-background/90 px-2.5 py-2.5 text-xs font-bold text-foreground transition-all hover:border-rdv-green hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs hover:scale-[1.02] active:scale-[0.98]"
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
                'grid size-9.5 place-items-center rounded-2xl border border-border/80 bg-background/90 text-muted-foreground transition-all hover:border-rdv-green hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs hover:scale-[1.02] active:scale-[0.98]',
                showExtraKinds && 'border-rdv-green bg-rdv-green-soft text-rdv-green',
              )}
            >
              <MoreHorizontal className="size-4" aria-hidden />
            </button>

            {showExtraKinds && (
              <div className="absolute bottom-full right-0 z-30 mb-2 w-52 rounded-3xl border border-border bg-popover/95 p-2 shadow-2xl backdrop-blur-xl animate-in zoom-in-95">
                <p className="px-2.5 py-1 text-[10px] font-black uppercase text-muted-foreground">
                  Tous les blocs
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('text')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-foreground hover:bg-muted"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-amber-950 hover:bg-amber-100/70"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-[#D1477A] hover:bg-rose-100/70"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-emerald-900 hover:bg-emerald-100/70"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-blue-900 hover:bg-blue-100/70"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-orange-950 hover:bg-orange-100/70"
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
                  className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-purple-900 hover:bg-purple-100/70"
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
