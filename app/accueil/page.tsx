'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpenCheck, ChevronRight, Flag, MessageCircleHeart, PenLine, Plus, Video } from 'lucide-react'
import { Band, Button, Card, PlatformShell, StatusBadge, readSession } from '@/components/platform/shell'
import { cn } from '@/lib/utils'
import {
  DEMO_TODAY,
  MONTHS,
  STATUS,
  WEEK_ACTIVITY,
  addDays,
  completion,
  iso,
  longDate,
  parseIso,
  shortDate,
  usePlatformDays,
  type DayDraft,
} from '@/lib/platform-store'
import { pendingReports, useLigues, useTestimonies, useWall, whatsappDigits } from '@/lib/community-store'

/* Plateforme · Accueil de l'équipe : ce matin dans l'app, les jours qui viennent,
   ce qui attend l'équipe, et comment les jeunes ont vécu la semaine. */

const nf = new Intl.NumberFormat('fr-FR')

export default function AccueilPage() {
  const { day, ready } = usePlatformDays()
  const [firstName, setFirstName] = useState('')
  useEffect(() => setFirstName(readSession().name.split(' ')[0]), [])

  const morning = day(DEMO_TODAY)
  const upcoming = useMemo(() => Array.from({ length: 7 }, (_, i) => day(addDays(DEMO_TODAY, i + 1))), [day])
  const todo = useMemo(() => {
    const review: DayDraft[] = []
    const drafts: DayDraft[] = []
    let next: string | null = null
    for (let i = 1; i <= 90; i += 1) {
      const d = day(addDays(DEMO_TODAY, i))
      if (d.status === 'review') review.push(d)
      if (d.status === 'draft') drafts.push(d)
      if (!next && (d.status === 'todo' || d.status === 'draft')) next = d.date
    }
    return { review, drafts, next }
  }, [day])

  return (
    <PlatformShell>
      <Band
        title={
          <>
            Bonjour {firstName || '…'} <span aria-hidden>🌿</span>
          </>
        }
        sub={`${longDate(DEMO_TODAY)} 2026 · voici où en est le rendez-vous des jeunes.`}
        actions={
          todo.next && (
            <Button variant="primary" href={`/editeur?date=${todo.next}`}>
              <PenLine className="size-[15px]" />
              Rédiger le prochain jour
            </Button>
          )
        }
      >
        {/* Ce matin + les 7 jours suivants */}
        <div className="mt-[22px] flex gap-[12px] max-md:-mx-[20px] max-md:snap-x max-md:scroll-px-[20px] max-md:overflow-x-auto max-md:px-[20px] max-md:pb-[4px] max-md:[scrollbar-width:none]">
          <MorningCard d={morning} />
          {ready && upcoming.map((d, i) => <DayCard key={d.date} d={d} className={FIT[i]} />)}
        </div>
      </Band>

      <main className="grid w-full grid-cols-1 gap-[16px] px-[20px] pb-[48px] pt-[20px] sm:px-[28px] xl:px-[40px] lg:grid-cols-3 [&>*]:min-w-0">
        <ActivityCard className="lg:col-span-2" />
        <TodoCard review={todo.review} drafts={todo.drafts} />
        <JourneyCard className="lg:col-span-2" />
        <MiniCalendar day={day} ready={ready} />
      </main>
    </PlatformShell>
  )
}

/* ---------------- Bandeau ---------------- */

function MorningCard({ d }: { d: DayDraft }) {
  return (
    <Link
      href={`/editeur?date=${d.date}`}
      className="relative flex h-[178px] min-w-[250px] flex-[1.35] snap-start md:min-w-0 flex-col justify-end overflow-hidden rounded-[20px] bg-[#0B2347] p-[14px] ring-1 ring-white/10 transition-transform hover:-translate-y-[2px]"
    >
      {d.image && <Image src={d.image} alt="" fill sizes="260px" className="object-cover opacity-70" />}
      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,21,48,0)_20%,rgba(0,21,48,0.92)_75%)]" />
      <span className="relative">
        <span className="inline-flex h-[22px] items-center rounded-full bg-[#0168FF] px-[9px] text-[11px] font-semibold">Ce matin dans l’app</span>
        <span className="mt-[6px] block text-[20px] font-bold leading-[24px] tracking-[-0.025em]">{d.title || 'Aucune méditation'}</span>
        <span className="mt-[3px] flex items-center gap-[6px] text-[12px] text-white/70">
          <span className="size-[6px] rounded-full bg-[#12C981]" />
          {STATUS[d.status].label} à 05:00 · {d.passage}
        </span>
      </span>
    </Link>
  )
}

