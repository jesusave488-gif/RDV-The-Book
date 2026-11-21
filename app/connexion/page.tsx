'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2, Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { PLATFORM_FONT, saveSession, usePlatformTheme } from '@/components/platform/shell'

/* Connexion de l'équipe de rédaction (seule l'équipe utilise la plateforme).
   Plein écran, aux couleurs de la plateforme : bleu nuit à gauche, cartes pastel des étapes.
   Prototype : aucun serveur, n'importe quel e-mail et mot de passe ouvrent la plateforme. */

const STEPS = [
  { n: 1, title: 'Rédige', text: 'La méditation du jour et ses 4 étapes.', tint: '#DCE9FF', dot: '#0168FF' },
  { n: 2, title: 'Relis', text: 'Le fond biblique, avant validation.', tint: '#E8DEFF', dot: '#8B5CF6' },
  { n: 3, title: 'Programme', text: 'La publication de 05:00, dans les 14 pays.', tint: '#D6F5E6', dot: '#12C981' },
]

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* « esther.ndiaye@llb.org » → « Esther N. » */
function nameFromEmail(email: string) {
  const parts = email.split('@')[0].split(/[._-]+/).filter(Boolean)
  if (!parts.length) return 'Équipe RDV'
  const first = parts[0][0].toUpperCase() + parts[0].slice(1)
  return parts[1] ? `${first} ${parts[1][0].toUpperCase()}.` : first
}

