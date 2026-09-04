'use client'

import Link from 'next/link'
import { ChevronDown, Search, Plus, Sparkles } from 'lucide-react'

interface DashboardTopbarProps {
  searchQuery?: string
  onSearchChange?: (val: string) => void
}

export function DashboardTopbar({ searchQuery = '', onSearchChange }: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E8E4DD] bg-[#FAF9F5]/90 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Collection / Edition badge selector */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-2xl border border-[#E8E4DD] bg-white px-3.5 py-2 text-xs font-bold text-[#351E28] transition-colors hover:border-[#FF5C34] hover:bg-[#FAF9F5] shadow-xs"
          >
            <span className="grid size-5.5 place-items-center rounded-lg bg-[#351E28] text-[10px] font-black text-[#E9F056]">
              R
            </span>
            <span>RDV The App 2026 · 14 Pays</span>
            <ChevronDown className="size-3.5 text-[#6B5F64]" aria-hidden />
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#E9F056] bg-[#FBFDEB] px-3 py-1 text-[11px] font-black text-[#351E28]">
            <span className="size-2 rounded-full bg-[#E9F056] border border-[#351E28]/40 animate-pulse" />
            <span>En direct</span>
          </span>
        </div>

        {/* Center Search Bar */}
        <div className="relative order-last w-full min-w-0 flex-1 sm:order-none sm:w-auto max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6B5F64]/70"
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
            className="h-10 w-full rounded-2xl border border-[#E8E4DD] bg-white pl-10 pr-3.5 text-xs text-[#351E28] outline-none transition-all placeholder:text-[#6B5F64]/50 focus:border-[#FF5C34] focus:ring-2 focus:ring-[#FF5C34]/15 shadow-xs"
          />
        </div>

        {/* Right Action: Create button */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/editeur?new=true"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#FF5C34] px-4 py-2 text-xs font-black text-white shadow-md shadow-[#FF5C34]/20 transition-all hover:bg-[#E84920] active:scale-[0.98]"
          >
            <Plus className="size-3.5 text-[#E9F056]" aria-hidden />
            <span>Rédiger</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
