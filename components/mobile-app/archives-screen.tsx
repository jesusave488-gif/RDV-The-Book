'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Check, ChevronRight, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PAST, type Meditation } from '@/lib/mobile-app-data'
import { ScreenTitle } from './chrome'

/* Écran « Archives » (proposition) : les jours qui précèdent aujourd'hui.
   Même langage visuel que Journal et Communauté. */

type Filter = 'all' | 'missed' | 'done'

const THIS_WEEK = ['d03', 'd02', 'd01', 'd31']

export function ArchivesScreen({
  dark,
  isDone,
  onOpenDay,
  history = true,
}: {
  dark: boolean
  isDone: (id: string) => boolean
  onOpenDay: (id: string) => void
  /* false pour un nouveau venu : les jours passés sont à découvrir, pas « à rattraper ». */
  history?: boolean
}) {
  const pendingLabel = history ? 'À rattraper' : 'À découvrir'
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const missedCount = PAST.filter((m) => !isDone(m.id)).length
  const list = PAST.filter((m) => {
    if (filter === 'missed' && isDone(m.id)) return false
    if (filter === 'done' && !isDone(m.id)) return false
    return !q || `${m.title} ${m.passage} ${m.longDate}`.toLowerCase().includes(q)
  })
  const yesterday = PAST[0]
  const showFeatured = filter === 'all' && !q

  const ink = dark ? 'text-white' : 'text-[#00000F]'
  const soft = dark ? 'text-[#AAB4C8]' : 'text-[#616778]'

  const groups = [
    { title: 'Cette semaine', items: list.filter((m) => THIS_WEEK.includes(m.id) && !(showFeatured && m.id === yesterday.id)) },
    { title: 'Semaine dernière', items: list.filter((m) => !THIS_WEEK.includes(m.id)) },
  ]

  return (
    <div className="px-[14px] pb-[120px] pt-[calc(var(--status,47px)+11px)]">
      <div className="pl-[1px]">
        <ScreenTitle title="Archives" subtitle="Les méditations des jours passés." dark={dark} />
      </div>

      <label
        className={cn('mt-[17px] flex h-[29.5px] items-center gap-[8px] rounded-full px-[11px]', dark ? 'bg-[#1C2639]' : 'bg-[#EBEEF4]')}
      >
        <Search className={cn('size-[14px] shrink-0', dark ? 'text-[#AAB4C8]' : 'text-[#1A1937]')} strokeWidth={2.4} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Titre ou passage (ex. Psaume)"
          className={cn(
            'w-full bg-transparent text-[11.5px] outline-none',
            dark ? 'text-white placeholder:text-[#7E8AA3]' : 'text-[#02173D] placeholder:text-[#8D93A2]',
          )}
        />
      </label>

      <div role="tablist" className={cn('mt-[11.5px] grid h-[28px] grid-cols-3 rounded-full', dark ? 'bg-[#1C2639]' : 'bg-[#E9EDF3]')}>
        {(
          [
            ['all', 'Toutes'],
            ['missed', history ? `À rattraper (${missedCount})` : pendingLabel],
            ['done', 'Méditées'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            onClick={() => setFilter(id)}
            className={cn(
              'rounded-full text-[11.5px] font-semibold transition-colors',
              filter === id ? 'bg-[#1272FF] text-white shadow-[0_2px_8px_-2px_rgba(18,114,255,0.5)]' : dark ? 'text-[#AAB4C8]' : 'text-[#565E6D]',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Hier, mis en avant */}
      {showFeatured && (
        <button
          type="button"
          onClick={() => onOpenDay(yesterday.id)}
          className="relative mt-[14px] block h-[160px] w-full overflow-hidden rounded-[18px] bg-[#001530] text-left active:scale-[0.99]"
        >
          <Image src={yesterday.image} alt="" fill sizes="362px" className="object-cover" />
          <span
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(0,21,48,0.05) 20%, rgba(0,21,48,0.85) 70%, #001530 100%)' }}
          />
          <span className="absolute left-[14px] top-[12px] rounded-full bg-white/90 px-[9px] py-[3px] text-[10.5px] font-semibold text-[#02173D]">
            Hier · {yesterday.longDate}
          </span>
          <span className="absolute inset-x-[14px] bottom-[12px]">
            <span className="block text-[11px] font-medium text-white/75">{yesterday.passage}</span>
            <span className="block text-[21px] font-bold leading-[25px] tracking-[-0.02em] text-white">{yesterday.title}</span>
            <span className="mt-[5px] flex items-center gap-[6px] text-[11.5px] font-medium text-[#7CE3CF]">
              {isDone(yesterday.id) ? (
                <>
                  <Check className="size-[13px]" strokeWidth={3} /> Méditée · voir le récapitulatif
                </>
              ) : (
                <span className="text-[#FFC266]">{pendingLabel} · voir le récapitulatif</span>
              )}
            </span>
          </span>
        </button>
      )}

      {groups.map(
        (g) =>
          g.items.length > 0 && (
            <section key={g.title}>
              <h2 className={cn('mt-[18px] text-[15.5px] font-bold leading-[20px] tracking-[-0.01em]', ink)}>{g.title}</h2>
              <ul className="mt-[10px] space-y-[8px]">
                {g.items.map((m) => (
                  <ArchiveRow key={m.id} m={m} done={isDone(m.id)} pendingLabel={pendingLabel} dark={dark} onOpen={() => onOpenDay(m.id)} />
                ))}
              </ul>
            </section>
          ),
      )}

      {!list.length && (
        <p className={cn('mt-[40px] text-center text-[13px]', soft)}>
          {filter === 'missed' ? 'Tu es à jour, bravo ! 🎉' : 'Aucune méditation ne correspond.'}
        </p>
      )}
    </div>
  )
}

function ArchiveRow({
  m,
  done,
  pendingLabel,
  dark,
  onOpen,
}: {
  m: Meditation
  done: boolean
  pendingLabel: string
  dark: boolean
  onOpen: () => void
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className={cn(
          'flex w-full items-center gap-[12px] rounded-[15px] border p-[9px] pr-[12px] text-left active:scale-[0.99]',
          dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-[#EEF2F8] bg-white shadow-[0_2px_10px_-4px_rgba(15,30,60,0.08)]',
        )}
      >
        <span className="relative size-[54px] shrink-0 overflow-hidden rounded-[12px]">
          <Image src={m.image} alt="" fill sizes="54px" className="object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <span className={cn('block text-[10.5px] leading-[14px]', dark ? 'text-[#AAB4C8]' : 'text-[#616778]')}>
            {m.weekday} {m.day} {m.monthShort} · {m.passage}
          </span>
          <span className={cn('block truncate text-[14px] font-bold leading-[19px]', dark ? 'text-white' : 'text-[#00000F]')}>
            {m.title}
          </span>
          {done ? (
            <span className="mt-[3px] flex items-center gap-[4px] text-[11px] font-semibold text-[#0DAD64]">
              <span className="grid size-[14px] place-items-center rounded-full bg-[#69D5C2] text-white">
                <Check className="size-[9px]" strokeWidth={3.5} />
              </span>
              {m.status === 'missed' ? 'Rattrapée' : 'Méditée'}
              {m.challengeDone && <span className={dark ? 'text-[#8C97AD]' : 'text-[#8D93A2]'}> · défi relevé</span>}
            </span>
          ) : (
            <span
              className={cn(
                'mt-[3px] inline-flex rounded-full px-[8px] py-[1px] text-[10.5px] font-semibold',
                dark ? 'bg-[#3A2C10] text-[#FFB547]' : 'bg-[#FFF1DC] text-[#C76A00]',
              )}
            >
              {pendingLabel}
            </span>
          )}
        </span>
        <ChevronRight className="size-[16px] shrink-0 text-[#808493]" strokeWidth={2.2} />
      </button>
    </li>
  )
}
