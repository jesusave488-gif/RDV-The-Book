'use client'

import { useRef, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

/* Cadrage de la photo de profil : on déplace l'image du doigt et on zoome
   (pincement, molette ou curseur). Le cercle montre ce qui sera gardé. */

const CIRCLE = 300 // diamètre du cercle de cadrage (px)
const OUTPUT = 360 // côté de l'image enregistrée (px)
const MAX_ZOOM = 4

const clampValue = (value: number, max: number) => Math.min(max, Math.max(-max, value))

/* Au-delà du bord, l'image résiste au lieu de s'arrêter net. */
const rubberBand = (value: number, max: number) => {
  const size = Math.abs(value)
  return size <= max ? value : Math.sign(value) * (max + (size - max) * 0.3)
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new window.Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('image illisible'))
    image.src = src
  })
}

export function PhotoCropper({
  image,
  onCancel,
  onConfirm,
}: {
  image: HTMLImageElement
  onCancel: () => void
  onConfirm: (dataUrl: string) => void
}) {
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [settling, setSettling] = useState(false)
  const circle = useRef<HTMLDivElement>(null)
  const raw = useRef({ x: 0, y: 0 }) // position sans la résistance des bords
  const pointers = useRef(new Map<number, { x: number; y: number }>())

  const baseScale = Math.max(CIRCLE / image.naturalWidth, CIRCLE / image.naturalHeight)
  const limitsFor = (z: number) => ({
    x: (image.naturalWidth * baseScale * z - CIRCLE) / 2,
    y: (image.naturalHeight * baseScale * z - CIRCLE) / 2,
  })

  function moveTo(x: number, y: number, z: number) {
    const limits = limitsFor(z)
    raw.current = { x, y }
    setPosition({ x: rubberBand(x, limits.x), y: rubberBand(y, limits.y) })
  }

  /* Ramène l'image dans le cercle, pour qu'il n'y reste jamais de vide. */
  function settle(z: number) {
    const limits = limitsFor(z)
    const next = { x: clampValue(raw.current.x, limits.x), y: clampValue(raw.current.y, limits.y) }
    raw.current = next
    setPosition(next)
  }

  function changeZoom(next: number) {
    const z = Math.min(MAX_ZOOM, Math.max(1, next))
    setZoom(z)
    settle(z)
  }

  /* Sur ordinateur, le téléphone est réduit à l'écran : on ramène le geste à l'échelle de l'image. */
  const screenScale = () => (circle.current ? circle.current.getBoundingClientRect().width / CIRCLE : 1)

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    setSettling(false)
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(e.pointerId)
    if (!previous) return
    const current = { x: e.clientX, y: e.clientY }
    const k = screenScale()

    if (pointers.current.size === 1) {
      moveTo(raw.current.x + (current.x - previous.x) / k, raw.current.y + (current.y - previous.y) / k, zoom)
    } else if (pointers.current.size === 2) {
      const other = [...pointers.current.entries()].find(([id]) => id !== e.pointerId)![1]
      const before = Math.hypot(previous.x - other.x, previous.y - other.y)
      const after = Math.hypot(current.x - other.x, current.y - other.y)
      if (before > 0) changeZoom(zoom * (after / before))
    }
    pointers.current.set(e.pointerId, current)
  }

  function onPointerEnd(e: React.PointerEvent<HTMLDivElement>) {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size === 0) {
      setSettling(true)
      settle(zoom)
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]
    if (!step) return
    e.preventDefault()
    setSettling(true)
    raw.current = { x: raw.current.x + step[0], y: raw.current.y + step[1] }
    settle(zoom)
  }

  function confirm() {
    const scale = baseScale * zoom
    const side = CIRCLE / scale
    const centerX = image.naturalWidth / 2 - raw.current.x / scale
    const centerY = image.naturalHeight / 2 - raw.current.y / scale
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = OUTPUT
    canvas.getContext('2d')!.drawImage(image, centerX - side / 2, centerY - side / 2, side, side, 0, 0, OUTPUT, OUTPUT)
    onConfirm(canvas.toDataURL('image/jpeg', 0.85))
  }

  return (
    <div role="dialog" aria-label="Cadrer ma photo" className="absolute inset-0 z-[62] flex flex-col overflow-hidden bg-black text-white animate-in fade-in duration-200">
      <header className="relative z-10 flex items-center justify-between bg-black px-[8px] pb-[6px] pt-[calc(var(--status,47px)+5px)]">
        <button type="button" onClick={onCancel} className="h-[44px] px-[12px] text-[15px] font-medium active:opacity-70">
          Annuler
        </button>
        <h2 className="text-[16px] font-semibold">Cadrer ma photo</h2>
        <span aria-hidden className="w-[72px]" />
      </header>

      <div
        tabIndex={0}
        role="application"
        aria-label="Zone de cadrage. Utilise les flèches pour déplacer la photo."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onWheel={(e) => changeZoom(zoom * Math.exp(-e.deltaY * 0.002))}
        onKeyDown={onKeyDown}
        className="relative grid min-h-0 flex-1 cursor-grab touch-none select-none place-items-center outline-none active:cursor-grabbing"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt=""
          draggable={false}
          className={cn('pointer-events-none absolute left-1/2 top-1/2 max-w-none', settling && 'transition-transform duration-200 ease-out motion-reduce:transition-none')}
          style={{
            width: image.naturalWidth * baseScale * zoom,
            height: image.naturalHeight * baseScale * zoom,
            transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
          }}
        />
        <div
          ref={circle}
          aria-hidden
          className="pointer-events-none relative rounded-full ring-2 ring-white/90"
          style={{ width: CIRCLE, height: CIRCLE, boxShadow: '0 0 0 1000px rgba(0,0,0,0.62)' }}
        />
      </div>

      <div className="relative z-10 bg-black px-[20px] pb-[34px] pt-[12px]">
        <p className="text-center text-[13px] text-white/70">Glisse pour déplacer, pince ou utilise le curseur pour zoomer.</p>
        <div className="mt-[10px] flex items-center gap-[6px]">
          <button type="button" aria-label="Réduire" onClick={() => changeZoom(zoom - 0.25)} className="grid size-[44px] shrink-0 place-items-center rounded-full active:bg-white/10">
            <Minus className="size-[18px]" strokeWidth={2.4} />
          </button>
          <input
            type="range"
            aria-label="Zoom"
            min={1}
            max={MAX_ZOOM}
            step={0.01}
            value={zoom}
            onChange={(e) => changeZoom(Number(e.target.value))}
            className="h-[44px] min-w-0 flex-1 accent-[#0168FF]"
          />
          <button type="button" aria-label="Agrandir" onClick={() => changeZoom(zoom + 0.25)} className="grid size-[44px] shrink-0 place-items-center rounded-full active:bg-white/10">
            <Plus className="size-[18px]" strokeWidth={2.4} />
          </button>
        </div>
        <button
          type="button"
          onClick={confirm}
          className="mt-[10px] h-[50px] w-full rounded-full bg-[#0168FF] text-[16px] font-semibold text-white active:scale-[0.98]"
        >
          Utiliser cette photo
        </button>
      </div>
    </div>
  )
}
