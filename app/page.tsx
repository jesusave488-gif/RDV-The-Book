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

const aoutMeditations = buildMeditations(aoutTitles, 'août', 31)
const juilletMeditations = buildMeditations(juilletTitles, 'juil.', 31)

function MonthSection({
  title,
  count,
  meditations,
}: {
  title: string
  count: string
  meditations: Meditation[]
}) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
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
  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar />

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {/* Page heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Méditations
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              365 méditations · Année 2026
            </p>
          </div>

          <MonthSection
            title="Août 2026"
            count="31 méditations"
            meditations={aoutMeditations}
          />

          <MonthSection
            title="Juillet 2026"
            count="31 méditations"
            meditations={juilletMeditations}
          />
        </main>
      </div>
    </div>
  )
}
