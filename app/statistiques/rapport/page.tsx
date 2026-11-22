'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft, Download } from 'lucide-react'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { Flag } from '@/components/mobile-app/flags'
import { PLATFORM_FONT, readSession } from '@/components/platform/shell'
import { cn } from '@/lib/utils'
import { COUNTRIES } from '@/lib/mobile-app-data'
import { MONTHS, parseIso, shortDate, usePlatformDays } from '@/lib/platform-store'
import { COUNTRY_STATS, DAILY, HYMN_PLAYS, TOP_VERSES, type DayStats } from '@/lib/stats-demo'
import { WALL_POSTS, useLigues, useTestimonies, useWall, whatsappDigits } from '@/lib/community-store'

/* Plateforme · Rapport d'activité : tout ce que montre la page Statistiques (et l'état de la
   Communauté et des Ligues), mis en page en A4 pour être imprimé ou enregistré en PDF. */

const nf = new Intl.NumberFormat('fr-FR')
const pct = (a: number, b: number) => Math.round((a / Math.max(1, b)) * 100)
const STEPS = [
  { label: 'Fais une pause', color: '#0AA7AB', tint: '#E3F8F5' },
  { label: 'Lis ta Bible', color: '#0168FF', tint: '#EAF2FF' },
  { label: 'Médite', color: '#4F5BD5', tint: '#ECEDFD' },
  { label: 'Vis-le', color: '#12C981', tint: '#DDF5E7' },
]
const PERIODS = [
  { id: 7, label: '7 derniers jours' },
  { id: 30, label: '30 derniers jours' },
  { id: 0, label: 'Depuis le lancement' },
] as const

const longFr = (date: string) => {
  const { d, m, y } = parseIso(date)
  return `${d === 1 ? '1er' : d} ${MONTHS[m]} ${y}`
}

export default function RapportPage() {
  return (
    <Suspense fallback={null}>
      <Rapport />
    </Suspense>
  )
}

