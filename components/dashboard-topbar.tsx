'use client'

import Link from 'next/link'
import { ChevronDown, Search, Plus, Sparkles, Bell, Globe } from 'lucide-react'

interface DashboardTopbarProps {
  searchQuery?: string
  onSearchChange?: (val: string) => void
}

export function DashboardTopbar({ searchQuery = '', onSearchChange }: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#CED3DD]/70 bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Collection / Edition badge selector */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-2xl border border-[#CED3DD] bg-white px-3.5 py-2 text-xs font-bold text-[#082253] transition-all hover:border-[#3C76F1]/50 hover:bg-[#ECF1FE] shadow-soft"
          >
            <span className="grid size-5.5 place-items-center rounded-lg bg-gradient-to-br from-[#3C76F1] to-[#305EC1] text-[10px] font-black text-white">
              R
            </span>
            <span>RDV The App 2026 · 14 Pays</span>
            <ChevronDown className="size-3.5 text-[#6B7A98]" aria-hidden />
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C5D6FB] bg-[#ECF1FE] px-2.5 py-1 text-[11px] font-bold text-[#3C76F1]">
            <span className="size-1.5 rounded-full bg-[#10CFC9] animate-pulse" />
            <span>En direct</span>
          </span>
        </div>

        {/* Center Search Bar */}
        <div className="relative order-last w-full min-w-0 flex-1 sm:order-none sm:w-auto max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6B7A98]"
            aria-hidden
          />
          <label htmlFor="dash-search" className="sr-only">
            Rechercher une méditation
          </label>
          <input
            id="dash-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Rechercher par titre, thème ou date…"
            className="h-10 w-full rounded-2xl border border-[#CED3DD] bg-[#F5F8FA] pl-10 pr-3.5 text-xs text-[#082253] outline-none transition-all placeholder:text-[#CED3DD] focus:border-[#3C76F1] focus:bg-white focus:ring-2 focus:ring-[#3C76F1]/15 shadow-soft"
          />
        </div>

        {/* Right Action: Create button */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/editeur?new=true"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#3C76F1] to-[#305EC1] px-4 py-2 text-xs font-bold text-white shadow-soft transition-all hover:shadow-medium hover-lift active:scale-[0.98]"
          >
            <Plus className="size-3.5 text-white" aria-hidden />
            <span>Rédiger</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
