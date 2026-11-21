'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowLeftRight, LogOut, Moon, Smartphone, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { COMMUNITY_TODO, DEMO_TODAY, addDays, usePlatformDays } from '@/lib/platform-store'

/* Cadre commun de la plateforme, dans l'identité de l'app des jeunes : bandeau bleu nuit
   (comme la carte du jour), bleu RDV pour l'action, couleurs des 4 étapes en teintes douces,
   mode clair et mode sombre. */

export const PLATFORM_FONT = { fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif' }
export const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }

type NavItem = { label: string; href: string; soon?: boolean; badge?: number }

const NAV: NavItem[] = [
  { label: 'Accueil', href: '/accueil' },
  { label: 'Calendrier', href: '/calendrier' },
  { label: 'Relecture', href: '/relecture' },
  { label: 'Cantiques', href: '/cantiques' },
  { label: 'Communauté', href: '/communaute', soon: true },
  { label: 'Ligues', href: '/ligues', soon: true },
  { label: 'Statistiques', href: '/statistiques', soon: true },
]

/* ---------------- Thème et session (gardés dans ce navigateur) ---------------- */

const THEME_KEY = 'rdv-plateforme-theme'
const SESSION_KEY = 'rdv-plateforme-session'

/* Deux rôles : le rédacteur écrit et envoie en relecture ; le relecteur relit, renvoie, ou valide et programme. */
export type Role = 'redaction' | 'relecture'
export const ROLE_LABEL: Record<Role, string> = { redaction: 'Rédaction', relecture: 'Relecture' }
export type Session = { name: string; email: string; role: Role }

/* Comptes de démonstration, pour passer d'un rôle à l'autre. */
export const DEMO_ACCOUNTS: Record<Role, Session> = {
  redaction: { name: 'Esther N.', email: 'esther.n@llb.org', role: 'redaction' },
  relecture: { name: 'Ruth B.', email: 'ruth.b@llb.org', role: 'relecture' },
}
const SESSION_EVENT = 'rdv-plateforme-session'

export function readSession(): Session {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (raw) {
      const s = JSON.parse(raw) as Partial<Session>
      if (s.name && s.email) return { name: s.name, email: s.email, role: s.role === 'relecture' ? 'relecture' : 'redaction' }
    }
  } catch {
    // navigation privée
  }
  return DEMO_ACCOUNTS.redaction
}

export function saveSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s))
    else localStorage.removeItem(SESSION_KEY)
  } catch {
    // navigation privée
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(SESSION_EVENT))
}

/* Personne connectée, mise à jour quand on change de rôle. */
export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  useEffect(() => {
    const refresh = () => setSession(readSession())
    refresh()
    window.addEventListener(SESSION_EVENT, refresh)
    return () => window.removeEventListener(SESSION_EVENT, refresh)
  }, [])
  return session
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
  const session = useSession()
  const [menu, setMenu] = useState(false)
  // Compteurs du menu : méditations à relire, messages qui attendent l'équipe.
  const { day } = usePlatformDays()
  const badges = useMemo(() => {
    let review = 0
    let changes = 0
    for (let i = -7; i <= 90; i += 1) {
      const st = day(addDays(DEMO_TODAY, i)).status
      if (st === 'review') review += 1
      if (st === 'changes') changes += 1
    }
    return { '/relecture': review, '/calendrier': changes, '/communaute': COMMUNITY_TODO.wall + COMMUNITY_TODO.reported } as Record<string, number>
  }, [day])
  const active = (href: string) => pathname === href || (href === '/calendrier' && pathname.startsWith('/editeur'))
  // Rouge : méditations à corriger (calendrier). Violet : à relire.
  const badgeColor = (href: string) => (href === '/calendrier' ? 'bg-[#E5484D]' : 'bg-[#8B5CF6]')
  const badgeTitle = (href: string) => (href === '/calendrier' ? 'à corriger' : href === '/relecture' ? 'à relire' : 'à traiter')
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
                    <span title={`${badges[item.href]} ${badgeTitle(item.href)}`} className={cn('grid h-[18px] min-w-[18px] place-items-center rounded-full px-[5px] text-[10.5px] font-bold text-white', badgeColor(item.href))}>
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
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenu((m) => !m)}
                aria-expanded={menu}
                aria-label="Mon compte"
                className="flex h-[36px] items-center gap-[8px] rounded-full bg-white/10 pl-[3px] pr-[12px] hover:bg-white/15"
              >
                <span className={cn('grid size-[30px] place-items-center rounded-full text-[11.5px] font-bold text-white', session?.role === 'relecture' ? 'bg-[#8B5CF6]' : 'bg-[#12C981]')}>{initials}</span>
                <span className="text-left leading-[14px] max-lg:hidden">
                  <span className="block text-[12.5px] font-semibold">{session?.name}</span>
                  <span className="block text-[11px] text-white/55">{session ? ROLE_LABEL[session.role] : ''}</span>
                </span>
              </button>
              {menu && session && (
                <>
                  <button type="button" aria-label="Fermer le menu" className="fixed inset-0 z-40 cursor-default" onClick={() => setMenu(false)} />
                  <div className="absolute right-0 top-[44px] z-50 w-[260px] rounded-[18px] bg-[var(--surface)] p-[8px] text-[var(--ink)] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] ring-1 ring-[var(--line)]">
                    <p className="px-[10px] pb-[8px] pt-[6px] text-[13px]">
                      <span className="block font-semibold">{session.name}</span>
                      <span className="block text-[12px] text-[var(--ink-2)]">
                        {session.email} · {ROLE_LABEL[session.role]}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        saveSession(DEMO_ACCOUNTS[session.role === 'relecture' ? 'redaction' : 'relecture'])
                        setMenu(false)
                      }}
                      className="flex w-full items-center gap-[9px] rounded-[12px] px-[10px] py-[9px] text-left text-[13px] font-medium hover:bg-[var(--field)]"
                    >
                      <ArrowLeftRight className="size-[15px] shrink-0 text-[#0168FF]" />
                      Démo : voir comme {session.role === 'relecture' ? 'Esther (rédaction)' : 'Ruth (relecture)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        saveSession(null)
                        router.push('/connexion')
                      }}
                      className="flex w-full items-center gap-[9px] rounded-[12px] px-[10px] py-[9px] text-left text-[13px] font-medium hover:bg-[var(--field)]"
                    >
                      <LogOut className="size-[15px] shrink-0 text-[var(--ink-2)]" />
                      Se déconnecter
                    </button>
                  </div>
                </>
              )}
            </div>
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
