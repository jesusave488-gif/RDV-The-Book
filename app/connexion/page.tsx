'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { PLATFORM_FONT, saveSession } from '@/components/platform/shell'

/* Connexion de l'équipe de rédaction (seule l'équipe utilise la plateforme).
   Prototype : aucun serveur, n'importe quel e-mail et mot de passe ouvrent la plateforme. */

const STEPS = [
  { n: 1, title: 'Rédige', text: 'la méditation du jour et ses 4 étapes' },
  { n: 2, title: 'Relis', text: 'le fond biblique avant validation' },
  { n: 3, title: 'Programme', text: 'la publication de 05:00 dans les 14 pays' },
]

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* « esther.n@llb.org » → « Esther N. » */
function nameFromEmail(email: string) {
  const parts = email.split('@')[0].split(/[._-]+/).filter(Boolean)
  if (!parts.length) return 'Équipe RDV'
  const first = parts[0][0].toUpperCase() + parts[0].slice(1)
  return parts[1] ? `${first} ${parts[1][0].toUpperCase()}.` : first
}

export default function ConnexionPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [busy, setBusy] = useState<'form' | 'google' | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [step, setStep] = useState(0)

  // Les 3 cartes s'allument tour à tour, comme un aperçu du travail de l'équipe.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600)
    return () => clearInterval(id)
  }, [])

  const enter = (name: string, mail: string, via: 'form' | 'google') => {
    setBusy(via)
    saveSession({ name, email: mail })
    setTimeout(() => router.push('/accueil'), 500)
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

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#0A1120] p-[12px] sm:p-[28px]" style={PLATFORM_FONT}>
      <div className="grid w-full max-w-[1080px] overflow-hidden rounded-[30px] bg-white p-[8px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* Panneau de gauche : l'univers de l'app */}
        <section
          aria-label="RDV The App"
          className="relative flex min-h-[260px] flex-col overflow-hidden rounded-[24px] p-[24px] text-white sm:p-[32px] lg:min-h-[640px]"
          style={{
            background:
              'radial-gradient(120% 80% at 15% 0%, #9CC8FF 0%, rgba(156,200,255,0) 55%), radial-gradient(90% 70% at 100% 100%, #001A6E 0%, rgba(0,26,110,0) 60%), radial-gradient(60% 50% at 85% 35%, rgba(63,217,203,0.45) 0%, rgba(63,217,203,0) 70%), linear-gradient(160deg, #3C8DFF 0%, #0168FF 45%, #0A3FC2 100%)',
          }}
        >
          <Leaves className="pointer-events-none absolute -right-[60px] top-[60px] size-[300px] text-white/[0.07]" />
          <div className="flex items-center gap-[9px]">
            <span className="grid size-[34px] place-items-center rounded-[11px] bg-white/20 backdrop-blur">
              <Leaves className="size-[19px]" />
            </span>
            <span className="text-[16px] font-bold tracking-[-0.02em]">RDV The App</span>
          </div>

          <div className="mt-auto pt-[40px]">
            <span className="inline-flex h-[32px] items-center gap-[6px] rounded-full bg-white/20 px-[13px] text-[13px] font-medium backdrop-blur">
              Espace de l’équipe 🌿
            </span>
            <h1 className="mt-[14px] max-w-[440px] text-[34px] font-bold leading-[38px] tracking-[-0.035em] sm:text-[44px] sm:leading-[48px]">
              Prépare le rendez-vous de demain
            </h1>
            <p className="mt-[10px] max-w-[420px] text-[15px] leading-[22px] text-white/80">
              Chaque matin, des milliers de jeunes ouvrent leur Bible avec RDV. Voici comment l’équipe le prépare.
            </p>

            <ol className="mt-[24px] grid gap-[10px] max-sm:hidden sm:grid-cols-3">
              {STEPS.map((s, i) => {
                const on = i === step
                return (
                  <li
                    key={s.n}
                    className={cn(
                      'flex min-h-[132px] flex-col rounded-[18px] p-[14px] transition-[background-color,color] duration-500',
                      on ? 'bg-white text-[#0B1630]' : 'bg-white/15 text-white backdrop-blur',
                    )}
                  >
                    <span
                      className={cn(
                        'grid size-[26px] place-items-center rounded-full text-[12px] font-bold transition-colors duration-500',
                        on ? 'bg-[#0168FF] text-white' : 'border border-white/50',
                      )}
                    >
                      {s.n}
                    </span>
                    <span className="mt-auto pt-[16px] text-[15px] font-bold tracking-[-0.01em]">{s.title}</span>
                    <span className={cn('text-[12.5px] leading-[17px]', on ? 'text-[#5E7088]' : 'text-white/75')}>{s.text}</span>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* Formulaire */}
        <section className="flex items-center justify-center px-[16px] py-[32px] sm:px-[40px]">
          <form onSubmit={submit} noValidate className="w-full max-w-[380px]">
            <h2 className="text-center text-[30px] font-bold tracking-[-0.03em] text-[#0B1630]">Connexion</h2>
            <p className="mt-[6px] text-center text-[14px] text-[#5E7088]">Bon retour parmi l’équipe de rédaction.</p>

            <label className="mt-[28px] block text-[13px] font-semibold text-[#0B1630]">
              Adresse e-mail
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prenom.nom@llb.org"
                aria-invalid={!!errors.email}
                className={cn(
                  'mt-[7px] h-[50px] w-full rounded-[14px] border bg-[#F1F5F9] px-[16px] text-[15px] font-normal text-[#0B1630] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[#9AA5B8] focus:bg-white focus:ring-[4px] focus:ring-[#0168FF]/15',
                  errors.email ? 'border-[#E5484D]' : 'border-transparent focus:border-[#0168FF]',
                )}
              />
            </label>
            {errors.email && <p className="mt-[6px] text-[12.5px] text-[#C62A2F]">{errors.email}</p>}

            <label className="mt-[16px] block text-[13px] font-semibold text-[#0B1630]">
              Mot de passe
              <span className="relative mt-[7px] block">
                <input
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  aria-invalid={!!errors.password}
                  className={cn(
                    'h-[50px] w-full rounded-[14px] border bg-[#F1F5F9] pl-[16px] pr-[48px] text-[15px] font-normal text-[#0B1630] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[#9AA5B8] focus:bg-white focus:ring-[4px] focus:ring-[#0168FF]/15',
                    errors.password ? 'border-[#E5484D]' : 'border-transparent focus:border-[#0168FF]',
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  className="absolute right-[6px] top-1/2 grid size-[38px] -translate-y-1/2 place-items-center rounded-full text-[#8C97AD] hover:text-[#0B1630]"
                >
                  {show ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
                </button>
              </span>
            </label>
            {errors.password && <p className="mt-[6px] text-[12.5px] text-[#C62A2F]">{errors.password}</p>}

            <div className="mt-[10px] flex justify-end">
              <button type="button" onClick={forgot} className="text-[13px] font-medium text-[#0168FF] hover:underline">
                Mot de passe oublié ?
              </button>
            </div>
            {notice && <p className="mt-[8px] rounded-[12px] bg-[#EAF2FF] px-[12px] py-[9px] text-[13px] leading-[18px] text-[#1D3F7A]">{notice}</p>}

            <button
              type="submit"
              disabled={!!busy}
              className="mt-[18px] flex h-[52px] w-full items-center justify-center gap-[8px] rounded-full bg-[#0168FF] text-[16px] font-semibold text-white shadow-[0_10px_24px_-12px_#0168FF] transition-[background-color,transform] hover:bg-[#005CE6] active:scale-[0.98] disabled:opacity-70"
            >
              {busy === 'form' && <Loader2 className="size-[18px] animate-spin" />}
              Se connecter
            </button>

            <div className="my-[20px] flex items-center gap-[12px] text-[12.5px] text-[#8C97AD]">
              <span className="h-px flex-1 bg-[#E4EAF0]" />
              ou
              <span className="h-px flex-1 bg-[#E4EAF0]" />
            </div>

            <button
              type="button"
              disabled={!!busy}
              onClick={() => enter('Esther N.', 'esther.n@gmail.com', 'google')}
              className="flex h-[52px] w-full items-center justify-center gap-[10px] rounded-full border border-[#E4EAF0] bg-white text-[15px] font-semibold text-[#0B1630] transition-[background-color,transform] hover:bg-[#F6F8FB] active:scale-[0.98] disabled:opacity-70"
            >
              {busy === 'google' ? <Loader2 className="size-[18px] animate-spin" /> : <GoogleLogo />}
              Se connecter avec Google
            </button>

            <p className="mt-[24px] text-center text-[12.5px] leading-[18px] text-[#8C97AD]">
              Pas encore de compte ? Demandez une invitation à l’administrateur de l’équipe.
              <br />
              <Link href="/" className="font-medium text-[#0168FF] hover:underline">
                Retour au site
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  )
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-[19px]" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
    </svg>
  )
}
