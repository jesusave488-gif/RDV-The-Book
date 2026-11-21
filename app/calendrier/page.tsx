'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, PenLine, Plus } from 'lucide-react'
import { Band, Button, Card, PlatformShell, StatusBadge } from '@/components/platform/shell'
import { cn } from '@/lib/utils'
import { DEMO_TODAY, MONTHS, STATUS, addDays, completion, iso, parseIso, shortDate, usePlatformDays, type DayDraft, type DayStatus } from '@/lib/platform-store'

/* Plateforme · Calendrier : les 365 matins, l'état de chacun, et un clic pour écrire. */

const WEEK = ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.', 'Dim.']
const LEGEND: DayStatus[] = ['published', 'scheduled', 'review', 'changes', 'draft', 'todo']

export default function CalendrierPage() {
  const { day, ready } = usePlatformDays()
  const today = parseIso(DEMO_TODAY)
  const [month, setMonth] = useState({ y: today.y, m: today.m })

  const cells = useMemo(() => {
    const first = parseIso(iso(month.y, month.m, 1))
    const offset = (first.weekday + 6) % 7 // lundi = 0
    const start = addDays(iso(month.y, month.m, 1), -offset)
    const daysInMonth = new Date(Date.UTC(month.y, month.m + 1, 0)).getUTCDate()
    const count = Math.ceil((offset + daysInMonth) / 7) * 7
    return Array.from({ length: count }, (_, i) => addDays(start, i))
  }, [month])

  // Repères de l'équipe : l'avance, ce qui attend, ce qui reste à écrire.
  const summary = useMemo(() => {
    let ahead = 0
    let cursor = addDays(DEMO_TODAY, 1)
    while (day(cursor).status === 'scheduled') {
      ahead += 1
      cursor = addDays(cursor, 1)
    }
    let review = 0
    let nextTodo: string | null = null
    for (let i = 1; i <= 120; i += 1) {
      const d = day(addDays(DEMO_TODAY, i))
      if (d.status === 'review') review += 1
      if (!nextTodo && (d.status === 'todo' || d.status === 'draft')) nextTodo = d.date
    }
    const daysInMonth = new Date(Date.UTC(month.y, month.m + 1, 0)).getUTCDate()
    let todoMonth = 0
    for (let d = 1; d <= daysInMonth; d += 1) {
      const date = iso(month.y, month.m, d)
      if (date > DEMO_TODAY && day(date).status === 'todo') todoMonth += 1
    }
    return { morning: day(DEMO_TODAY), ahead, readyUntil: addDays(DEMO_TODAY, ahead), review, nextTodo, todoMonth }
  }, [day, month])

  const shift = (delta: number) =>
    setMonth(({ y, m }) => {
      const t = m + delta
      return { y: y + Math.floor(t / 12), m: ((t % 12) + 12) % 12 }
    })
  const isCurrentMonth = month.y === today.y && month.m === today.m

  return (
    <PlatformShell>
      <Band
        title="Calendrier"
        sub="Une méditation chaque matin, publiée à 05:00 dans les 14 pays."
        actions={
          summary.nextTodo && (
            <Button variant="primary" href={`/editeur?date=${summary.nextTodo}`}>
              <PenLine className="size-[15px]" />
              Rédiger le prochain jour
            </Button>
          )
        }
      >
        {/* Repères */}
        <div className="mt-[20px] grid gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
          <Link href={`/editeur?date=${DEMO_TODAY}`} className="flex items-center gap-[12px] rounded-[20px] bg-white/[0.07] p-[14px] ring-1 ring-white/10 hover:bg-white/[0.1]">
            <span className="relative size-[54px] shrink-0 overflow-hidden rounded-[14px] bg-white/10">
              {summary.morning.image && <Image src={summary.morning.image} alt="" fill sizes="54px" className="object-cover" />}
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] text-white/60">Ce matin · {shortDate(DEMO_TODAY)}</span>
              <span className="block truncate text-[16px] font-bold tracking-[-0.015em]">{summary.morning.title || 'Aucune méditation'}</span>
              <span className="flex items-center gap-[6px] text-[12px] text-white/70">
                <span className="size-[6px] rounded-full" style={{ background: STATUS[summary.morning.status].dot }} />
                {STATUS[summary.morning.status].label}
              </span>
            </span>
          </Link>
          <Tile
            tint="#DCE9FF"
            label="Prêtes d’avance"
            value={summary.ahead}
            unit={summary.ahead > 1 ? 'jours' : 'jour'}
            note={summary.ahead ? `Programmées jusqu’au ${shortDate(summary.readyUntil)}` : 'Aucun jour programmé'}
            warn={summary.ahead < 7}
          />
          <Tile tint="#E8DEFF" label="À relire" value={summary.review} unit={summary.review > 1 ? 'méditations' : 'méditation'} note="En attente de validation" />
          <Tile
            tint="#FFE7C7"
            label={`À rédiger en ${MONTHS[month.m]}`}
            value={summary.todoMonth}
            unit={summary.todoMonth > 1 ? 'jours' : 'jour'}
            note={summary.nextTodo ? `Le prochain : ${shortDate(summary.nextTodo)}` : 'Tout est prêt'}
          />
        </div>
      </Band>

      <main className="w-full px-[20px] pb-[48px] pt-[22px] sm:px-[28px] xl:px-[40px]">
        <div className="flex flex-wrap items-center justify-between gap-[12px]">
          <div className="flex items-center gap-[10px]">
            <h2 className="text-[26px] font-bold tracking-[-0.03em]">
              <span className="capitalize">{MONTHS[month.m]}</span> <span className="font-medium text-[var(--ink-3)]">{month.y}</span>
            </h2>
            <div className="flex items-center gap-[4px]">
              <button type="button" onClick={() => shift(-1)} aria-label="Mois précédent" className="grid size-[34px] place-items-center rounded-full bg-[var(--surface)] shadow-[var(--shadow)] hover:bg-[var(--field)]">
                <ChevronLeft className="size-[17px]" />
              </button>
              <button type="button" onClick={() => shift(1)} aria-label="Mois suivant" className="grid size-[34px] place-items-center rounded-full bg-[var(--surface)] shadow-[var(--shadow)] hover:bg-[var(--field)]">
                <ChevronRight className="size-[17px]" />
              </button>
              {!isCurrentMonth && (
                <Button variant="plain" onClick={() => setMonth({ y: today.y, m: today.m })}>
                  Aujourd’hui
                </Button>
              )}
            </div>
          </div>
          <ul className="flex flex-wrap gap-[6px]">
            {LEGEND.map((s) => (
              <li key={s}>
                <StatusBadge color={STATUS[s].dot} tint={STATUS[s].tint} label={STATUS[s].label} className="text-[var(--ink-2)]" />
              </li>
            ))}
          </ul>
        </div>

        <Card className="mt-[14px] overflow-x-auto p-[10px]">
          <div className="min-w-[780px]">
            <div className="grid grid-cols-7 gap-[8px] px-[2px] pb-[8px]">
              {WEEK.map((w) => (
                <div key={w} className="px-[8px] text-[12px] font-semibold text-[var(--ink-3)]">
                  {w}
                </div>
              ))}
            </div>
            <ol className="grid grid-cols-7 gap-[8px]">
              {cells.map((date) => (
                <DayCell key={date} d={day(date)} inMonth={parseIso(date).m === month.m} ready={ready} />
              ))}
            </ol>
          </div>
        </Card>
      </main>
    </PlatformShell>
  )
}

