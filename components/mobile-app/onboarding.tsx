'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, ChevronDown, ChevronLeft, Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { COUNTRIES, daysLabel, type CountryId } from '@/lib/mobile-app-data'
import { Flag } from './flags'
import { Leaves } from './meditation-flow'

/* Accueil et compte (prototype, sans back-end) :
   Bienvenue → Faisons connaissance → première méditation sans compte → Garde ta série → Connexion.
   Le code de vérification est simulé : n'importe quels 6 chiffres sont acceptés. */

const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }
const DEMO_CODE = '482913'
const SORTED_COUNTRIES = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'fr'))

const inkOf = (dark: boolean) => (dark ? 'text-white' : 'text-[#02173D]')
const softOf = (dark: boolean) => (dark ? 'text-[#AAB4C8]' : 'text-[#5E7088]')
const surfaceOf = (dark: boolean) =>
  dark ? 'bg-[#0A1120]' : 'bg-[linear-gradient(180deg,#F6F9FC_0%,#F8FAFE_55%,#EEF2F8_100%)]'
const fieldOf = (dark: boolean) =>
  dark
    ? 'border-[#2A354B] bg-[#121B2E] text-white placeholder:text-[#7E8AA3] focus-within:border-[#3D8BFF]'
    : 'border-[#E0E6EE] bg-white text-[#02173D] placeholder:text-[#8D93A2] focus-within:border-[#0168FF]'

function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        'flex h-[52px] w-full items-center justify-center gap-[9px] rounded-full bg-[#0168FF] text-[16px] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(1,104,255,0.8)] transition-[transform,background-color,opacity] enabled:hover:bg-[#005CE6] enabled:active:scale-[0.98] disabled:opacity-40 disabled:shadow-none',
        className,
      )}
    >
      {children}
    </button>
  )
}

function RoundButton({
  label,
  dark,
  onClick,
  children,
}: {
  label: string
  dark: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'grid size-[44px] place-items-center rounded-full transition-transform active:scale-95',
        dark ? 'bg-[#1C2639] text-white' : 'bg-white text-[#02173D] shadow-[0_2px_8px_rgba(15,30,60,0.10)]',
      )}
    >
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* 1. Bienvenue                                                        */
/* ------------------------------------------------------------------ */

export function WelcomeScreen({ onStart, onLogin }: { onStart: () => void; onLogin: () => void }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#001530] text-white animate-in fade-in duration-300">
      <Image src="/app/welcome-jeunes.jpg" alt="" fill preload sizes="(max-width: 1024px) 100vw, 390px" className="object-cover object-center" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,21,48,0.42) 0%, rgba(0,21,48,0.22) 7%, rgba(0,21,48,0.04) 16%, rgba(0,21,48,0) 24%, rgba(0,21,48,0) 46%, rgba(0,21,48,0.06) 52%, rgba(0,21,48,0.19) 58%, rgba(0,21,48,0.4) 64%, rgba(0,21,48,0.6) 69%, rgba(0,21,48,0.75) 74%, rgba(0,21,48,0.85) 80%, rgba(0,21,48,0.91) 90%, rgba(0,21,48,0.94) 100%)',
        }}
      />

      <div className="absolute left-[24px] top-[62px]">
        {/* Logo officiel RDV, en blanc */}
        <Image src="/app/logo-rdv-blanc.png" alt="RDV" width={1024} height={282} className="h-[30px] w-auto drop-shadow-[0_1px_8px_rgba(0,21,48,0.35)]" />
        <p className="mt-[5px] text-[14px] font-medium leading-[18px] tracking-[0.01em] text-white/90">The App</p>
      </div>

      <div className="absolute inset-x-[24px] bottom-[34px]">
        <h1 className="text-[36px] font-bold leading-[42px] tracking-[-0.035em] [text-shadow:0_1px_14px_rgba(0,21,48,0.45)]">
          Ton rendez-vous quotidien avec Dieu
        </h1>
        <p className="mt-[12px] text-[16px] italic leading-[24px] text-white/85" style={SERIF}>
          Chaque matin, un temps avec Dieu pour prier, lire sa Parole et la&nbsp;vivre.
        </p>
        <PrimaryButton onClick={onStart} className="mt-[24px]">
          Commencer <ArrowRight className="size-[18px]" strokeWidth={2.4} />
        </PrimaryButton>
        <button
          type="button"
          onClick={onLogin}
          className="mt-[6px] h-[48px] w-full text-[15px] font-semibold text-white active:opacity-70"
        >
          J’ai déjà un compte
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Faisons connaissance                                             */
/* ------------------------------------------------------------------ */

