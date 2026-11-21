'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut, Moon, Smartphone, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { DEMO_TODAY, addDays, usePlatformDays } from '@/lib/platform-store'
import { pendingReports, useWall } from '@/lib/community-store'

/* Cadre commun de la plateforme, dans l'identité de l'app des jeunes : bandeau bleu nuit
   (comme la carte du jour), bleu RDV pour l'action, couleurs des 4 étapes en teintes douces,
   mode clair et mode sombre. */

export const PLATFORM_FONT = { fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif' }
export const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }

type NavItem = { label: string; href: string; soon?: boolean; badge?: number }

const NAV: NavItem[] = [
  { label: 'Accueil', href: '/accueil' },
  { label: 'Calendrier', href: '/calendrier' },
  { label: 'Cantiques', href: '/cantiques' },
  { label: 'Communauté', href: '/communaute' },
  { label: 'Ligues', href: '/ligues' },
  { label: 'Statistiques', href: '/statistiques' },
]

/* ---------------- Thème et session (gardés dans ce navigateur) ---------------- */

const THEME_KEY = 'rdv-plateforme-theme'
const SESSION_KEY = 'rdv-plateforme-session'

export type Session = { name: string; email: string }

export function readSession(): Session {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (raw) return JSON.parse(raw) as Session
  } catch {
    // navigation privée
  }
  return { name: 'Esther N.', email: 'esther@llb.example' }
}

export function saveSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s))
    else localStorage.removeItem(SESSION_KEY)
  } catch {
    // navigation privée
  }
}

export function usePlatformTheme() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    try {
      setDark(localStorage.getItem(THEME_KEY) === 'dark')
    } catch {
      // ignoré
    }
  }, [])
  const choose = (next: boolean) => {
    setDark(next)
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    } catch {
      // ignoré
    }
  }
  return { dark, setDark: choose }
}

/* ---------------- Cadre ---------------- */

export function PlatformShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { dark, setDark } = usePlatformTheme()
  const [session, setSession] = useState<Session | null>(null)
  useEffect(() => setSession(readSession()), [])
  // Compteurs du menu : méditations à relire, messages qui attendent l'équipe.
  const { day } = usePlatformDays()
  const wall = useWall()
  const badges = useMemo(() => {
    let review = 0
    for (let i = -7; i <= 90; i += 1) if (day(addDays(DEMO_TODAY, i)).status === 'review') review += 1
    return { '/calendrier': review, '/communaute': pendingReports(wall).length } as Record<string, number>
  }, [day, wall])
  const active = (href: string) => pathname === href || (href === '/calendrier' && pathname.startsWith('/editeur'))
  const initials = (session?.name ?? 'EN')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className={cn('platform min-h-dvh bg-[var(--bg)] text-[var(--ink)] antialiased', dark && 'dark')} style={PLATFORM_FONT}>
      <header className="bg-[var(--band)] text-white">
        <div className="flex w-full flex-wrap items-center gap-x-[16px] gap-y-[8px] px-[20px] py-[14px] sm:px-[28px] md:h-[64px] md:flex-nowrap md:py-0 xl:px-[40px]">
          <Link href="/accueil" className="flex shrink-0 items-center gap-[9px]" aria-label="RDV The App · accueil de l’équipe">
            <span className="grid size-[34px] place-items-center rounded-[11px] bg-[#0168FF] shadow-[0_6px_16px_-8px_#0168FF]">
              <Leaves className="size-[19px] text-white" />
            </span>
            <span className="leading-[16px] max-lg:hidden">
              <span className="block text-[14.5px] font-bold tracking-[-0.02em]">RDV The App</span>
              <span className="block text-[11.5px] text-white/55">Espace équipe</span>
            </span>
          </Link>

          <nav aria-label="Plateforme" className="flex min-w-0 flex-1 overflow-x-auto px-[4px] [scrollbar-width:none] max-md:order-last max-md:basis-full max-md:px-0">
            <span className="flex gap-[2px] md:mx-auto">
            {NAV.map((item) =>
              item.soon ? (
                <span
                  key={item.href}
                  title="Cette page arrive dans la prochaine étape."
                  className="hidden h-[36px] shrink-0 cursor-default items-center gap-[6px] rounded-full px-[12px] text-[13.5px] font-medium text-white/35 xl:flex"
                >
                  {item.label}
                  <span className="rounded-full bg-white/10 px-[6px] py-[1px] text-[10px] font-semibold text-white/55">bientôt</span>
                </span>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active(item.href) ? 'page' : undefined}
                  className={cn(
                    'flex h-[36px] shrink-0 items-center gap-[7px] rounded-full px-[14px] text-[13.5px] font-medium transition-colors',
                    active(item.href) ? 'bg-white text-[#001530]' : 'text-white/75 hover:bg-white/10 hover:text-white',
                  )}
                >
                  {item.label}
                  {!!badges[item.href] && (
                    <span className={cn('grid h-[18px] min-w-[18px] place-items-center rounded-full px-[5px] text-[10.5px] font-bold', active(item.href) ? 'bg-[#0168FF] text-white' : 'bg-[#8B5CF6] text-white')}>
                      {badges[item.href]}
                    </span>
                  )}
                </Link>
              ),
            )}
            </span>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-[8px] md:ml-0">
            <Link
              href="/application"
              target="_blank"
              title="Voir l’app des jeunes"
              className="grid size-[36px] place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/15 hover:text-white"
            >
              <Smartphone className="size-[17px]" />
            </Link>
            {/* Même bascule jour / nuit que dans l'app */}
            <div role="radiogroup" aria-label="Apparence" className="flex h-[36px] items-center gap-[2px] rounded-full bg-white/10 p-[3px]">
              {([false, true] as const).map((night) => {
                const Icon = night ? Moon : Sun
                return (
                  <button
                    key={String(night)}
                    type="button"
                    role="radio"
                    aria-checked={dark === night}
                    aria-label={night ? 'Mode sombre' : 'Mode clair'}
                    onClick={() => setDark(night)}
                    className={cn('grid h-[30px] w-[32px] place-items-center rounded-full transition-colors', dark === night ? 'bg-[#0168FF] text-white' : 'text-white/60 hover:text-white')}
                  >
                    <Icon className="size-[15px]" strokeWidth={2.2} />
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                saveSession(null)
                router.push('/connexion')
              }}
              title={`${session?.name ?? ''} · Se déconnecter`}
              className="group flex h-[36px] items-center gap-[8px] rounded-full bg-white/10 pl-[3px] pr-[10px] hover:bg-white/15"
            >
              <span className="grid size-[30px] place-items-center rounded-full bg-[#12C981] text-[11.5px] font-bold text-white">{initials}</span>
              <LogOut className="size-[15px] text-white/60 group-hover:text-white" />
            </button>
          </div>
        </div>
      </header>
      {children}
    </div>
  )
}

