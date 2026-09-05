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
  LogOut,
  Plus,
  Sparkles,
  Globe,
} from 'lucide-react'

type NavItem = {
  label: string
  href: string
  icon: LucideIcon
  badge?: string
}

const navItems: NavItem[] = [
  { label: 'Méditations', href: '/dashboard', icon: BookMarked, badge: '365' },
  { label: 'Médias', href: '/medias', icon: ImageIcon },
  { label: 'Communauté', href: '/communaute', icon: MessageSquareHeart },
  { label: 'Portail Ligues Pays', href: '/ligue', icon: Globe, badge: '14' },
  { label: 'Statistiques', href: '/statistiques', icon: BarChart3 },
  { label: 'Paramètres', href: '/parametres', icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#CCF2D2] bg-white lg:sticky lg:top-0 lg:h-dvh lg:w-72 lg:border-b-0 lg:border-r selection:bg-[#1EC677] selection:text-[#052316]">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-[#CCF2D2]/70 p-4 sm:p-5">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#008052] text-sm font-black text-[#ECF9EE] shadow-xs transition-transform duration-200 group-hover:scale-105">
            R
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-black tracking-tight text-[#0D4029]">RDV The App</p>
              <span className="size-1.5 rounded-full bg-[#1EC677]" />
            </div>
            <p className="text-[11px] text-[#4e6b66] font-medium">Plateforme Éditeur LLB</p>
          </div>
        </Link>
      </div>

      {/* Quick Action Button */}
      <div className="p-3.5">
        <Link
          href="/editeur?new=true"
          className="group flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#008052] text-xs font-bold text-[#ECF9EE] shadow-xs transition-all duration-200 hover:bg-[#0D4029] hover:shadow-md active:scale-[0.99]"
        >
          <Plus className="size-4 text-[#1EC677] transition-transform group-hover:rotate-90" />
          <span>Nouvelle méditation</span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-2" aria-label="Navigation principale">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#4e6b66]/70">
          Navigation
        </div>
        <ul className="flex flex-col gap-1.5">
          {navItems.map(({ label, href, icon: Icon, badge }) => {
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
                      ? 'flex items-center justify-between rounded-2xl bg-[#ECF9EE] px-3.5 py-2.5 text-xs sm:text-sm font-extrabold text-[#008052] border border-[#CCF2D2] shadow-2xs'
                      : 'flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0D4029]/80 transition-colors hover:bg-[#ECF9EE]/60 hover:text-[#008052]'
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`size-4.5 shrink-0 ${
                        isActive ? 'text-[#008052]' : 'text-[#4e6b66]'
                      }`}
                      aria-hidden
                    />
                    <span>{label}</span>
                  </div>
                  {badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        isActive
                          ? 'bg-[#008052] text-[#ECF9EE]'
                          : 'bg-[#ECF9EE] text-[#008052] border border-[#CCF2D2]'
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

      {/* User profile & Logout */}
      <div className="mt-auto border-t border-[#CCF2D2] p-3.5 bg-[#ECF9EE]/40">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-2.5 border border-[#CCF2D2]/80 shadow-2xs">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#ECF9EE] text-xs font-black text-[#008052] border border-[#1EC677]/40">
            EK
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-xs font-bold text-[#0D4029]">
              Emmanuel Kiki
            </p>
            <p className="truncate text-[10.5px] text-[#4e6b66] font-medium">
              Rédacteur en chef LLB
            </p>
          </div>
          <Link
            href="/"
            title="Se déconnecter (Retour à l'accueil)"
            aria-label="Se déconnecter"
            className="grid size-8 shrink-0 place-items-center rounded-xl text-[#4e6b66] transition-colors hover:bg-rose-50 hover:text-rose-600"
          >
            <LogOut className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </aside>
  )
}
