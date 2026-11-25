'use client'

import { X } from 'lucide-react'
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

/* Barre d'onglets flottante, 4 entrées, onglet actif dans une pastille. */
export function TabBar({
  active,
  onChange,
  dark,
}: {
  active: AppTab
  onChange: (tab: AppTab) => void
  dark: boolean
}) {
  const barBg = dark ? '#121B2E' : '#FFFFFF'
  const pillBg = dark ? '#1A2A4A' : '#E6F0FE'
  return (
    <nav
      aria-label="Navigation principale"
      className={cn(
        'absolute bottom-[28px] left-[12.5px] right-[12.5px] z-20 grid h-[73px] grid-cols-4 items-center rounded-[30px] border px-[6px] backdrop-blur-xl',
        dark
          ? 'border-[#1E2940] bg-[#121B2E] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]'
          : 'border-[#EEF2F7] bg-white shadow-[0_10px_28px_-14px_rgba(15,30,60,0.22)]',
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
            className="grid h-full place-items-center active:opacity-70"
          >
            <span
              className={cn(
                'flex flex-col items-center rounded-[20px] px-[10px] pb-[6px] pt-[7px] transition-colors',
                isActive ? 'text-[#0066FE]' : dark ? 'text-[#8C97AD]' : 'text-[#586475]',
              )}
              style={{ background: isActive ? pillBg : 'transparent' }}
            >
              <Icon className="size-[24px]" cutout={isActive ? pillBg : barBg} />
              <span
                className={cn(
                  'mt-[5px] whitespace-nowrap text-[9.5px] leading-[12px]',
                  isActive ? 'font-semibold' : 'font-medium',
                  isActive && (dark ? 'text-[#5B9BFF]' : 'text-[#094AED]'),
                )}
              >
                {label}
              </span>
            </span>
          </button>
        )
      })}
    </nav>
  )
}

/* Grand titre d'écran + sous-titre (Journal, Archives, Communauté). */
export function ScreenTitle({
  title,
  subtitle,
  dark,
  action,
}: {
  title: string
  subtitle: string
  dark: boolean
  action?: React.ReactNode
}) {
  return (
    <header className="flex items-start justify-between">
      <div>
        <h1
          className={cn(
            'text-[25.5px] font-extrabold leading-[30px] tracking-[-0.035em]',
            dark ? 'text-white' : 'text-[#000014]',
          )}
        >
          {title}
        </h1>
        <p className={cn('mt-[1px] text-[12px] leading-[16px] tracking-[-0.01em]', dark ? 'text-[#94A0B8]' : 'text-[#5D6377]')}>
          {subtitle}
        </p>
      </div>
      {action}
    </header>
  )
}

/* Notification légère dans le téléphone. */
export function Toast({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <div
      role="status"
      className="pointer-events-none absolute inset-x-[16px] top-[calc(var(--status,47px)+5px)] z-[70] rounded-[16px] bg-[#0B1630]/95 px-[14px] py-[11px] text-center text-[13px] font-medium text-white shadow-xl animate-in fade-in slide-in-from-top-2 duration-200"
    >
      {message}
    </div>
  )
}

/* Rappel affiché comme une notification du téléphone ; le toucher ouvre l'écran concerné. */
export function NotificationBanner({
  title,
  body,
  dark,
  onOpen,
}: {
  title: string
  body: string
  dark: boolean
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'absolute inset-x-[10px] top-[calc(var(--status,47px)+3px)] z-[72] flex items-center gap-[11px] rounded-[20px] p-[11px] text-left shadow-[0_14px_34px_-14px_rgba(10,20,50,0.5)] backdrop-blur-xl animate-in slide-in-from-top-6 fade-in duration-300',
        dark ? 'bg-[#1C2639]/95' : 'bg-white/95',
      )}
    >
      <span className="grid size-[38px] shrink-0 place-items-center rounded-[10px] bg-[#0168FF] text-[15px] font-extrabold tracking-[-0.02em] text-white">
        R
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn('flex justify-between gap-[8px] text-[12.5px] font-semibold', dark ? 'text-white' : 'text-[#02173D]')}>
          <span className="truncate">{title}</span>
          <span className={cn('shrink-0 font-normal', dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')}>maintenant</span>
        </span>
        <span className={cn('mt-[1px] block text-[13.5px] leading-[18px]', dark ? 'text-white' : 'text-[#02173D]')}>{body}</span>
      </span>
    </button>
  )
}

/* Feuille modale qui monte du bas. */
export function Sheet({
  title,
  dark,
  onClose,
  children,
}: {
  title: string
  dark: boolean
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="absolute inset-0 z-[60] flex flex-col justify-end">
      <button
        type="button"
        aria-label="Fermer"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 animate-in fade-in duration-200"
      />
      <div
        role="dialog"
        aria-label={title}
        className={cn(
          'relative max-h-[90%] overflow-y-auto rounded-t-[28px] px-[18px] pb-[34px] pt-[10px] [scrollbar-width:none] animate-in slide-in-from-bottom-8 duration-300',
          dark ? 'bg-[#121B2E] text-white' : 'bg-white text-[#02173D]',
        )}
      >
        <div className={cn('mx-auto h-[5px] w-[38px] rounded-full', dark ? 'bg-white/20' : 'bg-[#D9DEE7]')} />
        <div className="mt-[12px] flex items-center justify-between">
          <h2 className="text-[18px] font-bold tracking-[-0.01em]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className={cn('grid size-[32px] place-items-center rounded-full', dark ? 'bg-white/10' : 'bg-[#F0F2F6]')}
          >
            <X className="size-[16px]" />
          </button>
        </div>
        <div className="mt-[14px]">{children}</div>
      </div>
    </div>
  )
}
