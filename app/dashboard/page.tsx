'use client'

import { useState, useMemo } from 'react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { DashboardTopbar } from '@/components/dashboard-topbar'
import { MeditationCard, type Meditation } from '@/components/meditation-card'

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

function MonthSection({
  title,
  count,
  meditations,
}: {
  title: string
  count: string
  meditations: Meditation[]
}) {
  if (meditations.length === 0) return null

  return (
    <section className="mb-10 animate-in fade-in duration-300">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-base font-bold text-foreground">{title}</h2>
        <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-xs font-bold text-rdv-green">
          {count}
        </span>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {meditations.map((m) => (
          <MeditationCard key={`${m.month}-${m.day}-${m.title}`} meditation={m} />
        ))}
      </div>
    </section>
  )
}

export default function DashboardPage() {
  const [search, setSearch] = useState('')

  const filteredAout = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return allAoutMeditations
    return allAoutMeditations.filter(
      (m) => m.title.toLowerCase().includes(q) || m.day.includes(q),
    )
  }, [search])

  const filteredJuillet = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return allJuilletMeditations
    return allJuilletMeditations.filter(
      (m) => m.title.toLowerCase().includes(q) || m.day.includes(q),
    )
  }, [search])

  const totalCount = filteredAout.length + filteredJuillet.length

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar searchQuery={search} onSearchChange={setSearch} />

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {/* Page heading */}
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Méditations
              </h1>
              <p className="mt-1 text-xs text-muted-foreground font-medium">
                {totalCount} méditation{totalCount > 1 ? 's' : ''} affichée{totalCount > 1 ? 's' : ''} · Année 2026
              </p>
            </div>
          </div>

          <MonthSection
            title="Août 2026"
            count={`${filteredAout.length} méditations`}
            meditations={filteredAout}
          />

          <MonthSection
            title="Juillet 2026"
            count={`${filteredJuillet.length} méditations`}
            meditations={filteredJuillet}
          />

          {totalCount === 0 && (
            <div className="rounded-3xl border border-dashed border-border p-12 text-center">
              <p className="text-sm font-semibold text-foreground">Aucune méditation trouvée pour « {search} »</p>
              <p className="mt-1 text-xs text-muted-foreground">Essayez un autre mot-clé ou effacez la recherche.</p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 inline-flex items-center rounded-xl bg-rdv-green-soft px-4 py-2 text-xs font-bold text-rdv-green"
              >
                Effacer la recherche
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
