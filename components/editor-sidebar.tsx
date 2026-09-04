'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  Calendar,
  UploadCloud,
  Save,
  Send,
  X,
  FileCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface EditorSidebarProps {
  publishDate: string
  featuredImage: string
  completedSectionsCount: number
  totalSectionsCount: number
  totalWords: number
  onDateChange: (date: string) => void
  onImageChange: (image: string) => void
  onSave: () => void
  onSaveAndClose: () => void
  onPublish: () => void
}

export function EditorSidebar({
  publishDate,
  featuredImage,
  completedSectionsCount,
  totalSectionsCount,
  totalWords,
  onDateChange,
  onImageChange,
  onSave,
  onSaveAndClose,
  onPublish,
}: EditorSidebarProps) {
  const progressPercent = Math.round(
    (completedSectionsCount / Math.max(totalSectionsCount, 1)) * 100,
  )

  return (
    <aside className="flex w-full flex-col gap-5 lg:sticky lg:top-20 lg:w-[320px] lg:shrink-0 lg:self-start">
      {/* 1. Statut & Publication */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-[0_1px_3px_rgba(31,42,27,0.04)] space-y-4">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <h3 className="text-sm font-bold text-foreground">Publication</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rdv-orange-soft px-2.5 py-1 text-[11px] font-bold text-rdv-orange">
            <span className="size-1.5 rounded-full bg-rdv-orange animate-pulse" aria-hidden />
            Brouillon
          </span>
        </div>

        {/* Date de publication */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground">
              Date de publication
            </label>
            <span className="text-[10.5px] font-semibold text-rdv-green bg-rdv-green-soft px-2 py-0.5 rounded-md">
              Jour 243 / 365
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="relative flex-1">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-rdv-green" />
              <input
                type="text"
                value={publishDate}
                onChange={(e) => onDateChange(e.target.value)}
                placeholder="Ex: 31 août 2026"
                className="h-10 w-full rounded-xl border border-border bg-background pl-8.5 pr-2.5 text-xs font-medium text-foreground outline-none transition-colors focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
              />
            </div>
            <button
              type="button"
              title="Jour précédent"
              className="grid size-10 place-items-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-rdv-green/40 hover:text-foreground"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              title="Jour suivant"
              className="grid size-10 place-items-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-rdv-green/40 hover:text-foreground"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Image à la une */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground">
              Image à la une
            </label>
            <span className="text-[11px] text-muted-foreground">Format 16:9</span>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-border bg-muted/40 transition-all hover:border-rdv-green/40">
            <Image
              src={featuredImage || '/meditation-featured.png'}
              alt="Image à la une de la méditation"
              width={340}
              height={160}
              className="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-md transition-colors hover:bg-muted"
              >
                <UploadCloud className="size-3.5 text-rdv-green" />
                Remplacer l&apos;image
              </button>
            </div>
          </div>
        </div>

        {/* Résumé de progression */}
        <div className="rounded-xl bg-background p-3 border border-border/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">Sections complétées</span>
            <span className="font-bold text-foreground">
              {completedSectionsCount} sur {totalSectionsCount} ({progressPercent}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-rdv-green transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
            <span>Longueur totale</span>
            <span className="font-semibold text-foreground">{totalWords} mots (~2 min)</span>
          </div>
        </div>
      </div>

      {/* 2. Actions Principales */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-border/80 bg-card p-5 shadow-[0_1px_3px_rgba(31,42,27,0.04)]">
        {/* Enregistrer */}
        <button
          type="button"
          onClick={onSave}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rdv-green text-sm font-semibold text-white shadow-xs transition-colors hover:bg-rdv-green/90 active:scale-[0.99]"
        >
          <Save className="size-4" aria-hidden />
          Enregistrer les modifications
        </button>

        {/* Enregistrer et fermer */}
        <button
          type="button"
          onClick={onSaveAndClose}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-rdv-green/40 bg-rdv-green-soft text-sm font-semibold text-rdv-green transition-colors hover:bg-rdv-green-soft/80"
        >
          <FileCheck className="size-4" aria-hidden />
          Enregistrer et fermer
        </button>

        {/* Publier */}
        <button
          type="button"
          onClick={onPublish}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-rdv-orange text-sm font-bold text-white shadow-[0_4px_16px_rgba(232,99,26,0.3)] transition-all hover:bg-rdv-orange/90 active:scale-[0.99]"
        >
          <Send className="size-4.5" aria-hidden />
          Publier la méditation
        </button>

        {/* Fermer */}
        <Link
          href="/"
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden />
          Fermer sans enregistrer
        </Link>
      </div>
    </aside>
  )
}
