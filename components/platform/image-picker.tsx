'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { Check, ImagePlus, Loader2, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { IMAGE_LIBRARY, shortDate } from '@/lib/platform-store'

/* Image du jour : la bibliothèque de l'équipe et un bouton « Importer une image ».
   Chaque image importée rejoint la bibliothèque pour les jours suivants.
   Prototype : la bibliothèque est gardée dans ce navigateur. */

type Imported = { id: string; src: string; name: string; addedAt: number }

const KEY = 'rdv-plateforme-images-v1'
const EVENT = 'rdv-plateforme-images'

function readImported(): Imported[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Imported[]) : []
  } catch {
    return []
  }
}

function writeImported(list: Imported[]) {
  localStorage.setItem(KEY, JSON.stringify(list))
  window.dispatchEvent(new Event(EVENT))
}

function useImported() {
  const [list, setList] = useState<Imported[]>([])
  const refresh = useCallback(() => setList(readImported()), [])
  useEffect(() => {
    refresh()
    window.addEventListener(EVENT, refresh)
    return () => window.removeEventListener(EVENT, refresh)
  }, [refresh])
  return list
}

/* Réduit l'image à 1600 px de large au plus (JPEG) : nette sur les téléphones, légère à télécharger. */
function shrink(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      const scale = Math.min(1, 1600 / img.width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('illisible'))
    }
    img.src = url
  })
}

export function ImagePicker({ value, usage, onChange }: { value: string; usage: Map<string, string[]>; onChange: (src: string) => void }) {
  const imported = useImported()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const importFiles = async (files: FileList | null) => {
    setError(null)
    const list = [...(files ?? [])].filter((f) => f.type.startsWith('image/'))
    if (!list.length) return files?.length ? setError('Choisissez une image (JPG, PNG ou WebP).') : undefined
    setBusy(true)
    try {
      const added: Imported[] = []
      for (const file of list) {
        added.push({ id: `img-${Date.now()}-${added.length}`, src: await shrink(file), name: file.name, addedAt: Date.now() })
      }
      writeImported([...added.reverse(), ...readImported()])
      // La dernière image importée devient l'image du jour.
      onChange(added[0].src)
    } catch (e) {
      setError(
        (e as Error).name === 'QuotaExceededError'
          ? 'La bibliothèque de ce navigateur est pleine. Retirez quelques images importées puis réessayez.'
          : 'Cette image n’a pas pu être lue.',
      )
    } finally {
      setBusy(false)
    }
  }

  const remove = (item: Imported) => {
    writeImported(readImported().filter((i) => i.id !== item.id))
  }

  const tiles: { key: string; src: string; label: string; item?: Imported }[] = [
    ...imported.map((i) => ({ key: i.id, src: i.src, label: i.name, item: i })),
    ...IMAGE_LIBRARY.map((src) => ({ key: src, src, label: src.split('/').pop() ?? '' })),
  ]

  return (
    <div className="p-[14px]">
      <div role="radiogroup" aria-label="Image du jour" className="grid grid-cols-3 gap-[8px] sm:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        <label
          className={cn(
            'flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[14px] border-2 border-dashed border-[#0168FF]/40 bg-[var(--tint-blue)] px-[8px] text-center text-[12.5px] font-semibold text-[#0168FF] transition-colors hover:border-[#0168FF]',
            busy && 'pointer-events-none opacity-60',
          )}
        >
          {busy ? <Loader2 className="size-[20px] animate-spin" /> : <ImagePlus className="size-[20px]" />}
          Importer une image
          <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => void importFiles(e.target.files)} />
        </label>

        {tiles.map((t) => {
          const on = value === t.src
          const used = usage.get(t.src) ?? []
          return (
            <div key={t.key} className="group relative">
              <button
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={t.item ? `Image importée : ${t.label}` : t.label}
                onClick={() => onChange(t.src)}
                className={cn(
                  'relative block aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[var(--field)] outline-none transition-shadow focus-visible:ring-[3px] focus-visible:ring-[#0168FF]/40',
                  on && 'ring-[3px] ring-[#0168FF] ring-offset-2 ring-offset-[var(--surface)]',
                )}
              >
                <Image src={t.src} alt="" fill sizes="200px" className="object-cover" />
                {used.length > 0 && (
                  <span className="absolute bottom-[6px] left-[6px] rounded-full bg-black/55 px-[7px] py-[2px] text-[10.5px] font-semibold text-white" title={`Utilisée le ${used.map(shortDate).join(', ')}`}>
                    Déjà utilisée
                  </span>
                )}
                {on && (
                  <span className="absolute right-[6px] top-[6px] grid size-[20px] place-items-center rounded-full bg-[#0168FF] text-white shadow">
                    <Check className="size-[12px]" strokeWidth={3.2} />
                  </span>
                )}
              </button>
              {t.item && !on && (
                <button
                  type="button"
                  onClick={() => remove(t.item as Imported)}
                  aria-label={`Retirer « ${t.label} » de la bibliothèque`}
                  title="Retirer de la bibliothèque"
                  className="absolute right-[6px] top-[6px] grid size-[26px] place-items-center rounded-full bg-black/55 text-white opacity-0 transition-opacity hover:bg-[#E5484D] focus-visible:opacity-100 group-hover:opacity-100"
                >
                  <Trash2 className="size-[13px]" />
                </button>
              )}
            </div>
          )
        })}
      </div>
      {error && <p className="mt-[10px] text-[12.5px] text-[#C2410C]">{error}</p>}
    </div>
  )
}
