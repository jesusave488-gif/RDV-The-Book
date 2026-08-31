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
    <div className="flex h-full min-h-[440px] flex-col rounded-2xl border border-border/90 bg-card shadow-[0_1px_3px_rgba(31,42,27,0.04)] transition-all">
      {/* Colored Compact Step Header */}
      <div
        className={cn(
          'flex items-center justify-between border-b px-3.5 py-2.5 rounded-t-2xl',
          headerBg,
          accentBorder,
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={cn(
              'grid size-7 shrink-0 place-items-center rounded-lg bg-card text-xs font-bold shadow-xs',
              accentText,
            )}
          >
            <Icon className="size-4" aria-hidden />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
                Étape {index}
              </span>
              {hasContent && (
                <span
                  title="Section remplie"
                  className="inline-flex items-center gap-0.5 rounded-full bg-card/80 px-1.5 py-0.2 text-[9px] font-bold text-rdv-green shadow-xs"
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
                'w-full truncate bg-transparent text-sm font-bold leading-tight outline-none focus:underline',
                accentText,
              )}
            />
          </div>
        </div>

        <span className="ml-2 shrink-0 rounded-md bg-card/90 px-2 py-0.5 text-[11px] font-semibold text-foreground/80 shadow-2xs">
          {blocks.length}
        </span>
      </div>

      {/* Column Internal Scrollable Content List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto p-2.5 max-h-[calc(100vh-320px)] min-h-[220px] scrollbar-thin">
        {blocks.length === 0 ? (
          <div className="flex h-32 flex-col items-center justify-center rounded-xl border border-dashed border-border/80 p-3 text-center">
            <p className="text-xs text-muted-foreground">Aucun bloc dans cette étape</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground/70">
              Cliquez ci-dessous pour ajouter du contenu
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
      <div className="mt-auto border-t border-border/80 bg-background/50 p-2 rounded-b-2xl">
        <div className="flex items-center gap-1">
          {quickButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddBlock(kind)}
              title={`Ajouter un bloc ${label}`}
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-border bg-card px-1.5 py-1.5 text-[11px] font-medium text-foreground/80 transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green"
            >
              <BtnIcon className="size-3 text-muted-foreground" aria-hidden />
              <span>{label}</span>
            </button>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExtraKinds((prev) => !prev)}
              title="Autres types de blocs"
              className={cn(
                'grid size-7.5 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green',
                showExtraKinds && 'border-rdv-green bg-rdv-green-soft text-rdv-green',
              )}
            >
              <MoreHorizontal className="size-3.5" aria-hidden />
            </button>

            {showExtraKinds && (
              <div className="absolute bottom-full right-0 z-20 mb-1.5 w-40 rounded-xl border border-border bg-popover p-1 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('question')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-foreground hover:bg-muted"
                >
                  <HelpCircle className="size-3.5 text-step-meditate" />
                  <span>Question</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddBlock('exercice')
                    setShowExtraKinds(false)
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-foreground hover:bg-muted"
                >
                  <CheckCircle2 className="size-3.5 text-step-live" />
                  <span>Exercice</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