export function IdentityScreen({
  onBack,
  onDone,
}: {
  onBack: () => void
  onDone: (firstName: string, countryId: CountryId) => void
}) {
  const [firstName, setFirstName] = useState('')
  const [countryId, setCountryId] = useState<CountryId | null>(null)
  const name = firstName.trim()
  const ready = name.length > 0 && countryId !== null

  return (
    <div className={cn('absolute inset-0 flex flex-col animate-in slide-in-from-right-6 fade-in duration-200', surfaceOf(false))}>
      <div className="min-h-0 flex-1 overflow-y-auto px-[20px] pb-[16px] pt-[56px] [scrollbar-width:none]">
        <RoundButton label="Retour" dark={false} onClick={onBack}>
          <ChevronLeft className="size-[22px]" strokeWidth={2.4} />
        </RoundButton>

        <h1 className="mt-[16px] text-[29px] font-extrabold leading-[34px] tracking-[-0.03em] text-[#02173D]">
          Faisons connaissance
        </h1>
        <p className="mt-[6px] text-[15px] leading-[21px] text-[#5E7088]">
          Pour t’accueillir par ton prénom et te relier à ta Ligue.
        </p>

        <label className="mt-[20px] block">
          <span className="text-[14px] font-semibold text-[#02173D]">Ton prénom</span>
          <span className={cn('mt-[7px] block rounded-[15px] border-[1.5px] transition-colors', fieldOf(false))}>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              maxLength={30}
              autoComplete="given-name"
              placeholder="Ex. : Grâce"
              className="h-[50px] w-full rounded-[15px] bg-transparent px-[15px] text-[16px] outline-none"
            />
          </span>
        </label>

        <fieldset className="mt-[18px]">
          <legend className="text-[14px] font-semibold text-[#02173D]">Ton pays</legend>
          <div className="mt-[8px] grid grid-cols-2 gap-[8px]">
            {SORTED_COUNTRIES.map((c) => {
              const on = c.id === countryId
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCountryId(c.id)}
                  className={cn(
                    'flex h-[46px] min-w-0 items-center gap-[9px] rounded-[13px] border-[1.5px] pl-[10px] pr-[6px] text-left transition-[transform,border-color,background-color] active:scale-[0.98]',
                    on ? 'border-[#026FFE] bg-[#EAF3FF]' : 'border-transparent bg-white shadow-[0_1px_6px_-3px_rgba(15,30,60,0.14)]',
                  )}
                >
                  <Flag id={c.id} className="h-[17px] w-[24px] shrink-0" />
                  <span className="min-w-0 truncate text-[13.5px] font-medium text-[#02173D]">{c.name}</span>
                </button>
              )
            })}
          </div>
        </fieldset>
      </div>

      <div className="px-[20px] pb-[34px] pt-[10px]">
        <PrimaryButton disabled={!ready} onClick={() => ready && onDone(name, countryId)}>
          Continuer
        </PrimaryButton>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 3 à 5. Garde ta série, connexion, code, confirmation                */
/* ------------------------------------------------------------------ */

export type AccountMode = 'signup' | 'login'
export type AccountReason = 'streak' | 'community' | 'journal' | 'profile'
type Step = 'pitch' | 'methods' | 'code' | 'success'

const BENEFITS = [
  'Ta série et ton journal, sauvegardés',
  'Retrouvés même si tu changes de téléphone',
  'Prier et publier avec la communauté',
]

