'use client'

import { useEffect, useState } from 'react'
import { Download, Share } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Sheet } from './chrome'

/* « Partager en story » : crée une vraie image 1080 × 1920 du verset du jour,
   la montre, puis ouvre le partage du téléphone (WhatsApp, Instagram…) ou l'enregistre. */

const WIDTH = 1080
const HEIGHT = 1920
const TEXT_WIDTH = 860
const VERSE_TOP = 500
const VERSE_BOTTOM = 1300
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

export async function createStoryImage(verse: { text: string; ref: string }): Promise<StoryImage> {
  const family = getComputedStyle(document.body).getPropertyValue('--font-inter').trim() || 'system-ui, sans-serif'
  const inter = (weight: number, size: number) => `${weight} ${size}px ${family}`
  await Promise.all([document.fonts.load(inter(800, 72)), document.fonts.load(inter(500, 40))]).catch(() => [])

  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas indisponible')

  const background = ctx.createLinearGradient(WIDTH, 0, 0, HEIGHT)
  background.addColorStop(0, '#3A82F4')
  background.addColorStop(0.45, '#2C6BE0')
  background.addColorStop(1, '#1E57BE')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  drawLeaves(ctx, 930, 240, 26, 0.08, 0.5)
  drawLeaves(ctx, 130, 1690, 30, 0.07, -0.4)

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#FFFFFF'

  // Logo, sous la zone masquée par les applications en haut des stories.
  ctx.font = inter(800, 76)
  const logoWidth = ctx.measureText('RDV').width
  const leafSize = 76
  const logoLeft = (WIDTH - logoWidth - 12 - leafSize) / 2
  ctx.fillText('RDV', logoLeft + logoWidth / 2, 330)
  drawLeaves(ctx, logoLeft + logoWidth + 12 + leafSize / 2, 303, leafSize / 24, 1)
  ctx.globalAlpha = 0.9
  ctx.font = inter(500, 40)
  ctx.fillText('The App', WIDTH / 2, 388)
  ctx.globalAlpha = 1

  // Verset : la taille s'adapte à sa longueur pour rester lisible et centré.
  let size = 104
  let lines: string[] = []
  for (const candidate of [104, 96, 88, 80, 72, 64, 56, 50, 44]) {
    size = candidate
    ctx.font = `italic ${size}px ${SERIF}`
    lines = wrapLines(ctx, verse.text, TEXT_WIDTH)
    if (lines.length * size * 1.3 <= VERSE_BOTTOM - VERSE_TOP - 150) break
  }
  ctx.font = `italic ${size}px ${SERIF}`
  // Équilibre les lignes pour éviter un mot presque seul sur la dernière.
  for (let width = TEXT_WIDTH - 20; width > TEXT_WIDTH * 0.5; width -= 20) {
    const narrower = wrapLines(ctx, verse.text, width)
    if (narrower.length > lines.length) break
    lines = narrower
  }
  const lineHeight = size * 1.3
  const blockHeight = lines.length * lineHeight + 150
  let y = VERSE_TOP + (VERSE_BOTTOM - VERSE_TOP - blockHeight) / 2 + size
  for (const line of lines) {
    ctx.fillText(line, WIDTH / 2, y)
    y += lineHeight
  }

  ctx.globalAlpha = 0.5
  ctx.fillRect(WIDTH / 2 - 36, y - lineHeight + 66, 72, 3)
  ctx.globalAlpha = 0.85
  ctx.font = inter(500, 44)
  ctx.fillText(verse.ref, WIDTH / 2, y - lineHeight + 144)
  ctx.globalAlpha = 1

  // Signature, au-dessus de la zone masquée en bas des stories.
  ctx.globalAlpha = 0.85
  ctx.font = inter(500, 38)
  ctx.fillText('Mon rendez-vous quotidien avec Dieu', WIDTH / 2, 1520)
  ctx.globalAlpha = 1

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92))
  if (!blob) throw new Error('image non créée')
  const slug = verse.ref.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return { url: URL.createObjectURL(blob), file: new File([blob], `rdv-the-app-${slug}.jpg`, { type: 'image/jpeg' }) }
}

export function StorySheet({
  image,
  dark,
  onClose,
  onToast,
}: {
  image: StoryImage
  dark: boolean
  onClose: () => void
  onToast: (message: string) => void
}) {
  const [canShare, setCanShare] = useState(false)

  useEffect(() => {
    setCanShare(Boolean(navigator.canShare?.({ files: [image.file] })))
  }, [image.file])

  function download() {
    const link = document.createElement('a')
    link.href = image.url
    link.download = image.file.name
    link.click()
    onToast('Image enregistrée sur ton appareil')
  }

  async function share() {
    try {
      await navigator.share({ files: [image.file] })
      onClose()
    } catch (error) {
      // Fermer le menu de partage n'est pas une erreur ; le reste bascule sur l'enregistrement.
      if ((error as Error).name !== 'AbortError') download()
    }
  }

  const primary = 'flex h-[50px] w-full items-center justify-center gap-[9px] rounded-full bg-[#0168FF] text-[15.5px] font-semibold text-white active:scale-[0.98]'

  return (
    <Sheet title="Ta story est prête" dark={dark} onClose={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.url}
        alt="Aperçu de la story avec le verset du jour"
        className="mx-auto h-[340px] w-auto rounded-[18px] shadow-[0_16px_34px_-16px_rgba(10,30,80,0.6)]"
      />
      {canShare ? (
        <>
          <button type="button" onClick={() => void share()} className={cn(primary, 'mt-[14px]')}>
            <Share className="size-[18px]" strokeWidth={2.3} /> Partager
          </button>
          <button
            type="button"
            onClick={download}
            className={cn('mt-[4px] flex h-[44px] w-full items-center justify-center gap-[8px] text-[14px] font-semibold', dark ? 'text-[#7DB0FF]' : 'text-[#0168FF]')}
          >
            <Download className="size-[16px]" strokeWidth={2.3} /> Enregistrer l’image
          </button>
        </>
      ) : (
        <>
          <button type="button" onClick={download} className={cn(primary, 'mt-[14px]')}>
            <Download className="size-[18px]" strokeWidth={2.3} /> Enregistrer l’image
          </button>
          <p className={cn('mt-[8px] text-center text-[12.5px] leading-[18px]', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>
            Tu pourras ensuite la publier en story.
          </p>
        </>
      )}
    </Sheet>
  )
}
