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

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      {/* Full-card link overlay to the editor */}
      <Link
        href="/editeur"
        aria-label={`Modifier la méditation « ${title} »`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rdv-green focus-visible:ring-offset-2"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <Image
          src={thumb || '/placeholder.svg'}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Date pill */}
        <span className="absolute left-3 top-3 rounded-full bg-rdv-green-soft/95 px-2.5 py-1 text-[11px] font-semibold text-rdv-green backdrop-blur-sm">
          {day} {month}
        </span>

        {/* Hover actions */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          {[
            { icon: Pencil, label: 'Modifier' },
            { icon: Eye, label: 'Prévisualiser' },
            { icon: Trash2, label: 'Supprimer', danger: true },
          ].map(({ icon: Icon, label, danger }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              className={
                danger
                  ? 'grid size-7 place-items-center rounded-lg bg-card/95 text-muted-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-card hover:text-destructive'
                  : 'grid size-7 place-items-center rounded-lg bg-card/95 text-muted-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-card hover:text-rdv-green'
              }
            >
              <Icon className="size-3.5" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex items-start justify-between gap-2 p-4">
        <h3 className="text-pretty text-sm font-semibold leading-snug text-foreground">
          {title}
        </h3>
        <span
          className={
            published
              ? 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rdv-green-soft px-2 py-0.5 text-[10px] font-medium text-rdv-green'
              : 'mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground'
          }
        >
          <span
            className={
              published
                ? 'size-1.5 rounded-full bg-rdv-green'
                : 'size-1.5 rounded-full bg-muted-foreground'
            }
            aria-hidden
          />
          {status}
        </span>
      </div>
    </article>
  )
}
