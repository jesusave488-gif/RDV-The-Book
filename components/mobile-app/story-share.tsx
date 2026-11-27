'use client'

import { useEffect, useRef, useState } from 'react'
import { Download, Share } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Sheet } from './chrome'

/* « Partager le verset » : crée une vraie image du verset du jour, aux couleurs de la carte de
   l'app (bleu nuit, verset en serif, trait turquoise, logo RDV), dans le format choisi :
   Story (vertical), Carré ou Paysage. Une seule image est fabriquée à la fois, au moment du choix :
   rien de lourd. Puis le partage du téléphone (WhatsApp, Instagram, Facebook…) ou l'enregistrement. */

export type ShareFormat = 'story' | 'square' | 'landscape'

export const SHARE_FORMATS: { id: ShareFormat; label: string; hint: string; w: number; h: number }[] = [
  { id: 'story', label: 'Story', hint: 'Statut WhatsApp, story Instagram', w: 1080, h: 1920 },
  { id: 'square', label: 'Carré', hint: 'Publication, message', w: 1080, h: 1080 },
  { id: 'landscape', label: 'Paysage', hint: 'Facebook, écran large', w: 1600, h: 900 },
]

const SERIF = 'Georgia, "Times New Roman", serif'

const LEAF_PATHS = [
  { d: 'M12 3.5c2.3 2.5 3.4 5.2 3.4 7.9S14.3 16.9 12 19c-2.3-2.1-3.4-4.9-3.4-7.6S9.7 6 12 3.5Z', opacity: 1 },
  { d: 'M2.8 9.2c3.2.1 5.8 1.4 7.6 3.6 1.2 1.6 1.7 3.7 1.4 5.9-2.6-.2-4.9-1.4-6.6-3.5-1.5-1.8-2.3-3.8-2.4-6Z', opacity: 0.85 },
  { d: 'M21.2 9.2c-3.2.1-5.8 1.4-7.6 3.6-1.2 1.6-1.7 3.7-1.4 5.9 2.6-.2 4.9-1.4 6.6-3.5 1.5-1.8 2.3-3.8 2.4-6Z', opacity: 0.85 },
]

function drawLeaves(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, alpha: number, rotation = 0) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.scale(scale, scale)
  ctx.translate(-12, -12)
  ctx.fillStyle = '#FFFFFF'
  for (const leaf of LEAF_PATHS) {
    ctx.globalAlpha = alpha * leaf.opacity
    ctx.fill(new Path2D(leaf.d))
  }
  ctx.restore()
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const candidate = line ? `${line} ${word}` : word
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }
  if (line) lines.push(line)
  return lines
}

export type StoryImage = { url: string; file: File }

