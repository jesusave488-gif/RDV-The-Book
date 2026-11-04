'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { COUNTRIES, daysLabel, type CountryId } from '@/lib/mobile-app-data'
import { useCapture } from './capture'
import { Flag } from './flags'

/* Pastilles vivantes de l'accueil : le globe tourne, les messages défilent en boucle,
   le compteur avance et un anneau autour de la flamme montre le prochain objectif.
   Les chiffres sont simulés tant qu'il n'y a pas de serveur. */

const SLIDE_MS = 3200
const TICK_MS = 2400
const START_COUNT = 14850
const MILESTONES = [7, 14, 30, 60, 100, 365]

const groupThousands = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ')

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

/* Fait tourner une liste en boucle : l'élément sortant monte, le suivant arrive par le bas. */
function useLoop(length: number, paused: boolean, delay = SLIDE_MS) {
  const [state, setState] = useState({ current: 0, previous: null as number | null })
  useEffect(() => {
    if (paused || length < 2) return
    const id = setInterval(() => setState((s) => ({ current: (s.current + 1) % length, previous: s.current })), delay)
    return () => clearInterval(id)
  }, [length, paused, delay])
  return state
}

function Carousel({
  loop,
  render,
  className,
}: {
  loop: { current: number; previous: number | null }
  render: (index: number) => React.ReactNode
  className?: string
}) {
  return (
    <span className={cn('relative block h-[14px] min-w-0 flex-1 overflow-hidden', className)} aria-live="off">
      {loop.previous !== null && (
        <span
          key={`out-${loop.previous}-${loop.current}`}
          aria-hidden
          className="rdv-slide-out absolute inset-0 flex items-center gap-[4px] whitespace-nowrap"
        >
          {render(loop.previous)}
        </span>
      )}
      <span key={`in-${loop.current}`} className={cn('absolute inset-0 flex items-center gap-[4px] whitespace-nowrap', loop.previous !== null && 'rdv-slide-in')}>
        {render(loop.current)}
      </span>
    </span>
  )
}

/* Globe : les continents défilent derrière un disque ombré. */
function SpinningGlobe() {
  const land = (
    <>
      <path d="M2 5.5c2-1.5 4.5-1.5 5.5.2 .6 1.2-.6 2.2-1.4 3-.6.7-.3 1.8-1 2.3-1.2.8-2.6-.8-3-2.2-.3-1.2-.9-2.4-.1-3.3Z" />
      <path d="M6 12.2c1 .1 1.8 1 1.6 2.1-.2 1-.9 2.5-1.5 2.4-.6-.2-.9-1.6-1-2.6-.1-.9.2-1.9.9-1.9Z" />
      <path d="M10.5 6.2c1.6-1 4.2-1 5.5.2.7.6 1 1.6 1.7 1.9.5.3.3 1.2-.2 1.6-.6.5-1 1.2-1.2 2-.3 1.3-.6 2.7-1.6 3.4-.7.5-1.3-.2-1.5-1-.2-1-.7-1.9-1.2-2.8-.5-.8-1.5-.8-2-1.6-.6-1.2-.6-3 .5-3.7Z" />
      <path d="M12 3.2c.9-.5 2-.5 2.4.1.3.6-.5 1.3-1.3 1.3-.8.1-1.8-.9-1.1-1.4Z" />
    </>
  )
  return (
    <svg viewBox="0 0 18 18" className="size-[18px] shrink-0" aria-hidden>
      <defs>
        <clipPath id="rdv-globe-clip">
          <circle cx="9" cy="9" r="9" />
        </clipPath>
        <radialGradient id="rdv-globe-shade" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#001A4D" stopOpacity="0.45" />
        </radialGradient>
      </defs>
      <g clipPath="url(#rdv-globe-clip)">
        <rect width="18" height="18" fill="#2F86EE" />
        <g className="rdv-globe-land" fill="#62D68F">
          {land}
          <g transform="translate(18 0)">{land}</g>
        </g>
        <rect width="18" height="18" fill="url(#rdv-globe-shade)" />
      </g>
    </svg>
  )
}

