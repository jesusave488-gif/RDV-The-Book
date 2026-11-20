'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowUp, Check, ExternalLink, Music, Pause, Play, Plus, Smartphone, Trash2, Type, UploadCloud, X } from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { LyricsEditor, lyricsStatus } from '@/components/lyrics-editor'
import { cn } from '@/lib/utils'
import {
  PAUSE_MAX,
  addCustomCantique,
  durationLabel,
  removeCustomCantique,
  savePauseSelection,
  useCantiques,
  type Cantique,
} from '@/lib/cantiques'

/* Plateforme · Cantiques de la pause : l'équipe choisit les 4 cantiques que les jeunes
   peuvent écouter pendant l'étape « Fais une pause », et en ajoute de nouveaux. */

const MAX_SIZE_MB = 20

export default function CantiquesPage() {
  const { library, selection, ready } = useCantiques()
  const [previewId, setPreviewId] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [lyricsId, setLyricsId] = useState<string | null>(null)
  const lyricsFor = library.find((c) => c.id === lyricsId) ?? null

  const selected = selection.map((id) => library.find((c) => c.id === id)).filter((c): c is Cantique => Boolean(c))
  const full = selected.length >= PAUSE_MAX

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(id)
  }, [toast])

  useEffect(
    () => () => {
      audioRef.current?.pause()
    },
    [],
  )

  const preview = (c: Cantique) => {
    const current = audioRef.current
    if (previewId === c.id && current) {
      current.pause()
      audioRef.current = null
      setPreviewId(null)
      return
    }
    current?.pause()
    const audio = new Audio(c.src)
    audio.onended = () => setPreviewId(null)
    audio.onerror = () => {
      setPreviewId(null)
      setToast(`« ${c.title} » n’a pas pu être lu.`)
    }
    audioRef.current = audio
    setPreviewId(c.id)
    void audio.play().catch(() => setPreviewId(null))
  }

  const ids = selected.map((c) => c.id)
  const move = (index: number, delta: number) => {
    const next = [...ids]
    const [item] = next.splice(index, 1)
    next.splice(index + delta, 0, item)
    savePauseSelection(next)
  }
  const removeFromPause = (c: Cantique) => {
    savePauseSelection(ids.filter((id) => id !== c.id))
    setToast(`« ${c.title} » est retiré de la pause.`)
  }
  const addToPause = (c: Cantique) => {
    if (full) return
    savePauseSelection([...ids, c.id])
    setToast(`« ${c.title} » est ajouté à la pause.`)
  }
  const deleteCustom = async (c: Cantique) => {
    if (!window.confirm(`Supprimer « ${c.title} » de la bibliothèque ?`)) return
    if (previewId === c.id) {
      audioRef.current?.pause()
      setPreviewId(null)
    }
    await removeCustomCantique(c.id)
    setToast(`« ${c.title} » est supprimé.`)
  }

  return (
    <div className="landing flex min-h-dvh flex-col bg-[#FBFBFD] text-[var(--ink)] lg:flex-row">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass-nav sticky top-0 z-30 px-5 py-3">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="headline text-[22px] tracking-tight sm:text-[24px]">Cantiques de la pause</h1>
              <p className="text-[12px] text-[var(--ink-3)]">
                Les jeunes en choisissent un pendant l’étape « Fais une pause ».
              </p>
            </div>
            <Link
              href="/application"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-white px-4 py-2 text-[13px] font-semibold text-[var(--ink)] shadow-2xs hover:bg-[var(--paper)]"
            >
              <Smartphone className="size-4" />
              Voir dans l’app
              <ExternalLink className="size-3.5 text-[var(--ink-3)]" />
            </Link>
          </div>
        </header>

        <main className="mx-auto grid w-full max-w-[1200px] flex-1 gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Sélection affichée dans l'app */}
          <section aria-labelledby="pause-title" className="min-w-0">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="pause-title" className="text-[17px] font-semibold">
                Dans l’app
              </h2>
              <span className="text-[12px] font-medium text-[var(--ink-3)]">
                {selected.length} / {PAUSE_MAX} cantiques
              </span>
            </div>
            <p className="mt-1 text-[13px] text-[var(--ink-3)]">
              Ils apparaissent dans cet ordre, sous la prière du jour. Pendant le chant, les paroles défilent à l’écran.
            </p>

            <ol className="mt-4 space-y-2.5">
              {Array.from({ length: PAUSE_MAX }, (_, i) => {
                const c = selected[i]
                if (!c) {
                  return (
                    <li
                      key={`libre-${i}`}
                      className="flex h-[68px] items-center gap-3 rounded-2xl border border-dashed border-[var(--hairline)] px-4 text-[13px] text-[var(--ink-3)]"
                    >
                      <span className="grid size-7 place-items-center rounded-full bg-[var(--paper)] text-[12px] font-semibold">{i + 1}</span>
                      Emplacement libre : ajoutez un cantique depuis la bibliothèque.
                    </li>
                  )
                }
                return (
                  <li key={c.id} className="flex h-[68px] items-center gap-3 rounded-2xl border border-[var(--hairline)] bg-white px-3 shadow-2xs">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#EAF2FF] text-[12px] font-semibold text-[#0168FF]">
                      {i + 1}
                    </span>
                    <PlayButton playing={previewId === c.id} title={c.title} onClick={() => preview(c)} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold">{c.title}</p>
                      <p className="truncate text-[12px] text-[var(--ink-3)]">
                        {durationLabel(c.duration)} · {c.subtitle}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center">
                      <IconButton label={`Monter « ${c.title} »`} disabled={i === 0} onClick={() => move(i, -1)}>
                        <ArrowUp className="size-4" />
                      </IconButton>
                      <IconButton label={`Descendre « ${c.title} »`} disabled={i === selected.length - 1} onClick={() => move(i, 1)}>
                        <ArrowDown className="size-4" />
                      </IconButton>
                      <IconButton label={`Retirer « ${c.title} » de la pause`} onClick={() => removeFromPause(c)}>
                        <X className="size-4" />
                      </IconButton>
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="mt-5 rounded-2xl border border-[#FAEBC1] bg-[#FDF8EC] p-4 text-[12.5px] leading-[18px] text-[#6B5A2E]">
              <p className="font-semibold text-[#4D3F17]">Droits de diffusion</p>
              <p className="mt-1">
                N’ajoutez que des enregistrements que la Ligue possède ou qu’elle a le droit de diffuser. Les 4 chants fournis servent à
                la démonstration : l’accord de leurs interprètes est à obtenir avant la publication de l’app. Il en va de même pour les
                paroles des chants récents.
              </p>
            </div>
          </section>

          {/* Bibliothèque et ajout */}
          <section aria-labelledby="biblio-title" className="min-w-0">
            <h2 id="biblio-title" className="text-[17px] font-semibold">
              Bibliothèque
            </h2>
            <p className="mt-1 text-[13px] text-[var(--ink-3)]">Écoutez un cantique avant de l’ajouter à la pause.</p>

            <ul className="mt-4 divide-y divide-[var(--hairline)] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-white">
              {library.map((c) => {
                const inPause = ids.includes(c.id)
                return (
                  <li key={c.id} className="flex items-start gap-3 px-4 py-3.5">
                    <PlayButton playing={previewId === c.id} title={c.title} onClick={() => preview(c)} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-semibold">{c.title}</p>
                      <p className="text-[12px] text-[var(--ink-3)]">
                        {durationLabel(c.duration)} · {c.subtitle}
                      </p>
                      {c.credit && <p className="mt-1 text-[11px] leading-[15px] text-[var(--ink-3)]">{c.credit.text}</p>}
                      <button
                        type="button"
                        onClick={() => setLyricsId(c.id)}
                        className="mt-2 inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--hairline)] px-2.5 text-[12px] font-semibold text-[var(--ink-2)] hover:bg-[var(--paper)]"
                      >
                        <Type className="size-3.5" />
                        Paroles
                        <span className={cn('font-medium', lyricsStatus(c).tone)}>· {lyricsStatus(c).label}</span>
                      </button>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {inPause ? (
                        <span className="inline-flex h-8 items-center gap-1 rounded-full bg-[#E8F7EF] px-3 text-[12px] font-semibold text-[#047857]">
                          <Check className="size-3.5" strokeWidth={2.6} />
                          Dans la pause
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToPause(c)}
                          disabled={full}
                          title={full ? `La pause a déjà ${PAUSE_MAX} cantiques : retirez-en un d’abord.` : undefined}
                          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#0168FF] px-3 text-[12px] font-semibold text-white hover:bg-[#005CE6] disabled:cursor-not-allowed disabled:bg-[#C9D6EA]"
                        >
                          <Plus className="size-3.5" strokeWidth={2.6} />
                          Ajouter
                        </button>
                      )}
                      {c.custom && (
                        <IconButton label={`Supprimer « ${c.title} »`} onClick={() => void deleteCustom(c)}>
                          <Trash2 className="size-4" />
                        </IconButton>
                      )}
                    </div>
                  </li>
                )
              })}
              {!ready && <li className="px-4 py-3.5 text-[13px] text-[var(--ink-3)]">Chargement…</li>}
            </ul>
            {full && (
              <p className="mt-2 text-[12px] text-[var(--ink-3)]">
                La pause a déjà {PAUSE_MAX} cantiques. Retirez-en un pour en ajouter un autre.
              </p>
            )}

            <AddCantiqueForm
              onAdded={(id, title) => {
                if (!full) savePauseSelection([...ids, id])
                setToast(full ? `« ${title} » est dans la bibliothèque.` : `« ${title} » est ajouté et visible dans l’app.`)
              }}
            />
          </section>
        </main>
      </div>

      {lyricsFor && (
        <LyricsEditor
          cantique={lyricsFor}
          onClose={() => setLyricsId(null)}
          onSaved={(message) => {
            setLyricsId(null)
            setToast(message)
          }}
          onBeforePlay={() => {
            audioRef.current?.pause()
            audioRef.current = null
            setPreviewId(null)
          }}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0B1630] px-5 py-3 text-[13px] font-medium text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  )
}

function AddCantiqueForm({ onAdded }: { onAdded: (id: string, title: string) => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [rights, setRights] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const pick = (f: File | null) => {
    setError(null)
    if (!f) return setFile(null)
    if (!f.type.startsWith('audio/')) return setError('Choisissez un fichier audio (MP3 ou M4A).')
    if (f.size > MAX_SIZE_MB * 1024 * 1024) return setError(`Le fichier dépasse ${MAX_SIZE_MB} Mo.`)
    setFile(f)
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !title.trim() || !rights) return
    setBusy(true)
    setError(null)
    try {
      const id = await addCustomCantique(file, title.trim(), subtitle.trim() || 'Ajouté par l’équipe')
      onAdded(id, title.trim())
      setFile(null)
      setTitle('')
      setSubtitle('')
      setRights(false)
      if (inputRef.current) inputRef.current.value = ''
    } catch {
      setError('Ce fichier n’a pas pu être lu. Essayez un MP3.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 rounded-2xl border border-[var(--hairline)] bg-white p-5">
      <h3 className="text-[15px] font-semibold">Ajouter un cantique</h3>

      <label
        className={cn(
          'mt-3 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-4 py-4 text-[13px]',
          file ? 'border-[#9CC0FF] bg-[#EEF4FF]' : 'border-[var(--hairline)] hover:bg-[var(--paper)]',
        )}
      >
        {file ? <Music className="size-5 text-[#0168FF]" /> : <UploadCloud className="size-5 text-[var(--ink-3)]" />}
        <span className="min-w-0 flex-1 truncate">
          {file ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(1)} Mo` : `Choisir un fichier MP3 ou M4A (${MAX_SIZE_MB} Mo maximum)`}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept="audio/*,.mp3,.m4a"
          className="sr-only"
          onChange={(e) => pick(e.target.files?.[0] ?? null)}
        />
      </label>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-[12px] font-medium text-[var(--ink-2)]">
          Titre affiché aux jeunes
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Ex. : Quel ami fidèle et tendre"
            className="mt-1 h-10 w-full rounded-lg border border-[var(--hairline)] px-3 text-[14px] font-normal text-[var(--ink)] outline-none focus:border-[#0168FF]"
          />
        </label>
        <label className="text-[12px] font-medium text-[var(--ink-2)]">
          Interprète ou recueil
          <input
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Ex. : Chorale de la Ligue du Bénin"
            className="mt-1 h-10 w-full rounded-lg border border-[var(--hairline)] px-3 text-[14px] font-normal text-[var(--ink)] outline-none focus:border-[#0168FF]"
          />
        </label>
      </div>

      <label className="mt-3 flex items-start gap-2 text-[12.5px] leading-[18px] text-[var(--ink-2)]">
        <input type="checkbox" checked={rights} onChange={(e) => setRights(e.target.checked)} className="mt-0.5 size-4 accent-[#0168FF]" />
        Je confirme que la Ligue a le droit de diffuser cet enregistrement.
      </label>

      {error && <p className="mt-3 text-[12.5px] font-medium text-[#C2410C]">{error}</p>}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[360px] text-[11.5px] leading-[16px] text-[var(--ink-3)]">
          Prototype : le fichier reste dans ce navigateur. Sur la vraie plateforme, il sera envoyé au serveur et compressé, autour de
          2 à 3 Mo par chant.
        </p>
        <button
          type="submit"
          disabled={!file || !title.trim() || !rights || busy}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0168FF] px-5 text-[13px] font-semibold text-white hover:bg-[#005CE6] disabled:cursor-not-allowed disabled:bg-[#C9D6EA]"
        >
          <Plus className="size-4" strokeWidth={2.4} />
          {busy ? 'Ajout…' : 'Ajouter le cantique'}
        </button>
      </div>
    </form>
  )
}

function PlayButton({ playing, title, onClick }: { playing: boolean; title: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${playing ? 'Arrêter' : 'Écouter'} « ${title} »`}
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-full transition-colors',
        playing ? 'bg-[#0168FF] text-white' : 'bg-[#EAF2FF] text-[#0168FF] hover:bg-[#DCE9FF]',
      )}
    >
      {playing ? <Pause className="size-4" fill="currentColor" strokeWidth={0} /> : <Play className="ml-0.5 size-4" fill="currentColor" strokeWidth={0} />}
    </button>
  )
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--paper)] disabled:opacity-30 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  )
}