function Tile({ tint, label, value, unit, note, warn }: { tint: string; label: string; value: number; unit: string; note: string; warn?: boolean }) {
  return (
    <div className="rounded-[20px] p-[14px] text-[#0B1630]" style={{ background: tint }}>
      <p className="text-[12.5px] font-semibold text-[#4A5672]">{label}</p>
      <p className="mt-[2px] flex items-baseline gap-[6px]">
        <span className={cn('text-[28px] font-bold tabular-nums tracking-[-0.03em]', warn && 'text-[#C2410C]')}>{value}</span>
        <span className="text-[13px] font-medium text-[#4A5672]">{unit}</span>
      </p>
      <p className="truncate text-[12px] text-[#4A5672]">{note}</p>
    </div>
  )
}

function DayCell({ d, inMonth, ready }: { d: DayDraft; inMonth: boolean; ready: boolean }) {
  const { d: num } = parseIso(d.date)
  const isToday = d.date === DEMO_TODAY
  const late = d.date < DEMO_TODAY && d.status !== 'published'
  const status = STATUS[d.status]
  const pct = Math.round(completion(d) * 100)
  const empty = d.status === 'todo'

  return (
    <li>
      <Link
        href={`/editeur?date=${d.date}`}
        aria-label={`${d.date} : ${d.title || 'à rédiger'}, ${status.label}`}
        className={cn(
          'group flex h-[124px] flex-col rounded-[16px] p-[10px] transition-[transform,background-color] hover:-translate-y-[1px]',
          empty ? 'border border-dashed border-[var(--line)] hover:border-[#0168FF]/50 hover:bg-[var(--tint-blue)]' : '',
          !inMonth && 'opacity-45',
          isToday && 'ring-2 ring-[#0168FF]',
        )}
        style={empty ? undefined : { background: status.tint }}
      >
        <span className="flex items-center justify-between">
          <span
            className={cn(
              'grid h-[24px] min-w-[24px] place-items-center rounded-full px-[6px] text-[12.5px] font-bold tabular-nums',
              isToday ? 'bg-[#0168FF] text-white' : 'text-[var(--ink)]',
            )}
          >
            {num}
          </span>
          {!empty && <span className="size-[7px] rounded-full" style={{ background: status.dot }} title={status.label} />}
        </span>
        {ready &&
          (empty ? (
            <span className={cn('mt-auto flex items-center gap-[5px] text-[12px] font-medium', late ? 'text-[#C2410C]' : 'text-[var(--ink-3)]')}>
              {late ? (
                'Manquante'
              ) : (
                <>
                  <span className="group-hover:hidden">À rédiger</span>
                  <span className="hidden items-center gap-[4px] font-semibold text-[#0168FF] group-hover:flex">
                    <Plus className="size-[13px]" strokeWidth={2.6} /> Rédiger
                  </span>
                </>
              )}
            </span>
          ) : (
            <>
              <span className="mt-[6px] line-clamp-2 break-words text-[13px] font-bold leading-[16px] tracking-[-0.01em]">{d.title || 'Sans titre'}</span>
              <span className="mt-[1px] truncate text-[11.5px] text-[var(--ink-2)]">{d.passage}</span>
              <span className="mt-auto flex items-center gap-[6px]">
                <span className="h-[4px] flex-1 overflow-hidden rounded-full bg-[var(--surface)]">
                  <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: status.dot }} />
                </span>
                <span className="text-[10.5px] font-semibold" style={{ color: status.text }}>
                  {status.label}
                </span>
              </span>
            </>
          ))}
      </Link>
    </li>
  )
}
