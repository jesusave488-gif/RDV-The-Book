'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Bell, BookOpen, Camera, Check, ChevronDown, ChevronRight, CircleDot, Globe, HelpCircle, Info, LogOut, Moon, Pencil, ShieldCheck, Trash2, Trophy, Users, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { COUNTRIES, daysLabel, type CountryId } from '@/lib/mobile-app-data'
import { useLigues, whatsappLink } from '@/lib/community-store'
import { Sheet, type AppTab } from './chrome'
import { Flag } from './flags'
import { PhotoCropper, loadImage } from './photo-cropper'
import { BUILT_IN_CANTIQUES } from '@/lib/cantiques'

/* Feuille « Profil », ouverte depuis l'avatar de l'accueil (maquette 390 × 846).
   Chaque réglage agit réellement sur l'app et reste enregistré sur l'appareil. */

export type Appearance = 'auto' | 'light' | 'dark'
export type BibleVersion = 'LSG' | 'BDS' | 'PDV'
export type Reminders = {
  daily: boolean
  challenge: boolean
  community: boolean
  dailyTime: string
  challengeTime: string
}
export type ReminderKind = 'daily' | 'challenge'

export const DEFAULT_REMINDERS: Reminders = {
  daily: true,
  challenge: true,
  community: true,
  dailyTime: '06:30',
  challengeTime: '14:00',
}

/* « 14:00 » → « 14h00 », l'écriture de l'étape « Vis-le ». */
export const hourLabel = (time: string) => time.replace(':', 'h')

const APPEARANCE_LABEL: Record<Appearance, string> = { auto: 'Auto', light: 'Clair', dark: 'Sombre' }
const VERSION_LABEL: Record<BibleVersion, string> = { LSG: 'Louis Segond 1910', BDS: 'Semeur', PDV: 'Parole de Vie' }
const SORTED_COUNTRIES = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'fr'))

export type ProfileUser = {
  firstName: string
  lastName: string
  countryId: CountryId
  city?: string
  avatar?: string
  hasAccount: boolean
}

type Panel = ReminderKind | 'appearance' | 'version' | 'language' | 'edit' | 'ligue' | 'help' | 'about' | null

