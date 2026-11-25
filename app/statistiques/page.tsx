'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, FileDown, PenLine } from 'lucide-react'
import { Band, Card, PlatformShell } from '@/components/platform/shell'
import { Flag } from '@/components/mobile-app/flags'
import { cn } from '@/lib/utils'
import { COUNTRIES } from '@/lib/mobile-app-data'
import { DEMO_TODAY, longDate, shortDate, usePlatformDays } from '@/lib/platform-store'
import { COUNTRY_STATS, DAILY, HYMN_PLAYS, TOP_VERSES, type DayStats } from '@/lib/stats-demo'

/* Plateforme · Statistiques : comment les jeunes vivent les méditations. */

const nf = new Intl.NumberFormat('fr-FR')
const pct = (a: number, b: number) => Math.round((a / Math.max(1, b)) * 100)
const STEPS = [
  { label: 'Fais une pause', color: '#0AA7AB', tint: 'var(--tint-teal)' },
  { label: 'Lis ta Bible', color: '#0168FF', tint: 'var(--tint-blue)' },
  { label: 'Médite', color: '#4F5BD5', tint: 'var(--tint-indigo)' },
  { label: 'Vis-le', color: '#12C981', tint: 'var(--tint-green)' },
]
const PERIODS = [
  { id: 7, label: '7 jours' },
  { id: 30, label: '30 jours' },
  { id: 0, label: 'Depuis le lancement' },
] as const

export default function StatistiquesPage() {
  const { day } = usePlatformDays()
  const [period, setPeriod] = useState<(typeof PERIODS)[number]['id']>(7)
  const [selected, setSelected] = useState(DEMO_TODAY)
  const rows = useMemo(() => (period ? DAILY.slice(-period) : DAILY), [period])
  const totals = useMemo(() => {
    const started = rows.reduce((s, d) => s + d.started, 0)
    const finished = rows.reduce((s, d) => s + d.finished, 0)
    const challenges = rows.reduce((s, d) => s + d.challenges, 0)
    return { avg: Math.round(started / rows.length), finished, rate: pct(finished, started), challenges: pct(challenges, finished) }
  }, [rows])
  const ranked = useMemo(() => [...rows].sort((a, b) => b.finished / b.started - a.finished / a.started), [rows])
  const current = DAILY.find((d) => d.date === selected) ?? DAILY[DAILY.length - 1]

  return (
    <PlatformShell>
      <Band
        title="Statistiques"
        sub="Comment les jeunes vivent les méditations. Des comptages anonymes, jamais le contenu de leurs journaux."
        actions={
          <>
          <div role="radiogroup" aria-label="Période" className="flex rounded-full bg-white/10 p-[4px]">
            {PERIODS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={period === p.id}
                onClick={() => setPeriod(p.id)}
                className={cn('h-[34px] rounded-full px-[14px] text-[13px] font-semibold transition-colors', period === p.id ? 'bg-white text-[#001530]' : 'text-white/75 hover:text-white')}
              >
                {p.label}
              </button>
            ))}
          </div>
          <Link
            href={`/statistiques/rapport?periode=${period}`}
            className="flex h-[42px] items-center gap-[7px] rounded-full bg-[#0168FF] px-[18px] text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-10px_#0168FF] hover:bg-[#005CE6]"
          >
            <FileDown className="size-[16px]" />
            Rapport PDF
          </Link>
          </>
        }
      >
        <div className="mt-[20px] grid gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
          <Tile tint="#DCE9FF" label="Jeunes par jour" value={nf.format(totals.avg)} note="en moyenne sur la période" />
          <Tile tint="#D6F5E6" label="Méditations terminées" value={nf.format(totals.finished)} note={`sur ${rows.length} jours`} />
          <Tile tint="#E8DEFF" label="Vont jusqu’au bout" value={`${totals.rate} %`} note="des jeunes qui commencent" />
          <Tile tint="#FFE7C7" label="Relèvent le défi" value={`${totals.challenges} %`} note="de ceux qui terminent" />
        </div>
      </Band>

      <main className="grid w-full grid-cols-1 gap-[16px] px-[20px] pb-[48px] pt-[20px] sm:px-[28px] lg:grid-cols-3 xl:px-[40px] [&>*]:min-w-0">
        <Chart rows={rows} selected={selected} onSelect={setSelected} className="lg:col-span-2" />
        <DayDetail d={current} title={day(current.date).title} />
        <BookCard rows={rows} className="lg:col-span-3" />
        <Ranking best={ranked.slice(0, 3)} worst={ranked.slice(-3).reverse()} titleOf={(date) => day(date).title} onSelect={setSelected} className="lg:col-span-2" />
        <Verses />
        <Countries className="lg:col-span-2" />
        <Hymns />
        <p className="text-[12px] text-[var(--ink-3)] lg:col-span-3">Données de démonstration. Dans la vraie app, ces chiffres arrivent des téléphones, sans jamais identifier un jeune.</p>
      </main>
    </PlatformShell>
  )
}

