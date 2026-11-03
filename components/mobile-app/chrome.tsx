'use client'

import { cn } from '@/lib/utils'
import {
  ArchivesIcon,
  BatteryIcon,
  CommunityIcon,
  HomeIcon,
  JournalIcon,
  SignalIcon,
  WifiIcon,
} from './icons'

export type AppTab = 'today' | 'journal' | 'archives' | 'community'

export const APP_TABS: { id: AppTab; label: string; Icon: typeof HomeIcon }[] = [
  { id: 'today', label: 'Aujourd’hui', Icon: HomeIcon },
  { id: 'journal', label: 'Journal', Icon: JournalIcon },
  { id: 'archives', label: 'Archives', Icon: ArchivesIcon },
  { id: 'community', label: 'Communauté', Icon: CommunityIcon },
]

/* Barre d'état (maquette uniquement : masquée sur un vrai téléphone). */
export function StatusBar({ dark }: { dark: boolean }) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[47px] items-center justify-between pl-[27px] pr-[21px]',
        dark ? 'text-white' : 'text-[#050B1A]',
      )}
    >
      <span className="text-[15px] font-semibold tracking-[-0.01em]">09:41</span>
      <div className="flex items-center gap-[6px]">
        <SignalIcon className="h-[11.5px] w-[17px]" />
        <WifiIcon className="h-[11.5px] w-[15.5px]" />
        <BatteryIcon className="h-[12px] w-[25px]" />
      </div>
    </div>
  )
}

export function HomeIndicator({ dark }: { dark: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute bottom-[8px] left-1/2 z-30 h-[5px] w-[134px] -translate-x-1/2 rounded-full',
        dark ? 'bg-white' : 'bg-[#080808]',
      )}
    />
  )
}

/* Barre d'onglets flottante, 4 entrées. */
export function TabBar({
  active,
  onChange,
  dark,
}: {
  active: AppTab
  onChange: (tab: AppTab) => void
  dark: boolean
}) {
  const cutout = dark ? '#121B2E' : '#FFFFFF'
  return (
    <nav
      aria-label="Navigation principale"
      className={cn(
        'absolute bottom-[28px] left-[12.5px] right-[12.5px] z-20 grid h-[73px] grid-cols-4 rounded-[30px] border px-1 backdrop-blur-xl',
        dark
          ? 'border-[#1E2940] bg-[#121B2E]/95 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]'
          : 'border-[#EEF2F7] bg-white/95 shadow-[0_10px_28px_-14px_rgba(15,30,60,0.22)]',
      )}
    >
      {APP_TABS.map(({ id, label, Icon }) => {
        const isActive = id === active
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'flex flex-col items-center pt-[14px] transition-colors active:opacity-70',
              isActive ? 'text-[#0066FE]' : dark ? 'text-[#8C97AD]' : 'text-[#586475]',
            )}
          >
            <Icon className="size-[25px]" cutout={cutout} />
            <span
              className={cn(
                'mt-[6px] text-[9.5px] leading-[12px]',
                isActive ? 'font-semibold text-[#094AED]' : 'font-medium',
                isActive && dark && 'text-[#5B9BFF]',
              )}
            >
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
