'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Pencil, Eye, ArrowUpRight } from 'lucide-react'

export type Meditation = {
  day: string
  month: string
  title: string
  status: 'Publié' | 'Brouillon' | 'En relecture' | 'Validé'
  thumb: string
  authorName?: string
  countryCode?: string
  countryFlag?: string
}

export function MeditationCard({ meditation }: { meditation: Meditation }) {
  const { day, month, title, status, thumb, authorName, countryCode, countryFlag } = meditation
  const published = status === 'Publié'
  const inReview = status === 'En relecture'
  const validated = status === 'Validé'

  const editorUrl = `/editeur?title=${encodeURIComponent(title)}&day=${encodeURIComponent(day)}&month=${encodeURIComponent(month)}&status=${encodeURIComponent(status)}${authorName ? `&author=${encodeURIComponent(authorName)}` : ''}${countryCode ? `&country=${encodeURIComponent(countryCode)}` : ''}`

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d2ebe0] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#004D43]/40 hover:shadow-md">
      {/* Full-card link overlay to the editor */}
      <Link
        href={editorUrl}
        aria-label={`Modifier la méditation « ${title} »`}
        className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004D43] focus-visible:ring-offset-2"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4FAF6]">
        <Image
          src={thumb || '/meditation-featured.png'}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Date pill (Chiron Mint & Pine) */}
        <span className="absolute left-3 top-3 rounded-full bg-[#EBFFF5]/95 px-3 py-1 text-[11px] font-extrabold text-[#004D43] backdrop-blur-xs border border-[#27EAA6]/30 shadow-2xs flex items-center gap-1.5">
          {countryFlag && <span aria-hidden>{countryFlag}</span>}
          <span>{day} {month}</span>
        </span>

        {/* Hover Quick Action Buttons */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
          <Link
            href={editorUrl}
            title="Modifier dans l'éditeur"
            aria-label="Modifier"
            className="grid size-8 place-items-center rounded-xl bg-white text-[#183132] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#004D43] hover:text-[#D0FF71]"
          >
            <Pencil className="size-3.5" aria-hidden />
          </Link>
          <Link
            href={editorUrl}
            title="Aperçu"
            aria-label="Aperçu"
            className="grid size-8 place-items-center rounded-xl bg-white text-[#183132] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#004D43] hover:text-[#D0FF71]"
          >
            <Eye className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Body Info */}
      <div className="flex flex-col justify-between flex-1 p-4 sm:p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm sm:text-base font-bold leading-snug text-[#183132] group-hover:text-[#004D43] transition-colors line-clamp-1">
              {title}
            </h3>
            <span
              className={
                published
                  ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EBFFF5] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#004D43] border border-[#27EAA6]/30'
                  : validated
                  ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E6FCF5] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#00705a] border border-[#27EAA6]/40'
                  : inReview
                  ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F0F1FF] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#5c60d8] border border-[#8F93FF]/40'
                  : 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFF8E7] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#B45309] border border-amber-200'
              }
            >
              <span
                className={
                  published
                    ? 'size-1.5 rounded-full bg-[#27EAA6] animate-pulse'
                    : validated
                    ? 'size-1.5 rounded-full bg-[#00705a]'
                    : inReview
                    ? 'size-1.5 rounded-full bg-[#8F93FF]'
                    : 'size-1.5 rounded-full bg-amber-500'
                }
                aria-hidden
              />
              {status}
            </span>
          </div>

          <p className="text-xs text-[#4e6b66] line-clamp-1 font-medium flex items-center gap-1.5">
            <span>✍️ {authorName || 'Pasteur Marc K.'}</span>
            <span>·</span>
            <span>Segond 21</span>
          </p>
        </div>

        {/* Footer info */}
        <div className="mt-4 pt-3 border-t border-[#d2ebe0]/70 flex items-center justify-between text-[11px] text-[#4e6b66] font-medium">
          <span className="flex items-center gap-1">
            <span>Diffusion 14 pays</span>
          </span>
          <span className="flex items-center gap-1 font-bold text-[#004D43] group-hover:underline">
            <span>Éditer</span>
            <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>
    </article>
  )
}
