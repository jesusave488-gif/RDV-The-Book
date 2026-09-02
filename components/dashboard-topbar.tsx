'use client'

import Link from 'next/link'
import { ChevronDown, Search, Plus, Sparkles, Bell, Globe } from 'lucide-react'

import { ThemeToggle } from '@/components/theme-toggle'

interface DashboardTopbarProps {
  searchQuery?: string
  onSearchChange?: (val: string) => void
}

export function DashboardTopbar({ searchQuery = '', onSearchChange }: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Collection / Edition badge selector */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-2xl border border-[#d2ebe0] bg-white px-3.5 py-2 text-xs font-bold text-[#183132] transition-colors hover:border-[#004D43]/40 hover:bg-[#EBFFF5] shadow-2xs"
          >
            <span className="grid size-5.5 place-items-center rounded-lg bg-[#004D43] text-[10px] font-black text-[#D0FF71]">
              R
            </span>
            <span>RDV The App 2026 · 14 Pays</span>
            <ChevronDown className="size-3.5 text-[#4e6b66]" aria-hidden />
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#27EAA6]/40 bg-[#EBFFF5] px-2.5 py-1 text-[11px] font-bold text-[#004D43]">
            <span className="size-1.5 rounded-full bg-[#27EAA6] animate-pulse" />
            <span>En direct</span>
          </span>
        </div>

        {/* Center Search Bar */}
        <div className="relative order-last w-full min-w-0 flex-1 sm:order-none sm:w-auto max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]/70"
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
            className="h-10 w-full rounded-2xl border border-[#d2ebe0] bg-white pl-10 pr-3.5 text-xs text-[#183132] outline-none transition-all placeholder:text-[#4e6b66]/50 focus:border-[#004D43] focus:ring-2 focus:ring-[#004D43]/15 shadow-2xs"
          />
        </div>

        {/* Right Action: Dark/Light toggle + Create button */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/editeur?new=true"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs transition-all hover:bg-[#183132] active:scale-[0.98]"
          >
            <Plus className="size-3.5 text-[#D0FF71]" aria-hidden />
            <span>Rédiger</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
