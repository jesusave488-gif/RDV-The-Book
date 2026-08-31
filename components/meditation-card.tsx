import Image from 'next/image'
import Link from 'next/link'
import { Pencil, Eye, Trash2 } from 'lucide-react'

export type Meditation = {
  day: string
  month: string
  title: string
  status: 'Publié' | 'Brouillon'
  thumb: string
}

export function MeditationCard({ meditation }: { meditation: Meditation }) {
  const { day, month, title, status, thumb } = meditation
  const published = status === 'Publié'

  const editorUrl = `/editeur?title=${encodeURIComponent(title)}&day=${encodeURIComponent(day)}&month=${encodeURIComponent(month)}&status=${encodeURIComponent(status)}`

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-rdv-green/40 hover:shadow-md">
      {/* Full-card link overlay to the editor */}
      <Link
        href={editorUrl}
        aria-label={`Modifier la méditation « ${title} »`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rdv-green focus-visible:ring-offset-2"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <Image
          src={thumb || '/meditation-featured.png'}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Date pill */}
        <span className="absolute left-3 top-3 rounded-full bg-rdv-green-soft/95 px-2.5 py-1 text-[11px] font-bold text-rdv-green backdrop-blur-xs shadow-2xs">
          {day} {month}
        </span>

        {/* Hover actions */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
          <Link
            href={editorUrl}
            title="Modifier dans l'éditeur"
            aria-label="Modifier"
            className="grid size-7.5 place-items-center rounded-lg bg-card/95 text-muted-foreground shadow-xs backdrop-blur-xs transition-colors hover:bg-card hover:text-rdv-green"
          >
            <Pencil className="size-3.5" aria-hidden />
          </Link>
          <Link
            href={editorUrl}
            title="Consulter"
            aria-label="Consulter"
            className="grid size-7.5 place-items-center rounded-lg bg-card/95 text-muted-foreground shadow-xs backdrop-blur-xs transition-colors hover:bg-card hover:text-rdv-green"
          >
            <Eye className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Body */}
      <div className="flex items-start justify-between gap-2 p-4">
        <h3 className="text-pretty text-sm font-bold leading-snug text-foreground group-hover:text-rdv-green transition-colors">
          {title}
        </h3>
        <span
          className={
            published
              ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rdv-green-soft px-2 py-0.5 text-[10px] font-bold text-rdv-green'
              : 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rdv-orange-soft px-2 py-0.5 text-[10px] font-bold text-rdv-orange'
          }
        >
          <span
            className={
              published
                ? 'size-1.5 rounded-full bg-rdv-green'
                : 'size-1.5 rounded-full bg-rdv-orange'
            }
            aria-hidden
          />
          {status}
        </span>
      </div>
    </article>
  )
}
