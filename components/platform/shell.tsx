'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { LucideIcon } from 'lucide-react'
import { BarChart3, CalendarDays, Globe, MessagesSquare, Music, Smartphone, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

/* Cadre commun de la plateforme, dans l'esprit des apps Mac (Calendrier, Notes, Réglages) :
   barre latérale translucide, une barre d'outils par page, une seule couleur d'action. */

export const PLATFORM_FONT = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-inter), Inter, "Segoe UI", system-ui, sans-serif',
}

type NavItem = { label: string; href: string; icon: LucideIcon; soon?: boolean }

const NAV: { title?: string; items: NavItem[] }[] = [
  {
    items: [
      { label: 'Calendrier', href: '/calendrier', icon: CalendarDays },
      { label: 'Cantiques', href: '/cantiques', icon: Music },
    ],
  },
  {
    title: 'Communauté',
    items: [
      { label: 'Mur et témoignages', href: '/communaute', icon: MessagesSquare, soon: true },
      { label: 'Ligues', href: '/ligues', icon: Globe, soon: true },
    ],
  },
  {
    title: 'Suivi',
    items: [
      { label: 'Statistiques', href: '/statistiques', icon: BarChart3, soon: true },
      { label: 'Équipe', href: '/equipe', icon: Users, soon: true },
    ],
  },
]

export function PlatformShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const active = (href: string) => pathname === href || (href === '/calendrier' && pathname.startsWith('/editeur'))

  return (
    <div className="platform min-h-dvh bg-[#F5F5F7] text-[#1D1D1F] antialiased" style={PLATFORM_FONT}>
      {/* Barre latérale (ordinateur) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col border-r border-black/[0.07] bg-[#ECECEE]/80 backdrop-blur-2xl lg:flex">
        <div className="flex h-[52px] items-center gap-[10px] px-[18px]">
          <span className="grid size-[26px] place-items-center rounded-[7px] bg-[#1D1D1F] text-[12px] font-bold tracking-[-0.02em] text-white">R</span>
          <div className="leading-[15px]">
            <p className="text-[13px] font-semibold tracking-[-0.01em]">RDV The App</p>
            <p className="text-[11px] text-[#86868B]">Équipe de rédaction</p>
          </div>
        </div>

        <nav aria-label="Plateforme" className="flex-1 overflow-y-auto px-[10px] pb-[12px] pt-[6px]">
          {NAV.map((group, g) => (
            <div key={g} className={cn(g > 0 && 'mt-[18px]')}>
              {group.title && <p className="px-[10px] pb-[4px] text-[11px] font-semibold text-[#86868B]">{group.title}</p>}
              <ul className="space-y-[1px]">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <NavLink item={item} active={active(item.href)} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-black/[0.06] px-[10px] py-[10px]">
          <Link
            href="/application"
            target="_blank"
            className="flex h-[30px] items-center gap-[9px] rounded-[7px] px-[10px] text-[13px] text-[#1D1D1F] hover:bg-black/[0.05]"
          >
            <Smartphone className="size-[15px] text-[#0168FF]" strokeWidth={2} />
            Voir l’app des jeunes
          </Link>
        </div>
      </aside>

      {/* Navigation compacte (petits écrans) */}
      <nav aria-label="Plateforme" className="sticky top-0 z-30 flex gap-[4px] overflow-x-auto border-b border-black/[0.07] bg-[#ECECEE]/90 px-[12px] py-[8px] backdrop-blur-2xl [scrollbar-width:none] lg:hidden">
        {NAV.flatMap((g) => g.items)
          .filter((i) => !i.soon)
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? 'page' : undefined}
              className={cn(
                'flex h-[30px] shrink-0 items-center gap-[6px] rounded-[7px] px-[10px] text-[13px]',
                active(item.href) ? 'bg-black/[0.08] font-medium' : 'text-[#424245]',
              )}
            >
              <item.icon className="size-[15px] text-[#0168FF]" strokeWidth={2} />
              {item.label}
            </Link>
          ))}
      </nav>

      <div className="lg:pl-[232px]">{children}</div>
    </div>
  )
}

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon
  if (item.soon) {
    return (
      <span
        title="Cette page arrive dans la prochaine étape de la refonte."
        className="flex h-[30px] cursor-default items-center gap-[9px] rounded-[7px] px-[10px] text-[13px] text-[#AEAEB2]"
      >
        <Icon className="size-[15px]" strokeWidth={2} />
        <span className="flex-1 truncate">{item.label}</span>
        <span className="text-[10.5px]">bientôt</span>
      </span>
    )
  }
  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex h-[30px] items-center gap-[9px] rounded-[7px] px-[10px] text-[13px] transition-colors',
        active ? 'bg-black/[0.08] font-medium text-[#1D1D1F]' : 'text-[#1D1D1F] hover:bg-black/[0.04]',
      )}
    >
      <Icon className="size-[15px] text-[#0168FF]" strokeWidth={2} />
      <span className="truncate">{item.label}</span>
    </Link>
  )
}

/* Barre d'outils en haut de chaque page : titre à gauche, actions à droite. */
export function Toolbar({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <header
      className={cn(
        'sticky top-0 z-20 flex min-h-[52px] flex-wrap items-center gap-x-[12px] gap-y-[8px] border-b border-black/[0.07] bg-white/75 px-[20px] py-[8px] backdrop-blur-2xl max-lg:top-[47px]',
        className,
      )}
    >
      {children}
    </header>
  )
}

export function ToolbarTitle({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="min-w-0 flex-1">
      <h1 className="truncate text-[15px] font-semibold tracking-[-0.01em]">{children}</h1>
      {sub && <p className="truncate text-[12px] text-[#86868B]">{sub}</p>}
    </div>
  )
}

/* Boutons : un seul « primary » par page. */
export function Button({
  children,
  onClick,
  href,
  variant = 'secondary',
  disabled,
  title,
  className,
}: {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary' | 'plain'
  disabled?: boolean
  title?: string
  className?: string
}) {
  const cls = cn(
    'inline-flex h-[30px] shrink-0 items-center justify-center gap-[6px] rounded-[8px] px-[12px] text-[13px] font-medium transition-[background-color,transform] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40',
    variant === 'primary' && 'bg-[#0168FF] text-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] hover:bg-[#0060EB]',
    variant === 'secondary' && 'border border-black/[0.1] bg-white text-[#1D1D1F] shadow-[0_1px_1px_rgba(0,0,0,0.04)] hover:bg-[#F5F5F7]',
    variant === 'plain' && 'text-[#0168FF] hover:bg-[#0168FF]/[0.08]',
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

/* Pastille d'état : un point de couleur et un mot. */
export function StatusDot({ color, label, className }: { color: string; label?: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-[6px]', className)}>
      <span aria-hidden className="size-[7px] shrink-0 rounded-full" style={{ background: color }} />
      {label}
    </span>
  )
}
