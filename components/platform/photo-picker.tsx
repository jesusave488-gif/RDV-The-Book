'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AlertTriangle, Check, ImagePlus, Loader2, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { IMAGE_LIBRARY, shortDate, type ImageCredit } from '@/lib/platform-store'
import type { Photo } from '@/app/api/photos/route'

/* Choix de la photo du jour : recherche sur Unsplash et Pexels (photos de qualité, toujours
   nouvelles), bibliothèque de l'équipe, ou import. Une photo déjà utilisée est signalée. */

type Tab = 'unsplash' | 'pexels' | 'library'

const IDEAS: { label: string; q: string }[] = [
  { label: 'Lever de soleil', q: 'sunrise landscape' },
  { label: 'Jeunes africains', q: 'african young people' },
  { label: 'Nature paisible', q: 'peaceful nature' },
  { label: 'Bible ouverte', q: 'open bible' },
  { label: 'Prière', q: 'prayer' },
  { label: 'Chemin', q: 'path' },
  { label: 'Lumière', q: 'light rays' },
  { label: 'Eau calme', q: 'calm water' },
]

export function PhotoPicker({
  value,
  credit,
  usage,
  onChange,
}: {
  value: string
  credit?: ImageCredit
  /* photo → jours où elle a déjà servi (hors le jour en cours) */
  usage: Map<string, string[]>
  onChange: (src: string, credit?: ImageCredit) => void
}) {
  const [tab, setTab] = useState<Tab>('unsplash')
  const [query, setQuery] = useState(IDEAS[0].q)
  const [input, setInput] = useState('')
  const [page, setPage] = useState(1)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [total, setTotal] = useState(0)
  const [state, setState] = useState<'idle' | 'loading' | 'off' | 'error'>('idle')
  const [importError, setImportError] = useState<string | null>(null)
  const request = useRef(0)

  const load = useCallback(async (source: Tab, q: string, p: number) => {
    if (source === 'library') return
    const ticket = ++request.current
    setState('loading')
    try {
      const res = await fetch(`/api/photos?source=${source}&q=${encodeURIComponent(q)}&page=${p}`)
      const data = (await res.json()) as { configured: boolean; photos: Photo[]; total: number; error?: string }
      if (ticket !== request.current) return
      if (!data.configured) {
        setPhotos([])
        setState('off')
        return
      }
      if (data.error) throw new Error(data.error)
      setPhotos((prev) => (p === 1 ? data.photos : [...prev, ...data.photos]))
      setTotal(data.total)
      setState('idle')
    } catch {
      if (ticket === request.current) setState('error')
    }
  }, [])

  useEffect(() => {
    setPage(1)
    void load(tab, query, 1)
  }, [tab, query, load])

  const pick = (p: Photo) => {
    onChange(p.full, { author: p.author, authorUrl: p.authorUrl, source: p.source, pageUrl: p.pageUrl })
    if (p.downloadLocation) {
      void fetch('/api/photos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ downloadLocation: p.downloadLocation }) }).catch(() => undefined)
    }
  }

  // L'image importée est réduite à 1200 px de large pour rester légère sur les téléphones.
  const importFile = (file: File | undefined) => {
    setImportError(null)
    if (!file) return
    if (!file.type.startsWith('image/')) return setImportError('Choisissez une image (JPG ou PNG).')
    const url = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      const scale = Math.min(1, 1200 / img.width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      onChange(canvas.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      setImportError('Cette image n’a pas pu être lue.')
    }
    img.src = url
  }

  const usedHere = usage.get(value) ?? []
  const library = [...(value && !IMAGE_LIBRARY.includes(value) && !credit ? [value] : []), ...IMAGE_LIBRARY]

  return (
    <div className="p-[14px]">
      {/* Photo choisie : petite vignette, avec le crédit et l'alerte à côté */}
      <div className="flex flex-wrap items-start gap-[14px]">
        <div className="relative aspect-[4/3] w-[180px] shrink-0 overflow-hidden rounded-[16px] bg-[var(--field)]">
          {value ? (
            <Image src={value} alt="" fill sizes="180px" className="object-cover" />
          ) : (
            <span className="absolute inset-0 grid place-items-center px-[12px] text-center text-[12px] text-[var(--ink-3)]">Aucune photo</span>
          )}
        </div>
        <div className="min-w-[220px] flex-1">
          <p className="text-[14px] font-semibold">{value ? 'Photo du jour' : 'Choisissez la photo du jour'}</p>
          {credit ? (
            <p className="mt-[2px] text-[12.5px] text-[var(--ink-2)]">
              Photo de{' '}
              <a href={credit.authorUrl} target="_blank" rel="noreferrer" className="font-semibold text-[var(--ink)] hover:underline">
                {credit.author}
              </a>{' '}
              sur{' '}
              <a href={credit.pageUrl} target="_blank" rel="noreferrer" className="font-semibold text-[#0168FF] hover:underline">
                {credit.source}
              </a>
            </p>
          ) : (
            <p className="mt-[2px] text-[12.5px] text-[var(--ink-2)]">
              {value ? 'Photo de la bibliothèque de l’équipe.' : 'Cherchez sur Unsplash ou Pexels, ou prenez-en une dans la bibliothèque.'}
            </p>
          )}
          {usedHere.length > 0 && (
            <p className="mt-[8px] flex items-start gap-[7px] rounded-[12px] bg-[var(--tint-orange)] px-[11px] py-[8px] text-[12.5px] leading-[17px] text-[var(--orange-text)]">
              <AlertTriangle className="mt-[1px] size-[14px] shrink-0" />
              <span>
                Déjà utilisée le {usedHere.slice(0, 3).map(shortDate).join(', ')}
                {usedHere.length > 3 ? ` et ${usedHere.length - 3} autre${usedHere.length > 4 ? 's' : ''} fois` : ''}. Choisissez-en plutôt une nouvelle.
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Sources */}
      <div role="tablist" aria-label="Source des photos" className="mt-[14px] inline-flex rounded-full bg-[var(--field)] p-[3px]">
        {(
          [
            ['unsplash', 'Unsplash'],
            ['pexels', 'Pexels'],
            ['library', 'Bibliothèque'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn('h-[32px] rounded-full px-[14px] text-[13px] font-semibold transition-colors', tab === id ? 'bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]')}
          >
            {label}
          </button>
        ))}
      </div>

      {tab !== 'library' ? (
        <>
          <form
            className="mt-[12px] flex gap-[8px]"
            onSubmit={(e) => {
              e.preventDefault()
              if (input.trim()) setQuery(input.trim())
            }}
          >
            <span className="relative flex-1">
              <Search className="pointer-events-none absolute left-[13px] top-1/2 size-[16px] -translate-y-1/2 text-[var(--ink-3)]" />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Chercher une photo (en anglais, ex. : sunrise, prayer…)"
                aria-label="Chercher une photo"
                className="h-[40px] w-full rounded-full bg-[var(--field)] pl-[38px] pr-[14px] text-[13.5px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)] focus:ring-[3px] focus:ring-[#0168FF]/20"
              />
            </span>
            <button type="submit" className="h-[40px] rounded-full bg-[#0168FF] px-[16px] text-[13px] font-semibold text-white hover:bg-[#005CE6]">
              Chercher
            </button>
          </form>
          <div className="mt-[10px] flex flex-wrap gap-[6px]">
            {IDEAS.map((idea) => (
              <button
                key={idea.q}
                type="button"
                onClick={() => {
                  setInput('')
                  setQuery(idea.q)
                }}
                className={cn(
                  'h-[28px] rounded-full px-[11px] text-[12px] font-semibold transition-colors',
                  query === idea.q ? 'bg-[#0168FF] text-white' : 'bg-[var(--tint-blue)] text-[var(--blue-text)] hover:opacity-80',
                )}
              >
                {idea.label}
              </button>
            ))}
          </div>

          {state === 'off' ? (
            <div className="mt-[14px] rounded-[16px] bg-[var(--tint-blue)] p-[14px] text-[13px] leading-[19px] text-[var(--ink)]">
              <p className="font-semibold">{tab === 'unsplash' ? 'Unsplash' : 'Pexels'} n’est pas encore connecté.</p>
              <p className="mt-[4px] text-[var(--ink-2)]">
                Il suffit d’une clé gratuite, à ajouter une fois dans le fichier <code className="rounded bg-[var(--surface)] px-[4px]">.env.local</code> de la
                plateforme :
              </p>
              <code className="mt-[8px] block rounded-[10px] bg-[var(--surface)] px-[10px] py-[8px] text-[12px]">
                {tab === 'unsplash' ? 'UNSPLASH_ACCESS_KEY=votre_clé' : 'PEXELS_API_KEY=votre_clé'}
              </code>
              <p className="mt-[8px] text-[var(--ink-2)]">
                En attendant, utilisez l’onglet{' '}
                <button type="button" onClick={() => setTab('library')} className="font-semibold text-[#0168FF] hover:underline">
                  Bibliothèque
                </button>
                .
              </p>
            </div>
          ) : state === 'error' ? (
            <p className="mt-[14px] rounded-[14px] bg-[var(--tint-orange)] px-[12px] py-[10px] text-[13px] text-[var(--orange-text)]">
              La recherche n’a pas abouti. Vérifiez la connexion internet ou la clé, puis réessayez.
            </p>
          ) : (
            <>
              <PhotoGrid
                items={photos.map((p) => ({ key: p.id, thumb: p.thumb, full: p.full, label: `${p.alt || 'Photo'} · ${p.author}`, author: p.author, color: p.color, onPick: () => pick(p) }))}
                value={value}
                usage={usage}
              />
              {state === 'loading' && (
                <p className="mt-[12px] flex items-center justify-center gap-[8px] text-[13px] text-[var(--ink-2)]">
                  <Loader2 className="size-[16px] animate-spin" /> Recherche…
                </p>
              )}
              {state === 'idle' && photos.length === 0 && <p className="mt-[12px] text-center text-[13px] text-[var(--ink-2)]">Aucune photo pour cette recherche.</p>}
              {state === 'idle' && photos.length > 0 && photos.length < total && (
                <div className="mt-[12px] flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      const next = page + 1
                      setPage(next)
                      void load(tab, query, next)
                    }}
                    className="h-[36px] rounded-full bg-[var(--field)] px-[16px] text-[13px] font-semibold hover:bg-[var(--tint-blue)]"
                  >
                    Plus de photos
                  </button>
                </div>
              )}
              <p className="mt-[10px] text-[11.5px] text-[var(--ink-3)]">
                Photos libres de {tab === 'unsplash' ? 'Unsplash' : 'Pexels'}. Le nom du photographe est gardé avec la photo.
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <PhotoGrid
            items={library.map((src) => ({ key: src.slice(0, 80), thumb: src, full: src, label: src.startsWith('data:') ? 'Image importée' : src.split('/').pop() ?? '', onPick: () => onChange(src) }))}
            value={value}
            usage={usage}
            extra={
              <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-[4px] rounded-[14px] border border-dashed border-[var(--ink-3)]/50 text-[12px] font-semibold text-[#0168FF] hover:bg-[var(--tint-blue)]">
                <ImagePlus className="size-[18px]" />
                Importer
                <input type="file" accept="image/*" className="sr-only" onChange={(e) => importFile(e.target.files?.[0])} />
              </label>
            }
          />
          {importError && <p className="mt-[8px] text-[12.5px] text-[#C2410C]">{importError}</p>}
        </>
      )}
    </div>
  )
}

function PhotoGrid({
  items,
  value,
  usage,
  extra,
}: {
  items: { key: string; thumb: string; full: string; label: string; author?: string; color?: string | null; onPick: () => void }[]
  value: string
  usage: Map<string, string[]>
  extra?: React.ReactNode
}) {
  return (
    <div role="radiogroup" aria-label="Photos" className="mt-[12px] grid grid-cols-3 gap-[8px] sm:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      {items.map((it) => {
        const on = value === it.full
        const used = usage.get(it.full) ?? []
        return (
          <button
            key={it.key}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={it.label}
            onClick={it.onPick}
            className={cn(
              'group relative aspect-[4/3] overflow-hidden rounded-[14px] outline-none transition-shadow focus-visible:ring-[3px] focus-visible:ring-[#0168FF]/40',
              on ? 'ring-[3px] ring-[#0168FF] ring-offset-2 ring-offset-[var(--surface)]' : '',
            )}
            style={{ background: it.color ?? 'var(--field)' }}
          >
            <Image src={it.thumb} alt="" fill sizes="240px" className={cn('object-cover transition-transform duration-300 group-hover:scale-[1.03]', used.length > 0 && !on && 'opacity-60')} />
            {used.length > 0 && (
              <span className="absolute left-[6px] top-[6px] rounded-full bg-[#FF9F0A] px-[7px] py-[2px] text-[10.5px] font-bold text-white" title={`Utilisée le ${used.map(shortDate).join(', ')}`}>
                Déjà utilisée
              </span>
            )}
            {on && (
              <span className="absolute right-[6px] top-[6px] grid size-[20px] place-items-center rounded-full bg-[#0168FF] text-white shadow">
                <Check className="size-[12px]" strokeWidth={3.2} />
              </span>
            )}
            {it.author && (
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 to-transparent px-[8px] pb-[6px] pt-[16px] text-left text-[11px] font-medium text-white transition-transform group-hover:translate-y-0">
                {it.author}
              </span>
            )}
          </button>
        )
      })}
      {extra}
    </div>
  )
}
