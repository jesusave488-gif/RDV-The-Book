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
  Plus,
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
  { label: 'Bibles & Versions', href: '/bibles', icon: BookOpen },
  { label: 'Communauté', href: '/communaute', icon: MessageSquareHeart },
  { label: 'Statistiques', href: '/statistiques', icon: BarChart3 },
  { label: 'Paramètres', href: '/parametres', icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E8E4DD] bg-white lg:sticky lg:top-0 lg:h-dvh lg:w-72 lg:border-b-0 lg:border-r selection:bg-[#E9F056] selection:text-[#351E28]">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-[#E8E4DD] p-4 sm:p-5 bg-[#FAF9F5]">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#351E28] text-sm font-black text-[#E9F056] shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
            R
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-black tracking-tight text-[#351E28]">RDV The App</p>
              <span className="size-2 rounded-full bg-[#E9F056] border border-[#351E28]/30 animate-pulse" />
            </div>
            <p className="text-[11px] text-[#6B5F64] font-medium">Plateforme Éditeur LLB</p>
          </div>
        </Link>
      </div>

      {/* Quick Action Button */}
      <div className="p-3.5">
        <Link
          href="/editeur?new=true"
          className="group flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5C34] text-xs font-black text-white shadow-md shadow-[#FF5C34]/20 transition-all duration-200 hover:bg-[#E84920] hover:shadow-lg hover:shadow-[#FF5C34]/30 active:scale-[0.99]"
        >
          <Plus className="size-4 text-[#E9F056] transition-transform group-hover:rotate-90" />
          <span>Nouvelle méditation</span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-2" aria-label="Navigation principale">
        <div className="px-3 pb-2 text-[10px] font-black uppercase tracking-wider text-[#6B5F64]/70">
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
                      ? 'flex items-center justify-between rounded-2xl bg-[#351E28] px-3.5 py-2.5 text-xs sm:text-sm font-black text-white shadow-sm'
                      : 'flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#351E28]/80 transition-colors hover:bg-[#FAF9F5] hover:text-[#FF5C34]'
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`size-4.5 shrink-0 ${
                        isActive ? 'text-[#E9F056]' : 'text-[#6B5F64]'
                      }`}
                      aria-hidden
                    />
                    <span>{label}</span>
                  </div>
                  {badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                        isActive
                          ? 'bg-[#E9F056] text-[#351E28]'
                          : 'bg-[#FBFDEB] text-[#351E28] border border-[#E9F056]'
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
      <div className="mt-auto border-t border-[#E8E4DD] p-3.5 bg-[#FAF9F5]">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-2.5 border border-[#E8E4DD] shadow-xs">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#F7EFF3] text-xs font-black text-[#351E28] border border-[#351E28]/20">
            EK
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-xs font-bold text-[#351E28]">
              Emmanuel Kiki
            </p>
            <p className="truncate text-[10.5px] text-[#6B5F64] font-medium">
              Rédacteur en chef LLB
            </p>
          </div>
          <Link
            href="/"
            title="Se déconnecter (Retour à l'accueil)"
            aria-label="Se déconnecter"
            className="grid size-8 shrink-0 place-items-center rounded-xl text-[#6B5F64] transition-colors hover:bg-[#FFF2EE] hover:text-[#FF5C34]"
          >
            <LogOut className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </aside>
  )
}
