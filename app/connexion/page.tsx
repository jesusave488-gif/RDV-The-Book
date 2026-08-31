'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('redacteur@rdv-app.org')
  const [password, setPassword] = useState('••••••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      router.push('/dashboard')
    }, 600)
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-background px-4 py-12 selection:bg-rdv-green-soft selection:text-rdv-green sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-60"
      >
        <div className="h-96 w-96 rounded-full bg-gradient-to-tr from-rdv-green-soft via-[#FCE7EF]/50 to-rdv-orange-soft" />
      </div>

      {/* Brand header */}
      <div className="mb-8 flex flex-col items-center text-center">
        <Link href="/" className="group flex flex-col items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-rdv-green text-lg font-black text-white shadow-md transition-transform duration-200 group-hover:scale-105">
            R
          </span>
          <div className="leading-tight">
            <h1 className="text-xl font-extrabold tracking-tight text-foreground">RDV The App</h1>
            <p className="text-xs text-muted-foreground font-medium">Plateforme Éditoriale</p>
          </div>
        </Link>
      </div>

      {/* Elevated White Card */}
      <div className="w-full max-w-md rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-[0_8px_30px_rgba(31,42,27,0.06)] backdrop-blur-sm">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Connexion
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Espace réservé à l&apos;équipe éditoriale
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-semibold text-foreground"
            >
              Adresse e-mail
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@exemple.com"
                className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-3.5 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-rdv-green focus:bg-card focus:ring-2 focus:ring-rdv-green/20"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-semibold text-foreground"
            >
              Mot de passe
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Votre mot de passe"
                className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-10 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-rdv-green focus:bg-card focus:ring-2 focus:ring-rdv-green/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          {/* Remember me & Forgot password row */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="size-4 rounded border-border text-rdv-green focus:ring-rdv-green/30 accent-rdv-green"
              />
              <span className="text-xs font-medium text-muted-foreground">
                Se souvenir de moi
              </span>
            </label>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                alert('Veuillez contacter votre administrateur pour réinitialiser vos identifiants.')
              }}
              className="text-xs font-semibold text-rdv-green hover:underline"
            >
              Mot de passe oublié ?
            </a>
          </div>

          {/* Submit button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rdv-green text-sm font-bold text-white shadow-sm transition-all hover:bg-rdv-green/90 active:scale-[0.99] disabled:opacity-75"
            >
              {isLoading ? (
                <span>Connexion en cours…</span>
              ) : (
                <>
                  <span>Se connecter</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Bottom helper line */}
      <p className="mt-6 text-center text-xs text-muted-foreground">
        Besoin d&apos;un accès ?{' '}
        <a
          href="mailto:admin@rdv-app.org"
          className="font-semibold text-foreground underline hover:text-rdv-green"
        >
          Contactez l&apos;administrateur.
        </a>
      </p>

      {/* Minimal Footer Line */}
      <div className="mt-8 text-center text-[11px] text-muted-foreground/80">
        Ligue pour la Lecture de la Bible · RDV The App 2026
      </div>
    </div>
  )
}
