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
  Calendar as CalendarIcon,
  Bell,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { DashboardTopbar } from '@/components/dashboard-topbar'
import { MeditationCard, type Meditation } from '@/components/meditation-card'
import { PushNotificationModal } from '@/components/push-notification-modal'
import { cn } from '@/lib/utils'

const thumbs = [
  '/thumb-sunrise.png',
  '/thumb-path.png',
  '/thumb-leaves.png',
  '/thumb-water.png',
]

// 12 Months Definition
const monthsData = [
  { id: 'janvier', name: 'Janvier 2026', short: 'Jan', days: 31, published: 31, drafts: 0 },
  { id: 'fevrier', name: 'Février 2026', short: 'Fév', days: 28, published: 28, drafts: 0 },
  { id: 'mars', name: 'Mars 2026', short: 'Mar', days: 31, published: 31, drafts: 0 },
  { id: 'avril', name: 'Avril 2026', short: 'Avr', days: 30, published: 30, drafts: 0 },
  { id: 'mai', name: 'Mai 2026', short: 'Mai', days: 31, published: 31, drafts: 0 },
  { id: 'juin', name: 'Juin 2026', short: 'Juin', days: 30, published: 30, drafts: 0 },
  { id: 'juillet', name: 'Juillet 2026', short: 'Juil', days: 31, published: 31, drafts: 0 },
  { id: 'aout', name: 'Août 2026', short: 'Août', days: 31, published: 26, drafts: 5 }, // Default current
  { id: 'septembre', name: 'Septembre 2026', short: 'Sept', days: 30, published: 18, drafts: 8 },
  { id: 'octobre', name: 'Octobre 2026', short: 'Oct', days: 31, published: 10, drafts: 12 },
  { id: 'novembre', name: 'Novembre 2026', short: 'Nov', days: 30, published: 4, drafts: 10 },
  { id: 'decembre', name: 'Décembre 2026', short: 'Déc', days: 31, published: 0, drafts: 0 },
]

// Sample titles for dynamic month generation
const sampleThemes: Record<string, string[]> = {
  aout: [
    'Choix radical',
    'Invitation céleste',
    'Les autres d’abord',
    'Marcher dans la lumière',
    'Le poids du pardon',
    'Une foi qui agit',
    'Rester ferme',
    'La source cachée',
    'Semer dans les larmes',
    'Écouter avant de parler',
    'Le courage du service',
    'Plus près de lui',
    'Un cœur reconnaissant',
    'La vérité qui libère',
    'Demeurer dans sa paix',
    'Vaincre la peur',
    'Lumière du monde',
    'Garder la foi',
    'La grâce surabondante',
    'Rendre grâce en tout temps',
    'Courir vers le but',
    'La force dans la faiblesse',
    'Aimer son prochain',
    'Un nouveau départ',
    'La sagesse d’en haut',
    'Vivre pour l’essentiel',
    'Porter du bon fruit',
    'Espérance vivante',
    'Marcher par l’Esprit',
    'Le bon berger',
    'Un rendez-vous divin',
  ],
  juillet: [
    'Recommencer avec Dieu',
    'La paix qui garde',
    'Donner sans compter',
    'Confiance au désert',
    'Garder ses pensées',
    'L’ancre de l’âme',
    'Bâtir sur le roc',
    'Prier sans cesse',
    'Le repos en Christ',
    'La joie du pardon',
    'Lumière sur mon sentier',
    'Un cœur purifié',
    'Vivre l’unité',
    'Le secours qui vient d’en haut',
    'Témoins de l’Évangile',
    'La puissance de la croix',
  ],
}

function generateMonthMeditations(monthId: string, monthName: string, daysCount: number): Meditation[] {
  const titles = sampleThemes[monthId] || [
    'Lumière et vérité',
    'La promesse divine',
    'Marcher par la foi',
    'Le don de la paix',
    'Une espérance ferme',
    'La sagesse du cœur',
    'La joie partagée',
    'Servir ensemble',
  ]

  const monthShort = monthName.split(' ')[0].toLowerCase().slice(0, 4) + '.'

  const results: Meditation[] = []
  for (let i = 0; i < Math.min(daysCount, 16); i++) {
    const dayNum = daysCount - i
    const title = titles[i % titles.length] || `Méditation du jour ${dayNum}`
    const isDraft = i % 4 === 0 && monthId !== 'janvier' && monthId !== 'juillet'
    results.push({
      day: String(dayNum),
      month: monthShort,
      title,
      status: isDraft ? 'Brouillon' : 'Publié',
      thumb: thumbs[i % thumbs.length],
    })
  }
  return results
}

