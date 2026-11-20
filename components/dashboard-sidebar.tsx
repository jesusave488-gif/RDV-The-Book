'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { LucideIcon } from 'lucide-react'
import {
  BookMarked,
  Image as ImageIcon,
  MessageSquareHeart,
  BarChart3,
  Settings,
  Plus,
  Globe,
  Smartphone,
  Music,
} from 'lucide-react'

type NavItem = {
  label: string
  href: string
  icon: LucideIcon
  badge?: string
}

const navItems: NavItem[] = [
  { label: 'Méditations', href: '/dashboard', icon: BookMarked, badge: '365' },
  { label: 'Médias & Images', href: '/medias', icon: ImageIcon },
  { label: 'Cantiques de la pause', href: '/cantiques', icon: Music },
  { label: 'Communauté', href: '/communaute', icon: MessageSquareHeart },
  { label: 'Portail Ligues Pays', href: '/ligue', icon: Globe, badge: '14' },
  { label: 'Statistiques', href: '/statistiques', icon: BarChart3 },
  { label: 'Paramètres', href: '/parametres', icon: Settings },
  { label: 'Aperçu Mobile', href: '/application', icon: Smartphone, badge: 'Live' },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="landing flex w-full shrink-0 flex-col border-b border-[var(--hairline)] bg-white/80 backdrop-blur-xl lg:sticky lg:top-0 lg:h-dvh lg:w-68 lg:border-b-0 lg:border-r">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--hairline)]">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="RDV The App">
          <span className="grid size-8 place-items-center rounded-[10px] bg-[var(--ink)] text-[14px] font-bold text-white shadow-xs transition-transform group-hover:scale-105">
            R
          </span>
          <div className="leading-tight">
            <p className="text-[14px] font-semibold tracking-tight text-[var(--ink)]">RDV The App</p>
            <p className="text-[11px] text-[var(--ink-3)] font-medium">Éditeur officiel LLB</p>
          </div>
        </Link>
      </div>

      {/* Quick Action Button - Apple Pill */}
      <div className="px-4 pt-4 pb-2">
        <Link
          href="/editeur?new=true"
          className="group flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#3C76F1] text-[13px] font-medium text-white shadow-[0_4px_12px_-2px_rgba(60,118,241,0.4)] transition-all hover:bg-[#2F66DB] active:scale-[0.98]"
        >
          <Plus className="size-4 transition-transform group-hover:rotate-90" />
          <span>Nouvelle méditation</span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-3" aria-label="Navigation latérale">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
          Espace Édition
        </div>
        <ul className="flex flex-col gap-1">
          {navItems.map(({ label, href, icon: Icon, badge }) => {
            const isActive =
              href !== '#' &&
              (pathname === href || (href === '/dashboard' && pathname === '/editeur'))

            return (
              <li key={label}>
                <Link
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-[var(--ink)]/[0.06] text-[var(--ink)] font-semibold shadow-2xs'
                      : 'text-[var(--ink-2)] hover:bg-[var(--ink)]/[0.03] hover:text-[var(--ink)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`size-4 shrink-0 ${
                        isActive ? 'text-[#3C76F1]' : 'text-[var(--ink-3)]'
                      }`}
                      aria-hidden
                    />
                    <span>{label}</span>
                  </div>
                  {badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isActive
                          ? 'bg-[#3C76F1]/10 text-[#3C76F1]'
                          : 'bg-[var(--ink)]/[0.04] text-[var(--ink-3)]'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom Profile / Quick Info */}
      <div className="border-t border-[var(--hairline)] p-3 m-2 rounded-2xl bg-[var(--paper)]">
        <div className="flex items-center gap-2.5">
          <div className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-[#3C76F1] to-[#10CFC9] text-[12px] font-bold text-white">
            LLB
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[12px] font-semibold text-[var(--ink)]">Équipe Éditoriale</p>
            <p className="truncate text-[11px] text-[var(--ink-3)]">14 Pays d’Afrique</p>
          </div>
          <Link
            href="/connexion"
            className="text-[11px] font-medium text-[var(--ink-3)] hover:text-[#3C76F1]"
            title="Changer de session"
          >
            Quitter
          </Link>
        </div>
      </div>
    </aside>
  )
}
