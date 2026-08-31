'use client'

import Link from 'next/link'
import { ChevronDown, Search, Plus } from 'lucide-react'

interface DashboardTopbarProps {
  searchQuery?: string
  onSearchChange?: (val: string) => void
}

export function DashboardTopbar({ searchQuery = '', onSearchChange }: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Collection selector */}
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card px-3.5 py-2 text-xs font-bold text-foreground transition-colors hover:border-rdv-green/40 hover:bg-muted shadow-2xs"
        >
          <span className="grid size-5.5 place-items-center rounded-md bg-rdv-green text-[10px] font-black text-white">
            R
          </span>
          <span>RDV The App 2026</span>
          <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden />
        </button>

        {/* Search */}
        <div className="relative order-last w-full min-w-0 flex-1 sm:order-none sm:w-auto max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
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
            placeholder="Rechercher par titre ou date…"
            className="h-10 w-full rounded-xl border border-border bg-card pl-10 pr-3.5 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
          />
        </div>

        {/* Create button */}
        <Link
          href="/editeur?new=true"
          className="inline-flex items-center gap-2 rounded-xl bg-rdv-orange px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-rdv-orange/90 active:scale-[0.98]"
        >
          <Plus className="size-4" aria-hidden />
          <span>Créer une méditation</span>
        </Link>
      </div>
    </header>
  )
}
