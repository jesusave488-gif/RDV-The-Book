'use client'

import Image from 'next/image'
import { Bell, BookOpen, ChevronRight, CircleDot, Globe, HelpCircle, Info, LogOut, Moon, Trophy, Users, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Flag } from './flags'

/* Feuille « Profil », ouverte depuis l'avatar de l'accueil (maquette 390 × 846). */

export type Appearance = 'auto' | 'light' | 'dark'
export type BibleVersion = 'S21' | 'BDS' | 'PDV'
export type Reminders = { daily: boolean; challenge: boolean; community: boolean }

const APPEARANCE_LABEL: Record<Appearance, string> = { auto: 'Auto', light: 'Clair', dark: 'Sombre' }
const VERSION_LABEL: Record<BibleVersion, string> = { S21: 'Segond 21', BDS: 'Semeur', PDV: 'Parole de Vie' }

export function ProfileSheet({
  dark,
  streak,
  meditations,
  challenges,
  reminders,
  onReminders,
  appearance,
  onAppearance,
  version,
  onVersion,
  onClose,
  onToast,
}: {
  dark: boolean
  streak: number
  meditations: number
  challenges: number
  reminders: Reminders
  onReminders: (r: Reminders) => void
  appearance: Appearance
  onAppearance: (a: Appearance) => void
  version: BibleVersion
  onVersion: (v: BibleVersion) => void
  onClose: () => void
  onToast: (m: string) => void
}) {
  const cycle = <T,>(list: T[], cur: T) => list[(list.indexOf(cur) + 1) % list.length]

  return (
    <div className="absolute inset-0 z-[60]">
      <button type="button" aria-label="Fermer le profil" onClick={onClose} className="absolute inset-0 bg-black/55 animate-in fade-in duration-200" />
      <div
        role="dialog"
        aria-label="Mon profil"
        className={cn(
          'absolute inset-x-0 bottom-0 top-[73px] overflow-y-auto rounded-t-[21px] px-[15px] pb-[40px] [scrollbar-width:none] animate-in slide-in-from-bottom-10 duration-300',
          dark ? 'bg-[#0A1120]' : 'bg-[#F4F7FA]',
        )}
      >
        <div className={cn('mx-auto mt-[8px] h-[5px] w-[36px] rounded-full', dark ? 'bg-white/20' : 'bg-[#D9DFE7]')} />

        {/* Identité */}
        <div className="relative mt-[11.5px] flex items-center">
          <span className={cn('relative size-[82px] shrink-0 rounded-full p-[4px]', dark ? 'bg-[#1E2940]' : 'bg-[#E3ECF6]')}>
            <Image src="/app/avatar-sarah.jpg" alt="Sarah" width={74} height={74} className="size-[74px] rounded-full object-cover" />
          </span>
          <div className="ml-[13px] min-w-0">
            <p className={cn('text-[21.5px] font-extrabold leading-[26px] tracking-[-0.02em]', dark ? 'text-white' : 'text-[#01021D]')}>Sarah Kouassi</p>
            <p className={cn('mt-[5px] flex items-center gap-[8px] text-[13.5px]', dark ? 'text-[#AAB4C8]' : 'text-[#4D5C76]')}>
              <Flag id="ci" className="h-[15px] w-[22px]" /> Côte d’Ivoire · Abidjan
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className={cn('absolute right-[-1px] top-0 grid size-[36px] place-items-center rounded-full', dark ? 'bg-[#1C2639] text-white' : 'bg-[#EBF0F5] text-[#6A748A]')}
          >
            <X className="size-[18px]" strokeWidth={2.2} />
          </button>
        </div>

        {/* Compteurs */}
        <div className="mt-[8px] flex gap-[10px]">
          <span className={cn('flex h-[30.5px] w-[100px] items-center justify-center gap-[7px] rounded-full text-[13px] font-semibold', dark ? 'bg-[#3A2C10] text-[#FFC266]' : 'bg-[#FAEFDC] text-[#8A4A0F]')}>
            🔥 {streak} jours
          </span>
          <span className={cn('flex h-[30.5px] flex-1 items-center justify-center gap-[7px] rounded-full text-[13px] font-semibold', dark ? 'bg-[#13294A] text-[#7DB0FF]' : 'bg-[#E2EFFE] text-[#0068FC]')}>
            <BookOpen className="size-[16px] fill-current" strokeWidth={1.6} /> {meditations} méditations
          </span>
          <span className={cn('flex h-[30.5px] w-[99px] items-center justify-center gap-[7px] rounded-full text-[13px] font-semibold', dark ? 'bg-[#0F3324] text-[#3DD68C]' : 'bg-[#DBF7EE] text-[#088873]')}>
            <Trophy className="size-[15px] fill-current" strokeWidth={1.6} /> {challenges} défis
          </span>
        </div>

        {/* Rappels */}
        <Group title="Rappels" dark={dark} className="mt-[18px]">
          <Row icon={<Bell className="size-[15px] fill-current" strokeWidth={1.8} />} label="Rappel quotidien" sub="06:30" dark={dark}>
            <Switch on={reminders.daily} onChange={(v) => onReminders({ ...reminders, daily: v })} label="Rappel quotidien" />
          </Row>
          <Row icon={<CircleDot className="size-[15px]" strokeWidth={2.4} />} label="Rappel du défi" sub="14h00" dark={dark}>
            <Switch on={reminders.challenge} onChange={(v) => onReminders({ ...reminders, challenge: v })} label="Rappel du défi" />
          </Row>
          <Row icon={<Users className="size-[15px] fill-current" strokeWidth={1.6} />} label="Notifications de la communauté" dark={dark} last>
            <Switch on={reminders.community} onChange={(v) => onReminders({ ...reminders, community: v })} label="Notifications de la communauté" />
          </Row>
        </Group>

        {/* Préférences */}
        <Group title="Préférences" dark={dark} className="mt-[12.5px]" compact>
          <LinkRow
            icon={<Moon className="size-[15px] fill-current" strokeWidth={1.6} />}
            label="Apparence"
            value={APPEARANCE_LABEL[appearance]}
            dark={dark}
            onClick={() => onAppearance(cycle<Appearance>(['auto', 'light', 'dark'], appearance))}
          />
          <LinkRow
            icon={<BookOpen className="size-[15px] fill-current" strokeWidth={1.6} />}
            label="Version biblique"
            value={VERSION_LABEL[version]}
            dark={dark}
            onClick={() => onVersion(cycle<BibleVersion>(['S21', 'BDS', 'PDV'], version))}
          />
          <LinkRow
            icon={<Globe className="size-[15px]" strokeWidth={2.2} />}
            label="Langue"
            value="Français"
            dark={dark}
            last
            onClick={() => onToast('D’autres langues arriveront après le lancement')}
          />
        </Group>

        {/* Autres */}
        <Group title="Autres" dark={dark} className="mt-[10.5px]" compact>
          <LinkRow
            icon={<WhatsAppIcon />}
            label="Ma Ligue locale"
            value="WhatsApp"
            dark={dark}
            onClick={() => onToast('WhatsApp s’ouvre : Ligue de Côte d’Ivoire')}
          />
          <LinkRow
            icon={<HelpCircle className="size-[16px] fill-current text-[#0079FF] [&>path]:stroke-white [&>circle+path]:stroke-white" strokeWidth={2} />}
            label="Aide et contact"
            dark={dark}
            onClick={() => onToast('Le centre d’aide s’ouvre ici')}
          />
          <LinkRow
            icon={<Info className="size-[16px] fill-current [&>path]:stroke-white" strokeWidth={2} />}
            label="À propos de la LLB"
            dark={dark}
            last
            onClick={() => onToast('Ligue pour la Lecture de la Bible · 14 pays d’Afrique francophone')}
          />
        </Group>

        <button
          type="button"
          onClick={() => {
            onClose()
            onToast('Déconnexion (démo)')
          }}
          className={cn(
            'mt-[19.5px] flex h-[47px] w-full items-center gap-[16px] rounded-[18px] pl-[22px] text-[14.5px] font-semibold active:scale-[0.99]',
            dark ? 'bg-[#3A1414] text-[#FF6B6B]' : 'bg-[#FDEAEA] text-[#E0141B]',
          )}
        >
          <LogOut className="size-[19px]" strokeWidth={2.2} /> Se déconnecter
        </button>
      </div>
    </div>
  )
}