function Rapport() {
  const params = useSearchParams()
  const router = useRouter()
  const raw = Number(params.get('periode') ?? 30)
  const period = ([7, 30, 0] as const).includes(raw as 7 | 30 | 0) ? (raw as 7 | 30 | 0) : 30
  const { day } = usePlatformDays()
  const wall = useWall()
  const ligues = useLigues()
  const testimonies = useTestimonies()
  const [author, setAuthor] = useState('')
  const [generated, setGenerated] = useState('')
  useEffect(() => {
    setAuthor(readSession().name)
    setGenerated(new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }))
  }, [])

  const rows = useMemo(() => (period ? DAILY.slice(-period) : DAILY), [period])
  const t = useMemo(() => {
    const started = rows.reduce((s, d) => s + d.started, 0)
    const finished = rows.reduce((s, d) => s + d.finished, 0)
    const sum = (k: keyof Pick<DayStats, 'challenges' | 'bookAnswers' | 'shares' | 'catchUps'>) => rows.reduce((s, d) => s + d[k], 0)
    const steps = [0, 1, 2, 3].map((i) => rows.reduce((s, d) => s + d.steps[i], 0)) as [number, number, number, number]
    const ranked = [...rows].sort((a, b) => b.finished / b.started - a.finished / a.started)
    const drops = steps.slice(1).map((v, i) => ({ step: STEPS[i + 1].label, lost: steps[i] - v }))
    return {
      started,
      finished,
      avg: Math.round(started / rows.length),
      rate: pct(finished, started),
      challenges: sum('challenges'),
      bookAnswers: sum('bookAnswers'),
      shares: sum('shares'),
      catchUps: sum('catchUps'),
      steps,
      best: ranked.slice(0, 5),
      worst: ranked.slice(-5).reverse(),
      worstStep: drops.reduce((a, b) => (b.lost > a.lost ? b : a)),
      peak: rows.reduce((a, b) => (b.finished > a.finished ? b : a)),
    }
  }, [rows])

  const countries = [...COUNTRY_STATS].sort((a, b) => b.completion - a.completion)
  const online = WALL_POSTS.filter((p) => !wall.removed[p.id])
  const prayers = online.reduce((s, p) => s + p.count, 0)
  const handled = Object.keys(wall.kept).length + Object.keys(wall.removed).length
  const withNumber = Object.values(ligues).filter((l) => whatsappDigits(l.whatsapp).length >= 8).length
  const from = rows[0].date
  const to = rows[rows.length - 1].date
  const title = (date: string) => day(date).title || 'Méditation'

  return (
    <div className="report min-h-dvh bg-[#E6EBF2] pb-[40px] text-[#0B1630] antialiased print:bg-white print:pb-0" style={PLATFORM_FONT}>
      {/* Barre d'outils (absente du PDF) */}
      <div className="no-print sticky top-0 z-10 border-b border-black/5 bg-[#001530] text-white">
        <div className="mx-auto flex max-w-[860px] flex-wrap items-center gap-[10px] px-[16px] py-[12px]">
          <Link href="/statistiques" className="flex h-[38px] items-center gap-[7px] rounded-full bg-white/10 px-[14px] text-[13.5px] font-semibold hover:bg-white/15">
            <ArrowLeft className="size-[16px]" />
            Statistiques
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] font-bold">Rapport d’activité</p>
            <p className="text-[12px] text-white/60">3 pages A4 · aperçu avant téléchargement</p>
          </div>
          <select
            value={period}
            onChange={(e) => router.replace(`/statistiques/rapport?periode=${e.target.value}`)}
            aria-label="Période du rapport"
            className="h-[38px] rounded-full bg-white/10 px-[14px] text-[13.5px] font-semibold text-white outline-none [&>option]:text-[#0B1630]"
          >
            {PERIODS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-[38px] items-center gap-[7px] rounded-full bg-[#0168FF] px-[16px] text-[13.5px] font-semibold hover:bg-[#005CE6]"
          >
            <Download className="size-[16px]" />
            Télécharger en PDF
          </button>
        </div>
      </div>

      {/* ---------------- Page 1 : l'essentiel ---------------- */}
      <Page n={1}>
        <header className="rounded-[6mm] bg-[#001530] p-[8mm] text-white">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-[2.5mm]">
              <span className="grid size-[9mm] place-items-center rounded-[2.5mm] bg-[#0168FF]">
                <Leaves className="size-[5mm]" />
              </span>
              <span className="text-[11pt] font-bold">RDV The App</span>
            </span>
            <span className="text-[8.5pt] text-white/60">Ligue pour la Lecture de la Bible · 14 pays</span>
          </div>
          <h1 className="mt-[8mm] text-[24pt] font-bold leading-[1.1] tracking-[-0.02em]">Rapport d’activité</h1>
          <p className="mt-[2mm] text-[11pt] text-white/75">
            Du {longFr(from)} au {longFr(to)} · {rows.length} jours
          </p>
          <p className="mt-[1mm] text-[8.5pt] text-white/50">
            Préparé le {generated}
            {author ? ` par ${author}` : ''}
          </p>
        </header>

        <H2>L’essentiel</H2>
        <div className="grid grid-cols-4 gap-[3mm]">
          <Tile tint="#DCE9FF" label="Jeunes par jour" value={nf.format(t.avg)} note="en moyenne" />
          <Tile tint="#D6F5E6" label="Méditations terminées" value={nf.format(t.finished)} note={`sur ${rows.length} jours`} />
          <Tile tint="#E8DEFF" label="Vont jusqu’au bout" value={`${t.rate} %`} note="de ceux qui commencent" />
          <Tile tint="#FFE7C7" label="Relèvent le défi" value={`${pct(t.challenges, t.finished)} %`} note="de ceux qui terminent" />
        </div>

        <H2>Jour après jour</H2>
        <MiniChart rows={rows} />

        <div className="mt-[6mm] grid grid-cols-[1.2fr_1fr] gap-[6mm]">
          <div>
            <H3>Le parcours moyen</H3>
            <ol className="mt-[2mm] space-y-[2mm]">
              {STEPS.map((s, i) => (
                <li key={s.label}>
                  <div className="flex justify-between text-[8.5pt]">
                    <span className="font-semibold" style={{ color: s.color }}>
                      {i + 1}. {s.label}
                    </span>
                    <span>{pct(t.steps[i], t.steps[0])} %</span>
                  </div>
                  <div className="mt-[1mm] h-[2.2mm] overflow-hidden rounded-full" style={{ background: s.tint }}>
                    <div className="h-full rounded-full" style={{ width: `${pct(t.steps[i], t.steps[0])}%`, background: s.color }} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[4mm] bg-[#F1F5F9] p-[4mm]">
            <H3>À retenir</H3>
            <ul className="mt-[2mm] list-disc space-y-[1.5mm] pl-[4mm] text-[8.5pt] leading-[1.45]">
              <li>
                Le meilleur jour : <b>{shortDate(t.peak.date)}</b>, {nf.format(t.peak.finished)} méditations terminées (« {title(t.peak.date)} »).
              </li>
              <li>
                C’est à l’étape <b>« {t.worstStep.step} »</b> que l’on perd le plus de jeunes.
              </li>
              <li>
                Le pays où l’on va le plus jusqu’au bout : <b>{COUNTRIES.find((c) => c.id === countries[0].id)?.name}</b> ({countries[0].completion} %).
              </li>
              <li>
                {nf.format(t.shares)} images de verset partagées, {nf.format(t.catchUps)} méditations rattrapées.
              </li>
            </ul>
          </div>
        </div>
      </Page>

      {/* ---------------- Page 2 : les méditations ---------------- */}
      <Page n={2}>
        <H2 first>Les méditations</H2>
        <div className="grid grid-cols-4 gap-[3mm]">
          <Tile tint="#DDF5E7" label="Défis relevés" value={nf.format(t.challenges)} />
          <Tile tint="#ECEDFD" label="Réponses au livre" value={nf.format(t.bookAnswers)} />
          <Tile tint="#EAF2FF" label="Images partagées" value={nf.format(t.shares)} />
          <Tile tint="#F1F4F8" label="Rattrapages" value={nf.format(t.catchUps)} />
        </div>

        <H3 className="mt-[6mm]">Les plus suivies</H3>
        <MedTable rows={t.best} title={title} />
        <H3 className="mt-[5mm]">Celles où l’on décroche</H3>
        <MedTable rows={t.worst} title={title} />

        <div className="mt-[6mm] grid grid-cols-2 gap-[6mm]">
          <div>
            <H3>Versets les plus surlignés</H3>
            <ol className="mt-[2mm] space-y-[2mm]">
              {TOP_VERSES.map((v) => (
                <li key={v.ref} className="text-[8.5pt]">
                  <div className="flex justify-between">
                    <b>{v.ref}</b>
                    <span>{nf.format(v.count)}</span>
                  </div>
                  <p className="truncate italic text-[#4A5672]" style={{ fontFamily: 'Georgia, serif' }}>
                    « {v.text} »
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <H3>Cantiques de la pause</H3>
            <ol className="mt-[2mm] space-y-[2.5mm]">
              {HYMN_PLAYS.map((h) => (
                <li key={h.title} className="text-[8.5pt]">
                  <div className="flex justify-between">
                    <b>{h.title}</b>
                    <span>{nf.format(h.plays)} écoutes</span>
                  </div>
                  <div className="mt-[1mm] h-[2mm] overflow-hidden rounded-full bg-[#E3F8F5]">
                    <div className="h-full rounded-full bg-[#0AA7AB]" style={{ width: `${(h.plays / HYMN_PLAYS[0].plays) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Page>

      {/* ---------------- Page 3 : pays et communauté ---------------- */}
      <Page n={3}>
        <H2 first>Les 14 pays</H2>
        <table className="w-full text-[8.5pt]">
          <thead>
            <tr className="border-b-[0.4mm] border-[#0B1630] text-left">
              <th className="py-[1.5mm] font-semibold">Pays</th>
              <th className="py-[1.5mm] text-right font-semibold">Jeunes actifs</th>
              <th className="py-[1.5mm] pl-[5mm] font-semibold">Vont jusqu’au bout</th>
              <th className="py-[1.5mm] text-right font-semibold">Sur 30 j</th>
              <th className="py-[1.5mm] text-right font-semibold">WhatsApp Ligue</th>
            </tr>
          </thead>
          <tbody>
            {countries.map((r) => {
              const c = COUNTRIES.find((x) => x.id === r.id)!
              const ok = whatsappDigits(ligues[r.id].whatsapp).length >= 8
              return (
                <tr key={r.id} className="border-b border-[#E4EAF0]">
                  <td className="py-[1.4mm]">
                    <span className="flex items-center gap-[2mm] font-semibold">
                      <Flag id={r.id} className="h-[3mm] w-[4.4mm] rounded-[0.6mm]" />
                      {c.name}
                    </span>
                  </td>
                  <td className="py-[1.4mm] text-right tabular-nums">{nf.format(r.youth)}</td>
                  <td className="py-[1.4mm] pl-[5mm]">
                    <span className="flex items-center gap-[2mm]">
                      <span className="h-[1.6mm] w-[24mm] overflow-hidden rounded-full bg-[#DDF5E7]">
                        <span className="block h-full rounded-full bg-[#12C981]" style={{ width: `${r.completion}%` }} />
                      </span>
                      {r.completion} %
                    </span>
                  </td>
                  <td className={cn('py-[1.4mm] text-right font-semibold tabular-nums', r.trend >= 0 ? 'text-[#047857]' : 'text-[#A35400]')}>
                    {r.trend >= 0 ? '+' : ''}
                    {r.trend} %
                  </td>
                  <td className={cn('py-[1.4mm] text-right', ok ? 'text-[#047857]' : 'text-[#C62A2F]')}>{ok ? 'Renseigné' : 'Manquant'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="mt-[2mm] text-[7.5pt] text-[#5E7088]">
          {withNumber} Ligue{withNumber > 1 ? 's' : ''} sur 14 {withNumber > 1 ? 'ont' : 'a'} un numéro WhatsApp : sans numéro, le bouton « Contacter sur WhatsApp » de l’app ne mène à personne.
        </p>

        <H2>La communauté</H2>
        <div className="grid grid-cols-4 gap-[3mm]">
          <Tile tint="#D6F5E6" label="Messages en ligne" value={nf.format(online.length)} />
          <Tile tint="#DCE9FF" label="Prières reçues" value={nf.format(prayers)} />
          <Tile tint="#E8DEFF" label="Signalements traités" value={nf.format(handled)} />
          <Tile tint="#FFE7C7" label="Témoignages vidéo" value={nf.format(testimonies.filter((x) => x.published).length)} note="visibles dans l’app" />
        </div>

        <div className="mt-[8mm] rounded-[4mm] bg-[#F1F5F9] p-[4mm] text-[7.5pt] leading-[1.5] text-[#5E7088]">
          <p className="font-semibold text-[#0B1630]">Comment ces chiffres sont mesurés</p>
          <p className="mt-[1mm]">
            Les chiffres viennent de comptages anonymes envoyés par les téléphones (une méditation commencée, une étape atteinte, un défi accepté). Ils ne contiennent
            jamais le contenu des journaux ni l’identité des jeunes. Dans ce prototype, ce sont des données de démonstration.
          </p>
        </div>
      </Page>
    </div>
  )
}

/* ---------------- Mise en page A4 ---------------- */

function Page({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <section className="report-page relative mx-auto mt-[24px] flex h-[297mm] w-[210mm] flex-col bg-white px-[14mm] pb-[12mm] pt-[14mm] shadow-[0_20px_50px_-24px_rgba(0,21,48,0.45)] print:m-0 print:shadow-none">
      <div className="flex-1">{children}</div>
      <footer className="flex items-center justify-between border-t border-[#E4EAF0] pt-[3mm] text-[7.5pt] text-[#8C97AD]">
        <span>RDV The App · Rapport d’activité</span>
        <span>Page {n} / 3</span>
      </footer>
    </section>
  )
}

function H2({ children, first }: { children: React.ReactNode; first?: boolean }) {
  return <h2 className={cn('mb-[3mm] text-[14pt] font-bold tracking-[-0.02em]', first ? 'mt-0' : 'mt-[8mm]')}>{children}</h2>
}

function H3({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn('text-[10pt] font-bold', className)}>{children}</h3>
}

function Tile({ tint, label, value, note }: { tint: string; label: string; value: string; note?: string }) {
  return (
    <div className="rounded-[4mm] p-[3.5mm]" style={{ background: tint }}>
      <p className="text-[7.5pt] font-semibold text-[#4A5672]">{label}</p>
      <p className="mt-[0.5mm] text-[16pt] font-bold tabular-nums tracking-[-0.02em]">{value}</p>
      {note && <p className="text-[7pt] text-[#4A5672]">{note}</p>}
    </div>
  )
}

function MedTable({ rows, title }: { rows: DayStats[]; title: (date: string) => string }) {
  return (
    <table className="mt-[2mm] w-full text-[8.5pt]">
      <thead>
        <tr className="border-b-[0.4mm] border-[#0B1630] text-left">
          <th className="py-[1.5mm] font-semibold">Jour</th>
          <th className="py-[1.5mm] font-semibold">Méditation</th>
          <th className="py-[1.5mm] text-right font-semibold">Commencées</th>
          <th className="py-[1.5mm] text-right font-semibold">Terminées</th>
          <th className="py-[1.5mm] text-right font-semibold">Jusqu’au bout</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.date} className="border-b border-[#E4EAF0]">
            <td className="whitespace-nowrap py-[1.4mm] pr-[3mm]">{shortDate(r.date)}</td>
            <td className="max-w-[70mm] truncate py-[1.4mm] font-semibold">{title(r.date)}</td>
            <td className="py-[1.4mm] text-right tabular-nums">{nf.format(r.started)}</td>
            <td className="py-[1.4mm] text-right tabular-nums">{nf.format(r.finished)}</td>
            <td className="py-[1.4mm] text-right font-semibold tabular-nums">{pct(r.finished, r.started)} %</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function MiniChart({ rows }: { rows: DayStats[] }) {
  const W = 180
  const H = 52
  const max = Math.max(...rows.map((r) => r.started)) * 1.08
  const x = (i: number) => (rows.length === 1 ? 0 : (i / (rows.length - 1)) * W)
  const y = (v: number) => H - (v / max) * H
  const line = (k: 'started' | 'finished') => rows.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)},${y(r[k]).toFixed(2)}`).join(' ')
  return (
    <div>
      <svg viewBox={`0 -2 ${W} ${H + 2}`} className="h-[52mm] w-full" preserveAspectRatio="none">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#E4EAF0" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={`${line('started')} L${W},${H} L0,${H} Z`} fill="#EAF2FF" />
        <path d={line('started')} fill="none" stroke="#0168FF" strokeOpacity="0.4" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <path d={line('finished')} fill="none" stroke="#0168FF" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-[1mm] flex justify-between text-[7pt] text-[#8C97AD]">
        <span>{shortDate(rows[0].date)}</span>
        <span className="flex gap-[4mm]">
          <span className="flex items-center gap-[1mm]">
            <span className="inline-block h-[0.6mm] w-[4mm] bg-[#0168FF]/40" /> Commencées
          </span>
          <span className="flex items-center gap-[1mm]">
            <span className="inline-block h-[0.6mm] w-[4mm] bg-[#0168FF]" /> Terminées
          </span>
        </span>
        <span>{shortDate(rows[rows.length - 1].date)}</span>
      </div>
    </div>
  )
}