export function AccountFlow({
  mode,
  reason,
  dark,
  streak,
  firstName,
  avatar,
  defaultCountry,
  summary,
  onClose,
  onDone,
  onStartInstead,
  onToast,
}: {
  mode: AccountMode
  reason?: AccountReason
  dark: boolean
  streak: number
  firstName: string
  avatar?: string
  defaultCountry: CountryId
  summary: { icon: string; label: string }[]
  onClose: () => void
  onDone: () => void
  onStartInstead: () => void
  onToast: (message: string) => void
}) {
  const hasPitch = reason === 'streak' || reason === 'community'
  const [step, setStep] = useState<Step>(hasPitch ? 'pitch' : 'methods')
  const [countryId, setCountryId] = useState<CountryId>(defaultCountry)
  const [digits, setDigits] = useState('')
  const dial = COUNTRIES.find((c) => c.id === countryId)!.dial

  return (
    <div className={cn('absolute inset-0 z-[65] flex flex-col', surfaceOf(dark))}>
      {step === 'pitch' && (
        <PitchStep
          reason={reason === 'community' ? 'community' : 'streak'}
          dark={dark}
          streak={streak}
          onContinue={() => setStep('methods')}
          onLater={onClose}
        />
      )}
      {step === 'methods' && (
        <MethodsStep
          mode={mode}
          dark={dark}
          countryId={countryId}
          onCountry={setCountryId}
          digits={digits}
          onDigits={setDigits}
          onBack={hasPitch ? () => setStep('pitch') : onClose}
          onSendCode={() => setStep('code')}
          onSocialDone={() => setStep('success')}
          onStartInstead={onStartInstead}
          onToast={onToast}
        />
      )}
      {step === 'code' && (
        <CodeStep
          dark={dark}
          phone={`${dial} ${digits.replace(/(\d{2})(?=\d)/g, '$1 ')}`}
          onBack={() => setStep('methods')}
          onVerified={() => setStep('success')}
          onToast={onToast}
        />
      )}
      {step === 'success' && (
        <SuccessStep mode={mode} dark={dark} firstName={firstName} avatar={avatar} summary={summary} onDone={onDone} />
      )}
    </div>
  )
}

