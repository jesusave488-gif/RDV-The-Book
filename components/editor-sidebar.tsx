import Image from 'next/image'
import {
  Calendar,
  UploadCloud,
  Pencil,
  Save,
  Send,
  X,
  QrCode,
} from 'lucide-react'

function QrPlaceholder() {
  // Decorative QR-like pixel grid placeholder.
  const cells = [
    1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1,
    0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0,
    0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1,
    0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1,
  ]
  return (
    <div className="grid size-full grid-cols-10 gap-px p-1.5">
      {cells.slice(0, 100).map((c, i) => (
        <span
          key={i}
          className={c ? 'rounded-[1px] bg-foreground' : 'bg-transparent'}
          aria-hidden
        />
      ))}
    </div>
  )
}

export function EditorSidebar() {
  return (
    <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-20 lg:w-80 lg:shrink-0 lg:self-start">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(31,42,27,0.05)]">
        {/* Date de publication */}
        <div className="mb-5">
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Date de publication
          </label>
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:border-rdv-green/40"
          >
            <span className="flex items-center gap-2.5">
              <Calendar className="size-4 text-rdv-green" aria-hidden />
              31 août 2026
            </span>
            <span className="text-xs text-muted-foreground">Modifier</span>
          </button>
        </div>

        {/* Image à la une */}
        <div className="mb-5">
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Image à la une
          </label>
          <div className="group relative overflow-hidden rounded-xl border border-border">
            <Image
              src="/meditation-featured.png"
              alt="Aperçu de l'image à la une de la méditation"
              width={320}
              height={180}
              className="h-36 w-full object-cover"
            />
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-foreground/50 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-card px-2.5 py-1.5 text-[11px] font-medium text-foreground shadow-sm">
                <UploadCloud className="size-3.5 text-rdv-green" aria-hidden />
                Remplacer l&apos;image
              </span>
            </div>
          </div>
        </div>

        {/* Prévisualiser QR */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Prévisualiser
          </label>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
            <div className="size-16 shrink-0 rounded-lg border border-border bg-card">
              <QrPlaceholder />
            </div>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-foreground">
                <QrCode className="size-3.5 text-rdv-green" aria-hidden />
                Scanner pour voir
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                Ouvrez cette méditation dans l&apos;application mobile RDV.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(31,42,27,0.05)]">
        <button
          type="button"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-rdv-green text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rdv-green/90"
        >
          <Save className="size-4" aria-hidden />
          Enregistrer
        </button>
        <button
          type="button"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-rdv-green/40 bg-rdv-green-soft text-sm font-semibold text-rdv-green transition-colors hover:bg-rdv-green/15"
        >
          <Pencil className="size-4" aria-hidden />
          Enregistrer et fermer
        </button>
        <button
          type="button"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rdv-orange text-sm font-semibold text-white shadow-[0_4px_14px_rgba(232,99,26,0.35)] transition-colors hover:bg-rdv-orange/90"
        >
          <Send className="size-4" aria-hidden />
          Publier
        </button>
        <button
          type="button"
          className="inline-flex h-9 items-center justify-center gap-2 rounded-xl text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" aria-hidden />
          Fermer
        </button>
      </div>
    </aside>
  )
}
