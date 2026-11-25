'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, ChevronRight, EyeOff, Flag as FlagIcon, MoreHorizontal, PenLine, Play, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { COUNTRIES, type CountryId, type PrayerPost } from '@/lib/mobile-app-data'
import { useLigues, useTestimonies, whatsappLink } from '@/lib/community-store'
import { ScreenTitle } from './chrome'
import { Flag } from './flags'

/* Écran « Communauté » : reproduction de la maquette (390 × 846). */

export type WallFilter = 'all' | 'country' | 'mine'

export function CommunityScreen({
  dark,
  posts,
  onTogglePray,
  onCompose,
  onPlay,
  onToast,
  initialCountry = 'togo',
  initialWallFilter = 'all',
  firstName,
  onHidePost,
  onReportPost,
  onRemovePost,
  onOpenTestimonies,
}: {
  dark: boolean
  onOpenTestimonies: () => void
  initialCountry?: CountryId
  initialWallFilter?: WallFilter
  firstName: string
  onHidePost: (id: string) => void
  onReportPost: (id: string) => void
  onRemovePost: (id: string) => void
  posts: PrayerPost[]
  onTogglePray: (id: string) => void
  onCompose: () => void
  onPlay: (testimonyId: string) => void
  onToast: (msg: string) => void
}) {
  const [countryId, setCountryId] = useState<CountryId>(initialCountry)
  const [showAll, setShowAll] = useState(false)
  const [wallFilter, setWallFilter] = useState<WallFilter>(initialWallFilter)
  const [menuFor, setMenuFor] = useState<string | null>(null)
  const country = COUNTRIES.find((c) => c.id === countryId)!
  // Ville, numéro WhatsApp et photo réglés par l'équipe sur la plateforme (page Ligues).
  const ligue = useLigues()[countryId]
  const testimonies = useTestimonies().filter((t) => t.published)
  const ligueHref = whatsappLink(ligue, `Bonjour, je suis ${firstName}, je viens de RDV The App et je souhaite contacter la Ligue ${country.ligue}.`)
  const myPosts = posts.filter((p) => p.mine)
  // Si la dernière prière de la personne est retirée, on revient au mur complet.
  const activeFilter: WallFilter = wallFilter === 'mine' && !myPosts.length ? 'all' : wallFilter
  const filtered =
    activeFilter === 'mine' ? myPosts : activeFilter === 'country' ? posts.filter((p) => p.country === country.name) : posts

  const ink = dark ? 'text-white' : 'text-[#02020B]'
  const soft = dark ? 'text-[#AAB4C8]' : 'text-[#586680]'
  const panel = dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.10)]'
  const visible = activeFilter === 'mine' || showAll ? filtered : filtered.slice(0, 2)

  return (
    <div className="pb-[120px] pt-[calc(var(--status,47px)+11px)]">
      <div className="px-[14px]">
        <ScreenTitle title="Communauté" subtitle="14 pays unis pour la même mission 🌍" dark={dark} />
      </div>

      {/* Ligue du pays sélectionné */}
      <div className="px-[12.5px]">
        <div
          className={cn(
            'relative mt-[15px] h-[99.5px] overflow-hidden rounded-[18px] border',
            dark ? 'border-[#1E2940] bg-[#13213B]' : 'border-white bg-[#EAF2FC]',
          )}
        >
          {ligue.photo ? (
            <Image
              src={ligue.photo}
              alt=""
              width={229}
              height={138}
              className="absolute inset-y-0 right-0 h-full w-[170px] object-cover"
              style={{ maskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)', WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)' }}
            />
          ) : (
            <Flag
              id={countryId}
              className="absolute -right-[18px] top-1/2 h-[120px] w-[180px] -translate-y-1/2 -rotate-6 rounded-none opacity-25 ring-0"
            />
          )}
          <div className="relative flex items-start pl-[11.5px] pt-[14px]">
            <Flag id={countryId} className="h-[33px] w-[44px] rounded-[6px]" />
            <div className="ml-[13px]">
              <p className={cn('flex items-center gap-[7px] text-[16px] font-bold leading-[20px] tracking-[-0.02em]', dark ? 'text-white' : 'text-[#00011E]')}>
                {country.name} <Flag id={countryId} className="h-[13px] w-[18px] rounded-[2px]" />
              </p>
              <p className={cn('mt-[3px] text-[11px] leading-[15px]', dark ? 'text-[#AAB4C8]' : 'text-[#3F4C6A]')}>
                Ligue locale · {ligue.city || country.city}
              </p>
            </div>
          </div>
          <a
            href={ligueHref}
            target="_blank"
            rel="noreferrer"
            className="absolute left-[11.5px] top-[calc(var(--status,47px)+11px)] flex h-[30.5px] items-center gap-[8px] rounded-full bg-[#22C35D] pl-[4px] pr-[12px] text-[11px] font-semibold text-white shadow-[0_4px_12px_-4px_rgba(34,195,93,0.6)] active:scale-[0.98]"
          >
            <WhatsAppGlyph />
            Contacter sur WhatsApp
            <ArrowRight className="ml-[6px] size-[14px]" strokeWidth={2.2} />
          </a>
        </div>
      </div>

      {/* Pays */}
      <div className="mt-[12.5px] flex gap-[7px] overflow-x-auto px-[12.5px] pb-[2px] [scrollbar-width:none]">
        {COUNTRIES.map((c) => {
          const on = c.id === countryId
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCountryId(c.id)
                setWallFilter('country')
                setShowAll(false)
              }}
              aria-pressed={on}
              className={cn(
                'flex h-[35.5px] shrink-0 items-center gap-[7px] rounded-[12px] border-[1.5px] pl-[8px] pr-[10px] text-left',
                on
                  ? dark ? 'border-[#3D8BFF] bg-[#13294A]' : 'border-[#026FFE] bg-[#EAF3FF]'
                  : dark ? 'border-transparent bg-[#121B2E]' : 'border-transparent bg-white shadow-[0_1px_6px_-3px_rgba(15,30,60,0.12)]',
              )}
            >
              <Flag id={c.id} className="h-[15px] w-[21px]" />
              <span>
                <span className={cn('block whitespace-nowrap text-[9.5px] font-semibold leading-[12px]', ink)}>{c.name}</span>
                <span className={cn('block text-[9px] leading-[12px]', on ? 'text-[#026FFE]' : dark ? 'text-[#8C97AD]' : 'text-[#435576]')}>
                  {c.youth}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {/* Mur d'encouragement */}
      <section className={cn('mx-[12.5px] mt-[14px] rounded-[18px] border px-[12.5px] pb-[12px] pt-[11px]', panel)}>
        <SectionHeader
          title="Mur d’encouragement"
          dark={dark}
          action={activeFilter === 'mine' || filtered.length <= 2 ? undefined : showAll ? 'Réduire' : 'Tout voir'}
          onAction={() => setShowAll((v) => !v)}
        />

        <button
          type="button"
          onClick={onCompose}
          className={cn(
            'mt-[11px] flex h-[44px] w-full items-center gap-[9px] rounded-[14px] px-[12px] text-left text-[13px] active:scale-[0.99]',
            dark ? 'bg-[#1C2639] text-[#AAB4C8]' : 'bg-[#F2F5FA] text-[#586680]',
          )}
        >
          <PenLine className="size-[16px] text-[#0168FF]" strokeWidth={2.2} /> Écrire ma prière sur le mur
        </button>

        <div
          role="tablist"
          aria-label="Filtrer le mur"
          className={cn('mt-[10px] grid h-[32px] rounded-full', myPosts.length ? 'grid-cols-3' : 'grid-cols-2', dark ? 'bg-[#1C2639]' : 'bg-[#E9EDF3]')}
        >
          {(
            [
              ['all', 'Tous les pays'],
              ['country', country.name],
              ...(myPosts.length ? ([['mine', `Mes prières (${myPosts.length})`]] as const) : []),
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeFilter === id}
              onClick={() => {
                setWallFilter(id)
                setShowAll(false)
              }}
              className={cn(
                'min-w-0 truncate rounded-full px-[6px] text-[11.5px] font-semibold transition-colors',
                activeFilter === id ? 'bg-[#1272FF] text-white' : dark ? 'text-[#AAB4C8]' : 'text-[#565E6D]',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {!filtered.length && (
          <p className={cn('mt-[16px] pb-[6px] text-center text-[13px] leading-[19px]', soft)}>
            Pas encore de prière pour ce pays.
            <br />
            Écris la première !
          </p>
        )}

        <ul className="mt-[13px]">
          {visible.map((p, i) => (
            <li key={p.id} className={cn('flex gap-[13px]', i > 0 && cn('mt-[13px] border-t pt-[10px]', dark ? 'border-[#1E2940]' : 'border-[#F1F3F8]'))}>
              {p.avatar ? (
                <Image src={p.avatar} alt="" width={49} height={49} className="size-[49px] shrink-0 rounded-full object-cover" />
              ) : (
                <span className="grid size-[49px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#3C76F1] to-[#10CFC9] text-[17px] font-bold text-white">
                  {p.author[0]}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <p className={cn('flex items-center gap-[6px] text-[12px] font-bold leading-[16px]', ink)}>
                      {p.author}
                      {p.mine && (
                        <span className={cn('rounded-full px-[7px] text-[9.5px] font-semibold leading-[15px]', dark ? 'bg-[#13294A] text-[#7DB0FF]' : 'bg-[#E6F0FE] text-[#0168FF]')}>
                          Toi
                        </span>
                      )}
                    </p>
                    <p className={cn('text-[10.25px] leading-[15px]', soft)}>
                      {p.country} · {p.time}
                    </p>
                  </div>
                  <div className="relative">
                    <button
                      type="button"
                      aria-label="Options"
                      aria-expanded={menuFor === p.id}
                      onClick={() => setMenuFor((id) => (id === p.id ? null : p.id))}
                      className={cn('-mr-[4px] -mt-[2px] grid size-[28px] place-items-center rounded-full', dark ? 'text-[#8C97AD]' : 'text-[#5E6B88]')}
                    >
                      <MoreHorizontal className="size-[18px]" />
                    </button>
                    {menuFor === p.id && (
                      <div
                        role="menu"
                        className={cn(
                          'absolute right-0 top-[28px] z-10 w-[190px] origin-top-right overflow-hidden rounded-[14px] border py-[4px] shadow-[0_14px_30px_-12px_rgba(10,20,50,0.4)] animate-in fade-in zoom-in-95 duration-150',
                          dark ? 'border-[#2A354B] bg-[#1C2639]' : 'border-[#EEF2F8] bg-white',
                        )}
                      >
                        {(p.mine
                          ? [{ label: 'Retirer du mur', Icon: Trash2, run: () => onRemovePost(p.id) }]
                          : [
                              { label: 'Masquer ce message', Icon: EyeOff, run: () => onHidePost(p.id) },
                              { label: 'Signaler ce message', Icon: FlagIcon, run: () => onReportPost(p.id) },
                            ]
                        ).map(({ label, Icon, run }) => (
                          <button
                            key={label}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setMenuFor(null)
                              run()
                            }}
                            className={cn('flex h-[42px] w-full items-center gap-[9px] px-[12px] text-left text-[13px] font-medium', ink)}
                          >
                            <Icon className="size-[15px]" strokeWidth={2.2} /> {label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <p className={cn('mt-[5px] text-[10.5px] leading-[15px]', dark ? 'text-[#E6EAF2]' : 'text-[#01000F]')}>{p.text}</p>
                {p.mine ? (
                  <p
                    className={cn(
                      'mt-[8px] inline-flex h-[26.5px] items-center rounded-full px-[12px] text-[10.5px] font-semibold',
                      p.answered
                        ? dark ? 'bg-[#0F3324] text-[#3DD68C]' : 'bg-[#E2FCED] text-[#069831]'
                        : dark ? 'bg-[#13294A] text-[#7DB0FF]' : 'bg-[#E6F0FE] text-[#0168FF]',
                    )}
                  >
                    {p.answered
                      ? `🙌 Exaucée${p.count === 0 ? '' : ` · ${p.count} ${p.count > 1 ? 'personnes ont prié' : 'personne a prié'} avec toi`}`
                      : `🙏 ${p.count === 0 ? 'Partagée avec la communauté' : `${p.count} ${p.count > 1 ? 'personnes prient' : 'personne prie'} avec toi`}`}
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => onTogglePray(p.id)}
                    aria-pressed={p.prayed}
                    className={cn(
                      'mt-[8px] inline-flex h-[26.5px] items-center rounded-full pl-[10px] pr-[14px] text-[10.5px] font-semibold transition-colors active:scale-[0.97]',
                      p.prayed
                        ? dark ? 'bg-[#0F3324] text-[#3DD68C]' : 'bg-[#E2FCED] text-[#069831]'
                        : dark ? 'bg-[#3A2C10] text-[#FFB547]' : 'bg-[#FEF3DF] text-[#FF7400]',
                    )}
                  >
                    🙏 Je prie avec toi 🙏
                    <span className={cn('mx-[10px] h-[14px] w-px', dark ? 'bg-white/15' : 'bg-black/10')} />
                    <span className={cn('text-[11px] font-bold tabular-nums', dark ? 'text-white' : 'text-black')}>{p.count}</span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Témoignages */}
      <section className={cn('mx-[12.5px] mt-[12.5px] rounded-[18px] border pb-[12px] pt-[12px]', dark ? 'border-[#1E2940] bg-[#121B2E]/70' : 'border-white/80 bg-white/60')}>
        <div className="px-[12.5px]">
          <SectionHeader title="Témoignages" dark={dark} action="Tout voir" onAction={onOpenTestimonies} />
        </div>
        <div className="mt-[14px] flex gap-[7.5px] overflow-x-auto px-[10.5px] [scrollbar-width:none]">
          {testimonies.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onPlay(t.id)}
              style={{ width: i === 0 ? 168.5 : 147 }}
              className="relative h-[142px] shrink-0 overflow-hidden rounded-[14px] bg-[#1B1712] text-left active:scale-[0.98]"
            >
              <Image src={t.image} alt="" width={240} height={130} className="absolute inset-x-0 top-0 h-[92px] w-full object-cover" />
              <span
                aria-hidden
                className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, rgba(27,23,18,0) 30%, rgba(27,23,18,0.75) 55%, #1B1712 68%)' }}
              />
              <span className="absolute bottom-[9px] left-[10px] right-[40px] line-clamp-3 text-[10.5px] font-semibold leading-[14px] text-white">“{t.quote}”</span>
              <span className="absolute bottom-[9px] right-[9px] grid size-[27px] place-items-center rounded-full bg-white/85 text-[#2A2A2A]">
                <Play className="size-[12px] translate-x-[1px] fill-current" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

function SectionHeader({
  title,
  dark,
  action,
  onAction,
}: {
  title: string
  dark: boolean
  action?: string
  onAction: () => void
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className={cn('text-[14.5px] font-bold tracking-[-0.02em]', dark ? 'text-white' : 'text-[#020310]')}>{title}</h2>
      {action && (
        <button type="button" onClick={onAction} className="flex items-center gap-[4px] text-[11px] font-medium text-[#0062FD]">
          {action} <ChevronRight className="size-[15px]" strokeWidth={2.4} />
        </button>
      )}
    </div>
  )
}

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[22px]" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="#fff" />
      <path
        fill="#22C35D"
        d="M15.9 13.6c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1l-.6.8c-.1.1-.2.2-.4.1-.7-.3-1.3-.7-1.8-1.2-.5-.5-.9-1-1.1-1.6-.1-.2 0-.3.1-.4l.3-.4.2-.4v-.4l-.7-1.6c-.1-.4-.3-.3-.5-.3h-.4a.8.8 0 0 0-.6.3c-.6.6-.8 1.4-.6 2.2.2.9.7 1.7 1.3 2.4 1 1.3 2.3 2.2 3.8 2.7.8.3 1.7.3 2.4-.2.4-.3.6-.7.7-1.2v-.4c-.1 0-.3-.1-.5-.2Z"
      />
    </svg>
  )
}