export function LiveCommunity({ dark, countryId }: { dark: boolean; countryId: CountryId }) {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(START_COUNT)
  const tick = useRef(0)

  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => {
      tick.current += 1
      setCount((n) => n + 1 + (tick.current % 3))
    }, TICK_MS)
    return () => clearInterval(id)
  }, [reduced])

  // Le message général revient entre les pays, en commençant par celui de la personne.
  const slides = useMemo(() => {
    const mine = COUNTRIES.find((c) => c.id === countryId)!
    const others = COUNTRIES.filter((c) => c.id !== countryId)
    const list: (typeof COUNTRIES)[number][] = [mine, ...others]
    const out: ((typeof COUNTRIES)[number] | null)[] = []
    list.forEach((c, i) => {
      if (i % 2 === 0) out.push(null)
      out.push(c)
    })
    return out
  }, [countryId])

  const loop = useLoop(slides.length, reduced)
  const ink = dark ? 'text-white' : 'text-[#0B1630]'

  return (
    <>
      <SpinningGlobe />
      <span className="relative ml-[6px] grid size-[8px] shrink-0 place-items-center max-[379px]:ml-[5px]" aria-hidden>
        <span className="rdv-live-ping absolute inset-0 rounded-full bg-[#09B4AC]" />
        <span className="relative size-[8px] rounded-full bg-[#09B4AC]" />
      </span>
      <Carousel
        loop={loop}
        className={cn('ml-[6px] text-[9.5px] font-medium tracking-[-0.02em] max-[379px]:ml-[5px] max-[379px]:text-[9px]', ink)}
        render={(index) => {
          const slide = slides[index]
          // Sur les petits écrans, on retire les mots secondaires pour que le message reste entier.
          if (!slide) {
            return (
              <span className="tabular-nums">
                {groupThousands(count)} jeunes ce matin<span className="max-[379px]:hidden"> (14 pays)</span>
              </span>
            )
          }
          return (
            <>
              <Flag id={slide.id} className="h-[10px] w-[14px] shrink-0 rounded-[2px]" />
              <span className="truncate tabular-nums">
                {slide.youth}
                <span className="max-[379px]:hidden"> jeunes</span> · {slide.name}
              </span>
            </>
          )
        }}
      />
    </>
  )
}

export const nextStreakGoal = (streak: number) => MILESTONES.find((m) => m > streak) ?? streak

/* Flamme dans un anneau qui se remplit vers le prochain objectif de série. */
export function StreakRing({
  streak,
  size,
  stroke,
  trackClass,
  flameClass,
}: {
  streak: number
  size: number
  stroke: number
  trackClass: string
  flameClass: string
}) {
  const capture = useCapture()
  const goal = nextStreakGoal(streak)
  const target = goal > 0 ? Math.min(1, streak / goal) : 0
  // L'anneau part de zéro et se remplit à l'affichage ; l'export Figma le montre déjà rempli.
  const [progress, setProgress] = useState(capture ? target : 0)
  useEffect(() => {
    const id = requestAnimationFrame(() => setProgress(target))
    return () => cancelAnimationFrame(id)
  }, [target])

  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className={trackClass} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          stroke="#FF8A00"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
        />
      </svg>
      <span className={cn('rdv-flame relative leading-none', flameClass)}>🔥</span>
    </span>
  )
}

export function LiveStreak({ dark, streak }: { dark: boolean; streak: number }) {
  const reduced = useReducedMotion()
  const goal = nextStreakGoal(streak)
  const slides = useMemo(
    () => [streak > 0 ? `${daysLabel(streak)} d’affilée` : 'Ta série démarre', `Objectif : ${daysLabel(goal)}`],
    [streak, goal],
  )
  const loop = useLoop(slides.length, reduced, SLIDE_MS + 900)

  return (
    <>
      <StreakRing streak={streak} size={28} stroke={2.5} trackClass={dark ? 'stroke-white/15' : 'stroke-[#F6DDA8]'} flameClass="text-[13px]" />
      <Carousel
        loop={loop}
        className={cn('ml-[5px] text-[10.5px] font-semibold tracking-[-0.01em]', dark ? 'text-white' : 'text-[#000524]')}
        render={(index) => <span>{slides[index]}</span>}
      />
    </>
  )
}
