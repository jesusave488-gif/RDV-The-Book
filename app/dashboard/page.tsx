'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import {
  LayoutGrid,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  Clock,
  AlertCircle,
  Bell,
  Sparkles,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { DashboardTopbar } from '@/components/dashboard-topbar'
import { MeditationCard, type Meditation } from '@/components/meditation-card'
import { PushNotificationModal } from '@/components/push-notification-modal'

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
  { id: 'aout', name: 'Août 2026', short: 'Août', days: 31, published: 26, drafts: 5 },
  { id: 'septembre', name: 'Septembre 2026', short: 'Sept', days: 30, published: 18, drafts: 8 },
  { id: 'octobre', name: 'Octobre 2026', short: 'Oct', days: 31, published: 10, drafts: 12 },
  { id: 'novembre', name: 'Novembre 2026', short: 'Nov', days: 30, published: 4, drafts: 10 },
  { id: 'decembre', name: 'Décembre 2026', short: 'Déc', days: 31, published: 0, drafts: 0 },
]

const CURRENT_MONTH_ID = 'novembre'
const CALENDAR_YEAR = 2026

/** Nombre de cases vides avant le 1er du mois (semaine commençant le lundi). */
function leadingBlankDays(monthIndex: number) {
  return (new Date(CALENDAR_YEAR, monthIndex, 1).getDay() + 6) % 7
}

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
  novembre: [
    'Une lampe pour le chemin',
    'Reconnaissance matinale',
    'Paix dans la tempête',
    'Bâtir sur le roc',
    'Le grain de sénevé',
    'Le sel de la terre',
    'La grâce suffit',
  ],
}

function generateMonthMeditations(
  monthId: string,
  monthName: string,
  daysCount: number,
  publishedCount: number,
  draftsCount: number,
): Meditation[] {
  const titles = sampleThemes[monthId] || [
    'Lumière et vérité',
    'La promesse divine',
    'Marcher par la foi',
    'Le don de la paix',
    'Une espérance ferme',
    'La sagesse du cœur',
    'La joie partagée',
  ]

  const monthShort = monthName.split(' ')[0].toLowerCase()
  const results: Meditation[] = []
  const coveredCount = Math.min(daysCount, publishedCount + draftsCount)

  for (let dayNum = 1; dayNum <= coveredCount; dayNum++) {
    const isPublished = dayNum <= publishedCount
    const title = titles[(dayNum - 1) % titles.length] || `Méditation du jour ${dayNum}`
    results.push({
      day: String(dayNum),
      month: monthShort,
      title,
      status: isPublished ? 'Publié' : 'Brouillon',
      thumb: thumbs[(dayNum - 1) % thumbs.length],
    })
  }

  return results
}

export type StatusFilter = 'all' | 'published' | 'draft' | 'missing'
export type ViewMode = 'grid' | 'calendar'