export function ProfileSheet({
  dark,
  user,
  onSaveProfile,
  onCreateAccount,
  onLogout,
  onDeleteAccount,
  onNavigate,
  onTryReminder,
  onAskNotifications,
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
  user: ProfileUser
  onSaveProfile: (changes: Pick<ProfileUser, 'firstName' | 'lastName' | 'countryId' | 'city' | 'avatar'>) => void
  onCreateAccount: () => void
  onLogout: () => void
  onDeleteAccount: () => void
  onNavigate: (tab: AppTab) => void
  onTryReminder: (kind: ReminderKind) => void
  onAskNotifications: () => void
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
  const [panel, setPanel] = useState<Panel>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const country = COUNTRIES.find((c) => c.id === user.countryId)!
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ')
  const ligue = useLigues()[user.countryId]
  const ligueHref = whatsappLink(ligue, `Bonjour, je suis ${user.firstName}, je viens de RDV The App et je souhaite contacter la Ligue ${country.ligue}.`)

  function toggleReminder(kind: 'daily' | 'challenge' | 'community', on: boolean) {
    if (on) onAskNotifications()
    onReminders({ ...reminders, [kind]: on })
    const label = kind === 'daily' ? 'Rappel quotidien' : kind === 'challenge' ? 'Rappel du défi' : 'Notifications de la communauté'
    const time = kind === 'daily' ? ` à ${reminders.dailyTime}` : kind === 'challenge' ? ` à ${hourLabel(reminders.challengeTime)}` : ''
    onToast(on ? `${label} activé${kind === 'community' ? 'es' : ''}${time}` : `${label} désactivé${kind === 'community' ? 'es' : ''}`)
  }

  function saveTime(kind: ReminderKind, time: string) {
    onAskNotifications()
    onReminders(kind === 'daily' ? { ...reminders, daily: true, dailyTime: time } : { ...reminders, challenge: true, challengeTime: time })
    setPanel(null)
    onToast(`Rappel réglé à ${kind === 'daily' ? time : hourLabel(time)}`)
  }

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
          <button
            type="button"
            onClick={() => setPanel('edit')}
            aria-label="Modifier ma photo et mes informations"
            className={cn('relative size-[82px] shrink-0 rounded-full p-[4px] active:scale-95', dark ? 'bg-[#1E2940]' : 'bg-[#E3ECF6]')}
          >
            <Avatar user={user} name={fullName} />
            <span className="absolute bottom-0 right-0 grid size-[26px] place-items-center rounded-full bg-[#0168FF] text-white ring-[2.5px] ring-white">
              <Pencil className="size-[12px]" strokeWidth={2.6} />
            </span>
          </button>
          <button type="button" onClick={() => setPanel('edit')} className="ml-[13px] min-w-0 pr-[42px] text-left active:opacity-70">
            <span className={cn('block truncate text-[21.5px] font-extrabold leading-[26px] tracking-[-0.02em]', dark ? 'text-white' : 'text-[#01021D]')}>{fullName}</span>
            <span className={cn('mt-[5px] flex items-center gap-[8px] text-[13.5px]', dark ? 'text-[#AAB4C8]' : 'text-[#4D5C76]')}>
              <Flag id={user.countryId} className="h-[15px] w-[22px] shrink-0" />
              <span className="truncate">
                {country.name}
                {user.city ? ` · ${user.city}` : ''}
              </span>
            </span>
          </button>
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
          <button type="button" onClick={() => onNavigate('today')} className={cn('flex h-[30.5px] w-[100px] items-center justify-center gap-[7px] rounded-full text-[13px] font-semibold active:scale-[0.97]', dark ? 'bg-[#3A2C10] text-[#FFC266]' : 'bg-[#FAEFDC] text-[#8A4A0F]')}>
            🔥 {daysLabel(streak)}
          </button>
          <button type="button" onClick={() => onNavigate('archives')} className={cn('flex h-[30.5px] flex-1 items-center justify-center gap-[7px] rounded-full text-[13px] font-semibold active:scale-[0.97]', dark ? 'bg-[#13294A] text-[#7DB0FF]' : 'bg-[#E2EFFE] text-[#0068FC]')}>
            <BookOpen className="size-[16px] fill-current" strokeWidth={1.6} /> {meditations} méditation{meditations > 1 ? 's' : ''}
          </button>
          <button type="button" onClick={() => onNavigate('journal')} className={cn('flex h-[30.5px] w-[99px] items-center justify-center gap-[7px] rounded-full text-[13px] font-semibold active:scale-[0.97]', dark ? 'bg-[#0F3324] text-[#3DD68C]' : 'bg-[#DBF7EE] text-[#088873]')}>
            <Trophy className="size-[15px] fill-current" strokeWidth={1.6} /> {challenges} défi{challenges > 1 ? 's' : ''}
          </button>
        </div>

        {!user.hasAccount && (
          <section className={cn('mt-[14px] rounded-[20px] p-[15px]', dark ? 'bg-[#13294A]' : 'bg-[#E6F0FE]')}>
            <p className={cn('flex items-center gap-[8px] text-[14.5px] font-bold', dark ? 'text-white' : 'text-[#02173D]')}>
              <ShieldCheck className={cn('size-[18px]', dark ? 'text-[#7DB0FF]' : 'text-[#0168FF]')} strokeWidth={2.2} />
              Garde ta série et ton journal
            </p>
            <p className={cn('mt-[4px] text-[13px] leading-[18px]', dark ? 'text-[#C6D3EA]' : 'text-[#4D5C76]')}>
              Aujourd’hui, tout reste sur ce téléphone. Crée ton compte pour le retrouver partout.
            </p>
            <button
              type="button"
              onClick={onCreateAccount}
              className="mt-[11px] h-[44px] w-full rounded-full bg-[#0168FF] text-[14.5px] font-semibold text-white active:scale-[0.98]"
            >
              Créer mon compte
            </button>
          </section>
        )}

        {/* Rappels */}
        <Group title="Rappels" dark={dark} className="mt-[18px]">
          <Row
            icon={<Bell className="size-[15px] fill-current" strokeWidth={1.8} />}
            label="Rappel quotidien"
            sub={reminders.dailyTime}
            editable
            onOpen={() => setPanel('daily')}
            dark={dark}
          >
            <Switch on={reminders.daily} onChange={(v) => toggleReminder('daily', v)} label="Rappel quotidien" />
          </Row>
          <Row
            icon={<CircleDot className="size-[15px]" strokeWidth={2.4} />}
            label="Rappel du défi"
            sub={hourLabel(reminders.challengeTime)}
            editable
            onOpen={() => setPanel('challenge')}
            dark={dark}
          >
            <Switch on={reminders.challenge} onChange={(v) => toggleReminder('challenge', v)} label="Rappel du défi" />
          </Row>
          <Row icon={<Users className="size-[15px] fill-current" strokeWidth={1.6} />} label="Notifications de la communauté" dark={dark} last>
            <Switch on={reminders.community} onChange={(v) => toggleReminder('community', v)} label="Notifications de la communauté" />
          </Row>
        </Group>

        {/* Préférences */}
        <Group title="Préférences" dark={dark} className="mt-[12.5px]" compact>
          <LinkRow
            icon={<Moon className="size-[15px] fill-current" strokeWidth={1.6} />}
            label="Apparence"
            value={APPEARANCE_LABEL[appearance]}
            dark={dark}
            onClick={() => setPanel('appearance')}
          />
          <LinkRow
            icon={<BookOpen className="size-[15px] fill-current" strokeWidth={1.6} />}
            label="Version biblique"
            value={VERSION_LABEL[version]}
            dark={dark}
            onClick={() => setPanel('version')}
          />
          <LinkRow
            icon={<Globe className="size-[15px]" strokeWidth={2.2} />}
            label="Langue"
            value="Français"
            dark={dark}
            last
            onClick={() => setPanel('language')}
          />
        </Group>

        {/* Autres */}
        <Group title="Autres" dark={dark} className="mt-[10.5px]" compact>
          <LinkRow icon={<WhatsAppIcon />} label="Ma Ligue locale" value="WhatsApp" dark={dark} onClick={() => setPanel('ligue')} />
          <LinkRow
            icon={<HelpCircle className="size-[16px] fill-current text-[#0079FF] [&>path]:stroke-white [&>circle+path]:stroke-white" strokeWidth={2} />}
            label="Aide et contact"
            dark={dark}
            onClick={() => setPanel('help')}
          />
          <LinkRow
            icon={<Info className="size-[16px] fill-current [&>path]:stroke-white" strokeWidth={2} />}
            label="À propos de la LLB"
            dark={dark}
            last
            onClick={() => setPanel('about')}
          />
        </Group>

        {user.hasAccount && (
          <button
            type="button"
            onClick={onLogout}
            className={cn(
              'mt-[19.5px] flex h-[47px] w-full items-center gap-[16px] rounded-[18px] pl-[22px] text-[14.5px] font-semibold active:scale-[0.99]',
              dark ? 'bg-[#3A1414] text-[#FF6B6B]' : 'bg-[#FDEAEA] text-[#E0141B]',
            )}
          >
            <LogOut className="size-[19px]" strokeWidth={2.2} /> Se déconnecter
          </button>
        )}
        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className={cn(
            'mt-[6px] flex h-[44px] w-full items-center justify-center gap-[8px] text-[13px] font-medium active:opacity-70',
            dark ? 'text-[#AAB4C8]' : 'text-[#5A6781]',
          )}
        >
          <Trash2 className="size-[15px]" strokeWidth={2.2} /> {user.hasAccount ? 'Supprimer mon compte' : 'Effacer mes données'}
        </button>
      </div>

      {(panel === 'daily' || panel === 'challenge') && (
        <TimeSheet
          key={panel}
          kind={panel}
          dark={dark}
          value={panel === 'daily' ? reminders.dailyTime : reminders.challengeTime}
          onClose={() => setPanel(null)}
          onSave={(time) => saveTime(panel, time)}
          onTry={() => {
            onAskNotifications()
            onTryReminder(panel)
          }}
        />
      )}
      {panel === 'appearance' && (
        <OptionSheet
          title="Apparence"
          dark={dark}
          value={appearance}
          options={[
            { id: 'auto', label: 'Auto', sub: 'Suit le réglage de ton téléphone' },
            { id: 'light', label: 'Clair' },
            { id: 'dark', label: 'Sombre' },
          ]}
          onClose={() => setPanel(null)}
          onSelect={(a) => {
            onAppearance(a)
            setPanel(null)
          }}
        />
      )}
      {panel === 'version' && (
        <OptionSheet
          title="Version biblique"
          note="Elle s’ouvre par défaut à l’étape « Lis ta Bible »."
          dark={dark}
          value={version}
          options={[
            { id: 'LSG', label: 'Louis Segond 1910' },
            { id: 'BDS', label: 'Bible du Semeur' },
            { id: 'PDV', label: 'Parole de Vie' },
          ]}
          onClose={() => setPanel(null)}
          onSelect={(v) => {
            onVersion(v)
            setPanel(null)
            onToast(`${VERSION_LABEL[v]} sera ta version de lecture`)
          }}
        />
      )}
      {panel === 'language' && (
        <OptionSheet
          title="Langue"
          note="D’autres langues arriveront après le lancement."
          dark={dark}
          value="fr"
          options={[{ id: 'fr', label: 'Français' }]}
          onClose={() => setPanel(null)}
          onSelect={() => setPanel(null)}
        />
      )}
      {panel === 'edit' && (
        <EditSheet
          dark={dark}
          user={user}
          onClose={() => setPanel(null)}
          onToast={onToast}
          onSave={(changes) => {
            onSaveProfile(changes)
            setPanel(null)
            onToast('Profil mis à jour')
          }}
        />
      )}
      {panel === 'ligue' && (
        <Sheet title="Ma Ligue locale" dark={dark} onClose={() => setPanel(null)}>
          <div className="flex items-center gap-[12px]">
            <Flag id={user.countryId} className="h-[33px] w-[44px] rounded-[6px]" />
            <div>
              <p className={cn('text-[16px] font-bold', inkOf(dark))}>Ligue {country.ligue}</p>
              <p className={cn('text-[13px]', softOf(dark))}>
                {ligue.city || country.city} · {country.youth} jeunes ce matin
              </p>
            </div>
          </div>
          <a
            href={ligueHref}
            target="_blank"
            rel="noreferrer"
            className="mt-[16px] flex h-[48px] w-full items-center justify-center gap-[9px] rounded-full bg-[#22C35D] text-[15px] font-semibold text-white active:scale-[0.98]"
          >
            <WhatsAppIcon /> Écrire à ma Ligue sur WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setPanel('edit')}
            className={cn('mt-[6px] h-[44px] w-full text-[14px] font-medium', softOf(dark))}
          >
            Changer de pays
          </button>
        </Sheet>
      )}
      {panel === 'help' && (
        <Sheet title="Aide et contact" dark={dark} onClose={() => setPanel(null)}>
          <ul className={cn('divide-y', dark ? 'divide-[#1E2940]' : 'divide-[#EEF1F5]')}>
            {FAQ.map(([question, answer]) => (
              <li key={question}>
                <details className="group py-[11px]">
                  <summary className={cn('flex cursor-pointer list-none items-center justify-between gap-[10px] text-[14px] font-semibold [&::-webkit-details-marker]:hidden', inkOf(dark))}>
                    {question}
                    <ChevronDown className={cn('size-[16px] shrink-0 transition-transform group-open:rotate-180', softOf(dark))} strokeWidth={2.4} />
                  </summary>
                  <p className={cn('mt-[6px] text-[13px] leading-[19px]', softOf(dark))}>{answer}</p>
                </details>
              </li>
            ))}
          </ul>
          <a
            href={ligueHref}
            target="_blank"
            rel="noreferrer"
            className={cn('mt-[12px] flex h-[46px] w-full items-center justify-center gap-[9px] rounded-full text-[14.5px] font-semibold active:scale-[0.98]', dark ? 'bg-[#13294A] text-[#7DB0FF]' : 'bg-[#E6F0FE] text-[#0168FF]')}
          >
            <WhatsAppIcon /> Poser une question à ma Ligue
          </a>
        </Sheet>
      )}
      {panel === 'about' && (
        <Sheet title="À propos de la LLB" dark={dark} onClose={() => setPanel(null)}>
          <p className={cn('text-[14px] leading-[21px]', inkOf(dark))}>
            RDV The App est proposée par la Ligue pour la Lecture de la Bible. Elle accompagne les jeunes dans un rendez-vous quotidien avec Dieu, en 4 étapes : Fais une pause, Lis ta Bible, Médite, Vis-le.
          </p>
          <h3 className={cn('mt-[14px] text-[13.5px] font-bold', inkOf(dark))}>Présente dans 14 pays</h3>
          <p className={cn('mt-[4px] text-[13px] leading-[19px]', softOf(dark))}>{SORTED_COUNTRIES.map((c) => c.name).join(' · ')}</p>
          <h3 className={cn('mt-[14px] text-[13.5px] font-bold', inkOf(dark))}>Crédits musicaux</h3>
          <ul className={cn('mt-[4px] space-y-[4px] text-[12px] leading-[17px]', softOf(dark))}>
            {BUILT_IN_CANTIQUES.map((c) =>
              c.credit ? (
                <li key={c.id}>
                  {c.credit.text}
                  {c.credit.sourceUrl && c.credit.license ? (
                    <>
                      ,{' '}
                      <a href={c.credit.licenseUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                        {c.credit.license}
                      </a>
                    </>
                  ) : null}
                  .
                </li>
              ) : null,
            )}
          </ul>
          <p className={cn('mt-[14px] text-[12px]', softOf(dark))}>Version de démonstration</p>
        </Sheet>
      )}

      {confirmDelete && (
        <div className="absolute inset-0 z-[61] grid place-items-center px-[28px]">
          <button type="button" aria-label="Annuler" onClick={() => setConfirmDelete(false)} className="absolute inset-0 bg-black/50 animate-in fade-in duration-200" />
          <div
            role="alertdialog"
            aria-label={user.hasAccount ? 'Supprimer mon compte' : 'Effacer mes données'}
            className={cn('relative w-full rounded-[22px] p-[20px] text-center animate-in fade-in zoom-in-95 duration-200', dark ? 'bg-[#121B2E]' : 'bg-white')}
          >
            <h2 className={cn('text-[18px] font-bold', dark ? 'text-white' : 'text-[#02173D]')}>
              {user.hasAccount ? 'Supprimer ton compte ?' : 'Effacer tes données ?'}
            </h2>
            <p className={cn('mt-[7px] text-[14px] leading-[20px]', dark ? 'text-[#AAB4C8]' : 'text-[#5A6781]')}>
              Ta série, ton journal et tes prières seront définitivement effacés.
            </p>
            <button
              type="button"
              onClick={onDeleteAccount}
              className="mt-[16px] h-[46px] w-full rounded-full bg-[#E0141B] text-[15px] font-semibold text-white active:scale-[0.98]"
            >
              {user.hasAccount ? 'Supprimer définitivement' : 'Tout effacer'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className={cn('mt-[4px] h-[44px] w-full text-[15px] font-semibold', dark ? 'text-white' : 'text-[#02173D]')}
            >
              Annuler
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const FAQ: [string, string][] = [
  ['Comment changer l’heure de mon rappel ?', 'Dans ton profil, touche l’heure affichée sous « Rappel quotidien » ou « Rappel du défi », puis choisis la nouvelle heure.'],
  ['Qui peut voir mes prières ?', 'Ton journal reste privé. Seules les prières que tu partages apparaissent sur le mur, avec ton prénom et ton pays. Tu peux les retirer à tout moment.'],
  ['Que se passe-t-il si je change de téléphone ?', 'Avec un compte, il suffit de te reconnecter pour retrouver ta série et ton journal.'],
  ['Comment supprimer mon compte ?', 'En bas de ton profil, touche « Supprimer mon compte ». Tes données sont alors définitivement effacées.'],
]

const inkOf = (dark: boolean) => (dark ? 'text-white' : 'text-[#000012]')
const softOf = (dark: boolean) => (dark ? 'text-[#AAB4C8]' : 'text-[#5A6781]')
const fieldOf = (dark: boolean) =>
  cn(
    'w-full rounded-[14px] border px-[13px] text-[16px] outline-none focus:border-[#1272FF]',
    dark ? 'border-[#2A354B] bg-[#0A1120] text-white [color-scheme:dark] placeholder:text-[#7E8AA3]' : 'border-[#E3E7EE] bg-[#F6F8FB] text-[#02173D] placeholder:text-[#8D93A2]',
  )

function Avatar({ user, name }: { user: ProfileUser; name: string }) {
  if (user.avatar) {
    return <Image src={user.avatar} alt={name} width={74} height={74} className="size-[74px] rounded-full object-cover" />
  }
  return (
    <span className="grid size-[74px] place-items-center rounded-full bg-gradient-to-br from-[#3C76F1] to-[#10CFC9] text-[30px] font-bold text-white">
      {user.firstName[0]?.toUpperCase()}
    </span>
  )
}

/* Prochain déclenchement d'un rappel, d'après l'heure de l'appareil. */
function nextOccurrence(time: string) {
  const now = new Date()
  const current = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  return `${time > current ? 'aujourd’hui' : 'demain'}`
}

const TIME_PRESETS: Record<ReminderKind, string[]> = {
  daily: ['05:30', '06:00', '06:30', '07:00', '07:30', '08:00'],
  challenge: ['12:00', '14:00', '16:00', '18:00', '20:00', '21:00'],
}

function TimeSheet({
  kind,
  dark,
  value,
  onClose,
  onSave,
  onTry,
}: {
  kind: ReminderKind
  dark: boolean
  value: string
  onClose: () => void
  onSave: (time: string) => void
  onTry: () => void
}) {
  const [time, setTime] = useState(value)
  return (
    <Sheet title={kind === 'daily' ? 'Heure du rappel quotidien' : 'Heure du rappel du défi'} dark={dark} onClose={onClose}>
      <input
        type="time"
        aria-label="Heure du rappel"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className={cn(fieldOf(dark), 'h-[64px] text-center !text-[30px] font-bold tabular-nums')}
      />
      <div className="mt-[10px] grid grid-cols-3 gap-[8px]">
        {TIME_PRESETS[kind].map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={preset === time}
            onClick={() => setTime(preset)}
            className={cn(
              'h-[44px] rounded-[12px] text-[14.5px] font-semibold tabular-nums active:scale-[0.97]',
              preset === time ? 'bg-[#0168FF] text-white' : dark ? 'bg-[#1C2639] text-white' : 'bg-[#EEF2F7] text-[#02173D]',
            )}
          >
            {preset}
          </button>
        ))}
      </div>
      {time && (
        <p className={cn('mt-[11px] text-center text-[13px]', softOf(dark))}>
          Prochain rappel : {nextOccurrence(time)} à {kind === 'daily' ? time : hourLabel(time)}
        </p>
      )}
      <button
        type="button"
        disabled={!time}
        onClick={() => onSave(time)}
        className="mt-[11px] h-[48px] w-full rounded-full bg-[#0168FF] text-[15px] font-semibold text-white active:scale-[0.98] disabled:opacity-40"
      >
        Enregistrer
      </button>
      <button type="button" onClick={onTry} className="mt-[4px] flex h-[44px] w-full items-center justify-center gap-[7px] text-[14px] font-semibold text-[#0168FF]">
        <Bell className="size-[15px]" strokeWidth={2.2} /> Essayer ce rappel
      </button>
    </Sheet>
  )
}

function OptionSheet<T extends string>({
  title,
  note,
  dark,
  value,
  options,
  onClose,
  onSelect,
}: {
  title: string
  note?: string
  dark: boolean
  value: T
  options: { id: T; label: string; sub?: string }[]
  onClose: () => void
  onSelect: (id: T) => void
}) {
  return (
    <Sheet title={title} dark={dark} onClose={onClose}>
      <ul className="space-y-[6px]">
        {options.map((o) => {
          const on = o.id === value
          return (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onSelect(o.id)}
                className={cn(
                  'flex min-h-[50px] w-full items-center justify-between gap-[10px] rounded-[14px] px-[14px] py-[8px] text-left active:scale-[0.99]',
                  on ? (dark ? 'bg-[#13294A]' : 'bg-[#EAF3FF]') : dark ? 'bg-[#1C2639]' : 'bg-[#F4F6F9]',
                )}
              >
                <span className="min-w-0">
                  <span className={cn('block text-[15px] font-semibold', inkOf(dark))}>{o.label}</span>
                  {o.sub && <span className={cn('block text-[12.5px] leading-[17px]', softOf(dark))}>{o.sub}</span>}
                </span>
                {on && <Check className="size-[19px] shrink-0 text-[#0168FF]" strokeWidth={2.8} />}
              </button>
            </li>
          )
        })}
      </ul>
      {note && <p className={cn('mt-[11px] text-center text-[12.5px] leading-[18px]', softOf(dark))}>{note}</p>}
    </Sheet>
  )
}

function EditSheet({
  dark,
  user,
  onClose,
  onSave,
  onToast,
}: {
  dark: boolean
  user: ProfileUser
  onClose: () => void
  onSave: (changes: Pick<ProfileUser, 'firstName' | 'lastName' | 'countryId' | 'city' | 'avatar'>) => void
  onToast: (m: string) => void
}) {
  const [firstName, setFirstName] = useState(user.firstName)
  const [lastName, setLastName] = useState(user.lastName)
  const [countryId, setCountryId] = useState(user.countryId)
  const [city, setCity] = useState(user.city ?? '')
  const [avatar, setAvatar] = useState(user.avatar)
  const fileInput = useRef<HTMLInputElement>(null)
  // Photo importée, gardée le temps de la modification pour pouvoir la recadrer.
  const [original, setOriginal] = useState<HTMLImageElement | null>(null)
  const [cropping, setCropping] = useState(false)
  const label = cn('mt-[11px] block text-[13px] font-semibold', inkOf(dark))

  const originalUrl = original?.src
  useEffect(() => {
    if (!originalUrl) return
    return () => URL.revokeObjectURL(originalUrl)
  }, [originalUrl])

  return (
    <>
    <Sheet title="Modifier mon profil" dark={dark} onClose={onClose}>
      <div className="flex items-center gap-[12px]">
        <span className={cn('rounded-full p-[3px]', dark ? 'bg-[#1E2940]' : 'bg-[#E3ECF6]')}>
          <Avatar user={{ ...user, firstName: firstName || user.firstName, avatar }} name={firstName} />
        </span>
        <div>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className={cn('flex h-[44px] items-center gap-[8px] rounded-full px-[14px] text-[14px] font-semibold active:scale-[0.98]', dark ? 'bg-[#13294A] text-[#7DB0FF]' : 'bg-[#E6F0FE] text-[#0168FF]')}
          >
            <Camera className="size-[17px]" strokeWidth={2.2} /> Changer ma photo
          </button>
          <div className="flex">
            {avatar && original && (
              <button type="button" onClick={() => setCropping(true)} className="h-[36px] pl-[14px] text-[13px] font-semibold text-[#0168FF]">
                Recadrer
              </button>
            )}
            {avatar && (
              <button
                type="button"
                onClick={() => {
                  setAvatar(undefined)
                  setOriginal(null)
                }}
                className={cn('h-[36px] px-[14px] text-[13px] font-medium', softOf(dark))}
              >
                Retirer la photo
              </button>
            )}
          </div>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          hidden
          aria-label="Choisir une photo"
          onChange={async (e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (!file) return
            const url = URL.createObjectURL(file)
            try {
              setOriginal(await loadImage(url))
              setCropping(true)
            } catch {
              URL.revokeObjectURL(url)
              onToast('Cette image n’a pas pu être ouverte')
            }
          }}
        />
      </div>

      <label className={label}>
        Prénom
        <input value={firstName} maxLength={30} autoComplete="given-name" onChange={(e) => setFirstName(e.target.value)} className={cn(fieldOf(dark), 'mt-[5px] h-[46px] font-normal')} />
      </label>
      <label className={label}>
        Nom <span className={cn('font-normal', softOf(dark))}>(facultatif)</span>
        <input value={lastName} maxLength={30} autoComplete="family-name" onChange={(e) => setLastName(e.target.value)} className={cn(fieldOf(dark), 'mt-[5px] h-[46px] font-normal')} />
      </label>
      <label className={label}>
        Pays
        <select
          value={countryId}
          onChange={(e) => {
            setCountryId(e.target.value as CountryId)
            setCity('')
          }}
          className={cn(fieldOf(dark), 'mt-[5px] h-[46px] font-normal')}
        >
          {SORTED_COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        Ville <span className={cn('font-normal', softOf(dark))}>(facultatif)</span>
        <input value={city} maxLength={40} autoComplete="address-level2" onChange={(e) => setCity(e.target.value)} className={cn(fieldOf(dark), 'mt-[5px] h-[46px] font-normal')} />
      </label>

      <button
        type="button"
        disabled={!firstName.trim()}
        onClick={() => onSave({ firstName: firstName.trim(), lastName: lastName.trim(), countryId, city: city.trim() || undefined, avatar })}
        className="mt-[15px] h-[48px] w-full rounded-full bg-[#0168FF] text-[15px] font-semibold text-white active:scale-[0.98] disabled:opacity-40"
      >
        Enregistrer
      </button>
    </Sheet>
    {cropping && original && (
      <PhotoCropper
        image={original}
        onCancel={() => setCropping(false)}
        onConfirm={(dataUrl) => {
          setAvatar(dataUrl)
          setCropping(false)
        }}
      />
    )}
    </>
  )
}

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
  editable,
  onOpen,
  dark,
  last,
  children,
}: {
  icon: React.ReactNode
  label: string
  sub?: string
  editable?: boolean
  onOpen?: () => void
  dark: boolean
  last?: boolean
  children: React.ReactNode
}) {
  const text = (
    <>
      <span className={cn('block truncate text-[13px] leading-[17px]', inkOf(dark))}>{label}</span>
      {sub && (
        <span className={cn('flex items-center gap-[3px] text-[10.5px] leading-[13px]', editable ? 'font-semibold text-[#0076FF]' : softOf(dark))}>
          {sub}
          {editable && <Pencil className="size-[9px]" strokeWidth={2.8} />}
        </span>
      )}
    </>
  )
  return (
    <li className="flex h-[46px] items-center gap-[12px]">
      <IconBubble dark={dark}>{icon}</IconBubble>
      <div className={cn('flex h-full min-w-0 flex-1 items-center justify-between gap-[8px]', !last && (dark ? 'border-b border-[#1E2940]' : 'border-b border-[#EEF1F5]'))}>
        {onOpen ? (
          <button type="button" onClick={onOpen} aria-label={`${label}, ${sub}. Changer l’heure`} className="h-full min-w-0 flex-1 text-left active:opacity-70">
            {text}
          </button>
        ) : (
          <div className="min-w-0">{text}</div>
        )}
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
