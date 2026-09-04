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
} from 'lucide-react'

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
      <div className="rounded-3xl border border-[#E8E4DD] bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#E8E4DD] pb-3">
          <h3 className="text-sm font-black text-[#351E28]">Publication</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2EE] px-2.5 py-1 text-[11px] font-black text-[#FF5C34] border border-[#FF5C34]/30">
            <span className="size-1.5 rounded-full bg-[#FF5C34] animate-pulse" aria-hidden />
            Brouillon
          </span>
        </div>

        {/* Date de publication */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-bold text-[#351E28]">
              Date de publication
            </label>
            <span className="text-[10.5px] font-black text-[#351E28] bg-[#E9F056] px-2 py-0.5 rounded-md">
              Jour 243 / 365
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="relative flex-1">
              <Calendar className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#FF5C34]" />
              <input
                type="text"
                value={publishDate}
                onChange={(e) => onDateChange(e.target.value)}
                placeholder="Ex: 31 août 2026"
                className="h-10 w-full rounded-xl border border-[#E8E4DD] bg-[#FAF9F5] pl-8.5 pr-2.5 text-xs font-medium text-[#351E28] outline-none transition-colors focus:border-[#FF5C34] focus:ring-2 focus:ring-[#FF5C34]/20"
              />
            </div>
            <button
              type="button"
              title="Jour précédent"
              className="grid size-10 place-items-center rounded-xl border border-[#E8E4DD] bg-[#FAF9F5] text-[#6B5F64] transition-colors hover:border-[#FF5C34] hover:text-[#351E28]"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              title="Jour suivant"
              className="grid size-10 place-items-center rounded-xl border border-[#E8E4DD] bg-[#FAF9F5] text-[#6B5F64] transition-colors hover:border-[#FF5C34] hover:text-[#351E28]"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Image à la une */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-bold text-[#351E28]">
              Image à la une
            </label>
            <span className="text-[11px] text-[#6B5F64]">Format 16:9</span>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] transition-all hover:border-[#FF5C34]">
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
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#351E28] shadow-md transition-colors hover:bg-[#FAF9F5]"
              >
                <UploadCloud className="size-3.5 text-[#FF5C34]" />
                Remplacer l&apos;image
              </button>
            </div>
          </div>
        </div>

        {/* Résumé de progression */}
        <div className="rounded-2xl bg-[#FAF9F5] p-3 border border-[#E8E4DD] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#6B5F64]">Sections complétées</span>
            <span className="font-black text-[#351E28]">
              {completedSectionsCount} sur {totalSectionsCount} ({progressPercent}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8E4DD]">
            <div
              className="h-full bg-gradient-to-r from-[#FF5C34] to-[#E9F056] transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#6B5F64] pt-1">
            <span>Longueur totale</span>
            <span className="font-black text-[#351E28]">{totalWords} mots (~2 min)</span>
          </div>
        </div>
      </div>

      {/* 2. Actions Principales */}
      <div className="flex flex-col gap-2.5 rounded-3xl border border-[#E8E4DD] bg-white p-5 shadow-xs">
        {/* Enregistrer */}
        <button
          type="button"
          onClick={onSave}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#351E28] text-sm font-black text-white shadow-xs transition-colors hover:bg-[#201018] active:scale-[0.99]"
        >
          <Save className="size-4" aria-hidden />
          Enregistrer les modifications
        </button>

        {/* Enregistrer et fermer */}
        <button
          type="button"
          onClick={onSaveAndClose}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-[#AEB8A0] bg-[#FAF9F5] text-sm font-bold text-[#351E28] transition-colors hover:bg-[#F3F6F0]"
        >
          <FileCheck className="size-4 text-[#47533B]" />
          Enregistrer et fermer
        </button>

        {/* Publier */}
        <button
          type="button"
          onClick={onPublish}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5C34] text-sm font-black text-white shadow-lg shadow-[#FF5C34]/25 transition-all hover:bg-[#E84920] active:scale-[0.99]"
        >
          <Send className="size-4.5 text-[#E9F056]" aria-hidden />
          Publier la méditation
        </button>

        {/* Fermer */}
        <Link
          href="/dashboard"
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-2xl text-xs font-bold text-[#6B5F64] transition-colors hover:bg-[#FAF9F5] hover:text-[#351E28]"
        >
          <X className="size-3.5" aria-hidden />
          Fermer sans enregistrer
        </Link>
      </div>
    </aside>
  )
}