export default function DashboardPage() {
  const [selectedMonthId, setSelectedMonthId] = useState<string>(CURRENT_MONTH_ID)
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

  const currentMonthIndex = monthsData.findIndex((m) => m.id === selectedMonthId)
  const currentMonth = monthsData[currentMonthIndex] || monthsData[7]

  // Garde la pastille du mois sélectionné visible dans le carrousel
  useEffect(() => {
    document
      .getElementById(`month-pill-${selectedMonthId}`)
      ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [selectedMonthId])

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

  const monthMeditations = useMemo(() => {
    return generateMonthMeditations(
      currentMonth.id,
      currentMonth.name,
      currentMonth.days,
      currentMonth.published,
      currentMonth.drafts,
    )
  }, [currentMonth])

  const coveredDaysCount = currentMonth.published + currentMonth.drafts
  const missingDaysCount = Math.max(0, currentMonth.days - coveredDaysCount)
  const missingDaysList = useMemo(() => {
    const list: number[] = []
    for (let day = coveredDaysCount + 1; day <= currentMonth.days; day++) {
      list.push(day)
    }
    return list
  }, [coveredDaysCount, currentMonth.days])

  const missingDayCards: Meditation[] = useMemo(() => {
    return missingDaysList.map((day) => ({
      day: String(day),
      month: currentMonth.name.split(' ')[0].toLowerCase(),
      title: `Méditation du jour ${day}`,
      status: 'À composer' as const,
      thumb: thumbs[day % thumbs.length],
    }))
  }, [missingDaysList, currentMonth])

  const filteredMeditations = useMemo(() => {
    if (statusFilter === 'missing') {
      const q = search.toLowerCase().trim()
      if (!q) return missingDayCards
      return missingDayCards.filter((m) => m.title.toLowerCase().includes(q) || m.day.includes(q))
    }

    return monthMeditations.filter((m) => {
      if (statusFilter === 'published' && m.status !== 'Publié') return false
      if (statusFilter === 'draft' && m.status !== 'Brouillon') return false
      const q = search.toLowerCase().trim()
      if (!q) return true
      return m.title.toLowerCase().includes(q) || m.day.includes(q)
    })
  }, [monthMeditations, search, statusFilter, missingDayCards])

  const totalPublished = useMemo(() => monthsData.reduce((acc, m) => acc + m.published, 0), [])
  const totalDrafts = useMemo(() => monthsData.reduce((acc, m) => acc + m.drafts, 0), [])
  const totalYearGoal = 365
  const totalMissing = Math.max(0, totalYearGoal - (totalPublished + totalDrafts))
  const progressPercent = Math.round(((totalPublished + totalDrafts) / totalYearGoal) * 100)

  return (
    <div className="landing flex min-h-dvh flex-col bg-[#FBFBFD] text-[var(--ink)] lg:flex-row">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar searchQuery={search} onSearchChange={setSearch} />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-7 sm:px-8 sm:py-9 space-y-7">
          
          {/* Apple-style Master Executive Banner */}
          <div className="relative overflow-hidden rounded-[32px] border border-[var(--hairline)] bg-white p-6 sm:p-9 shadow-[0_10px_35px_-10px_rgba(11,22,48,0.05)]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-[#3C76F1]">
                    Programme Annuel
                  </span>
                  <span className="text-[var(--ink-3)]">·</span>
                  <span className="text-[12px] font-medium text-[var(--ink-2)]">
                    14 pays d’Afrique francophone
                  </span>
                </div>

                <h1 className="headline text-[32px] sm:text-[40px] tracking-tight">
                  Calendrier <span className="text-gradient">365 Jours</span>
                </h1>

                <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--ink-2)]">
                  Suivi de composition et de publication pour chaque matin de l’année. Chaque jour doit être prêt pour nourrir des milliers de jeunes.
                </p>

                {/* Badges métriques discrets */}
                <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-[13px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-3 py-1 font-semibold text-[#1E824C]">
                    <span className="size-2 rounded-full bg-[#1DB954]" />
                    <strong>{totalPublished}</strong> publiées
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E5] px-3 py-1 font-semibold text-[#C76A00]">
                    <span className="size-2 rounded-full bg-[#FF9F0A]" />
                    <strong>{totalDrafts}</strong> brouillons
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper)] px-3 py-1 font-medium text-[var(--ink-3)] border border-[var(--hairline)]">
                    <strong>{totalMissing}</strong> à composer
                  </span>
                </div>
              </div>

              {/* Actions Rapides */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                <Link
                  href="/editeur?new=true"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#3C76F1] px-6 text-[14px] font-medium text-white shadow-[0_4px_16px_-4px_rgba(60,118,241,0.5)] transition-all hover:bg-[#2F66DB] active:scale-[0.98]"
                >
                  <Plus className="size-4" />
                  <span>Composer pour aujourd’hui</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setShowPushModal(true)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-4 text-[13px] font-medium text-[var(--ink-2)] transition-colors hover:bg-white hover:text-[var(--ink)]"
                >
                  <Bell className="size-3.5 text-[#3C76F1]" />
                  <span>Tester une alerte push</span>
                </button>
              </div>
            </div>

            {/* Apple Multi-segment Progress Bar */}
            <div className="mt-8 pt-6 border-t border-[var(--hairline)] space-y-2">
              <div className="flex items-center justify-between text-[12px] font-medium text-[var(--ink-2)]">
                <span>Progression de l’année</span>
                <span className="font-semibold text-[var(--ink)]">
                  {progressPercent}% complété ({totalPublished + totalDrafts} / {totalYearGoal} jours)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0F2F6] flex">
                <div
                  className="h-full bg-[#1DB954] transition-all duration-500"
                  style={{ width: `${(totalPublished / totalYearGoal) * 100}%` }}
                  title={`${totalPublished} publiées`}
                />
                <div
                  className="h-full bg-[#FF9F0A] transition-all duration-500"
                  style={{ width: `${(totalDrafts / totalYearGoal) * 100}%` }}
                  title={`${totalDrafts} brouillons`}
                />
              </div>
            </div>
          </div>

          {/* 12-Month Segmented Carousel */}
          <div className="rounded-[28px] border border-[var(--hairline)] bg-white p-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--hairline)]">
              <span className="text-[13px] font-semibold text-[var(--ink)]">
                Sélection du mois :
              </span>

              <div className="flex items-center gap-2 text-[12px]">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  disabled={currentMonthIndex === 0}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 py-1 font-medium text-[var(--ink-2)] hover:bg-white disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft className="size-3.5" />
                  <span>Précédent</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMonthId(CURRENT_MONTH_ID)}
                  className={`rounded-full px-3 py-1 font-medium transition-all ${
                    selectedMonthId === CURRENT_MONTH_ID
                      ? 'bg-[var(--ink)] text-white'
                      : 'border border-[var(--hairline)] bg-white text-[var(--ink-2)] hover:bg-[var(--paper)]'
                  }`}
                >
                  Mois en cours
                </button>

                <button
                  type="button"
                  onClick={handleNextMonth}
                  disabled={currentMonthIndex === monthsData.length - 1}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 py-1 font-medium text-[var(--ink-2)] hover:bg-white disabled:opacity-40 transition-colors"
                >
                  <span>Suivant</span>
                  <ChevronRight className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Scrollable Month Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3 pb-1 scrollbar-none">
              {monthsData.map((m) => {
                const isSelected = m.id === selectedMonthId
                const isComplete = m.published === m.days

                return (
                  <button
                    key={m.id}
                    id={`month-pill-${m.id}`}
                    type="button"
                    onClick={() => setSelectedMonthId(m.id)}
                    className={`shrink-0 flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${
                      isSelected
                        ? 'bg-[var(--ink)] text-white shadow-xs'
                        : 'bg-[var(--paper)] text-[var(--ink-2)] hover:bg-[#F0F2F6] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{m.short}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : isComplete
                          ? 'bg-[#E9F7EF] text-[#1E824C]'
                          : 'bg-white text-[var(--ink-3)]'
                      }`}
                    >
                      {m.published}/{m.days}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active Month Header + Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="headline text-[24px] sm:text-[28px] tracking-tight text-[var(--ink)]">
                  {currentMonth.name}
                </h2>
                <span className="rounded-full bg-[var(--paper)] border border-[var(--hairline)] px-3 py-0.5 text-[12px] font-medium text-[var(--ink-2)]">
                  {currentMonth.days} jours au programme
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[var(--ink-3)]">
                {filteredMeditations.length} élément(s) affiché(s)
              </p>
            </div>

            {/* Right Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Segmented Filter */}
              <div className="flex items-center rounded-full bg-[#F0F2F6] p-1 text-[12px] font-semibold">
                {[
                  { id: 'all', label: `Rédigées (${coveredDaysCount})` },
                  { id: 'published', label: `Publiées (${currentMonth.published})` },
                  { id: 'draft', label: `Brouillons (${currentMonth.drafts})` },
                  { id: 'missing', label: `À composer (${missingDaysCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id as StatusFilter)}
                    className={`rounded-full px-3 py-1.5 transition-all ${
                      statusFilter === f.id
                        ? 'bg-white text-[var(--ink)] shadow-xs'
                        : f.id === 'missing' && missingDaysCount > 0
                        ? 'text-[#FF4040]'
                        : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* View Switcher Segmented */}
              <div className="flex items-center rounded-full bg-[#F0F2F6] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title="Vue Grille"
                  className={`grid size-7.5 place-items-center rounded-full transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-[var(--ink)] shadow-xs' : 'text-[var(--ink-3)]'
                  }`}
                >
                  <LayoutGrid className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('calendar')}
                  title="Vue Calendrier"
                  className={`grid size-7.5 place-items-center rounded-full transition-colors ${
                    viewMode === 'calendar' ? 'bg-white text-[var(--ink)] shadow-xs' : 'text-[var(--ink-3)]'
                  }`}
                >
                  <CalendarDays className="size-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Continuity Status Pill */}
          {missingDaysCount === 0 ? (
            <div className="flex items-center justify-between rounded-2xl border border-[#E9F7EF] bg-[#E9F7EF]/40 px-4 py-3 text-[13px] text-[#1E824C]">
              <div className="flex items-center gap-2">
                <Check className="size-4 text-[#1DB954]" strokeWidth={2.5} />
                <span className="font-medium">
                  Continuité assurée : 100% des {currentMonth.days} jours de {currentMonth.name} sont rédigés.
                </span>
              </div>
              <span className="text-[12px] font-semibold text-[#1DB954]">Zéro rupture</span>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#FFF4E5] bg-[#FFF4E5]/60 px-4 py-3 text-[13px]">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="size-4 text-[#FF9F0A] shrink-0" />
                <div>
                  <p className="font-semibold text-[var(--ink)]">
                    {missingDaysCount} jour(s) sans méditation détecté(s) en {currentMonth.name}
                  </p>
                  <p className="text-[12px] text-[var(--ink-2)]">
                    Jours concernés : {missingDaysList.slice(0, 6).map((d) => `Jour ${d}`).join(', ')}
                    {missingDaysList.length > 6 ? '…' : ''}
                  </p>
                </div>
              </div>
              <Link
                href={`/editeur?new=true&day=${missingDaysList[0] || 1}&month=${encodeURIComponent(
                  currentMonth.name.split(' ')[0].toLowerCase(),
                )}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#3C76F1] px-4 py-1.5 text-[12px] font-medium text-white shadow-xs hover:bg-[#2F66DB] transition-all self-start sm:self-auto"
              >
                <Plus className="size-3.5" />
                <span>Rédiger Jour {missingDaysList[0] || 1}</span>
              </Link>
            </div>
          )}

          {/* VIEW 1: GRID MODE */}
          {viewMode === 'grid' && (
            <div className="animate-in fade-in duration-300">
              {filteredMeditations.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredMeditations.map((m) => (
                    <MeditationCard key={`${m.month}-${m.day}-${m.title}`} meditation={m} />
                  ))}
                </div>
              ) : (
                <div className="rounded-[28px] border border-dashed border-[var(--hairline)] bg-white p-12 text-center">
                  <p className="text-[15px] font-semibold text-[var(--ink)]">
                    Aucune méditation trouvée pour « {search} » en {currentMonth.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('')
                      setStatusFilter('all')
                    }}
                    className="mt-4 inline-flex items-center rounded-full bg-[#3C76F1] px-5 py-2 text-[13px] font-medium text-white shadow-xs hover:bg-[#2F66DB]"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: CALENDAR MONTH GRID */}
          {viewMode === 'calendar' && (
            <div className="rounded-[28px] border border-[var(--hairline)] bg-white p-6 shadow-xs animate-in fade-in duration-300 space-y-4">
              <div className="grid grid-cols-7 gap-2 text-center text-[12px] font-semibold text-[var(--ink-3)] uppercase tracking-wider pb-2 border-b border-[var(--hairline)]">
                <span>Lun</span>
                <span>Mar</span>
                <span>Mer</span>
                <span>Jeu</span>
                <span>Ven</span>
                <span>Sam</span>
                <span>Dim</span>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: leadingBlankDays(currentMonthIndex) }, (_, i) => (
                  <span key={`blank-${i}`} aria-hidden />
                ))}
                {Array.from({ length: currentMonth.days }, (_, i) => i + 1).map((dayNum) => {
                  const med = monthMeditations.find((m) => m.day === String(dayNum))
                  const isPub = med?.status === 'Publié'
                  const isDft = med?.status === 'Brouillon'
                  const isMiss = !med

                  return (
                    <Link
                      key={dayNum}
                      href={
                        med
                          ? `/editeur?title=${encodeURIComponent(med.title)}&day=${dayNum}&month=${encodeURIComponent(
                              currentMonth.name.split(' ')[0].toLowerCase(),
                            )}`
                          : `/editeur?new=true&day=${dayNum}&month=${encodeURIComponent(currentMonth.name.split(' ')[0].toLowerCase())}`
                      }
                      className={`group relative flex flex-col justify-between aspect-square rounded-2xl p-2.5 border transition-all ${
                        isPub
                          ? 'border-[var(--hairline)] bg-[#FBFBFD] hover:border-[#1DB954] hover:bg-white'
                          : isDft
                          ? 'border-[var(--hairline)] bg-[#FFFBF5] hover:border-[#FF9F0A] hover:bg-white'
                          : 'border-dashed border-[#CED3DD] bg-[#FAFAFA] hover:border-[#3C76F1] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-[var(--ink)]">{dayNum}</span>
                        <span
                          className={`size-1.5 rounded-full ${
                            isPub ? 'bg-[#1DB954]' : isDft ? 'bg-[#FF9F0A]' : 'bg-[#FF4040]'
                          }`}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium text-[var(--ink-2)] group-hover:text-[var(--ink)]">
                          {med ? med.title : 'À rédiger'}
                        </p>
                      </div>

                      <span className="text-[9px] uppercase tracking-wider text-[var(--ink-3)]">
                        {isPub ? 'Publié' : isDft ? 'Brouillon' : '+ Écrire'}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

        </main>
      </div>

      {showPushModal && (
        <PushNotificationModal
          isOpen={showPushModal}
          onClose={() => setShowPushModal(false)}
          meditationTitle="Choix radical"
          verseReference="Josué 24:15"
          publishDate={`15 ${currentMonth.name}`}
          onToast={showToast}
        />
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--ink)] px-5 py-2.5 text-[13px] font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