/* Combien de jours tiennent à côté de « Ce matin » selon la largeur (le reste est dans le calendrier). */
const FIT = ['', '', '', 'md:max-lg:hidden', 'md:max-xl:hidden', 'md:max-2xl:hidden', 'md:max-[1800px]:hidden']

function DayCard({ d, className }: { d: DayDraft; className?: string }) {
  const s = STATUS[d.status]
  const pct = Math.round(completion(d) * 100)
  if (d.status === 'todo') {
    return (
      <Link
        href={`/editeur?date=${d.date}`}
        className={cn('group flex h-[178px] min-w-[180px] flex-1 snap-start flex-col rounded-[20px] border border-dashed border-white/20 p-[14px] transition-colors hover:border-white/40 hover:bg-white/[0.04] md:min-w-0', className)}
      >
        <span className="inline-flex h-[24px] w-fit items-center rounded-full bg-white/10 px-[10px] text-[11.5px] font-semibold text-white/80">{shortDate(d.date)}</span>
        <span className="mt-[10px] text-[15px] font-semibold text-white/55">À rédiger</span>
        <span className="mt-auto inline-flex h-[34px] w-fit items-center gap-[6px] rounded-full bg-white/10 px-[12px] text-[12.5px] font-semibold text-white group-hover:bg-[#0168FF]">
          <Plus className="size-[14px]" strokeWidth={2.6} />
          Rédiger
        </span>
      </Link>
    )
  }
  return (
    <Link
      href={`/editeur?date=${d.date}`}
      className={cn('flex h-[178px] min-w-[180px] flex-1 snap-start flex-col rounded-[20px] p-[14px] text-[#0B1630] transition-transform hover:-translate-y-[2px] md:min-w-0', className)}
      style={{ background: PASTEL[d.status] }}
    >
      <span className="flex items-center justify-between gap-[6px]">
        <span className="inline-flex h-[24px] items-center rounded-full bg-white px-[10px] text-[11.5px] font-semibold">{shortDate(d.date)}</span>
        <span className="size-[8px] rounded-full" style={{ background: s.dot }} title={s.label} />
      </span>
      <span className="mt-[10px] line-clamp-2 break-words text-[15.5px] font-bold leading-[19px] tracking-[-0.015em]">{d.title || 'Sans titre'}</span>
      <span className="mt-[2px] truncate text-[12px] text-[#4A5672]">
        {d.passage} · {d.author}
      </span>
      <span className="mt-auto">
        <span className="flex items-baseline justify-between text-[12px] font-semibold">
          <span>{s.label}</span>
          <span className="text-[16px] font-bold tabular-nums">{pct} %</span>
        </span>
        <span className="mt-[6px] block h-[5px] overflow-hidden rounded-full bg-white/70">
          <span className="block h-full rounded-full bg-[#0B1630]" style={{ width: `${pct}%` }} />
        </span>
      </span>
    </Link>
  )
}

/* Cartes pastel du bandeau, comme les cartes de cours de l'image « Puzzle ». */
const PASTEL: Record<DayDraft['status'], string> = {
  published: '#D6F5E6',
  scheduled: '#DCE9FF',
  review: '#E8DEFF',
  draft: '#FFE7C7',
  todo: 'transparent',
}

/* ---------------- Activité de la semaine ---------------- */