const inkOf = (dark: boolean) => (dark ? 'text-white' : 'text-[#000012]')
const softOf = (dark: boolean) => (dark ? 'text-[#AAB4C8]' : 'text-[#5A6781]')

function Group({
  title,
  dark,
  className,
  compact,
  children,
}: {
  title: string
  dark: boolean
  className?: string
  compact?: boolean
  children: React.ReactNode
}) {
  return (
    <section className={cn('rounded-[20px] px-[15px] pb-[2px] pt-[12px]', dark ? 'bg-[#121B2E]' : 'bg-white', className)}>
      <h2 className={cn('text-[13.5px] font-bold leading-[15px]', dark ? 'text-white' : 'text-[#030316]')}>{title}</h2>
      <ul className={compact ? 'mt-[6px]' : 'mt-[2px]'}>{children}</ul>
    </section>
  )
}

function Row({
  icon,
  label,
  sub,
  dark,
  last,
  children,
}: {
  icon: React.ReactNode
  label: string
  sub?: string
  dark: boolean
  last?: boolean
  children: React.ReactNode
}) {
  return (
    <li className="flex h-[46px] items-center gap-[12px]">
      <IconBubble dark={dark}>{icon}</IconBubble>
      <div className={cn('flex h-full min-w-0 flex-1 items-center justify-between', !last && (dark ? 'border-b border-[#1E2940]' : 'border-b border-[#EEF1F5]'))}>
        <div className="min-w-0">
          <p className={cn('truncate text-[13px] leading-[17px]', inkOf(dark))}>{label}</p>
          {sub && <p className={cn('text-[10.5px] leading-[13px]', softOf(dark))}>{sub}</p>}
        </div>
        {children}
      </div>
    </li>
  )
}