export async function createStoryImage(verse: { text: string; ref: string }, format: ShareFormat = 'story'): Promise<StoryImage> {
  const { w: W, h: H } = SHARE_FORMATS.find((f) => f.id === format)!
  const family = getComputedStyle(document.body).getPropertyValue('--font-inter').trim() || 'system-ui, sans-serif'
  const inter = (weight: number, size: number) => `${weight} ${size}px ${family}`
  await Promise.all([document.fonts.load(inter(800, 60)), document.fonts.load(inter(700, 30))]).catch(() => [])
  // Logo officiel RDV en blanc ; s'il ne charge pas, on écrit « RDV » comme avant.
  const logo = await new Promise<HTMLImageElement | null>((resolve) => {
    const img = new window.Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = '/app/logo-rdv-blanc.png'
  })

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas indisponible')

  // Unité de mesure : 1 % du plus petit côté. Tout est proportionnel, quel que soit le format.
  const u = Math.min(W, H) / 100
  const margin = format === 'story' ? 9 * u : 8 * u

  // Fond bleu nuit, comme la carte de l'app, avec une lueur bleue en bas à gauche.
  const bg = ctx.createLinearGradient(W * 0.2, 0, W * 0.8, H)
  bg.addColorStop(0, '#0B2A5C')
  bg.addColorStop(0.78, '#001530')
  bg.addColorStop(1, '#001530')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  const glow = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, Math.max(W, H) * 0.55)
  glow.addColorStop(0, 'rgba(1,104,255,0.32)')
  glow.addColorStop(1, 'rgba(1,104,255,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)
  drawLeaves(ctx, W - 8 * u, 8 * u, (34 * u) / 24, 0.06, 0.4) // grandes feuilles en filigrane, en haut à droite

  // En-tête : « LE VERSET DU JOUR » à gauche, logo RDV à droite.
  // En story, on descend sous la zone masquée par les applications.
  const headerY = format === 'story' ? 15 * u : margin + 3 * u
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#FFFFFF'
  ctx.textAlign = 'left'
  ctx.globalAlpha = 0.6
  ctx.font = inter(700, 3.2 * u)
  ctx.fillText('LE VERSET DU JOUR', margin, headerY)
  ctx.globalAlpha = 1
  if (logo) {
    const lh = 4 * u
    const lw = (lh * logo.naturalWidth) / logo.naturalHeight
    ctx.drawImage(logo, W - margin - lw, headerY - lh * 0.88, lw, lh)
  } else {
    ctx.font = inter(800, 4.6 * u)
    const logoW = ctx.measureText('RDV').width
    const leaf = 4.4 * u
    ctx.fillText('RDV', W - margin - leaf - 1.2 * u - logoW, headerY)
    drawLeaves(ctx, W - margin - leaf / 2, headerY - leaf * 0.42, leaf / 24, 1)
  }

  // Pied : signature, au-dessus de la zone masquée en bas des stories.
  const footerY = format === 'story' ? H - 15 * u : H - margin
  ctx.globalAlpha = 0.7
  ctx.font = inter(500, 3.2 * u)
  ctx.fillText('Mon rendez-vous quotidien avec Dieu · RDV The App', margin, footerY)
  ctx.globalAlpha = 1

  // Verset : la plus grande taille qui tient dans la zone centrale, aligné à gauche comme dans l'app.
  const textW = W - margin * 2
  const top = headerY + 8 * u
  const bottom = footerY - 8 * u
  const refBlock = 9 * u
  let size = 12 * u
  let lines: string[] = []
  for (let s = 13 * u; s >= 4.5 * u; s -= 0.5 * u) {
    size = s
    ctx.font = `${s}px ${SERIF}`
    lines = wrapLines(ctx, verse.text, textW)
    if (lines.length * s * 1.28 + refBlock <= bottom - top) break
  }
  ctx.font = `${size}px ${SERIF}`
  // Équilibre les lignes pour éviter un mot presque seul sur la dernière.
  for (let width = textW - 10; width > textW * 0.55; width -= 10) {
    const narrower = wrapLines(ctx, verse.text, width)
    if (narrower.length > lines.length) break
    lines = narrower
  }
  const lineH = size * 1.28
  const blockH = lines.length * lineH + refBlock
  let y = top + (bottom - top - blockH) / 2 + size
  for (const line of lines) {
    ctx.fillText(line, margin, y)
    y += lineH
  }
  // Trait turquoise puis référence, comme sur la carte.
  const refY = y - lineH + size * 0.35 + 6 * u
  ctx.fillStyle = '#0AA7AB'
  ctx.fillRect(margin, refY - 1.4 * u, 5 * u, 0.6 * u)
  ctx.fillStyle = '#FFFFFF'
  ctx.globalAlpha = 0.85
  ctx.font = inter(600, 4 * u)
  ctx.fillText(verse.ref, margin + 7 * u, refY)
  ctx.globalAlpha = 1

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9))
  if (!blob) throw new Error('image non créée')
  const slug = verse.ref.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return { url: URL.createObjectURL(blob), file: new File([blob], `rdv-the-app-${slug}-${format}.jpg`, { type: 'image/jpeg' }) }
}

/* Petit pictogramme du format : un rectangle aux bonnes proportions. */
function FormatIcon({ format, active }: { format: ShareFormat; active: boolean }) {
  const size = { story: 'h-[18px] w-[11px]', square: 'size-[15px]', landscape: 'h-[11px] w-[19px]' }[format]
  return <span aria-hidden className={cn('rounded-[3px] border-2', size, active ? 'border-current' : 'border-current opacity-60')} />
}

