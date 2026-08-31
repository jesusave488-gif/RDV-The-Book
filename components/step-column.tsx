'use client'

import { useState } from 'react'
import {
  Type,
  ImageIcon,
  BookText,
  HelpCircle,
  CheckCircle2,
  Plus,
  MoreHorizontal,
  Check,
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
  onDeleteBlock: (blockId: string) => void
  onMoveBlockUp: (index: number) => void
  onMoveBlockDown: (index: number) => void
}

const quickButtons: { label: string; kind: BlockKind; icon: LucideIcon }[] = [
  { label: 'Texte', kind: 'text', icon: Type },
  { label: 'Média', kind: 'media', icon: ImageIcon },
  { label: 'Biblique', kind: 'bible', icon: BookText },
]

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
  onDeleteBlock,
  onMoveBlockUp,
  onMoveBlockDown,
}: StepColumnProps) {
  const [showExtraKinds, setShowExtraKinds] = useState(false)
  const hasContent = blocks.some((b) => b.value.trim().length > 0)

  return (
    <div className="flex h-full min-h-[560px] flex-col rounded-3xl border border-border/80 bg-card shadow-[0_1px_4px_rgba(31,42,27,0.04)] transition-all hover:shadow-[0_4px_16px_rgba(31,42,27,0.06)]">
      {/* Spacious Colored Step Header */}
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
              'grid size-9 shrink-0 place-items-center rounded-xl bg-card text-sm font-bold shadow-xs',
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

      {/* Aerated Internal Scrollable Content List */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-3.5 max-h-[calc(100vh-280px)] min-h-[300px] scrollbar-thin">
        {blocks.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/80 p-5 text-center">
            <p className="text-sm font-medium text-muted-foreground">Aucun bloc rédigé</p>
            <p className="mt-1 text-xs text-muted-foreground/70">
              Utilisez les boutons ci-dessous pour ajouter du texte, un passage biblique ou un média.
            </p>
          </div>
        ) : (
          blocks.map((block, idx) => (
            <ContentBlock
              key={block.id}
              kind={block.kind}
              value={block.value}
              isFirst={idx === 0}
              isLast={idx === blocks.length - 1}
              onChange={(val) => onUpdateBlock(block.id, val)}
              onDelete={() => onDeleteBlock(block.id)}
              onMoveUp={() => onMoveBlockUp(idx)}
              onMoveDown={() => onMoveBlockDown(idx)}
            />
          ))
        )}
      </div>

      {/* Bottom "+ Ajouter" Quick Row */}
      <div className="mt-auto border-t border-border/80 bg-background/50 p-3 rounded-b-3xl">
        <div className="flex items-center gap-1.5">
          {quickButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter un bloc ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2 py-2 text-xs font-semibold text-foreground/85 transition-all hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
            >
              <BtnIcon className="size-3.5 text-muted-foreground" aria-hidden />
              <span>{label}</span>
            </button>
          ))}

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
              <div className="absolute bottom-full right-0 z-20 mb-2 w-44 rounded-2xl border border-border bg-popover p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('question')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-muted"
                >
                  <HelpCircle className="size-4 text-step-meditate" />
                  <span>Question</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('exercice')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-foreground hover:bg-muted"
                >
                  <CheckCircle2 className="size-4 text-step-live" />
                  <span>Exercice pratique</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
