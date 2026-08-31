'use client'

import type { LucideIcon } from 'lucide-react'
import {
  BookMarked,
  Image as ImageIcon,
  BookOpen,
  BarChart3,
  Settings,
  LogOut,
} from 'lucide-react'

type NavItem = {
  label: string
  icon: LucideIcon
  active?: boolean
}

const navItems: NavItem[] = [
  { label: 'Méditations', icon: BookMarked, active: true },
  { label: 'Médias', icon: ImageIcon },
  { label: 'Bibles', icon: BookOpen },
  { label: 'Statistiques', icon: BarChart3 },
  { label: 'Paramètres', icon: Settings },
]

export function DashboardSidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-border bg-card lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:border-b-0 lg:border-r">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5">
        <span className="grid size-9 place-items-center rounded-xl bg-rdv-green text-sm font-bold text-white">
          R
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-foreground">RDV The App</p>
          <p className="text-[11px] text-muted-foreground">Admin</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2" aria-label="Navigation principale">
        <ul className="flex flex-col gap-1">
          {navItems.map(({ label, icon: Icon, active }) => (
            <li key={label}>
              <a
                href="#"
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'flex items-center gap-3 rounded-xl bg-rdv-green-soft px-3 py-2.5 text-sm font-medium text-rdv-green'
                    : 'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
                }
              >
                <Icon className="size-4.5 shrink-0" aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* User profile */}
      <div className="mt-auto border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-rdv-green-soft text-sm font-semibold text-rdv-green">
            EK
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-medium text-foreground">
              Emmanuel Kiki
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              Administrateur
            </p>
          </div>
          <button
            type="button"
            aria-label="Se déconnecter"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </aside>
  )
}
