'use client'

import Image from 'next/image'
import { ArrowRight, BookOpen, Check, Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TODAY, daysLabel, type CountryId, type Meditation } from '@/lib/mobile-app-data'
import { useCapture } from './capture'
import { LiveCommunity, LiveStreak } from './today-live'

/* Écran « Aujourd'hui » : reproduction de la maquette (390 × 846).
   Les cotes en px viennent directement de la capture de référence. */

const WEEK = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const
const TODAY_INDEX = 4 // vendredi
const PAST_IDS = ['d31', 'd01', 'd02', 'd03'] // lun. -> jeu.

export function TodayScreen({
  med = TODAY,
  dark,
  firstName = 'Sarah',
  avatar = '/app/avatar-sarah.jpg',
  history = true,
  countryId = 'ci',
  onToggleDark,
  streak,
  completed,
  onStart,
  onOpenCommunity,
  onOpenJournal,
  onOpenDay,
  onOpenProfile,
}: {
  /* Méditation affichée sur la carte du jour (la plateforme y montre le jour en cours d'écriture). */
  med?: Meditation
  dark: boolean
  firstName?: string
  avatar?: string | null
  /* false pour un nouveau venu : les jours passés de la semaine ne sont pas cochés. */
  history?: boolean
  countryId?: CountryId
  onToggleDark: (dark: boolean) => void
  streak: number
  completed: boolean
  onStart: () => void
  onOpenCommunity: () => void
  onOpenJournal: () => void
  onOpenDay: (id: string) => void
  onOpenProfile: () => void
}) {
  // L'export Figma garde les pastilles fixes de la maquette.
  const capture = useCapture()
  return (
    <div className="px-[12.5px] pb-[120px] pt-[calc(var(--status,47px)+8px)]">
      {/* En-tête : avatar, salutation, date, bascule jour/nuit */}
      <header className="flex h-[53px] items-center">
        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Ouvrir mon profil"
          className={cn(
            'relative size-[53px] shrink-0 overflow-hidden rounded-full ring-[2.5px] shadow-[0_2px_8px_rgba(15,30,60,0.12)] active:scale-95',
            dark ? 'ring-[#1E2940]' : 'ring-white',
          )}
        >
          {avatar ? (
            <Image src={avatar} alt="" fill sizes="53px" className="object-cover" />
          ) : (
            <span className="grid size-full place-items-center bg-gradient-to-br from-[#3C76F1] to-[#10CFC9] text-[21px] font-bold text-white">
              {firstName[0]?.toUpperCase()}
            </span>
          )}
        </button>
        <div className="ml-[12px] min-w-0 flex-1">
          <p
            className={cn(
              'flex items-center gap-[5px] text-[18.5px] font-bold leading-[23px] tracking-[-0.015em]',
              dark ? 'text-white' : 'text-[#02173D]',
            )}
          >
            <span className="truncate">Bonjour {firstName}</span> <span className="text-[14px] leading-none">☀️</span>
          </p>
          <p className={cn('mt-[4px] text-[12.5px] leading-[16px] tracking-[-0.01em]', dark ? 'text-[#94A0B8]' : 'text-[#646E86]')}>
            {med.longDate}
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Apparence"
          className={cn(
            'flex h-[34px] w-[81px] shrink-0 items-center gap-[3px] rounded-full border p-[2px]',
            dark
              ? 'border-[#1E2940] bg-[#121B2E]'
              : 'border-[#E8ECF2] bg-white shadow-[0_2px_8px_rgba(15,30,60,0.08)]',
          )}
        >
          {([false, true] as const).map((isNight) => {
            const on = dark === isNight
            const Icon = isNight ? Moon : Sun
            return (
              <button
                key={String(isNight)}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={isNight ? 'Mode nuit' : 'Mode jour'}
                onClick={() => onToggleDark(isNight)}
                className={cn(
                  'grid h-[28px] flex-1 place-items-center rounded-full transition-colors',
                  on ? 'bg-[#036CFF] text-white' : dark ? 'text-[#8C97AD]' : 'text-[#767F8F]',
                )}
              >
                <Icon className="size-[17px]" strokeWidth={2.2} />
              </button>
            )
          })}
        </div>
      </header>

      {/* Indicateurs : jeunes connectés + série */}
      <div className="mt-[21.5px] flex gap-[11px] px-[2.5px]">
        <button
          type="button"
          onClick={onOpenCommunity}
          className={cn(
            'flex h-[40.5px] w-[198px] shrink-0 items-center rounded-[13px] border pl-[9px] text-left transition-transform active:scale-[0.98] max-[379px]:w-[180px] max-[379px]:pl-[7px]',
            dark ? 'border-[#09B4AC]/25 bg-[#09B4AC]/10' : 'border-[#D5EDED] bg-[#E9F5F5]',
          )}
        >
          {capture ? (
            <>
              <span className="text-[17px] leading-none">🌍</span>
              <span className="ml-[6px] size-[8px] shrink-0 rounded-full bg-[#09B4AC]" />
              <span
                className={cn(
                  'ml-[6px] whitespace-nowrap text-[9.5px] font-medium tracking-[-0.02em]',
                  dark ? 'text-white' : 'text-[#0B1630]',
                )}
              >
                14 850 jeunes ce matin (14 pays)
              </span>
            </>
          ) : (
            <LiveCommunity dark={dark} countryId={countryId} />
          )}
        </button>
        <button
          type="button"
          onClick={onOpenJournal}
          className={cn(
            'flex h-[40.5px] min-w-0 flex-1 items-center rounded-[13px] border text-left transition-transform active:scale-[0.98]',
            capture ? 'pl-[11px]' : 'pl-[6px] pr-[4px]',
            dark ? 'border-[#FF9F0A]/25 bg-[#FF9F0A]/10' : 'border-[#FAEBC1] bg-[#FDF5E4]',
          )}
        >
          {capture ? (
            <>
              <span className="text-[16px] leading-none">🔥</span>
              <span
                className={cn(
                  'ml-[6px] whitespace-nowrap text-[10.5px] font-semibold tracking-[-0.01em]',
                  dark ? 'text-white' : 'text-[#000524]',
                )}
              >
                {streak > 0 ? `${daysLabel(streak)} d’affilée` : 'Ta série démarre'}
              </span>
            </>
          ) : (
            <LiveStreak dark={dark} streak={streak} />
          )}
        </button>
      </div>

      {/* Carte du jour */}
      <button
        type="button"
        onClick={onStart}
        aria-label={`Ouvrir la méditation du jour : ${med.title}`}
        className="relative mt-[11px] block h-[clamp(300px,46dvh,371px)] w-full overflow-hidden rounded-[22px] bg-[#001530] text-left transition-transform active:scale-[0.99]"
      >
        {/* La photo occupe toute la carte ; un dégradé sombre, pris dans l'image, porte le texte
            (plus de bloc bleu uni qui coupe la photo en deux). */}
        <Image
          src={med.image || '/app/today-hero.jpg'}
          alt=""
          width={800}
          height={600}
          preload
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: med.imageFocus ?? 'center' }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,10,26,0.05) 0%, rgba(0,10,26,0) 28%, rgba(0,10,26,0.5) 52%, rgba(0,10,26,0.88) 78%, rgba(0,10,26,0.94) 100%)',
          }}
        />
        <div className="absolute inset-x-[18px] bottom-[18px] [text-shadow:0_1px_14px_rgba(0,0,0,0.35)]">
          <span className="inline-flex h-[26px] items-center gap-[6px] rounded-full bg-white/18 px-[11px] text-[12px] font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-md [text-shadow:none]">
            <BookOpen className="size-[13px]" strokeWidth={2.4} />
            {med.passage}
          </span>
          <h2 className="mt-[9px] line-clamp-2 break-words text-[34px] font-extrabold leading-[38px] tracking-[-0.035em] text-white">
            {med.title}
          </h2>
          {/* L'accroche est un texte de l'équipe, pas un texte biblique : police de l'interface,
              plus lisible sur petit écran que l'italique serif. */}
          <p className="mt-[7px] line-clamp-3 break-words text-[15px] leading-[21px] text-white/88">{med.hook}</p>
        </div>
      </button>

      {/* Action principale */}
      <button
        type="button"
        onClick={onStart}
        className={cn(
          'mt-[18px] flex h-[46px] w-full items-center justify-center gap-[8px] rounded-full text-[12px] font-medium text-white transition-[transform,background-color] active:scale-[0.98]',
          completed
            ? 'bg-[#047857] shadow-[0_6px_16px_-8px_rgba(4,120,87,0.6)]'
            : 'bg-[#0168FF] shadow-[0_6px_16px_-8px_rgba(1,104,255,0.6)] hover:bg-[#005CE6]',
        )}
      >
        {completed ? (
          <>
            <Check className="size-[17px]" strokeWidth={2.6} />
            Rendez-vous accompli · Revoir
          </>
        ) : (
          <>
            Commencer mon rendez-vous · 4 étapes
            <ArrowRight className="size-[15px]" strokeWidth={2.2} />
          </>
        )}
      </button>

      {/* Ta semaine */}
      <section
        className={cn(
          'mt-[16px] h-[102px] rounded-[18px] border',
          dark
            ? 'border-[#1E2940] bg-[#121B2E]'
            : 'border-[#F0F2F6] bg-white shadow-[0_2px_10px_-4px_rgba(15,30,60,0.08)]',
        )}
      >
        <h3
          className={cn(
            'pl-[16.5px] pt-[13px] text-[12px] font-semibold leading-[16px]',
            dark ? 'text-white' : 'text-[#00092B]',
          )}
        >
          Ta semaine
        </h3>
        <ol className="mt-[9px] grid grid-cols-7 px-[6.5px]">
          {WEEK.map((day, i) => {
            const done = i < TODAY_INDEX ? history : i === TODAY_INDEX && completed
            const isToday = i === TODAY_INDEX && !completed
            return (
              <li key={day} className="flex flex-col items-center">
                <span className={cn('text-[10px] leading-[14px]', dark ? 'text-[#AAB4C8]' : 'text-[#34405A]')}>
                  {day}
                </span>
                <button
                  type="button"
                  onClick={i === TODAY_INDEX ? onStart : i < TODAY_INDEX ? () => onOpenDay(PAST_IDS[i]) : undefined}
                  disabled={i > TODAY_INDEX}
                  aria-label={
                    done
                      ? `${day} : méditation faite`
                      : isToday
                        ? `${day} : aujourd’hui, à faire`
                        : i < TODAY_INDEX
                          ? `${day} : méditation à découvrir`
                          : `${day} : à venir`
                  }
                  className={cn(
                    'mt-[6px] grid size-[26.5px] place-items-center rounded-full transition-transform enabled:active:scale-90',
                    done && 'bg-[#69D5C2] text-white',
                    isToday && (dark ? 'border-2 border-[#3D8BFF] bg-[#121B2E]' : 'border-2 border-[#1569F5] bg-white'),
                    !done && !isToday && (dark ? 'border border-[#2A354B] bg-[#1C2639]' : 'border border-[#E5E8EE] bg-[#F5F6F8]'),
                  )}
                >
                  {done && <Check className="size-[14px]" strokeWidth={3} />}
                </button>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