export default function ConnexionPage() {
  const router = useRouter()
  const { dark, setDark } = usePlatformTheme()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [busy, setBusy] = useState<'form' | 'google' | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [step, setStep] = useState(0)

  // Les 3 cartes s'allument tour à tour : un aperçu du travail de l'équipe.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600)
    return () => clearInterval(id)
  }, [])

  const enter = (name: string, mail: string, via: 'form' | 'google') => {
    setBusy(via)
    // Prototype : une adresse de relecteur (ex. ruth.b@… ou relecture@…) ouvre la plateforme en relecture.
    saveSession({ name, email: mail, role: /relect|ruth/i.test(mail) ? 'relecture' : 'redaction' })
    router.push('/accueil')
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!EMAIL.test(email.trim())) next.email = 'Entrez une adresse e-mail valide.'
    if (!password) next.password = 'Entrez votre mot de passe.'
    setErrors(next)
    setNotice(null)
    if (Object.keys(next).length) return
    enter(nameFromEmail(email.trim()), email.trim(), 'form')
  }

  const forgot = () => {
    if (!EMAIL.test(email.trim())) {
      setErrors({ email: 'Entrez d’abord votre e-mail : nous y enverrons un lien.' })
      return
    }
    setErrors({})
    setNotice(`Un lien pour choisir un nouveau mot de passe a été envoyé à ${email.trim()}.`)
  }

  const field = (invalid?: boolean) =>
    cn(
      'h-[46px] w-full rounded-[14px] border bg-[var(--field)] px-[15px] text-[14.5px] font-normal text-[var(--ink)] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[var(--ink-3)] focus:bg-[var(--surface)] focus:ring-[4px] focus:ring-[#0168FF]/15',
      invalid ? 'border-[#E5484D]' : 'border-transparent focus:border-[#0168FF]',
    )

  return (
    <main className={cn('platform grid min-h-dvh bg-[var(--surface)] text-[var(--ink)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]', dark && 'dark')} style={PLATFORM_FONT}>
      {/* Gauche : le bandeau bleu nuit de la plateforme */}
      <section aria-label="RDV The App" className="relative flex flex-col overflow-hidden bg-[var(--band)] px-[24px] py-[24px] text-white sm:px-[40px] sm:py-[32px] lg:min-h-dvh xl:px-[56px]">
        {/* Lueurs bleues, comme sur la carte du jour */}
        <span aria-hidden className="pointer-events-none absolute -left-[20%] -top-[30%] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgba(1,104,255,0.35),rgba(1,104,255,0))]" />
        <span aria-hidden className="pointer-events-none absolute -bottom-[35%] -right-[25%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgba(63,217,203,0.18),rgba(63,217,203,0))]" />
        <Leaves className="pointer-events-none absolute -right-[40px] top-[12%] size-[260px] text-white/[0.05]" />

        <div className="relative flex items-center gap-[9px]">
          <span className="grid size-[32px] place-items-center rounded-[10px] bg-[#0168FF] shadow-[0_6px_16px_-8px_#0168FF]">
            <Leaves className="size-[18px]" />
          </span>
          <span className="leading-[15px]">
            <span className="block text-[14.5px] font-bold tracking-[-0.02em]">RDV The App</span>
            <span className="block text-[11.5px] text-white/55">Espace équipe</span>
          </span>
        </div>

        <div className="relative mt-auto max-w-[560px] pt-[32px] lg:pt-[48px]">
          <span className="inline-flex h-[28px] items-center gap-[6px] rounded-full bg-white/10 px-[12px] text-[12.5px] font-medium ring-1 ring-white/10">
            <span className="size-[6px] rounded-full bg-[#12C981]" />
            Ligue pour la Lecture de la Bible · 14 pays
          </span>
          <h1 className="mt-[14px] text-[28px] font-bold leading-[33px] tracking-[-0.03em] sm:text-[34px] sm:leading-[39px]">Prépare le rendez-vous de demain</h1>
          <p className="mt-[8px] max-w-[460px] text-[14.5px] leading-[21px] text-white/65">
            Chaque matin, des milliers de jeunes ouvrent leur Bible avec RDV. Voici comment l’équipe le prépare.
          </p>

          <ol className="mt-[22px] grid gap-[10px] max-sm:hidden sm:grid-cols-3">
            {STEPS.map((s, i) => {
              const on = i === step
              return (
                <li
                  key={s.n}
                  className={cn(
                    'flex min-h-[118px] flex-col rounded-[18px] p-[13px] text-[#0B1630] transition-[transform,opacity,box-shadow] duration-500',
                    on ? '-translate-y-[6px] shadow-[0_16px_32px_-14px_rgba(0,0,0,0.85)] ring-2 ring-white' : '',
                  )}
                  style={{ background: s.tint }}
                >
                  <span className="flex items-center justify-between">
                    <span className="grid size-[24px] place-items-center rounded-full text-[11.5px] font-bold text-white" style={{ background: s.dot }}>
                      {s.n}
                    </span>
                    {on && <span className="size-[7px] animate-pulse rounded-full" style={{ background: s.dot }} />}
                  </span>
                  <span className="mt-auto pt-[12px] text-[14.5px] font-bold tracking-[-0.01em]">{s.title}</span>
                  <span className="text-[12px] leading-[16px] text-[#4A5672]">{s.text}</span>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Droite : le formulaire */}
      <section className="relative flex items-center justify-center bg-[var(--bg)] px-[20px] py-[40px] sm:px-[40px] lg:bg-[var(--surface)]">
        <div role="radiogroup" aria-label="Apparence" className="absolute right-[20px] top-[20px] flex h-[34px] items-center gap-[2px] rounded-full bg-[var(--field)] p-[3px]">
          {([false, true] as const).map((night) => {
            const Icon = night ? Moon : Sun
            return (
              <button
                key={String(night)}
                type="button"
                role="radio"
                aria-checked={dark === night}
                aria-label={night ? 'Mode sombre' : 'Mode clair'}
                onClick={() => setDark(night)}
                className={cn('grid h-[28px] w-[30px] place-items-center rounded-full transition-colors', dark === night ? 'bg-[#0168FF] text-white' : 'text-[var(--ink-3)] hover:text-[var(--ink)]')}
              >
                <Icon className="size-[14px]" strokeWidth={2.2} />
              </button>
            )
          })}
        </div>

        <form onSubmit={submit} noValidate className="w-full max-w-[360px]">
          <h2 className="text-[26px] font-bold tracking-[-0.03em]">Connexion</h2>
          <p className="mt-[4px] text-[14px] text-[var(--ink-2)]">Bon retour parmi l’équipe de rédaction.</p>

          <label className="mt-[26px] block text-[13px] font-semibold">
            Adresse e-mail
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="prenom.nom@llb.org"
              aria-invalid={!!errors.email}
              className={cn(field(!!errors.email), 'mt-[7px]')}
            />
          </label>
          {errors.email && <p className="mt-[6px] text-[12.5px] text-[#E5484D]">{errors.email}</p>}

          <label className="mt-[14px] block text-[13px] font-semibold">
            Mot de passe
            <span className="relative mt-[7px] block">
              <input
                type={show ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                aria-invalid={!!errors.password}
                className={cn(field(!!errors.password), 'pr-[46px]')}
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                className="absolute right-[5px] top-1/2 grid size-[36px] -translate-y-1/2 place-items-center rounded-full text-[var(--ink-3)] hover:text-[var(--ink)]"
              >
                {show ? <EyeOff className="size-[17px]" /> : <Eye className="size-[17px]" />}
              </button>
            </span>
          </label>
          {errors.password && <p className="mt-[6px] text-[12.5px] text-[#E5484D]">{errors.password}</p>}

          <div className="mt-[10px] flex justify-end">
            <button type="button" onClick={forgot} className="text-[13px] font-semibold text-[#0168FF] hover:underline">
              Mot de passe oublié ?
            </button>
          </div>
          {notice && <p className="mt-[8px] rounded-[12px] bg-[var(--tint-blue)] px-[12px] py-[9px] text-[13px] leading-[18px] text-[var(--blue-text)]">{notice}</p>}

          <button
            type="submit"
            disabled={!!busy}
            className="mt-[16px] flex h-[48px] w-full items-center justify-center gap-[8px] rounded-full bg-[#0168FF] text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_#0168FF] transition-[background-color,transform] hover:bg-[#005CE6] active:scale-[0.98] disabled:opacity-70"
          >
            {busy === 'form' && <Loader2 className="size-[17px] animate-spin" />}
            Se connecter
          </button>

          <div className="my-[18px] flex items-center gap-[12px] text-[12.5px] text-[var(--ink-3)]">
            <span className="h-px flex-1 bg-[var(--line)]" />
            ou
            <span className="h-px flex-1 bg-[var(--line)]" />
          </div>

          <button
            type="button"
            disabled={!!busy}
            onClick={() => enter('Esther N.', 'esther.n@gmail.com', 'google')}
            className="flex h-[48px] w-full items-center justify-center gap-[10px] rounded-full border border-[var(--line)] bg-[var(--surface)] text-[14.5px] font-semibold transition-[background-color,transform] hover:bg-[var(--field)] active:scale-[0.98] disabled:opacity-70"
          >
            {busy === 'google' ? <Loader2 className="size-[17px] animate-spin" /> : <GoogleLogo />}
            Se connecter avec Google
          </button>

          <p className="mt-[22px] text-[12.5px] leading-[18px] text-[var(--ink-3)]">
            Pas encore de compte ? Demandez une invitation à l’administrateur de l’équipe.{' '}
            <Link href="/" className="font-semibold text-[#0168FF] hover:underline">
              Retour au site
            </Link>
          </p>
        </form>
      </section>
    </main>
  )
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
    </svg>
  )
}
