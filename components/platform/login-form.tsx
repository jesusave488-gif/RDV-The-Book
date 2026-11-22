'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { saveSession } from '@/components/platform/shell'

/* Formulaire de connexion de l'équipe : e-mail + mot de passe, ou compte Google.
   Prototype : aucun serveur, n'importe quel e-mail et mot de passe ouvrent la plateforme. */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* « esther.ndiaye@llb.org » → « Esther N. » */
function nameFromEmail(email: string) {
  const parts = email.split('@')[0].split(/[._-]+/).filter(Boolean)
  if (!parts.length) return 'Équipe RDV'
  const first = parts[0][0].toUpperCase() + parts[0].slice(1)
  return parts[1] ? `${first} ${parts[1][0].toUpperCase()}.` : first
}

export function LoginForm({ className }: { className?: string }) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [busy, setBusy] = useState<'form' | 'google' | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const enter = (name: string, mail: string, via: 'form' | 'google') => {
    setBusy(via)
    saveSession({ name, email: mail })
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
    <form onSubmit={submit} noValidate className={cn('w-full', className)}>
      <h2 className="text-[24px] font-bold tracking-[-0.03em]">Connexion</h2>
      <p className="mt-[2px] text-[14px] text-[var(--ink-2)]">Espace de l’équipe de rédaction.</p>

      <label className="mt-[20px] block text-[13px] font-semibold">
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

      <label className="mt-[12px] block text-[13px] font-semibold">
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

      <div className="mt-[8px] flex justify-end">
        <button type="button" onClick={forgot} className="text-[13px] font-semibold text-[#0168FF] hover:underline">
          Mot de passe oublié ?
        </button>
      </div>
      {notice && <p className="mt-[8px] rounded-[12px] bg-[var(--tint-blue)] px-[12px] py-[9px] text-[13px] leading-[18px] text-[var(--blue-text)]">{notice}</p>}

      <button
        type="submit"
        disabled={!!busy}
        className="mt-[14px] flex h-[48px] w-full items-center justify-center gap-[8px] rounded-full bg-[#0168FF] text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_#0168FF] transition-[background-color,transform] hover:bg-[#005CE6] active:scale-[0.98] disabled:opacity-70"
      >
        {busy === 'form' && <Loader2 className="size-[17px] animate-spin" />}
        Se connecter
      </button>

      <div className="my-[14px] flex items-center gap-[12px] text-[12.5px] text-[var(--ink-3)]">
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

      <p className="mt-[16px] text-center text-[12.5px] leading-[18px] text-[var(--ink-3)]">Pas encore de compte ? Demandez une invitation à l’administrateur de l’équipe.</p>
    </form>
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
