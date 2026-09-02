'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  LayoutGrid,
  CalendarDays,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Plus,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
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

  // Production Metrics
  const totalPublished = 280
  const totalDrafts = 35
  const totalPending = 50
  const totalYearGoal = 365
  const progressPercent = Math.round(((totalPublished + totalDrafts) / totalYearGoal) * 100)

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4FAF6] text-[#183132] lg:flex-row selection:bg-[#D0FF71] selection:text-[#004D43]">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar searchQuery={search} onSearchChange={setSearch} />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-6 lg:space-y-8">
          {/* ANNUAL MASTER PROGRESS BANNER (Chiron Aesthetic) */}
          <div className="relative overflow-hidden rounded-3xl bg-[#183132] p-6 sm:p-8 lg:p-10 text-white shadow-xl isolate">
            {/* Ambient Lighting Orbs */}
            <div className="absolute -top-10 -right-10 size-72 rounded-full bg-[#27EAA6]/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 size-72 rounded-full bg-[#D0FF71]/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Left Info */}
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D0FF71] backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-[#27EAA6] animate-pulse" />
                  <span>Calendrier Panafricain 365 Jours</span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
                  Collection Annuelle{' '}
                  <span className="text-[#D0FF71]">2026 / 2027</span>
                </h1>

                <p className="text-xs sm:text-sm text-[#EBFFF5]/75 leading-relaxed font-normal">
                  Suivi de production des 365 méditations quotidiennes distribuées auprès des jeunes de
                  14 pays francophones.
                </p>

                {/* 4 Stats Chips */}
                <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-white">
                    <CheckCircle2 className="size-3.5 text-[#27EAA6]" />
                    <strong className="text-[#27EAA6]">{totalPublished}</strong> publiées
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-white">
                    <Clock className="size-3.5 text-[#D0FF71]" />
                    <strong className="text-[#D0FF71]">{totalDrafts}</strong> brouillons
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-[#EBFFF5]/80">
                    <strong>{totalPending}</strong> à composer
                  </span>
                </div>
              </div>

              {/* Right CTA & Direct Action */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/editeur?new=true"
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl bg-[#D0FF71] px-6 text-sm font-black text-[#183132] shadow-md transition-all duration-200 hover:bg-[#bcf255] active:scale-[0.98]"
                >
                  <Plus className="size-4 text-[#183132]" />
                  <span>Composer aujourd&apos;hui</span>
                </Link>

                <Link
                  href="/bibles"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-5 text-xs font-bold text-[#EBFFF5] backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  Consulter les versions bibliques
                </Link>
              </div>
            </div>

            {/* Glowing Master Progress Bar */}
            <div className="mt-6 pt-5 border-t border-white/15 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#EBFFF5]/80">
                <span>Avancement global de la production annuelle</span>
                <span className="text-[#D0FF71]">
                  {progressPercent}% complété ({totalPublished + totalDrafts} / {totalYearGoal} jours)
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/15 p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#27EAA6] to-[#D0FF71] transition-all duration-500 shadow-xs"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* PAGE HEADING + CONTROLS (Status filters + View switcher) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d2ebe0] pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                Catalogue des Méditations
              </h2>
              <p className="mt-0.5 text-xs text-[#4e6b66] font-medium">
                {totalCount} méditation{totalCount > 1 ? 's' : ''} visible{totalCount > 1 ? 's' : ''} · Année 2026
              </p>
            </div>

            {/* Right controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Status Filter Tabs */}
              <div className="flex items-center rounded-2xl border border-[#d2ebe0] bg-white p-1 shadow-2xs">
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
                      'rounded-xl px-3 sm:px-4 py-1.5 text-xs font-bold transition-all',
                      statusFilter === f.id
                        ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                        : 'text-[#4e6b66] hover:text-[#183132]',
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* View Switcher */}
              <div className="flex items-center rounded-2xl border border-[#d2ebe0] bg-white p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title="Vue Grille de Cartes"
                  className={cn(
                    'grid size-8.5 place-items-center rounded-xl text-xs font-bold transition-colors',
                    viewMode === 'grid'
                      ? 'bg-[#EBFFF5] text-[#004D43] font-black'
                      : 'text-[#4e6b66] hover:text-[#183132]',
                  )}
                >
                  <LayoutGrid className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('calendar')}
                  title="Vue Calendrier 365 Jours"
                  className={cn(
                    'grid size-8.5 place-items-center rounded-xl text-xs font-bold transition-colors',
                    viewMode === 'calendar'
                      ? 'bg-[#EBFFF5] text-[#004D43] font-black'
                      : 'text-[#4e6b66] hover:text-[#183132]',
                  )}
                >
                  <CalendarDays className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* VIEW 1: GRID MODE */}
          {viewMode === 'grid' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Août 2026 */}
              {filteredAout.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-3">
                    <h3 className="text-base sm:text-lg font-black text-[#183132]">Août 2026</h3>
                    <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/30 px-3 py-0.5 text-xs font-bold text-[#004D43]">
                      {filteredAout.length} méditations
                    </span>
                    <span className="h-px flex-1 bg-[#d2ebe0]" aria-hidden />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredAout.map((m) => (
                      <MeditationCard key={`${m.month}-${m.day}-${m.title}`} meditation={m} />
                    ))}
                  </div>
                </section>
              )}

              {/* Juillet 2026 */}
              {filteredJuillet.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-3">
                    <h3 className="text-base sm:text-lg font-black text-[#183132]">Juillet 2026</h3>
                    <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/30 px-3 py-0.5 text-xs font-bold text-[#004D43]">
                      {filteredJuillet.length} méditations
                    </span>
                    <span className="h-px flex-1 bg-[#d2ebe0]" aria-hidden />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredJuillet.map((m) => (
                      <MeditationCard key={`${m.month}-${m.day}-${m.title}`} meditation={m} />
                    ))}
                  </div>
                </section>
              )}

              {totalCount === 0 && (
                <div className="rounded-3xl border border-dashed border-[#d2ebe0] bg-white p-12 text-center">
                  <p className="text-sm font-bold text-[#183132]">
                    Aucune méditation trouvée pour « {search} »
                  </p>
                  <p className="mt-1 text-xs text-[#4e6b66]">
                    Essayez un autre terme de recherche ou réinitialisez vos filtres.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('')
                      setStatusFilter('all')
                    }}
                    className="mt-4 inline-flex items-center rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71]"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: CALENDAR 365 DAYS MODE */}
          {viewMode === 'calendar' && (
            <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-8 shadow-2xs space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg sm:text-xl font-black text-[#183132]">{calendarMonth}</h3>
                  <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/30 px-3 py-0.5 text-xs font-bold text-[#004D43]">
                    31 jours programmés
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCalendarMonth('Juillet 2026')}
                    className="grid size-9 place-items-center rounded-2xl border border-[#d2ebe0] text-[#183132] hover:bg-[#EBFFF5] transition-colors"
                    title="Mois précédent"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalendarMonth('Août 2026')}
                    className="grid size-9 place-items-center rounded-2xl border border-[#d2ebe0] text-[#183132] hover:bg-[#EBFFF5] transition-colors"
                    title="Mois suivant"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold border-b border-[#d2ebe0] pb-3 text-[#4e6b66]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#27EAA6]" />
                  <span className="text-[#183132]">Publié &amp; Validé (Prêt)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-amber-500" />
                  <span className="text-[#183132]">Brouillon en cours</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#d2ebe0]" />
                  <span>À composer</span>
                </span>
              </div>

              {/* Month Grid */}
              <div className="grid grid-cols-7 gap-2 sm:gap-3 text-center">
                {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => (
                  <div key={d} className="text-xs font-bold text-[#4e6b66] py-1 uppercase tracking-wider">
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
                        'group rounded-2xl border p-2.5 sm:p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs min-h-[82px] flex flex-col justify-between',
                        isPublished
                          ? 'border-[#27EAA6]/40 bg-[#EBFFF5]/70 text-[#004D43] hover:border-[#004D43]'
                          : isDraft
                          ? 'border-amber-200 bg-[#FFF8E7] text-[#B45309] hover:border-amber-400'
                          : 'border-[#d2ebe0] bg-[#F4FAF6]/50 text-[#4e6b66] hover:bg-white',
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-black">{day}</span>
                        <span
                          className={cn(
                            'size-2 rounded-full',
                            isPublished
                              ? 'bg-[#27EAA6]'
                              : isDraft
                              ? 'bg-amber-500'
                              : 'bg-[#d2ebe0]',
                          )}
                        />
                      </div>
                      <p className="text-[10.5px] font-bold line-clamp-1 group-hover:underline">
                        {isPublished ? 'Choix radical' : isDraft ? 'Brouillon' : '+ Composer'}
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