/* Suite du bandeau bleu nuit en haut de chaque page : titre, actions, et contenu éventuel. */
export function Band({
  title,
  sub,
  actions,
  children,
  className,
}: {
  title: React.ReactNode
  sub?: React.ReactNode
  actions?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn('bg-[var(--band)] text-white', className)}>
      <div className="w-full px-[20px] pb-[26px] pt-[14px] sm:px-[28px] xl:px-[40px]">
        <div className="flex flex-wrap items-end justify-between gap-[14px]">
          <div className="min-w-0">
            <h1 className="text-[24px] font-bold leading-[30px] tracking-[-0.03em] sm:text-[27px] sm:leading-[33px]">{title}</h1>
            {sub && <p className="mt-[4px] text-[14px] text-white/60">{sub}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-[8px]">{actions}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}

/* Carte blanche (ou bleu nuit en mode sombre), arrondie comme dans l'app. */
export function Card({ children, className, as: Tag = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'section' }) {
  return <Tag className={cn('rounded-[22px] bg-[var(--surface)] shadow-[var(--shadow)]', className)}>{children}</Tag>
}

/* Boutons en pilule, comme « Commencer mon rendez-vous ». Un seul bleu par écran. */
export function Button({
  children,
  onClick,
  href,
  variant = 'secondary',
  onBand,
  disabled,
  title,
  className,
}: {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary' | 'plain'
  /* true quand le bouton est posé sur le bandeau bleu nuit */
  onBand?: boolean
  disabled?: boolean
  title?: string
  className?: string
}) {
  const cls = cn(
    'inline-flex h-[40px] shrink-0 items-center justify-center gap-[7px] rounded-full px-[18px] text-[13.5px] font-semibold transition-[background-color,transform,opacity] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40',
    variant === 'primary' && 'bg-[#0168FF] text-white shadow-[0_8px_20px_-10px_#0168FF] hover:bg-[#005CE6]',
    variant === 'secondary' && (onBand ? 'bg-white/10 text-white hover:bg-white/15' : 'bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow)] hover:bg-[var(--field)]'),
    variant === 'plain' && (onBand ? 'px-[10px] text-white/75 hover:text-white' : 'px-[10px] text-[#0168FF] hover:bg-[#0168FF]/10'),
    className,
  )
  if (href) {
    return (
      <Link href={href} className={cls} title={title}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={title} className={cls}>
      {children}
    </button>
  )
}

/* Badge d'état, comme les puces de l'app. */
export function StatusBadge({ color, tint, label, onBand, className }: { color: string; tint?: string; label: string; onBand?: boolean; className?: string }) {
  return (
    <span
      className={cn('inline-flex h-[22px] shrink-0 items-center gap-[5px] rounded-full px-[8px] text-[11.5px] font-semibold', className)}
      style={{ background: onBand ? 'rgba(255,255,255,0.1)' : tint, color: onBand ? '#fff' : color }}
    >
      <span aria-hidden className="size-[6px] rounded-full" style={{ background: color }} />
      {label}
    </span>
  )
}
