'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { LucideIcon } from 'lucide-react'
import {
  BookMarked,
  Image as ImageIcon,
  BookOpen,
  MessageSquareHeart,
  BarChart3,
  Settings,
  LogOut,
} from 'lucide-react'

type NavItem = {
  label: string
  href: string
  icon: LucideIcon
}

const navItems: NavItem[] = [
  { label: 'Méditations', href: '/dashboard', icon: BookMarked },
  { label: 'Médias', href: '/medias', icon: ImageIcon },
  { label: 'Bibles', href: '/bibles', icon: BookOpen },
  { label: 'Communauté', href: '/communaute', icon: MessageSquareHeart },
  { label: 'Statistiques', href: '/statistiques', icon: BarChart3 },
  { label: 'Paramètres', href: '/parametres', icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-border bg-card lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:border-b-0 lg:border-r">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 px-5 py-5 group">
        <span className="grid size-9 place-items-center rounded-xl bg-rdv-green text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
          R
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-foreground">RDV The App</p>
          <p className="text-[11px] text-muted-foreground font-medium">Administration</p>
        </div>
      </Link>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2" aria-label="Navigation principale">
        <ul className="flex flex-col gap-1">
          {navItems.map(({ label, href, icon: Icon }) => {
            const isActive =
              href !== '#' &&
              (pathname === href || (href === '/dashboard' && pathname === '/editeur'))

            return (
              <li key={label}>
                <Link
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'flex items-center gap-3 rounded-xl bg-rdv-green-soft px-3 py-2.5 text-sm font-semibold text-rdv-green shadow-2xs'
                      : 'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
                  }
                >
                  <Icon className="size-4.5 shrink-0" aria-hidden />
                  <span>{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User profile */}
      <div className="mt-auto border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-rdv-green-soft text-sm font-semibold text-rdv-green">
            EK
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold text-foreground">
              Emmanuel Kiki
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              Équipe éditoriale
            </p>
          </div>
          <Link
            href="/"
            title="Se déconnecter (Retour à l'accueil)"
            aria-label="Se déconnecter"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </aside>
  )
}