function ActivityCard({ className }: { className?: string }) {
  const max = Math.max(...WEEK_ACTIVITY.map((d) => d.started))
  const today = WEEK_ACTIVITY[WEEK_ACTIVITY.length - 1]
  const avg = Math.round(WEEK_ACTIVITY.reduce((s, d) => s + d.finished, 0) / WEEK_ACTIVITY.length)
  const rate = Math.round((today.finished / today.started) * 100)
  return (
    <Card as="section" className={cn('p-[20px]', className)}>
      <header className="flex flex-wrap items-start justify-between gap-[10px]">
        <div>
          <h2 className="text-[17px] font-bold tracking-[-0.02em]">Les jeunes cette semaine</h2>
          <p className="text-[13px] text-[var(--ink-2)]">Méditations commencées et terminées, dans les 14 pays.</p>
        </div>
        <span className="rounded-full bg-[var(--field)] px-[10px] py-[4px] text-[11.5px] font-semibold text-[var(--ink-2)]">Données de démonstration</span>
      </header>

      <div className="mt-[18px] flex flex-wrap gap-x-[32px] gap-y-[10px]">
        <Figure value={nf.format(today.finished)} label="ont terminé ce matin" />
        <Figure value={`${rate} %`} label="vont jusqu’au bout" />
        <Figure value={nf.format(avg)} label="par jour en moyenne" />
      </div>

      <ol className="mt-[20px] grid h-[170px] grid-cols-7 items-end gap-[10px]" aria-label="Méditations par jour">
        {WEEK_ACTIVITY.map((d) => {
          const isToday = d.date === DEMO_TODAY
          return (
            <li key={d.date} className="flex h-full flex-col items-center justify-end gap-[6px]">
              {isToday && (
                <span className="rounded-[8px] bg-[#001530] px-[7px] py-[3px] text-[11px] font-semibold text-white dark:bg-white dark:text-[#001530]">{nf.format(d.finished)}</span>
              )}
              <span
                className="relative w-full max-w-[44px] overflow-hidden rounded-[10px] bg-[var(--tint-blue)]"
                style={{ height: `${(d.started / max) * 100}%` }}
                title={`${shortDate(d.date)} : ${nf.format(d.started)} commencées, ${nf.format(d.finished)} terminées`}
              >
                <span
                  className={cn('absolute inset-x-0 bottom-0 rounded-[10px]', isToday ? 'bg-[#0168FF]' : 'bg-[#0168FF]/45')}
                  style={{ height: `${(d.finished / d.started) * 100}%` }}
                />
              </span>
              <span className={cn('text-[11.5px]', isToday ? 'font-bold text-[var(--ink)]' : 'text-[var(--ink-3)]')}>{shortDate(d.date).split(' ')[0]}</span>
            </li>
          )
        })}
      </ol>
      <p className="mt-[10px] flex gap-[16px] text-[12px] text-[var(--ink-2)]">
        <span className="flex items-center gap-[6px]">
          <span className="size-[9px] rounded-[3px] bg-[var(--tint-blue)] ring-1 ring-[#0168FF]/20" /> Commencées
        </span>
        <span className="flex items-center gap-[6px]">
          <span className="size-[9px] rounded-[3px] bg-[#0168FF]" /> Terminées
        </span>
      </p>
    </Card>
  )
}

function Figure({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-[28px] font-bold tabular-nums leading-[32px] tracking-[-0.03em]">{value}</p>
      <p className="text-[12.5px] text-[var(--ink-2)]">{label}</p>
    </div>
  )
}

/* ---------------- À faire ---------------- */