export function StorySheet({
  verse,
  dark,
  onClose,
  onToast,
}: {
  verse: { text: string; ref: string }
  dark: boolean
  onClose: () => void
  onToast: (message: string) => void
}) {
  const [format, setFormat] = useState<ShareFormat>('story')
  const [images, setImages] = useState<Partial<Record<ShareFormat, StoryImage>>>({})
  const [canShare, setCanShare] = useState(false)
  const made = useRef<StoryImage[]>([])
  const image = images[format]

  // Fabrique l'image du format choisi, une seule fois.
  useEffect(() => {
    if (images[format]) return
    let alive = true
    createStoryImage(verse, format)
      .then((img) => {
        made.current.push(img)
        if (alive) setImages((all) => ({ ...all, [format]: img }))
      })
      .catch(() => onToast('L’image n’a pas pu être créée'))
    return () => {
      alive = false
    }
  }, [format, images, verse, onToast])

  // Libère les images en mémoire à la fermeture.
  useEffect(() => () => made.current.forEach((img) => URL.revokeObjectURL(img.url)), [])

  useEffect(() => {
    setCanShare(Boolean(image && navigator.canShare?.({ files: [image.file] })))
  }, [image])

  function download() {
    if (!image) return
    const link = document.createElement('a')
    link.href = image.url
    link.download = image.file.name
    link.click()
    onToast('Image enregistrée sur ton appareil')
  }

  async function share() {
    if (!image) return
    try {
      await navigator.share({ files: [image.file] })
      onClose()
    } catch (error) {
      // Fermer le menu de partage n'est pas une erreur ; le reste bascule sur l'enregistrement.
      if ((error as Error).name !== 'AbortError') download()
    }
  }

  const primary =
    'flex h-[50px] w-full items-center justify-center gap-[9px] rounded-full bg-[#0168FF] text-[15.5px] font-semibold text-white active:scale-[0.98] disabled:opacity-50'
  const current = SHARE_FORMATS.find((f) => f.id === format)!

  return (
    <Sheet title="Partager le verset" dark={dark} onClose={onClose}>
      {/* Choix du format */}
      <div role="radiogroup" aria-label="Format de l’image" className={cn('grid grid-cols-3 gap-[4px] rounded-[16px] p-[4px]', dark ? 'bg-[#1C2639]' : 'bg-[#EEF1F5]')}>
        {SHARE_FORMATS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={format === f.id}
            onClick={() => setFormat(f.id)}
            className={cn(
              'flex h-[44px] items-center justify-center gap-[8px] rounded-[12px] text-[14px] font-semibold transition-colors',
              format === f.id
                ? dark ? 'bg-[#121B2E] text-white' : 'bg-white text-[#001530] shadow-[0_1px_6px_-2px_rgba(15,30,60,0.25)]'
                : dark ? 'text-[#AAB4C8]' : 'text-[#5E6B88]',
            )}
          >
            <FormatIcon format={f.id} active={format === f.id} />
            {f.label}
          </button>
        ))}
      </div>
      <p className={cn('mt-[8px] text-center text-[12.5px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>{current.hint}</p>

      {/* Aperçu : la hauteur reste la même, quel que soit le format, pour que rien ne saute. */}
      <div className="mt-[10px] grid h-[300px] place-items-center">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.url}
            alt={`Aperçu de l’image au format ${current.label.toLowerCase()}`}
            className="max-h-[300px] max-w-full rounded-[16px] shadow-[0_16px_34px_-16px_rgba(10,30,80,0.6)]"
          />
        ) : (
          <span className={cn('text-[13px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>Préparation de l’image…</span>
        )}
      </div>

      {canShare ? (
        <>
          <button type="button" disabled={!image} onClick={() => void share()} className={cn(primary, 'mt-[14px]')}>
            <Share className="size-[18px]" strokeWidth={2.3} /> Partager
          </button>
          <button
            type="button"
            disabled={!image}
            onClick={download}
            className={cn('mt-[4px] flex h-[44px] w-full items-center justify-center gap-[8px] text-[14px] font-semibold', dark ? 'text-[#7DB0FF]' : 'text-[#0168FF]')}
          >
            <Download className="size-[16px]" strokeWidth={2.3} /> Enregistrer l’image
          </button>
        </>
      ) : (
        <button type="button" disabled={!image} onClick={download} className={cn(primary, 'mt-[14px]')}>
          <Download className="size-[18px]" strokeWidth={2.3} /> Enregistrer l’image
        </button>
      )}
    </Sheet>
  )
}
