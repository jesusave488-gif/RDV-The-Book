'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Pencil, Eye, Plus } from 'lucide-react'

export type Meditation = {
  day: string
  month: string
  title: string
  status: 'Publié' | 'Brouillon' | 'À composer'
  thumb: string
}

export function MeditationCard({ meditation }: { meditation: Meditation }) {
  const { day, month, title, status, thumb } = meditation
  const isMissing = status === 'À composer'
  const isPublished = status === 'Publié'
  const isDraft = status === 'Brouillon'

  const editorUrl = `/editeur?title=${encodeURIComponent(title)}&day=${encodeURIComponent(day)}&month=${encodeURIComponent(month)}&status=${encodeURIComponent(status)}`

  if (isMissing) {
    return (
      <article className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-dashed border-[#CED3DD] bg-white/60 p-5 transition-all duration-300 hover:border-[#3C76F1] hover:bg-white hover:shadow-[0_12px_32px_-8px_rgba(60,118,241,0.12)]">
        <Link
          href={`/editeur?new=true&day=${encodeURIComponent(day)}&month=${encodeURIComponent(month)}`}
          aria-label={`Rédiger la méditation du ${day} ${month}`}
          className="absolute inset-0 z-10 rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C76F1]"
        />
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[var(--paper)] px-3 py-1 text-[11px] font-semibold text-[var(--ink-2)] border border-[var(--hairline)]">
            Jour {day}
          </span>
          <span className="text-[11px] font-medium text-[#FF4040]">À composer</span>
        </div>

        <div className="my-8 text-center">
          <div className="mx-auto grid size-10 place-items-center rounded-full bg-[#ECF1FE] text-[#3C76F1] transition-transform duration-200 group-hover:scale-110">
            <Plus className="size-5" />
          </div>
          <p className="mt-3 text-[14px] font-semibold text-[var(--ink)]">
            Méditation du {day} {month}
          </p>
          <p className="mt-1 text-[12px] text-[var(--ink-3)]">
            Aucun contenu programmé pour ce jour
          </p>
        </div>

        <div className="flex items-center justify-center pt-2 border-t border-[var(--hairline)]">
          <span className="text-[12px] font-semibold text-[#3C76F1] group-hover:underline">
            Rédiger en 4 étapes →
          </span>
        </div>
      </article>
    )
  }

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--hairline)] bg-white shadow-[0_4px_20px_-4px_rgba(11,22,48,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ink)]/15 hover:shadow-[0_16px_36px_-8px_rgba(11,22,48,0.1)]">
      {/* Overlay link to editor */}
      <Link
        href={editorUrl}
        aria-label={`Modifier la méditation « ${title} »`}
        className="absolute inset-0 z-10 rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C76F1]"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FA]">
        <Image
          src={thumb || '/meditation-featured.png'}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Date pill */}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[var(--ink)] backdrop-blur-md border border-white/60 shadow-xs">
          {day} {month}
        </span>

        {/* Action icons on hover */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Link
            href={editorUrl}
            title="Modifier"
            aria-label="Modifier"
            className="grid size-7 place-items-center rounded-full bg-white/95 text-[var(--ink)] shadow-xs backdrop-blur-md transition-transform hover:scale-110"
          >
            <Pencil className="size-3.5" aria-hidden />
          </Link>
          <Link
            href={editorUrl}
            title="Aperçu"
            aria-label="Aperçu"
            className="grid size-7 place-items-center rounded-full bg-white/95 text-[var(--ink)] shadow-xs backdrop-blur-md transition-transform hover:scale-110"
          >
            <Eye className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Body Info */}
      <div className="flex flex-col justify-between flex-1 p-4 sm:p-5">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-[var(--ink)] group-hover:text-[#3C76F1] transition-colors">
              {title}
            </h3>
            <span
              className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                isPublished
                  ? 'bg-[#E9F7EF] text-[#1E824C]'
                  : isDraft
                  ? 'bg-[#FFF4E5] text-[#C76A00]'
                  : 'bg-[var(--paper)] text-[var(--ink-3)]'
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${
                  isPublished
                    ? 'bg-[#1DB954]'
                    : isDraft
                    ? 'bg-[#FF9F0A]'
                    : 'bg-[var(--ink-3)]'
                }`}
                aria-hidden
              />
              {status}
            </span>
          </div>

          <p className="text-[12px] text-[var(--ink-3)]">
            Méditation 4 étapes · Version Segond 21
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--hairline)] pt-3 text-[11px] text-[var(--ink-3)]">
          <span>05:00 GMT · 14 pays</span>
          <span className="font-medium text-[#3C76F1] group-hover:underline">
            Ouvrir
          </span>
        </div>
      </div>
    </article>
  )
}