function Tile({ tint, label, value, note }: { tint: string; label: string; value: string; note: string }) {
  return (
    <div className="rounded-[20px] p-[14px] text-[#0B1630]" style={{ background: tint }}>
      <p className="text-[12.5px] font-semibold text-[#4A5672]">{label}</p>
      <p className="mt-[2px] text-[28px] font-bold tabular-nums tracking-[-0.03em]">{value}</p>
      <p className="text-[12px] text-[#4A5672]">{note}</p>
    </div>
  )
}

function Title({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <header>
      <h2 className="text-[17px] font-bold tracking-[-0.02em]">{children}</h2>
      {sub && <p className="text-[13px] text-[var(--ink-2)]">{sub}</p>}
    </header>
  )
}

/* ---------------- Courbe jour après jour ---------------- */

function Chart({ rows, selected, onSelect, className }: { rows: DayStats[]; selected: string; onSelect: (d: string) => void; className?: string }) {
  const W = 760
  const Hh = 220
  const pad = { l: 8, r: 8, t: 16, b: 26 }
  const max = Math.max(...rows.map((r) => r.started)) * 1.08
  const x = (i: number) => pad.l + (rows.length === 1 ? 0 : (i / (rows.length - 1)) * (W - pad.l - pad.r))
  const y = (v: number) => pad.t + (1 - v / max) * (Hh - pad.t - pad.b)
  const line = (key: 'started' | 'finished') => rows.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(r[key]).toFixed(1)}`).join(' ')
  const area = `${line('started')} L${x(rows.length - 1)},${Hh - pad.b} L${x(0)},${Hh - pad.b} Z`
  const sel = rows.findIndex((r) => r.date === selected)
  const every = Math.ceil(rows.length / 8)

  return (
    <Card as="section" className={cn('p-[20px]', className)}>
      <Title sub="Méditations commencées et terminées. Touchez un jour pour voir son détail.">Jour après jour</Title>
      <svg viewBox={`0 0 ${W} ${Hh}`} className="mt-[14px] h-auto w-full overflow-visible" role="img" aria-label="Méditations commencées et terminées par jour">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={pad.l} x2={W - pad.r} y1={pad.t + f * (Hh - pad.t - pad.b)} y2={pad.t + f * (Hh - pad.t - pad.b)} stroke="var(--line)" strokeDasharray="3 5" />
        ))}
        <path d={area} fill="var(--tint-blue)" />
        <path d={line('started')} fill="none" stroke="#0168FF" strokeOpacity="0.35" strokeWidth="2" />
        <path d={line('finished')} fill="none" stroke="#0168FF" strokeWidth="3" strokeLinejoin="round" />
        {sel >= 0 && (
          <g>
            <line x1={x(sel)} x2={x(sel)} y1={pad.t} y2={Hh - pad.b} stroke="#0168FF" strokeOpacity="0.4" />
            <circle cx={x(sel)} cy={y(rows[sel].finished)} r="5.5" fill="#0168FF" stroke="var(--surface)" strokeWidth="2.5" />
          </g>
        )}
        {rows.map((r, i) =>
          // Une date sur « every », sans coller la dernière à la précédente.
          (i % every === 0 && rows.length - 1 - i >= every / 2) || i === rows.length - 1 ? (
            <text key={r.date} x={x(i)} y={Hh - 6} textAnchor={i === 0 ? 'start' : i === rows.length - 1 ? 'end' : 'middle'} fontSize="11" fill="var(--ink-3)">
              {shortDate(r.date).replace(/^\S+ /, '')}
            </text>
          ) : null,
        )}
        {rows.map((r, i) => {
          const w = (W - pad.l - pad.r) / Math.max(1, rows.length - 1)
          return (
            <rect key={`hit-${r.date}`} x={x(i) - w / 2} y={0} width={w} height={Hh} fill="transparent" className="cursor-pointer" onClick={() => onSelect(r.date)}>
              <title>{`${shortDate(r.date)} : ${nf.format(r.started)} commencées, ${nf.format(r.finished)} terminées`}</title>
            </rect>
          )
        })}
      </svg>
      <p className="mt-[6px] flex gap-[16px] text-[12px] text-[var(--ink-2)]">
        <span className="flex items-center gap-[6px]">
          <span className="h-[3px] w-[16px] rounded-full bg-[#0168FF]/40" /> Commencées
        </span>
        <span className="flex items-center gap-[6px]">
          <span className="h-[3px] w-[16px] rounded-full bg-[#0168FF]" /> Terminées
        </span>
      </p>
    </Card>
  )
}

/* ---------------- Détail d'une méditation ---------------- */

function DayDetail({ d, title }: { d: DayStats; title: string }) {
  const drops = d.steps.slice(1).map((v, i) => ({ step: STEPS[i + 1].label, lost: d.steps[i] - v }))
  const worst = drops.reduce((a, b) => (b.lost > a.lost ? b : a))
  return (
    <Card as="section" className="p-[20px]">
      <p className="text-[12.5px] font-semibold text-[var(--ink-2)]">{longDate(d.date)}</p>
      <h2 className="break-words text-[19px] font-bold tracking-[-0.02em]">{title || 'Méditation'}</h2>
      <ol className="mt-[14px] space-y-[9px]">
        {STEPS.map((s, i) => (
          <li key={s.label}>
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="font-semibold" style={{ color: s.color }}>
                {i + 1}. {s.label}
              </span>
              <span className="tabular-nums text-[var(--ink-2)]">
                {nf.format(d.steps[i])} · {pct(d.steps[i], d.steps[0])} %
              </span>
            </div>
            <div className="mt-[4px] h-[8px] overflow-hidden rounded-full" style={{ background: s.tint }}>
              <div className="h-full rounded-full" style={{ width: `${pct(d.steps[i], d.steps[0])}%`, background: s.color }} />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-[12px] rounded-[12px] bg-[var(--field)] px-[11px] py-[8px] text-[12.5px] leading-[17px] text-[var(--ink-2)]">
        On perd le plus de jeunes à l’étape « {worst.step} » ({nf.format(worst.lost)}).
      </p>
      <div className="mt-[12px] grid grid-cols-2 gap-[8px]">
        <Mini label="Défis relevés" value={d.challenges} />
        <Mini label="Réponses aux questions" value={d.bookAnswers} />
        <Mini label="Commentaire lu (livre)" value={d.bookRead} />
        <Mini label="Pas encore le livre" value={d.noBook} />
        <Mini label="Images partagées" value={d.shares} />
        <Mini label="Rattrapages" value={d.catchUps} />
      </div>
      <div className="mt-[12px] flex flex-wrap gap-x-[16px] gap-y-[6px]">
        <Link href={`/editeur?date=${d.date}`} className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-[#0168FF] hover:underline">
          <PenLine className="size-[14px]" /> Ouvrir la méditation
        </Link>
        <Link href={`/statistiques/rapport?jour=${d.date}`} className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-[#0168FF] hover:underline">
          <FileDown className="size-[14px]" /> Rapport PDF de ce jour
        </Link>
      </div>
    </Card>
  )
}

function Mini({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[14px] bg-[var(--field)] px-[11px] py-[8px]">
      <p className="text-[18px] font-bold tabular-nums">{nf.format(value)}</p>
      <p className="text-[11.5px] text-[var(--ink-2)]">{label}</p>
    </div>
  )
}

/* ---------------- De l'app au livre ---------------- */

/* À l'étape « Médite », le jeune dit s'il a lu le commentaire dans RDV The Book, ou s'il n'a
   pas encore le livre (il peut alors écrire à sa Ligue sur WhatsApp). */
function BookCard({ rows, className }: { rows: DayStats[]; className?: string }) {
  const total = (k: 'bookRead' | 'noBook' | 'bookRequests') => rows.reduce((s, r) => s + r[k], 0)
  const reached = rows.reduce((s, r) => s + r.steps[2], 0)
  const read = total('bookRead')
  const noBook = total('noBook')
  const requests = total('bookRequests')
  const silent = Math.max(0, reached - read - noBook)
  const parts = [
    { label: 'Ont lu le commentaire', value: read, color: '#12C981' },
    { label: 'N’ont pas encore le livre', value: noBook, color: '#0A3E9E' },
    { label: 'N’ont rien indiqué', value: silent, color: 'var(--line)' },
  ]
  const countries = [...COUNTRY_STATS].sort((a, b) => b.noBook / b.youth - a.noBook / a.youth).slice(0, 5)
  const maxShare = countries[0] ? countries[0].noBook / countries[0].youth : 1

  return (
    <Card as="section" className={cn('p-[20px]', className)}>
      <Title sub="Le passage de l’app au livre, à l’étape « Médite ». Sur la période choisie.">RDV The Book</Title>
      <div className="mt-[14px] grid gap-[20px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="text-[34px] font-bold tabular-nums tracking-[-0.03em]">{pct(read, reached)} %</p>
          <p className="text-[13px] text-[var(--ink-2)]">des jeunes arrivés à « Médite » ont lu le commentaire dans le livre.</p>
          <div className="mt-[12px] flex h-[10px] overflow-hidden rounded-full bg-[var(--field)]" aria-hidden>
            {parts.map((p) => (
              <span key={p.label} style={{ width: `${pct(p.value, reached)}%`, background: p.color }} />
            ))}
          </div>
          <ul className="mt-[10px] space-y-[5px] text-[12.5px]">
            {parts.map((p) => (
              <li key={p.label} className="flex items-center gap-[8px]">
                <span className="size-[9px] shrink-0 rounded-full" style={{ background: p.color }} />
                <span className="flex-1 text-[var(--ink-2)]">{p.label}</span>
                <span className="tabular-nums font-semibold">{nf.format(p.value)}</span>
                <span className="w-[40px] text-right tabular-nums text-[var(--ink-3)]">{pct(p.value, reached)} %</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-[8px]">
          <Mini label="ont indiqué ne pas encore avoir le livre" value={noBook} />
          <Mini label="ont écrit à leur Ligue pour se le procurer" value={requests} />
          <p className="text-[12.5px] leading-[17px] text-[var(--ink-2)]">
            Soit {pct(requests, noBook)} % des jeunes sans livre. Les autres n’ont pas encore fait la démarche, ou leur Ligue n’a pas de numéro WhatsApp.
          </p>
        </div>
        <div>
          <p className="text-[13px] font-semibold">Où les jeunes n’ont pas le livre</p>
          <p className="text-[12px] text-[var(--ink-3)]">Part des jeunes actifs, 30 derniers jours</p>
          <ol className="mt-[10px] space-y-[8px]">
            {countries.map((r) => {
              const c = COUNTRIES.find((x) => x.id === r.id)!
              const share = r.noBook / r.youth
              return (
                <li key={r.id}>
                  <p className="flex items-center gap-[8px] text-[13px]">
                    <Flag id={r.id} className="h-[12px] w-[17px] shrink-0 rounded-[2px]" />
                    <span className="flex-1 truncate font-semibold">{c.name}</span>
                    <span className="tabular-nums text-[var(--ink-2)]">
                      {nf.format(r.noBook)} · {Math.round(share * 100)} %
                    </span>
                  </p>
                  <div className="mt-[3px] h-[5px] overflow-hidden rounded-full bg-[var(--tint-blue)]">
                    <div className="h-full rounded-full bg-[#0A3E9E]" style={{ width: `${(share / maxShare) * 100}%` }} />
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </Card>
  )
}

/* ---------------- Ce qui a marché ---------------- */

function Ranking({
  best,
  worst,
  titleOf,
  onSelect,
  className,
}: {
  best: DayStats[]
  worst: DayStats[]
  titleOf: (date: string) => string
  onSelect: (d: string) => void
  className?: string
}) {
  const List = ({ rows, tone }: { rows: DayStats[]; tone: 'up' | 'down' }) => (
    <ol className="mt-[10px] space-y-[8px]">
      {rows.map((r) => (
        <li key={r.date}>
          <button type="button" onClick={() => onSelect(r.date)} className="flex w-full items-center gap-[10px] rounded-[14px] bg-[var(--field)] px-[12px] py-[9px] text-left hover:bg-[var(--tint-blue)]">
            <span
              className={cn('grid size-[30px] shrink-0 place-items-center rounded-full text-white', tone === 'up' ? 'bg-[#12C981]' : 'bg-[#FF9F0A]')}
              aria-hidden
            >
              {tone === 'up' ? <ArrowUpRight className="size-[16px]" /> : <ArrowDownRight className="size-[16px]" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[14px] font-semibold">{titleOf(r.date) || 'Méditation'}</span>
              <span className="block text-[12px] text-[var(--ink-2)]">{shortDate(r.date)}</span>
            </span>
            <span className="text-[15px] font-bold tabular-nums">{pct(r.finished, r.started)} %</span>
          </button>
        </li>
      ))}
    </ol>
  )
  return (
    <Card as="section" className={cn('p-[20px]', className)}>
      <Title sub="Part des jeunes qui vont jusqu’au bout, sur la période.">Ce qui a le mieux et le moins bien marché</Title>
      <div className="mt-[6px] grid gap-[16px] md:grid-cols-2">
        <div>
          <p className="text-[13px] font-semibold text-[var(--green-text)]">Les plus suivies</p>
          <List rows={best} tone="up" />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-[var(--orange-text)]">Où l’on décroche</p>
          <List rows={worst} tone="down" />
        </div>
      </div>
    </Card>
  )
}

/* ---------------- Versets, pays, cantiques ---------------- */

function Verses() {
  const max = TOP_VERSES[0].count
  return (
    <Card as="section" className="p-[20px]">
      <Title sub="Surlignés par les jeunes à l’étape « Lis ta Bible ».">Versets les plus surlignés</Title>
      <ol className="mt-[12px] space-y-[10px]">
        {TOP_VERSES.map((v) => (
          <li key={v.ref}>
            <p className="flex items-baseline justify-between gap-[8px] text-[13px]">
              <b>{v.ref}</b>
              <span className="tabular-nums text-[var(--ink-2)]">{nf.format(v.count)}</span>
            </p>
            <p className="truncate text-[12.5px] italic text-[var(--ink-2)]" style={{ fontFamily: 'Georgia, serif' }}>
              « {v.text} »
            </p>
            <div className="mt-[4px] h-[5px] overflow-hidden rounded-full bg-[#FFF1BF]">
              <div className="h-full rounded-full bg-[#F5B000]" style={{ width: `${(v.count / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}

function Countries({ className }: { className?: string }) {
  const rows = [...COUNTRY_STATS].sort((a, b) => b.youth - a.youth)
  return (
    <Card as="section" className={cn('p-[20px]', className)}>
      <Title sub="Jeunes actifs et part de ceux qui terminent la méditation.">Par pays</Title>
      <div className="mt-[12px] overflow-x-auto">
        <table className="w-full min-w-[520px] text-[13.5px]">
          <thead>
            <tr className="text-left text-[12px] text-[var(--ink-3)]">
              <th className="pb-[8px] font-semibold">Pays</th>
              <th className="pb-[8px] text-right font-semibold">Jeunes actifs</th>
              <th className="pb-[8px] pl-[24px] font-semibold">Vont jusqu’au bout</th>
              <th className="pb-[8px] text-right font-semibold">Sur 30 jours</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const c = COUNTRIES.find((x) => x.id === r.id)!
              return (
                <tr key={r.id} className="border-t border-[var(--line)]">
                  <td className="py-[9px]">
                    <span className="flex items-center gap-[8px] font-semibold">
                      <Flag id={r.id} className="h-[14px] w-[20px] rounded-[3px]" />
                      {c.name}
                    </span>
                  </td>
                  <td className="py-[9px] text-right tabular-nums">{nf.format(r.youth)}</td>
                  <td className="py-[9px] pl-[24px]">
                    <span className="flex items-center gap-[8px]">
                      <span className="h-[6px] w-[120px] overflow-hidden rounded-full bg-[var(--tint-green)]">
                        <span className="block h-full rounded-full bg-[#12C981]" style={{ width: `${r.completion}%` }} />
                      </span>
                      <span className="tabular-nums">{r.completion} %</span>
                    </span>
                  </td>
                  <td className={cn('py-[9px] text-right font-semibold tabular-nums', r.trend >= 0 ? 'text-[var(--green-text)]' : 'text-[var(--orange-text)]')}>
                    {r.trend >= 0 ? '+' : ''}
                    {r.trend} %
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <Link href="/ligues" className="mt-[10px] inline-flex items-center gap-[6px] text-[13px] font-semibold text-[#0168FF] hover:underline">
        Voir les fiches des Ligues <ArrowRight className="size-[14px]" />
      </Link>
    </Card>
  )
}

function Hymns() {
  const max = HYMN_PLAYS[0].plays
  return (
    <Card as="section" className="p-[20px]">
      <Title sub="Écoutes pendant « Fais une pause ».">Cantiques les plus écoutés</Title>
      <ol className="mt-[12px] space-y-[10px]">
        {HYMN_PLAYS.map((h) => (
          <li key={h.title}>
            <p className="flex items-baseline justify-between gap-[8px] text-[13px]">
              <b className="truncate">{h.title}</b>
              <span className="tabular-nums text-[var(--ink-2)]">{nf.format(h.plays)}</span>
            </p>
            <p className="text-[12px] text-[var(--ink-2)]">{h.subtitle}</p>
            <div className="mt-[4px] h-[5px] overflow-hidden rounded-full bg-[var(--tint-teal)]">
              <div className="h-full rounded-full bg-[#0AA7AB]" style={{ width: `${(h.plays / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}
