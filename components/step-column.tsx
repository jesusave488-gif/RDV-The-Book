'use client'

import { Type, ImageIcon, BookText, Trash2, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ContentBlock } from '@/components/content-block'
import type { Block, BlockKind } from '@/lib/meditation'
import { BLOCK_META } from '@/lib/meditation'

interface StepColumnProps {
  index: number
  title: string
  icon: LucideIcon
  headerBg: string
  accentText: string
  iconBg: string
  blocks: Block[]
  removable?: boolean
  onTitleChange: (value: string) => void
  onAddBlock: (kind: BlockKind) => void
  onUpdateBlock: (blockId: string, value: string) => void
  onDeleteBlock: (blockId: string) => void
  onDeleteStep?: () => void
}

const addButtons: { label: string; kind: BlockKind; icon: LucideIcon }[] = [
  { label: 'Texte', kind: 'text', icon: Type },
  { label: 'Média', kind: 'media', icon: ImageIcon },
  { label: 'Texte biblique', kind: 'bible', icon: BookText },
]

export function StepColumn({
  index,
  title,
  icon: Icon,
  headerBg,
  accentText,
  iconBg,
  blocks,
  removable = false,
  onTitleChange,
  onAddBlock,
  onUpdateBlock,
  onDeleteBlock,
  onDeleteStep,
}: StepColumnProps) {
  return (
    <section className="group/step relative overflow-hidden rounded-3xl border border-border bg-card shadow-[0_1px_3px_rgba(31,42,27,0.05)]">
      {/* Accent rail */}
      <span className={cn('absolute inset-y-0 left-0 w-1.5', headerBg)} aria-hidden />

      <div className="flex flex-col gap-6 p-6 pl-7 sm:p-8 sm:pl-9">
        {/* Step header */}
        <header className="flex items-center gap-4">
          <span
            className={cn(
              'grid size-12 shrink-0 place-items-center rounded-2xl',
              headerBg,
            )}
          >
            <Icon className={cn('size-5.5', accentText)} aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Étape {index}
            </p>
            <input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              aria-label={`Titre de l'étape ${index}`}
              className={cn(
                'w-full truncate rounded-md bg-transparent text-lg font-bold outline-none focus:ring-2 focus:ring-rdv-green/20',
                accentText,
              )}
            />
          </div>
          {removable && (
            <button
              type="button"
              onClick={onDeleteStep}
              aria-label={`Supprimer l'étape ${index}`}
              className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive focus-visible:opacity-100 group-hover/step:opacity-100"
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          )}
        </header>

        {/* Content blocks — spacious 2-column flow */}
        {blocks.length > 0 && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {blocks.map((block) => {
              const meta = BLOCK_META[block.kind]
              return (
                <ContentBlock
                  key={block.id}
                  kind={meta.label}
                  kindIcon={meta.icon}
                  accentText={accentText}
                  isMedia={block.kind === 'media'}
                  value={block.value}
                  onChange={(value) => onUpdateBlock(block.id, value)}
                  onDelete={() => onDeleteBlock(block.id)}
                />
              )
            })}
          </div>
        )}

        {/* Add content */}
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-border bg-muted/30 px-4 py-3">
          <span className="mr-1 text-xs font-medium text-muted-foreground">
            Ajouter du contenu
          </span>
          {addButtons.map(({ label, kind, icon: BtnIcon }) => (
            <button
              key={label}
              type="button"
              onClick={() => onAddBlock(kind)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green"
            >
              <BtnIcon className="size-3.5" aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
