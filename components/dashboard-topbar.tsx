'use client'

import { ChevronDown, Search, Plus } from 'lucide-react'

export function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        {/* Collection selector */}
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <span className="grid size-5 place-items-center rounded-md bg-rdv-green text-[10px] font-bold text-white">
            R
          </span>
          RDV The App 2026
          <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
        </button>

        {/* Search */}
        <div className="relative order-last w-full min-w-0 flex-1 sm:order-none sm:w-auto">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <label htmlFor="dash-search" className="sr-only">
            Rechercher une méditation
          </label>
          <input
            id="dash-search"
            type="search"
            placeholder="Rechercher une méditation…"
            className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
          />
        </div>

        {/* Create button */}
        <button
          type="button"
          className="ml-auto inline-flex items-center gap-2 rounded-xl bg-rdv-orange px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rdv-orange/90 sm:ml-0"
        >
          <Plus className="size-4" aria-hidden />
          Créer une méditation
        </button>
      </div>
    </header>
  )
}
