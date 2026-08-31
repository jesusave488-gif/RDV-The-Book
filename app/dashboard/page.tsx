'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  LayoutGrid,
  CalendarDays,
  Filter,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Plus,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { DashboardTopbar } from '@/components/dashboard-topbar'
import { MeditationCard, type Meditation } from '@/components/meditation-card'
import { cn } from '@/lib/utils'

const thumbs = [
  '/thumb-sunrise.png',
  '/thumb-path.png',
  '/thumb-leaves.png',
  '/thumb-water.png',
]

const aoutTitles: { title: string; status: Meditation['status'] }[] = [
  { title: 'Choix radical', status: 'Publié' },
  { title: 'Invitation', status: 'Publié' },
  { title: 'Les autres d’abord', status: 'Publié' },
  { title: 'Marcher dans la lumière', status: 'Publié' },
  { title: 'Le poids du pardon', status: 'Brouillon' },
  { title: 'Une foi qui agit', status: 'Publié' },
  { title: 'Rester ferme', status: 'Publié' },
  { title: 'La source cachée', status: 'Brouillon' },
  { title: 'Semer dans les larmes', status: 'Publié' },
  { title: 'Écouter avant de parler', status: 'Publié' },
  { title: 'Le courage du service', status: 'Brouillon' },
  { title: 'Plus près de lui', status: 'Publié' },
]

const juilletTitles: { title: string; status: Meditation['status'] }[] = [
  { title: 'Recommencer', status: 'Publié' },
  { title: 'La paix qui garde', status: 'Publié' },
  { title: 'Donner sans compter', status: 'Publié' },
  { title: 'Confiance au désert', status: 'Publié' },
]

function buildMeditations(
  items: { title: string; status: Meditation['status'] }[],
  month: string,
  startDay: number,
): Meditation[] {
  return items.map((item, i) => ({
    day: String(startDay - i),
    month,
    title: item.title,
    status: item.status,
    thumb: thumbs[i % thumbs.length],
  }))
}

const allAoutMeditations = buildMeditations(aoutTitles, 'août', 31)
const allJuilletMeditations = buildMeditations(juilletTitles, 'juil.', 31)

export type StatusFilter = 'all' | 'published' | 'draft'
export type ViewMode = 'grid' | 'calendar'

