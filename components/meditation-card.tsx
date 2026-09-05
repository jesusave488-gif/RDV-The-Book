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
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CED3DD]/70 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#3C76F1]/40 hover:shadow-medium">
      {/* Full-card link overlay to the editor */}
      <Link
        href={editorUrl}
        aria-label={`Modifier la méditation « ${title} »`}
        className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C76F1] focus-visible:ring-offset-2"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FA]">
        <Image
          src={thumb || '/meditation-featured.png'}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Date pill */}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#082253] backdrop-blur-xs border border-[#CED3DD]/80 shadow-soft">
          {day} {month}
        </span>

        {/* Hover Quick Action Buttons */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
          <Link
            href={editorUrl}
            title="Modifier dans l'éditeur"
            aria-label="Modifier"
            className="grid size-8 place-items-center rounded-xl bg-white text-[#082253] shadow-soft backdrop-blur-xs transition-colors hover:bg-[#3C76F1] hover:text-white"
          >
            <Pencil className="size-3.5" aria-hidden />
          </Link>
          <Link
            href={editorUrl}
            title="Aperçu"
            aria-label="Aperçu"
            className="grid size-8 place-items-center rounded-xl bg-white text-[#082253] shadow-soft backdrop-blur-xs transition-colors hover:bg-[#3C76F1] hover:text-white"
          >
            <Eye className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Body Info */}
      <div className="flex flex-col justify-between flex-1 p-4 sm:p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm sm:text-base font-bold leading-snug text-[#082253] group-hover:text-[#3C76F1] transition-colors">
              {title}
            </h3>
            <span
              className={
                status === 'Publié'
                  ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#66DDB3]/20 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#00C781] border border-[#66DDB3]/50'
                  : status === 'Brouillon'
                  ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFD688]/25 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#E6A832] border border-[#FFD688]/60'
                  : 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#CED3DD]/30 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#6B7A98] border border-[#CED3DD]'
              }
            >
              <span
                className={
                  status === 'Publié'
                    ? 'size-1.5 rounded-full bg-[#00C781] animate-pulse'
                    : status === 'Brouillon'
                    ? 'size-1.5 rounded-full bg-[#FFBB38]'
                    : 'size-1.5 rounded-full bg-[#6B7A98]'
                }
                aria-hidden
              />
              {status}
            </span>
          </div>

          <p className="text-xs text-[#6B7A98] line-clamp-1 font-normal">
            Méditation 4 étapes · Version Segond 21
          </p>
        </div>

        {/* Footer info */}
        <div className="mt-4 pt-3 border-t border-[#CED3DD]/50 flex items-center justify-between text-xs text-[#6B7A98]">
          <span>4 blocs pédagogiques</span>
          <span className="flex items-center gap-1 font-bold text-[#3C76F1] group-hover:translate-x-0.5 transition-transform">
            <span>Ouvrir</span>
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </article>
  )
}