function PitchStep({
  reason,
  dark,
  streak,
  onContinue,
  onLater,
}: {
  reason: 'streak' | 'community'
  dark: boolean
  streak: number
  onContinue: () => void
  onLater: () => void
}) {
  const isStreak = reason === 'streak'
  return (
    <div className="flex min-h-0 flex-1 flex-col animate-in fade-in slide-in-from-bottom-3 duration-300">
      <div className="min-h-0 flex-1 overflow-y-auto px-[24px] pt-[92px] text-center [scrollbar-width:none]">
        <span
          className={cn(
            'mx-auto grid size-[104px] place-items-center rounded-full text-[52px] leading-none',
            isStreak ? (dark ? 'bg-[#3A2C10]' : 'bg-[#FFF1DC]') : dark ? 'bg-[#13294A]' : 'bg-[#E8F1FE]',
          )}
        >
          {isStreak ? '🔥' : '🙏'}
        </span>
        {isStreak && (
          <p className={cn('mt-[14px] text-[15px] font-semibold', dark ? 'text-[#FFC266]' : 'text-[#B3610A]')}>
            {daysLabel(streak)} d’affilée
          </p>
        )}
        <h1 className={cn('mt-[8px] text-[31px] font-extrabold leading-[36px] tracking-[-0.03em]', inkOf(dark))}>
          {isStreak ? 'Garde ta série' : 'Rejoins le mur d’encouragement'}
        </h1>
        <p className={cn('mt-[8px] text-[15.5px] leading-[22px]', softOf(dark))}>
          {isStreak
            ? 'Crée ton compte pour ne jamais perdre ta série ni ton journal.'
            : 'Crée ton compte pour prier avec les autres jeunes et déposer tes sujets.'}
        </p>

        <ul className="mx-auto mt-[24px] max-w-[320px] space-y-[12px] text-left">
          {BENEFITS.map((b) => (
            <li key={b} className={cn('flex items-center gap-[12px] text-[14.5px] leading-[20px]', inkOf(dark))}>
              <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#69D5C2] text-white">
                <Check className="size-[14px]" strokeWidth={3} />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="px-[20px] pb-[30px] pt-[12px]">
        <PrimaryButton onClick={onContinue}>Créer mon compte</PrimaryButton>
        <button
          type="button"
          onClick={onLater}
          className={cn('mt-[4px] h-[48px] w-full text-[15px] font-semibold active:opacity-70', softOf(dark))}
        >
          Plus tard
        </button>
      </div>
    </div>
  )
}

function MethodsStep({
  mode,
  dark,
  countryId,
  onCountry,
  digits,
  onDigits,
  onBack,
  onSendCode,
  onSocialDone,
  onStartInstead,
  onToast,
}: {
  mode: AccountMode
  dark: boolean
  countryId: CountryId
  onCountry: (id: CountryId) => void
  digits: string
  onDigits: (value: string) => void
  onBack: () => void
  onSendCode: () => void
  onSocialDone: () => void
  onStartInstead: () => void
  onToast: (message: string) => void
}) {
  const [picking, setPicking] = useState(false)
  const [busy, setBusy] = useState<'google' | 'apple' | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dial = COUNTRIES.find((c) => c.id === countryId)!.dial
  const validPhone = digits.length >= 8

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  function social(provider: 'google' | 'apple') {
    if (busy) return
    setBusy(provider)
    timer.current = setTimeout(onSocialDone, 800)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col animate-in slide-in-from-right-6 fade-in duration-200">
      <div className="min-h-0 flex-1 overflow-y-auto px-[20px] pb-[18px] pt-[56px] [scrollbar-width:none]">
        <RoundButton label="Retour" dark={dark} onClick={onBack}>
          <ChevronLeft className="size-[22px]" strokeWidth={2.4} />
        </RoundButton>

        <h1 className={cn('mt-[16px] text-[29px] font-extrabold leading-[34px] tracking-[-0.03em]', inkOf(dark))}>
          {mode === 'login' ? 'Content de te revoir' : 'Crée ton compte'}
        </h1>
        <p className={cn('mt-[6px] text-[15px] leading-[21px]', softOf(dark))}>
          {mode === 'login'
            ? 'Connecte-toi pour retrouver ta série et ton journal.'
            : 'Ta série et ton journal te suivront partout.'}
        </p>

        <form
          className="mt-[24px]"
          onSubmit={(e) => {
            e.preventDefault()
            if (validPhone) onSendCode()
          }}
        >
          <label htmlFor="account-phone" className={cn('text-[14px] font-semibold', inkOf(dark))}>
            Ton numéro de téléphone
          </label>
          <div className={cn('mt-[7px] flex h-[52px] items-center rounded-[15px] border-[1.5px] transition-colors', fieldOf(dark))}>
            <button
              type="button"
              onClick={() => setPicking(true)}
              aria-label={`Changer de pays, indicatif actuel ${dial}`}
              className={cn('flex h-full shrink-0 items-center gap-[6px] border-r pl-[12px] pr-[9px]', dark ? 'border-[#2A354B]' : 'border-[#E0E6EE]')}
            >
              <Flag id={countryId} className="h-[16px] w-[23px]" />
              <span className="text-[15px] font-medium tabular-nums">{dial}</span>
              <ChevronDown className={cn('size-[15px]', softOf(dark))} strokeWidth={2.4} />
            </button>
            <input
              id="account-phone"
              inputMode="numeric"
              autoComplete="tel-national"
              value={digits}
              onChange={(e) => onDigits(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="07 08 09 10"
              className="h-full min-w-0 flex-1 rounded-r-[15px] bg-transparent px-[12px] text-[16px] tabular-nums outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={!validPhone}
            className="mt-[12px] flex h-[52px] w-full items-center justify-center gap-[9px] rounded-full bg-[#22C35D] text-[15.5px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(34,195,93,0.9)] transition-[transform,opacity] enabled:active:scale-[0.98] disabled:opacity-40 disabled:shadow-none"
          >
            <WhatsAppGlyph className="size-[21px]" /> Recevoir le code sur WhatsApp
          </button>
        </form>

        <div className={cn('my-[18px] flex items-center gap-[12px] text-[13px]', softOf(dark))}>
          <span className={cn('h-px flex-1', dark ? 'bg-[#2A354B]' : 'bg-[#DFE4EC]')} />
          ou
          <span className={cn('h-px flex-1', dark ? 'bg-[#2A354B]' : 'bg-[#DFE4EC]')} />
        </div>

        <button
          type="button"
          onClick={() => social('google')}
          className={cn(
            'flex h-[50px] w-full items-center justify-center gap-[10px] rounded-full border text-[15px] font-semibold transition-transform active:scale-[0.98]',
            dark ? 'border-[#2A354B] bg-[#121B2E] text-white' : 'border-[#E0E6EE] bg-white text-[#02173D]',
          )}
        >
          {busy === 'google' ? <Loader2 className="size-[19px] motion-safe:animate-spin" /> : <GoogleGlyph />}
          Continuer avec Google
        </button>
        <button
          type="button"
          onClick={() => social('apple')}
          className={cn(
            'mt-[10px] flex h-[50px] w-full items-center justify-center gap-[10px] rounded-full text-[15px] font-semibold transition-transform active:scale-[0.98]',
            dark ? 'bg-white text-black' : 'bg-black text-white',
          )}
        >
          {busy === 'apple' ? <Loader2 className="size-[19px] motion-safe:animate-spin" /> : <AppleGlyph />}
          Continuer avec Apple
        </button>

        <p className={cn('mt-[18px] text-center text-[12px] leading-[17px]', softOf(dark))}>
          En continuant, tu acceptes les{' '}
          <button type="button" className="underline underline-offset-2" onClick={() => onToast('Les conditions d’utilisation s’ouvrent ici')}>
            conditions d’utilisation
          </button>{' '}
          et la{' '}
          <button type="button" className="underline underline-offset-2" onClick={() => onToast('La politique de confidentialité s’ouvre ici')}>
            politique de confidentialité
          </button>
          .
        </p>

        {mode === 'login' && (
          <button type="button" onClick={onStartInstead} className={cn('mt-[8px] h-[44px] w-full text-[14px]', softOf(dark))}>
            Pas encore de compte ? <span className="font-semibold text-[#0168FF]">Commencer</span>
          </button>
        )}
      </div>

      {picking && (
        <CountryPicker
          dark={dark}
          selected={countryId}
          onClose={() => setPicking(false)}
          onSelect={(id) => {
            onCountry(id)
            setPicking(false)
          }}
        />
      )}
    </div>
  )
}

function CountryPicker({
  dark,
  selected,
  onClose,
  onSelect,
}: {
  dark: boolean
  selected: CountryId
  onClose: () => void
  onSelect: (id: CountryId) => void
}) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-end">
      <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-black/45 animate-in fade-in duration-200" />
      <div
        role="dialog"
        aria-label="Choisis ton pays"
        className={cn('relative flex max-h-[80%] flex-col rounded-t-[26px] pt-[16px] animate-in slide-in-from-bottom-8 duration-300', dark ? 'bg-[#121B2E]' : 'bg-white')}
      >
        <div className="flex items-center justify-between px-[20px] pb-[8px]">
          <h2 className={cn('text-[18px] font-bold', inkOf(dark))}>Choisis ton pays</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className={cn('grid size-[36px] place-items-center rounded-full', dark ? 'bg-white/10 text-white' : 'bg-[#F0F2F6] text-[#02173D]')}>
            <X className="size-[17px]" />
          </button>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto px-[12px] pb-[30px] [scrollbar-width:none]">
          {SORTED_COUNTRIES.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect(c.id)}
                aria-pressed={c.id === selected}
                className={cn(
                  'flex h-[48px] w-full items-center gap-[12px] rounded-[13px] px-[8px] text-left',
                  c.id === selected && (dark ? 'bg-[#13294A]' : 'bg-[#EAF3FF]'),
                )}
              >
                <Flag id={c.id} className="h-[17px] w-[24px]" />
                <span className={cn('flex-1 text-[15px]', inkOf(dark))}>{c.name}</span>
                <span className={cn('text-[14px] tabular-nums', softOf(dark))}>{c.dial}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function CodeStep({
  dark,
  phone,
  onBack,
  onVerified,
  onToast,
}: {
  dark: boolean
  phone: string
  onBack: () => void
  onVerified: () => void
  onToast: (message: string) => void
}) {
  const [code, setCode] = useState('')
  const [channel, setChannel] = useState<'whatsapp' | 'sms'>('whatsapp')
  const [banner, setBanner] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(30)
  const [checking, setChecking] = useState(false)
  const verifyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    // Comme une vraie notification : elle apparaît puis disparaît et libère le bouton retour.
    setBanner(false)
    const show = setTimeout(() => setBanner(true), 1300)
    const hide = setTimeout(() => setBanner(false), 9300)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [channel])

  useEffect(() => {
    if (secondsLeft <= 0) return
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [secondsLeft])

  useEffect(() => () => {
    if (verifyTimer.current) clearTimeout(verifyTimer.current)
  }, [])

  function updateCode(raw: string) {
    if (checking) return
    const next = raw.replace(/\D/g, '').slice(0, 6)
    setCode(next)
    if (next.length === 6) {
      setBanner(false)
      setChecking(true)
      verifyTimer.current = setTimeout(onVerified, 700)
    }
  }

  function resend(next: 'whatsapp' | 'sms') {
    setChannel(next)
    setSecondsLeft(30)
    setCode('')
    onToast(next === 'sms' ? 'Code envoyé par SMS' : 'Nouveau code envoyé sur WhatsApp')
  }

  const boxes = useMemo(() => Array.from({ length: 6 }, (_, i) => code[i] ?? ''), [code])

  return (
    <div className="relative flex min-h-0 flex-1 flex-col animate-in slide-in-from-right-6 fade-in duration-200">
      {banner && (
        <button
          type="button"
          onClick={() => updateCode(DEMO_CODE)}
          className={cn(
            'absolute inset-x-[10px] top-[50px] z-10 flex items-center gap-[11px] rounded-[20px] p-[11px] text-left shadow-[0_14px_34px_-14px_rgba(10,20,50,0.5)] backdrop-blur-xl animate-in slide-in-from-top-6 fade-in duration-300',
            dark ? 'bg-[#1C2639]/95' : 'bg-white/95',
          )}
        >
          <span className={cn('grid size-[38px] shrink-0 place-items-center rounded-[10px] text-white', channel === 'whatsapp' ? 'bg-[#22C35D]' : 'bg-[#0168FF]')}>
            {channel === 'whatsapp' ? <WhatsAppGlyph className="size-[24px]" /> : <span className="text-[17px]">✉️</span>}
          </span>
          <span className="min-w-0 flex-1">
            <span className={cn('flex justify-between text-[12.5px] font-semibold', inkOf(dark))}>
              {channel === 'whatsapp' ? 'WhatsApp' : 'Messages'}
              <span className={cn('font-normal', softOf(dark))}>maintenant</span>
            </span>
            <span className={cn('mt-[1px] block text-[13.5px] leading-[18px]', inkOf(dark))}>
              RDV The App : ton code est <strong className="tabular-nums">482 913</strong>
            </span>
          </span>
        </button>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto px-[20px] pt-[56px] [scrollbar-width:none]">
        <RoundButton label="Changer de numéro" dark={dark} onClick={onBack}>
          <ChevronLeft className="size-[22px]" strokeWidth={2.4} />
        </RoundButton>
        <h1 className={cn('mt-[16px] text-[29px] font-extrabold leading-[34px] tracking-[-0.03em]', inkOf(dark))}>Entre ton code</h1>
        <p className={cn('mt-[6px] text-[15px] leading-[21px]', softOf(dark))}>
          Envoyé {channel === 'whatsapp' ? 'sur WhatsApp' : 'par SMS'} au{' '}
          <span className={cn('whitespace-nowrap font-semibold tabular-nums', inkOf(dark))}>{phone}</span>
        </p>

        <div className="relative mt-[26px] grid grid-cols-6 gap-[8px]">
          {boxes.map((digit, i) => {
            const active = !checking && i === code.length
            return (
              <span
                key={i}
                aria-hidden
                className={cn(
                  'grid h-[58px] place-items-center rounded-[14px] border-[1.5px] text-[24px] font-bold tabular-nums transition-colors',
                  inkOf(dark),
                  dark ? 'bg-[#121B2E]' : 'bg-white',
                  active || digit ? 'border-[#0168FF]' : dark ? 'border-[#2A354B]' : 'border-[#E0E6EE]',
                )}
              >
                {digit}
              </span>
            )
          })}
          <input
            autoFocus
            aria-label="Code à 6 chiffres"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => updateCode(e.target.value)}
            className="absolute inset-0 w-full cursor-text bg-transparent text-transparent caret-transparent opacity-0 outline-none"
          />
        </div>

        <div className="mt-[20px] min-h-[110px] text-center">
          {checking ? (
            <p className={cn('flex items-center justify-center gap-[8px] text-[14.5px] font-medium', softOf(dark))}>
              <Loader2 className="size-[17px] motion-safe:animate-spin" /> Vérification…
            </p>
          ) : (
            <>
              {secondsLeft > 0 ? (
                <p className={cn('text-[14px] tabular-nums', softOf(dark))}>
                  Renvoyer le code dans 0:{String(secondsLeft).padStart(2, '0')}
                </p>
              ) : (
                <button type="button" onClick={() => resend(channel)} className="h-[44px] text-[14.5px] font-semibold text-[#0168FF]">
                  Renvoyer le code
                </button>
              )}
              {channel === 'whatsapp' && (
                <button type="button" onClick={() => resend('sms')} className="mt-[4px] h-[44px] w-full text-[14.5px] font-semibold text-[#0168FF]">
                  Je n’ai pas WhatsApp : recevoir par SMS
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function SuccessStep({
  mode,
  dark,
  firstName,
  avatar,
  summary,
  onDone,
}: {
  mode: AccountMode
  dark: boolean
  firstName: string
  avatar?: string
  summary: { icon: string; label: string }[]
  onDone: () => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col animate-in fade-in slide-in-from-bottom-3 duration-300">
      <div className="min-h-0 flex-1 overflow-y-auto px-[24px] pt-[96px] text-center [scrollbar-width:none]">
        {mode === 'login' && avatar ? (
          <span className="relative mx-auto block size-[96px]">
            <Image src={avatar} alt="" width={96} height={96} className="size-[96px] rounded-full object-cover ring-[3px] ring-white" />
            <span className="absolute -bottom-[2px] -right-[2px] grid size-[32px] place-items-center rounded-full bg-[#12C981] text-white ring-[3px] ring-white">
              <Check className="size-[17px]" strokeWidth={3} />
            </span>
          </span>
        ) : (
          <span className="mx-auto grid size-[84px] place-items-center rounded-full bg-[linear-gradient(145deg,#1ED3A0,#0BB08C)] text-white shadow-[0_10px_24px_-10px_rgba(18,201,129,0.9)]">
            <Check className="size-[44px]" strokeWidth={3} />
          </span>
        )}
        <h1 className={cn('mt-[18px] text-[29px] font-extrabold leading-[34px] tracking-[-0.03em]', inkOf(dark))}>
          {mode === 'login' ? `Bon retour, ${firstName} !` : `C’est sauvegardé, ${firstName} !`}
        </h1>
        <p className={cn('mt-[6px] text-[15px] leading-[21px]', softOf(dark))}>
          {mode === 'login' ? 'Tout est là, comme tu l’as laissé.' : 'Ce que tu as déjà fait est maintenant dans ton compte.'}
        </p>

        <ul
          className={cn(
            'mt-[24px] divide-y rounded-[20px] border text-left',
            dark ? 'divide-[#1E2940] border-[#1E2940] bg-[#121B2E]' : 'divide-[#F0F3F8] border-white bg-white shadow-[0_2px_12px_-6px_rgba(15,30,60,0.12)]',
          )}
        >
          {summary.map((row) => (
            <li key={row.label} className={cn('flex items-center gap-[12px] px-[14px] py-[13px] text-[14.5px] leading-[20px]', inkOf(dark))}>
              <span className="text-[19px] leading-none">{row.icon}</span>
              {row.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="px-[20px] pb-[34px] pt-[12px]">
        <PrimaryButton onClick={onDone}>Continuer</PrimaryButton>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Pictogrammes                                                        */
/* ------------------------------------------------------------------ */

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Z" />
      <path d="M16.4 14.2c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2c.2-.6.2-1 .1-1.2l-.4-.6Z" />
    </svg>
  )
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[19px]" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.2v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4.1-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.6l4.1 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  )
}

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[20px]" aria-hidden fill="currentColor">
      <path d="M17.05 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.3.8 1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4ZM14.5 5c.7-.9 1.2-2 1-3.2-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4Z" />
    </svg>
  )
}