export default function DashboardPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [calendarMonth, setCalendarMonth] = useState('Août 2026')

  // Filter Aout
  const filteredAout = useMemo(() => {
    return allAoutMeditations.filter((m) => {
      if (statusFilter === 'published' && m.status !== 'Publié') return false
      if (statusFilter === 'draft' && m.status !== 'Brouillon') return false
      const q = search.toLowerCase().trim()
      if (!q) return true
      return m.title.toLowerCase().includes(q) || m.day.includes(q)
    })
  }, [search, statusFilter])

  // Filter Juillet
  const filteredJuillet = useMemo(() => {
    return allJuilletMeditations.filter((m) => {
      if (statusFilter === 'published' && m.status !== 'Publié') return false
      if (statusFilter === 'draft' && m.status !== 'Brouillon') return false
      const q = search.toLowerCase().trim()
      if (!q) return true
      return m.title.toLowerCase().includes(q) || m.day.includes(q)
    })
  }, [search, statusFilter])

  const totalCount = filteredAout.length + filteredJuillet.length

  // Counts
  const totalPublished = 280
  const totalDrafts = 35
  const totalYearGoal = 365
  const progressPercent = Math.round(((totalPublished + totalDrafts) / totalYearGoal) * 100)

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar searchQuery={search} onSearchChange={setSearch} />

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-6">
          {/* ANNUAL PROGRESS BANNER */}
          <div className="rounded-3xl border border-border/80 bg-card p-5 sm:p-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="grid size-6 place-items-center rounded-lg bg-rdv-green-soft text-xs font-black text-rdv-green">
                    📖
                  </span>
                  <h2 className="text-sm font-bold text-foreground sm:text-base">
                    Collection Annuelle 2026 / 2027 (RDV The App)
                  </h2>
                </div>
                <p className="text-xs text-muted-foreground">
                  Guide quotidien pour les jeunes de 14 pays d’Afrique francophone
                </p>
              </div>

              {/* Stats pill */}
              <div className="flex items-center gap-4 text-xs font-bold">
                <span className="text-rdv-green font-extrabold">
                  {totalPublished} publiées
                </span>
                <span className="text-rdv-orange font-extrabold">
                  {totalDrafts} brouillons
                </span>
                <span className="text-muted-foreground">
                  Objectif : {totalYearGoal} jours
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="flex justify-between text-[11px] font-bold text-muted-foreground">
                <span>Avancement global de l&apos;année</span>
                <span className="text-rdv-green">{progressPercent}% complété ({totalPublished + totalDrafts}/365)</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-rdv-green transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* PAGE HEADING + CONTROLS (Filters + View switcher) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Méditations
              </h1>
              <p className="mt-0.5 text-xs text-muted-foreground font-medium">
                {totalCount} méditation{totalCount > 1 ? 's' : ''} affichée{totalCount > 1 ? 's' : ''} · Année 2026
              </p>
            </div>

            {/* Right controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Status Filter Tabs */}
              <div className="flex items-center rounded-xl border border-border bg-card p-1 shadow-2xs">
                {[
                  { id: 'all', label: 'Toutes (365)' },
                  { id: 'published', label: 'Publiées (280)' },
                  { id: 'draft', label: 'Brouillons (35)' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id as StatusFilter)}
                    className={cn(
                      'rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
                      statusFilter === f.id
                        ? 'bg-rdv-green text-white shadow-2xs'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* View Switcher */}
              <div className="flex items-center rounded-xl border border-border bg-card p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title="Vue Grille"
                  className={cn(
                    'grid size-8 place-items-center rounded-lg text-xs font-semibold transition-colors',
                    viewMode === 'grid'
                      ? 'bg-rdv-green-soft text-rdv-green font-bold'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <LayoutGrid className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('calendar')}
                  title="Vue Calendrier 365 jours"
                  className={cn(
                    'grid size-8 place-items-center rounded-lg text-xs font-semibold transition-colors',
                    viewMode === 'calendar'
                      ? 'bg-rdv-green-soft text-rdv-green font-bold'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <CalendarDays className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* VIEW 1: GRID MODE */}
          {viewMode === 'grid' && (
            <>
              {/* Aout */}
              {filteredAout.length > 0 && (
                <section className="mb-8 animate-in fade-in duration-300">
                  <div className="mb-4 flex items-center gap-3">
                    <h2 className="text-base font-bold text-foreground">Août 2026</h2>
                    <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-xs font-bold text-rdv-green">
                      {filteredAout.length} méditations
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredAout.map((m) => (
                      <MeditationCard key={`${m.month}-${m.day}-${m.title}`} meditation={m} />
                    ))}
                  </div>
                </section>
              )}

              {/* Juillet */}
              {filteredJuillet.length > 0 && (
                <section className="mb-8 animate-in fade-in duration-300">
                  <div className="mb-4 flex items-center gap-3">
                    <h2 className="text-base font-bold text-foreground">Juillet 2026</h2>
                    <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-xs font-bold text-rdv-green">
                      {filteredJuillet.length} méditations
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredJuillet.map((m) => (
                      <MeditationCard key={`${m.month}-${m.day}-${m.title}`} meditation={m} />
                    ))}
                  </div>
                </section>
              )}

              {totalCount === 0 && (
                <div className="rounded-3xl border border-dashed border-border p-12 text-center">
                  <p className="text-sm font-semibold text-foreground">
                    Aucune méditation trouvée pour « {search} »
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Essayez un autre mot-clé ou réinitialisez les filtres.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('')
                      setStatusFilter('all')
                    }}
                    className="mt-4 inline-flex items-center rounded-xl bg-rdv-green-soft px-4 py-2 text-xs font-bold text-rdv-green"
                  >
                    Effacer les filtres
                  </button>
                </div>
              )}
            </>
          )}

          {/* VIEW 2: CALENDAR 365 DAYS MODE */}
          {viewMode === 'calendar' && (
            <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-foreground">{calendarMonth}</span>
                  <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-xs font-bold text-rdv-green">
                    31 jours programmés
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCalendarMonth('Juillet 2026')}
                    className="grid size-8 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-muted"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalendarMonth('Août 2026')}
                    className="grid size-8 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-muted"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4 text-xs font-semibold border-b border-border/60 pb-3">
                <span className="flex items-center gap-1.5">
                  <span className="size-3 rounded-full bg-rdv-green" />
                  <span>Publié & Validé (Prêt)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-3 rounded-full bg-rdv-orange" />
                  <span>Brouillon en cours</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-3 rounded-full bg-muted-foreground/40" />
                  <span>À rédiger</span>
                </span>
              </div>

              {/* Month Grid */}
              <div className="grid grid-cols-7 gap-2.5 text-center">
                {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => (
                  <div key={d} className="text-xs font-bold text-muted-foreground py-1">
                    {d}
                  </div>
                ))}

                {Array.from({ length: 31 }, (_, i) => {
                  const day = i + 1
                  const isPublished = day % 3 !== 0
                  const isDraft = day % 3 === 0 && day <= 24
                  const isPending = day > 24 && day % 3 === 0

                  return (
                    <Link
                      key={day}
                      href={`/editeur?day=${day}&title=Méditation du ${day} août`}
                      className={cn(
                        'group rounded-2xl border p-3 text-left transition-all hover:scale-105 hover:shadow-xs min-h-[78px] flex flex-col justify-between',
                        isPublished
                          ? 'border-emerald-200/80 bg-emerald-50/40 text-emerald-950'
                          : isDraft
                          ? 'border-orange-200/80 bg-orange-50/40 text-orange-950'
                          : 'border-border bg-background/50 text-muted-foreground',
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-black">{day}</span>
                        <span
                          className={cn(
                            'size-2 rounded-full',
                            isPublished ? 'bg-rdv-green' : isDraft ? 'bg-rdv-orange' : 'bg-muted-foreground/30',
                          )}
                        />
                      </div>
                      <p className="text-[10px] font-bold line-clamp-1 group-hover:text-rdv-green transition-colors">
                        {isPublished ? 'Choix radical' : isDraft ? 'Brouillon' : '+ Rédiger'}
                      </p>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
