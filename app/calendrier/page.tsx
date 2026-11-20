'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, PenLine, Plus } from 'lucide-react'
import { Button, PlatformShell, StatusDot, Toolbar, ToolbarTitle } from '@/components/platform/shell'
import { cn } from '@/lib/utils'
import { DEMO_TODAY, MONTHS, STATUS, addDays, iso, parseIso, shortDate, usePlatformDays, type DayDraft, type DayStatus } from '@/lib/platform-store'

/* Plateforme · Calendrier : les 365 matins, l'état de chacun, et un clic pour écrire. */

const WEEK = ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.', 'Dim.']
const LEGEND: DayStatus[] = ['published', 'scheduled', 'review', 'draft', 'todo']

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

  // Repères de l'équipe : ce matin, l'avance, ce qui attend.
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
      <Toolbar>
        <ToolbarTitle sub="Une méditation chaque matin, publiée à 05:00 dans les 14 pays">Calendrier</ToolbarTitle>
        <div className="flex items-center gap-[6px]">
          <div className="flex items-center rounded-[8px] border border-black/[0.1] bg-white shadow-[0_1px_1px_rgba(0,0,0,0.04)]">
            <button type="button" onClick={() => shift(-1)} aria-label="Mois précédent" className="grid h-[28px] w-[30px] place-items-center rounded-l-[8px] hover:bg-[#F5F5F7]">
              <ChevronLeft className="size-[16px]" />
            </button>
            <button
              type="button"
              onClick={() => setMonth({ y: today.y, m: today.m })}
              disabled={isCurrentMonth}
              className="h-[28px] border-x border-black/[0.08] px-[10px] text-[13px] font-medium hover:bg-[#F5F5F7] disabled:text-[#AEAEB2] disabled:hover:bg-transparent"
            >
              Aujourd’hui
            </button>
            <button type="button" onClick={() => shift(1)} aria-label="Mois suivant" className="grid h-[28px] w-[30px] place-items-center rounded-r-[8px] hover:bg-[#F5F5F7]">
              <ChevronRight className="size-[16px]" />
            </button>
          </div>
          {summary.nextTodo && (
            <Button variant="primary" href={`/editeur?date=${summary.nextTodo}`}>
              <PenLine className="size-[14px]" />
              Rédiger le prochain jour
            </Button>
          )}
        </div>
      </Toolbar>

      <main className="mx-auto max-w-[1240px] px-[20px] pb-[48px] pt-[20px] sm:px-[28px]">
        {/* Repères */}
        <section aria-label="Repères" className="grid gap-px overflow-hidden rounded-[12px] bg-black/[0.07] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)] sm:grid-cols-2 xl:grid-cols-4">
          <Link href={`/editeur?date=${DEMO_TODAY}`} className="flex items-center gap-[12px] bg-white p-[16px] hover:bg-[#FAFAFB]">
            <span className="relative size-[44px] shrink-0 overflow-hidden rounded-[9px] bg-[#F5F5F7]">
              {summary.morning.image && <Image src={summary.morning.image} alt="" fill sizes="44px" className="object-cover" />}
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] text-[#86868B]">Ce matin · {shortDate(DEMO_TODAY)}</span>
              <span className="block truncate text-[15px] font-semibold tracking-[-0.01em]">{summary.morning.title || 'Aucune méditation'}</span>
              <StatusDot color={STATUS[summary.morning.status].dot} label={STATUS[summary.morning.status].label} className="text-[12px] text-[#6E6E73]" />
            </span>
          </Link>
          <Stat
            label="Prêtes d’avance"
            value={summary.ahead}
            unit={summary.ahead > 1 ? 'jours' : 'jour'}
            note={summary.ahead ? `Programmées jusqu’au ${shortDate(summary.readyUntil)}` : 'Aucun jour programmé après ce matin'}
            tone={summary.ahead < 7 ? 'warn' : 'ok'}
          />
          <Stat label="À relire" value={summary.review} unit={summary.review > 1 ? 'méditations' : 'méditation'} note="En attente de validation" />
          <Stat
            label={`À rédiger en ${MONTHS[month.m]}`}
            value={summary.todoMonth}
            unit={summary.todoMonth > 1 ? 'jours' : 'jour'}
            note={summary.nextTodo ? `Le prochain : ${shortDate(summary.nextTodo)}` : 'Tout est prêt'}
          />
        </section>

        {/* Mois */}
        <div className="mt-[28px] flex flex-wrap items-end justify-between gap-[12px]">
          <h2 className="text-[28px] font-bold tracking-[-0.025em]">
            <span className="capitalize">{MONTHS[month.m]}</span> <span className="font-normal text-[#86868B]">{month.y}</span>
          </h2>
          <ul className="flex flex-wrap gap-x-[14px] gap-y-[4px] text-[12px] text-[#6E6E73]">
            {LEGEND.map((s) => (
              <li key={s}>
                <StatusDot color={STATUS[s].dot} label={STATUS[s].label} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[12px] overflow-x-auto rounded-[12px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-7 border-b border-black/[0.06]">
              {WEEK.map((w) => (
                <div key={w} className="px-[10px] py-[8px] text-right text-[11.5px] font-medium text-[#86868B]">
                  {w}
                </div>
              ))}
            </div>
            <ol className="grid grid-cols-7">
              {cells.map((date, i) => (
                <DayCell key={date} d={day(date)} inMonth={parseIso(date).m === month.m} lastRow={i >= cells.length - 7} lastCol={i % 7 === 6} ready={ready} />
              ))}
            </ol>
          </div>
        </div>
      </main>
    </PlatformShell>
  )
}

function Stat({ label, value, unit, note, tone }: { label: string; value: number; unit: string; note: string; tone?: 'ok' | 'warn' }) {
  return (
    <div className="bg-white p-[16px]">
      <p className="text-[12px] text-[#86868B]">{label}</p>
      <p className="mt-[2px] flex items-baseline gap-[5px]">
        <span className={cn('text-[24px] font-semibold tabular-nums tracking-[-0.02em]', tone === 'warn' && 'text-[#C93400]')}>{value}</span>
        <span className="text-[13px] text-[#6E6E73]">{unit}</span>
      </p>
      <p className="truncate text-[12px] text-[#6E6E73]">{note}</p>
    </div>
  )
}

function DayCell({ d, inMonth, lastRow, lastCol, ready }: { d: DayDraft; inMonth: boolean; lastRow: boolean; lastCol: boolean; ready: boolean }) {
  const { d: num } = parseIso(d.date)
  const isToday = d.date === DEMO_TODAY
  const past = d.date < DEMO_TODAY
  const late = past && d.status !== 'published'
  const status = STATUS[d.status]

  return (
    <li className={cn('border-black/[0.06]', !lastRow && 'border-b', !lastCol && 'border-r')}>
      <Link
        href={`/editeur?date=${d.date}`}
        aria-label={`${d.date} : ${d.title || 'à rédiger'}, ${status.label}`}
        className={cn('group flex h-[118px] flex-col px-[10px] pb-[9px] pt-[7px] transition-colors hover:bg-[#F5F8FF]', !inMonth && 'bg-[#FAFAFB]')}
      >
        <span className="flex items-center justify-end">
          <span
            className={cn(
              'grid h-[24px] min-w-[24px] place-items-center rounded-full px-[5px] text-[13px] tabular-nums',
              isToday ? 'bg-[#0168FF] font-semibold text-white' : inMonth ? 'text-[#1D1D1F]' : 'text-[#C7C7CC]',
            )}
          >
            {num}
          </span>
        </span>
        {ready && (
          <span className={cn('mt-[2px] min-w-0 flex-1', !inMonth && 'opacity-50')}>
            {d.status === 'todo' ? (
              <span className={cn('flex items-center gap-[5px] text-[12px]', late ? 'text-[#C93400]' : 'text-[#AEAEB2]')}>
                {late ? (
                  'Manquante'
                ) : (
                  <>
                    <span className="group-hover:hidden">À rédiger</span>
                    <span className="hidden items-center gap-[4px] font-medium text-[#0168FF] group-hover:flex">
                      <Plus className="size-[13px]" strokeWidth={2.4} /> Rédiger
                    </span>
                  </>
                )}
              </span>
            ) : (
              <>
                <span className="line-clamp-2 text-[12.5px] font-medium leading-[16px] tracking-[-0.005em]">{d.title || 'Sans titre'}</span>
                <span className="mt-[2px] block truncate text-[11px] text-[#86868B]">{d.passage}</span>
                <StatusDot color={status.dot} label={status.label} className="mt-[5px] text-[11px]" />
              </>
            )}
          </span>
        )}
      </Link>
    </li>
  )
}