function LinkRow({
  icon,
  label,
  value,
  dark,
  last,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  value?: string
  dark: boolean
  last?: boolean
  onClick: () => void
}) {
  return (
    <li>
      <button type="button" onClick={onClick} className="flex h-[37px] w-full items-center gap-[12px] text-left active:opacity-70">
        <IconBubble dark={dark}>{icon}</IconBubble>
        <span className={cn('flex h-full min-w-0 flex-1 items-center justify-between', !last && (dark ? 'border-b border-[#1E2940]' : 'border-b border-[#EEF1F5]'))}>
          <span className={cn('text-[13px]', inkOf(dark))}>{label}</span>
          <span className={cn('flex items-center gap-[6px] text-[12.5px]', dark ? 'text-[#AAB4C8]' : 'text-[#606D87]')}>
            {value}
            <ChevronRight className="size-[15px] text-[#838BA1]" strokeWidth={2.2} />
          </span>
        </span>
      </button>
    </li>
  )
}

function IconBubble({ dark, children }: { dark: boolean; children: React.ReactNode }) {
  return (
    <span className={cn('grid size-[29px] shrink-0 place-items-center rounded-full text-[#0076FF]', dark ? 'bg-[#13294A]' : 'bg-[#E8F3FE]')}>
      {children}
    </span>
  )
}

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn('relative h-[24px] w-[40px] shrink-0 rounded-full transition-colors', on ? 'bg-[#0777FE]' : 'bg-[#D7DDE5]')}
    >
      <span className="absolute top-[2px] size-[20px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] transition-[left]" style={{ left: on ? 18 : 2 }} />
    </button>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[16px]" aria-hidden>
      <path
        fill="currentColor"
        d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Z"
      />
      <path
        fill="currentColor"
        d="M16.4 14.2c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2c.2-.6.2-1 .1-1.2l-.4-.6Z"
      />
    </svg>
  )
}
