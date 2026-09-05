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
    <aside className="flex w-full shrink-0 flex-col border-b border-[#CED3DD]/70 bg-white lg:sticky lg:top-0 lg:h-dvh lg:w-72 lg:border-b-0 lg:border-r selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-[#CED3DD]/60 p-4 sm:p-5">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#3C76F1] text-sm font-black text-white shadow-soft transition-transform duration-200 group-hover:scale-105">
            R
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-black tracking-tight text-[#082253]">RDV The App</p>
              <span className="size-1.5 rounded-full bg-[#10CFC9] animate-pulse" />
            </div>
            <p className="text-[11px] text-[#6B7A98] font-medium">Plateforme Éditeur LLB</p>
          </div>
        </Link>
      </div>

      {/* Quick Action Button */}
      <div className="p-3.5">
        <Link
          href="/editeur?new=true"
          className="group flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3C76F1] to-[#305EC1] text-xs font-bold text-white shadow-soft transition-all duration-200 hover:from-[#305EC1] hover:to-[#244791] hover:shadow-medium active:scale-[0.99] hover-lift"
        >
          <Plus className="size-4 text-white/90 transition-transform group-hover:rotate-90" />
          <span>Nouvelle méditation</span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-2" aria-label="Navigation principale">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#6B7A98]">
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
                      ? 'flex items-center justify-between rounded-2xl bg-[#ECF1FE] px-3.5 py-2.5 text-xs sm:text-sm font-extrabold text-[#3C76F1] border border-[#C5D6FB] shadow-soft'
                      : 'flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#394E75] transition-colors hover:bg-[#F5F8FA] hover:text-[#3C76F1]'
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`size-4.5 shrink-0 ${
                        isActive ? 'text-[#3C76F1]' : 'text-[#6B7A98]'
                      }`}
                      aria-hidden
                    />
                    <span>{label}</span>
                  </div>
                  {badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        isActive
                          ? 'bg-[#3C76F1] text-white shadow-2xs'
                          : 'bg-[#ECF1FE] text-[#3C76F1] border border-[#C5D6FB]'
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
      <div className="mt-auto border-t border-[#CED3DD]/60 p-3.5 bg-[#F5F8FA]">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-2.5 border border-[#CED3DD]/70 shadow-soft">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#ECF1FE] text-xs font-black text-[#3C76F1] border border-[#C5D6FB]">
            EK
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-xs font-bold text-[#082253]">
              Emmanuel Kiki
            </p>
            <p className="truncate text-[10.5px] text-[#6B7A98] font-medium">
              Rédacteur en chef LLB
            </p>
          </div>
          <Link
            href="/"
            title="Se déconnecter (Retour à l'accueil)"
            aria-label="Se déconnecter"
            className="grid size-8 shrink-0 place-items-center rounded-xl text-[#6B7A98] transition-colors hover:bg-[#FF8C8C]/20 hover:text-[#FF4040]"
          >
            <LogOut className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </aside>
  )
}