function TodoCard({ review, drafts }: { review: DayDraft[]; drafts: DayDraft[] }) {
  const reported = pendingReports(useWall()).length
  const ligues = useLigues()
  const missingNumbers = Object.values(ligues).filter((l) => whatsappDigits(l.whatsapp).length < 8).length
  const hidden = useTestimonies().filter((t) => !t.published).length
  const rows: { icon: React.ReactNode; tint: string; color: string; title: string; detail: string; href?: string }[] = [
    ...(review.length
      ? [
          {
            icon: <BookOpenCheck className="size-[18px]" />,
            tint: 'var(--tint-purple)',
            color: '#8B5CF6',
            title: `${review.length} méditation${review.length > 1 ? 's' : ''} à relire`,
            detail: review.map((d) => shortDate(d.date)).join(' · '),
            href: `/editeur?date=${review[0].date}`,
          },
        ]
      : []),
    ...drafts.slice(0, 2).map((d) => ({
      icon: <PenLine className="size-[18px]" />,
      tint: 'var(--tint-orange)',
      color: '#FF9F0A',
      title: `${shortDate(d.date)} : brouillon à finir`,
      detail: `${d.title || 'Sans titre'} · ${Math.round(completion(d) * 100)} % rempli`,
      href: `/editeur?date=${d.date}`,
    })),
    ...(reported
      ? [
          {
            icon: <Flag className="size-[18px]" />,
            tint: 'var(--tint-red)',
            color: '#E5484D',
            title: `${reported} message${reported > 1 ? 's' : ''} signalé${reported > 1 ? 's' : ''} sur le mur`,
            detail: 'À vérifier en priorité : laisser en ligne ou retirer',
            href: '/communaute?onglet=signales',
          },
        ]
      : []),
    ...(missingNumbers
      ? [
          {
            icon: <MessageCircleHeart className="size-[18px]" />,
            tint: 'var(--tint-teal)',
            color: '#0AA7AB',
            title: `${missingNumbers} Ligue${missingNumbers > 1 ? 's' : ''} sans numéro WhatsApp`,
            detail: 'Le bouton WhatsApp de l’app ne mène à personne',
            href: '/ligues',
          },
        ]
      : []),
    ...(hidden
      ? [
          {
            icon: <Video className="size-[18px]" />,
            tint: 'var(--tint-blue)',
            color: '#0168FF',
            title: `${hidden} témoignage${hidden > 1 ? 's' : ''} masqué${hidden > 1 ? 's' : ''}`,
            detail: 'Pas encore visible dans l’app',
            href: '/communaute?onglet=temoignages',
          },
        ]
      : []),
  ]
  return (
    <Card as="section" className="p-[20px]">
      <h2 className="text-[17px] font-bold tracking-[-0.02em]">À faire</h2>
      <p className="text-[13px] text-[var(--ink-2)]">Ce qui attend l’équipe aujourd’hui.</p>
      <ul className="mt-[14px] space-y-[8px]">
        {rows.map((r) => {
          const inner = (
            <>
              <span className="grid size-[38px] shrink-0 place-items-center rounded-[12px]" style={{ background: r.tint, color: r.color }}>
                {r.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-semibold">{r.title}</span>
                <span className="block truncate text-[12px] text-[var(--ink-2)]">{r.detail}</span>
              </span>
              {r.href && <ChevronRight className="size-[16px] shrink-0 text-[var(--ink-3)]" />}
            </>
          )
          return (
            <li key={r.title}>
              {r.href ? (
                <Link href={r.href} className="flex items-center gap-[12px] rounded-[16px] bg-[var(--field)] p-[10px] transition-colors hover:bg-[var(--tint-blue)]">
                  {inner}
                </Link>
              ) : (
                <div className="flex items-center gap-[12px] rounded-[16px] bg-[var(--field)] p-[10px]">{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

/* ---------------- Le parcours de ce matin ---------------- */

const JOURNEY = [
  { label: 'Fais une pause', color: '#0AA7AB', tint: 'var(--tint-teal)', value: 14850 },
  { label: 'Lis ta Bible', color: '#0168FF', tint: 'var(--tint-blue)', value: 14270 },
  { label: 'Médite', color: '#4F5BD5', tint: 'var(--tint-indigo)', value: 13010 },
  { label: 'Vis-le', color: '#12C981', tint: 'var(--tint-green)', value: 12420 },
]

function JourneyCard({ className }: { className?: string }) {
  const first = JOURNEY[0].value
  // L'étape où l'on perd le plus de jeunes.
  const drops = JOURNEY.slice(1).map((s, i) => ({ label: s.label, lost: JOURNEY[i].value - s.value }))
  const worst = drops.reduce((a, b) => (b.lost > a.lost ? b : a))
  return (
    <Card as="section" className={cn('p-[20px]', className)}>
      <h2 className="text-[17px] font-bold tracking-[-0.02em]">Le parcours de ce matin</h2>
      <p className="text-[13px] text-[var(--ink-2)]">Combien de jeunes ont atteint chaque étape de « Choix radical ».</p>
      <ol className="mt-[16px] grid gap-[10px] sm:grid-cols-4">
        {JOURNEY.map((s, i) => (
          <li key={s.label} className="rounded-[18px] p-[14px]" style={{ background: s.tint }}>
            <span className="flex items-center gap-[7px] text-[12.5px] font-semibold" style={{ color: s.color }}>
              <span className="grid size-[20px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: s.color }}>
                {i + 1}
              </span>
              {s.label}
            </span>
            <span className="mt-[10px] block text-[24px] font-bold tabular-nums tracking-[-0.03em]">{nf.format(s.value)}</span>
            <span className="mt-[8px] block h-[6px] overflow-hidden rounded-full bg-[var(--surface)]">
              <span className="block h-full rounded-full" style={{ width: `${(s.value / first) * 100}%`, background: s.color }} />
            </span>
            <span className="mt-[5px] block text-[11.5px] text-[var(--ink-2)]">{Math.round((s.value / first) * 100)} % des jeunes</span>
          </li>
        ))}
      </ol>
      <p className="mt-[14px] flex items-center gap-[8px] rounded-[14px] bg-[var(--field)] px-[12px] py-[10px] text-[13px] leading-[18px] text-[var(--ink-2)]">
        <ArrowRight className="size-[15px] shrink-0 text-[#4F5BD5]" />
        C’est à l’étape « {worst.label} » que l’on perd le plus de jeunes ({nf.format(worst.lost)}). Un commentaire plus court peut aider.
      </p>
    </Card>
  )
}

/* ---------------- Mini calendrier ---------------- */

function MiniCalendar({ day, ready }: { day: (date: string) => DayDraft; ready: boolean }) {
  const t = parseIso(DEMO_TODAY)
  const first = parseIso(iso(t.y, t.m, 1))
  const offset = (first.weekday + 6) % 7
  const count = new Date(Date.UTC(t.y, t.m + 1, 0)).getUTCDate()
  return (
    <Card as="section" className="p-[20px]">
      <header className="flex items-center justify-between">
        <h2 className="text-[17px] font-bold capitalize tracking-[-0.02em]">
          {MONTHS[t.m]} <span className="font-medium text-[var(--ink-3)]">{t.y}</span>
        </h2>
        <Link href="/calendrier" className="text-[13px] font-semibold text-[#0168FF] hover:underline">
          Ouvrir
        </Link>
      </header>
      <div className="mt-[12px] grid grid-cols-7 gap-y-[4px] text-center text-[11px] font-semibold text-[var(--ink-3)]">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <ol className="mt-[4px] grid grid-cols-7 gap-y-[2px]">
        {Array.from({ length: offset }, (_, i) => (
          <li key={`v${i}`} />
        ))}
        {Array.from({ length: count }, (_, i) => {
          const date = iso(t.y, t.m, i + 1)
          const d = ready ? day(date) : null
          const isToday = date === DEMO_TODAY
          return (
            <li key={date}>
              <Link
                href={`/editeur?date=${date}`}
                title={d ? `${shortDate(date)} · ${STATUS[d.status].label}` : undefined}
                className="mx-auto flex h-[38px] w-[36px] flex-col items-center justify-center rounded-[11px] hover:bg-[var(--field)]"
              >
                <span
                  className={cn(
                    'grid size-[24px] place-items-center rounded-full text-[12.5px] tabular-nums',
                    isToday ? 'bg-[#001530] font-bold text-white dark:bg-white dark:text-[#001530]' : 'font-medium',
                  )}
                >
                  {i + 1}
                </span>
                <span className="mt-[1px] size-[5px] rounded-full" style={{ background: d ? STATUS[d.status].dot : 'transparent' }} />
              </Link>
            </li>
          )
        })}
      </ol>
      <ul className="mt-[12px] flex flex-wrap gap-[6px]">
        {(['published', 'scheduled', 'review', 'draft', 'todo'] as const).map((s) => (
          <li key={s}>
            <StatusBadge color={STATUS[s].dot} tint={STATUS[s].tint} label={STATUS[s].label} className="h-[20px] text-[10.5px]" />
          </li>
        ))}
      </ul>
    </Card>
  )
}