export type StatusFilter = 'all' | 'published' | 'draft'
export type ViewMode = 'grid' | 'calendar'

export default function DashboardPage() {
  const [selectedMonthId, setSelectedMonthId] = useState<string>('aout') // Default current month
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [showPushModal, setShowPushModal] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((c) => (c === msg ? null : c))
    }, 3500)
  }

  // Find selected month meta
  const currentMonthIndex = monthsData.findIndex((m) => m.id === selectedMonthId)
  const currentMonth = monthsData[currentMonthIndex] || monthsData[7]

  // Quick next / previous month functions
  function handlePrevMonth() {
    if (currentMonthIndex > 0) {
      setSelectedMonthId(monthsData[currentMonthIndex - 1].id)
    }
  }

  function handleNextMonth() {
    if (currentMonthIndex < monthsData.length - 1) {
      setSelectedMonthId(monthsData[currentMonthIndex + 1].id)
    }
  }

  // Generate meditations for ONLY the selected month
  const monthMeditations = useMemo(() => {
    return generateMonthMeditations(currentMonth.id, currentMonth.name, currentMonth.days)
  }, [currentMonth])

  // Filter for search & status
  const filteredMeditations = useMemo(() => {
    return monthMeditations.filter((m) => {
      if (statusFilter === 'published' && m.status !== 'Publié') return false
      if (statusFilter === 'draft' && m.status !== 'Brouillon') return false
      const q = search.toLowerCase().trim()
      if (!q) return true
      return m.title.toLowerCase().includes(q) || m.day.includes(q)
    })
  }, [monthMeditations, search, statusFilter])

  // Annual Totals
  const totalPublished = 280
  const totalDrafts = 35
  const totalYearGoal = 365
  const progressPercent = Math.round(((totalPublished + totalDrafts) / totalYearGoal) * 100)

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF9F5] text-[#351E28] lg:flex-row selection:bg-[#E9F056] selection:text-[#351E28]">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar searchQuery={search} onSearchChange={setSearch} />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-6 lg:space-y-8">
          {/* ANNUAL MASTER PROGRESS BANNER */}
          <div className="relative overflow-hidden rounded-3xl bg-[#351E28] p-6 sm:p-8 lg:p-10 text-white shadow-xl isolate">
            <div className="absolute -top-10 -right-10 size-80 rounded-full bg-[#FF5C34]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 size-80 rounded-full bg-[#E9F056]/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#E9F056] backdrop-blur-md">
                  <span className="size-2 rounded-full bg-[#E9F056] animate-pulse" />
                  <span>Calendrier Panafricain 365 Jours</span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
                  Collection Annuelle <span className="text-[#FF5C34]">2026 / 2027</span>
                </h1>

                <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-normal">
                  Suivi de production des 365 méditations quotidiennes distribuées auprès des jeunes de
                  14 pays francophones.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-white">
                    <CheckCircle2 className="size-3.5 text-[#E9F056]" />
                    <strong className="text-[#E9F056]">{totalPublished}</strong> publiées
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-white">
                    <Clock className="size-3.5 text-[#FF5C34]" />
                    <strong className="text-[#FF5C34]">{totalDrafts}</strong> brouillons
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-white/80">
                    <strong>50</strong> à composer
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/editeur?new=true"
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl bg-[#FF5C34] px-6 text-sm font-black text-white shadow-lg shadow-[#FF5C34]/30 transition-all duration-200 hover:bg-[#E84920] active:scale-[0.98]"
                >
                  <Plus className="size-4 text-[#E9F056]" />
                  <span>Composer aujourd&apos;hui</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setShowPushModal(true)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20 active:scale-95"
                >
                  <Bell className="size-3.5 text-[#E9F056]" />
                  <span>Rappels Push</span>
                </button>
              </div>
            </div>

            {/* Glowing Master Progress Bar */}
            <div className="mt-6 pt-5 border-t border-white/15 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-white/80">
                <span>Avancement global de la production annuelle</span>
                <span className="text-[#E9F056]">
                  {progressPercent}% complété ({totalPublished + totalDrafts} / {totalYearGoal} jours)
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/15 p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF5C34] via-[#E9F056] to-[#AEB8A0] transition-all duration-500 shadow-xs"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* 12-MONTH HORIZONTAL SWITCHER BAR */}
          <div className="rounded-3xl border border-[#E8E4DD] bg-white p-3 sm:p-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E8E4DD]">
              <div className="flex items-center gap-2">
                <CalendarIcon className="size-4 text-[#FF5C34]" />
                <span className="text-xs sm:text-sm font-black text-[#351E28]">
                  Sélectionner un mois de l&apos;année 2026 :
                </span>
              </div>

              {/* Quick Prev / Current / Next Controls */}
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  disabled={currentMonthIndex === 0}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E8E4DD] bg-[#FAF9F5] px-2.5 py-1.5 font-bold text-[#351E28] hover:bg-[#F7EFF3] disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft className="size-3.5" />
                  <span className="hidden xs:inline">Précédent</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMonthId('aout')}
                  className={cn(
                    'rounded-xl px-3 py-1.5 font-bold transition-all',
                    selectedMonthId === 'aout'
                      ? 'bg-[#351E28] text-white shadow-xs'
                      : 'border border-[#E8E4DD] bg-white text-[#351E28] hover:bg-[#FAF9F5]',
                  )}
                >
                  Ce mois-ci (Août)
                </button>

                <button
                  type="button"
                  onClick={handleNextMonth}
                  disabled={currentMonthIndex === monthsData.length - 1}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E8E4DD] bg-[#FAF9F5] px-2.5 py-1.5 font-bold text-[#351E28] hover:bg-[#F7EFF3] disabled:opacity-40 transition-colors"
                >
                  <span className="hidden xs:inline">Suivant</span>
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Scrollable Month Pills Carousel */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pt-3 pb-1 scrollbar-none">
              {monthsData.map((m) => {
                const isSelected = m.id === selectedMonthId
                const isComplete = m.published === m.days

                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMonthId(m.id)}
                    className={cn(
                      'shrink-0 flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-black transition-all duration-200',
                      isSelected
                        ? 'bg-[#351E28] text-white shadow-sm scale-[1.02]'
                        : 'bg-[#FAF9F5] text-[#351E28] hover:bg-[#F7EFF3] hover:text-[#FF5C34] border border-[#E8E4DD]',
                    )}
                  >
                    <span>{m.short}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.2 text-[10px] font-black',
                        isSelected
                          ? 'bg-[#E9F056] text-[#351E28]'
                          : isComplete
                          ? 'bg-[#FBFDEB] text-[#351E28]'
                          : 'bg-white text-[#6B5F64] border border-[#E8E4DD]',
                      )}
                    >
                      {m.published}/{m.days}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* ACTIVE MONTH HEADER + CONTROLS (Filters + View Switcher) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E4DD] pb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-[#351E28]">
                  {currentMonth.name}
                </h2>
                <span className="rounded-full bg-[#F3F6F0] border border-[#AEB8A0] px-3 py-0.5 text-xs font-black text-[#47533B]">
                  {currentMonth.days} jours au programme
                </span>
              </div>
              <p className="mt-1 text-xs text-[#6B5F64] font-medium">
                Affichage des méditations exclusives de {currentMonth.name} · {filteredMeditations.length} éléments visibles
              </p>
            </div>

            {/* Right controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Status Filter Tabs */}
              <div className="flex items-center rounded-2xl border border-[#E8E4DD] bg-white p-1 shadow-xs">
                {[
                  { id: 'all', label: `Toutes (${currentMonth.days})` },
                  { id: 'published', label: `Publiées (${currentMonth.published})` },
                  { id: 'draft', label: `Brouillons (${currentMonth.drafts})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id as StatusFilter)}
                    className={cn(
                      'rounded-xl px-3 sm:px-4 py-1.5 text-xs font-black transition-all',
                      statusFilter === f.id
                        ? 'bg-[#351E28] text-white shadow-xs'
                        : 'text-[#6B5F64] hover:text-[#351E28]',
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* View Switcher */}
              <div className="flex items-center rounded-2xl border border-[#E8E4DD] bg-white p-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title="Vue Grille de Cartes"
                  className={cn(
                    'grid size-8.5 place-items-center rounded-xl text-xs font-bold transition-colors',
                    viewMode === 'grid'
                      ? 'bg-[#351E28] text-white font-black'
                      : 'text-[#6B5F64] hover:text-[#351E28]',
                  )}
                >
                  <LayoutGrid className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('calendar')}
                  title="Vue Calendrier du Mois"
                  className={cn(
                    'grid size-8.5 place-items-center rounded-xl text-xs font-bold transition-colors',
                    viewMode === 'calendar'
                      ? 'bg-[#351E28] text-white font-black'
                      : 'text-[#6B5F64] hover:text-[#351E28]',
                  )}
                >
                  <CalendarDays className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* VIEW 1: GRID MODE */}
          {viewMode === 'grid' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {filteredMeditations.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredMeditations.map((m) => (
                    <MeditationCard key={`${m.month}-${m.day}-${m.title}`} meditation={m} />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-[#E8E4DD] bg-white p-12 text-center">
                  <p className="text-sm font-bold text-[#351E28]">
                    Aucune méditation trouvée pour « {search} » en {currentMonth.name}
                  </p>
                  <p className="mt-1 text-xs text-[#6B5F64]">
                    Essayez un autre mot-clé ou réinitialisez les filtres.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('')
                      setStatusFilter('all')
                    }}
                    className="mt-4 inline-flex items-center rounded-2xl bg-[#FF5C34] px-4 py-2 text-xs font-black text-white"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: CALENDAR 365 DAYS MODE */}
          {viewMode === 'calendar' && (
            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-8 shadow-xs space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg sm:text-xl font-black text-[#351E28]">
                    Grille Calendrier · {currentMonth.name}
                  </h3>
                  <span className="rounded-full bg-[#F3F6F0] border border-[#AEB8A0] px-3 py-0.5 text-xs font-black text-[#47533B]">
                    {currentMonth.days} jours programmés
                  </span>
                </div>

                {/* Quick month switchers inside calendar */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={currentMonthIndex === 0}
                    className="grid size-9 place-items-center rounded-2xl border border-[#E8E4DD] text-[#351E28] hover:bg-[#FAF9F5] disabled:opacity-40 transition-colors"
                    title="Mois précédent"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <span className="text-xs font-black text-[#351E28] px-2">{currentMonth.name}</span>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    disabled={currentMonthIndex === monthsData.length - 1}
                    className="grid size-9 place-items-center rounded-2xl border border-[#E8E4DD] text-[#351E28] hover:bg-[#FAF9F5] disabled:opacity-40 transition-colors"
                    title="Mois suivant"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold border-b border-[#E8E4DD] pb-3 text-[#6B5F64]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#E9F056] border border-[#351E28]/40" />
                  <span className="text-[#351E28] font-bold">Publié &amp; Validé (Prêt)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#FF5C34]" />
                  <span className="text-[#351E28] font-bold">Brouillon en cours</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#E8E4DD]" />
                  <span>À composer</span>
                </span>
              </div>

              {/* Month Days Grid */}
              <div className="grid grid-cols-7 gap-2 sm:gap-3 text-center">
                {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => (
                  <div key={d} className="text-xs font-black text-[#6B5F64] py-1 uppercase tracking-wider">
                    {d}
                  </div>
                ))}

                {Array.from({ length: currentMonth.days }, (_, i) => {
                  const day = i + 1
                  const isPublished = day <= currentMonth.published
                  const isDraft = !isPublished && day <= (currentMonth.published + currentMonth.drafts)

                  return (
                    <Link
                      key={day}
                      href={`/editeur?day=${day}&month=${encodeURIComponent(currentMonth.short)}&title=Méditation du ${day} ${currentMonth.short}`}
                      className={cn(
                        'group rounded-2xl border p-2.5 sm:p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs min-h-[84px] flex flex-col justify-between',
                        isPublished
                          ? 'border-[#E9F056] bg-[#FBFDEB] text-[#351E28] hover:border-[#351E28]'
                          : isDraft
                          ? 'border-[#FF5C34]/40 bg-[#FFF2EE] text-[#FF5C34] hover:border-[#FF5C34]'
                          : 'border-[#E8E4DD] bg-white text-[#6B5F64] hover:bg-[#FAF9F5]',
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-black">{day}</span>
                        <span
                          className={cn(
                            'size-2 rounded-full',
                            isPublished
                              ? 'bg-[#E9F056] border border-[#351E28]/40'
                              : isDraft
                              ? 'bg-[#FF5C34]'
                              : 'bg-[#E8E4DD]',
                          )}
                        />
                      </div>
                      <p className="text-[10.5px] font-black line-clamp-1 group-hover:underline">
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

      {/* Push Notification Scheduler Modal */}
      <PushNotificationModal
        isOpen={showPushModal}
        onClose={() => setShowPushModal(false)}
        meditationTitle="Choix radical"
        verseReference="Jean 15:5"
        publishDate={`31 ${currentMonth.name.toLowerCase()}`}
        onToast={showToast}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl bg-[#351E28] px-5 py-3 text-xs font-black text-[#E9F056] shadow-xl animate-in fade-in slide-in-from-bottom-2 border border-[#E9F056]/30">
          {toastMessage}
        </div>
      )}
    </div>
  )
}
