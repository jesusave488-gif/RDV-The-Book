'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Pencil, Eye, ArrowUpRight } from 'lucide-react'

export type Meditation = {
  day: string
  month: string
  title: string
  status: 'Publié' | 'Brouillon' | 'À composer'
  thumb: string
}

export function MeditationCard({ meditation }: { meditation: Meditation }) {
  const { day, month, title, status, thumb } = meditation
  const published = status === 'Publié'

  const editorUrl = `/editeur?title=${encodeURIComponent(title)}&day=${encodeURIComponent(day)}&month=${encodeURIComponent(month)}&status=${encodeURIComponent(status)}`

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CCF2D2] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#008052]/40 hover:shadow-md">
      {/* Full-card link overlay to the editor */}
      <Link
        href={editorUrl}
        aria-label={`Modifier la méditation « ${title} »`}
        className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008052] focus-visible:ring-offset-2"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECF9EE]">
        <Image
          src={thumb || '/meditation-featured.png'}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Date pill (Chiron Mint & Pine) */}
        <span className="absolute left-3 top-3 rounded-full bg-[#ECF9EE]/95 px-3 py-1 text-[11px] font-extrabold text-[#008052] backdrop-blur-xs border border-[#CCF2D2] shadow-2xs">
          {day} {month}
        </span>

        {/* Hover Quick Action Buttons */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
          <Link
            href={editorUrl}
            title="Modifier dans l'éditeur"
            aria-label="Modifier"
            className="grid size-8 place-items-center rounded-xl bg-white text-[#0D4029] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#008052] hover:text-[#ECF9EE]"
          >
            <Pencil className="size-3.5" aria-hidden />
          </Link>
          <Link
            href={editorUrl}
            title="Aperçu"
            aria-label="Aperçu"
            className="grid size-8 place-items-center rounded-xl bg-white text-[#0D4029] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#008052] hover:text-[#ECF9EE]"
          >
            <Eye className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Body Info */}
      <div className="flex flex-col justify-between flex-1 p-4 sm:p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm sm:text-base font-bold leading-snug text-[#0D4029] group-hover:text-[#008052] transition-colors">
              {title}
            </h3>
            <span
              className={
                status === 'Publié'
                  ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ECF9EE] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#008052] border border-[#CCF2D2]'
                  : status === 'Brouillon'
                  ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FDF8CB] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#BA4627] border border-[#FFD600]/40'
                  : 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ECF9EE] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#4e6b66] border border-[#CCF2D2]'
              }
            >
              <span
                className={
                  status === 'Publié'
                    ? 'size-1.5 rounded-full bg-[#1EC677] animate-pulse'
                    : status === 'Brouillon'
                    ? 'size-1.5 rounded-full bg-[#FFD600]'
                    : 'size-1.5 rounded-full bg-[#4e6b66]'
                }
                aria-hidden
              />
              {status}
            </span>
          </div>

          <p className="text-xs text-[#4e6b66] line-clamp-1 font-normal">
            Méditation 4 étapes · Version Segond 21
          </p>
        </div>

        {/* Footer info */}
        <div className="mt-4 pt-3 border-t border-[#CCF2D2]/70 flex items-center justify-between text-[11px] text-[#4e6b66] font-medium">
          <span>Prêt pour 14 pays</span>
          <span className="flex items-center gap-1 font-bold text-[#008052] group-hover:underline">
            <span>Éditer</span>
            <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>
    </article>
  )
}
