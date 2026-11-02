'use client'

import Link from 'next/link'
import { Search, Plus, Bell, ChevronDown } from 'lucide-react'

interface DashboardTopbarProps {
  searchQuery?: string
  onSearchChange?: (val: string) => void
}

export function DashboardTopbar({ searchQuery = '', onSearchChange }: DashboardTopbarProps) {
  return (
    <header className="landing glass-nav sticky top-0 z-30 px-5 py-3">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-3 max-w-[1440px]">
        {/* Edition selector */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white/90 px-3 py-1.5 text-[12px] font-medium text-[var(--ink)] shadow-2xs backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#10CFC9] animate-pulse" />
            <span>Cycle 2026 · 365 Jours Panafricains</span>
          </div>
        </div>

        {/* Center Search Bar with SF-like focus styling */}
        <div className="relative order-last w-full min-w-0 flex-1 sm:order-none sm:w-auto max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-[var(--ink-3)]"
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
            placeholder="Rechercher par titre, thème ou jour…"
            className="h-9 w-full rounded-full border border-[var(--hairline)] bg-white/80 pl-9 pr-3.5 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none transition-all focus:border-[#3C76F1] focus:bg-white focus:ring-4 focus:ring-[#3C76F1]/10"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/editeur?new=true"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#3C76F1] px-4 text-[13px] font-medium text-white shadow-[0_4px_12px_-2px_rgba(60,118,241,0.35)] transition-all hover:bg-[#2F66DB] active:scale-[0.98]"
          >
            <Plus className="size-3.5 text-white" aria-hidden />
            <span>Rédiger</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
