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
  ArrowLeft,
  Globe2,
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
    <div className="min-h-dvh w-full grid grid-cols-1 lg:grid-cols-12 bg-white text-[#0D4029] selection:bg-[#CCF2D2] selection:text-[#008052] overflow-x-hidden">
      {/* LEFT HALF: Full-Screen Atmospheric Brand Showcase (Desktop: edge-to-edge full height, Mobile: top header) */}
      <div className="lg:col-span-5 xl:col-span-5 relative bg-[#0D4029] text-white p-6 sm:p-10 lg:p-14 xl:p-18 flex flex-col justify-between overflow-hidden isolate min-h-[300px] sm:min-h-[360px] lg:min-h-dvh border-b lg:border-b-0 lg:border-r border-[#CCF2D2]/30">
        {/* Luminous Chime Atmospheric Background & Orbs */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#008052] via-[#0D4029] to-[#052316]" />
        <div className="absolute -top-16 -right-16 size-80 sm:size-96 rounded-full bg-[#1EC677]/25 blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute top-1/2 -left-20 size-80 sm:size-96 rounded-full bg-[#CCF2D2]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-0 size-96 rounded-full bg-[#00464F]/30 blur-3xl pointer-events-none" />

        {/* Top Header Row: Brand Logo + Back Button */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="grid size-10 place-items-center rounded-xl bg-[#1EC677] text-xs sm:text-sm font-black text-[#052316] shadow-xs transition-transform duration-200 group-hover:scale-105">
                R
              </span>
              <div className="leading-tight">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-white block">
                  RDV The App
                </span>
                <span className="text-[11px] text-[#ECF9EE]/70 font-medium">
                  Ligue pour la Lecture de la Bible
                </span>
              </div>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#ECF9EE] backdrop-blur-md transition-all hover:bg-white/25 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              <span>Accueil</span>
            </Link>
          </div>
        </div>

        {/* Middle / Bottom Editorial Highlight */}
        <div className="my-8 lg:my-auto space-y-5 lg:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1EC677] backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#1EC677] animate-pulse" />
            <span>Plateforme Éditoriale Panafricaine</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight text-white leading-[1.08]">
            Donnez vie à la méditation quotidienne pour{' '}
            <span className="text-[#1EC677]">14 pays d&apos;Afrique.</span>
          </h2>

          <p className="text-xs sm:text-sm lg:text-base text-[#ECF9EE]/80 leading-relaxed font-normal max-w-lg">
            Un espace unifié, sécurisé et collaboratif pour composer les 4 étapes du jour,
            programmer le calendrier 365 et synchroniser la Parole avec des milliers de jeunes.
          </p>

          {/* Quick Metrics Strip */}
          <div className="pt-3 grid grid-cols-2 gap-3 sm:gap-4 max-w-md">
            <div className="rounded-2xl bg-white/10 p-3 sm:p-3.5 backdrop-blur-md border border-white/10">
              <p className="text-xs text-[#ECF9EE]/70 font-medium flex items-center gap-1.5">
                <Globe2 className="size-3.5 text-[#1EC677]" />
                Présence
              </p>
              <p className="text-lg sm:text-xl font-black text-white mt-1">14 Pays</p>
            </div>

            <div className="rounded-2xl bg-white/10 p-3 sm:p-3.5 backdrop-blur-md border border-white/10">
              <p className="text-xs text-[#ECF9EE]/70 font-medium flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#1EC677]" />
                Parcours
              </p>
              <p className="text-lg sm:text-xl font-black text-[#1EC677] mt-1">365 Jours</p>
            </div>
          </div>
        </div>

        {/* Footer Brand Info on Left Panel */}
        <div className="pt-6 border-t border-white/15 hidden lg:flex items-center justify-between text-xs text-[#ECF9EE]/60 font-medium">
          <span>Édition LLB Afrique Francophone</span>
          <span className="flex items-center gap-1 text-[#1EC677]">
            <ShieldCheck className="size-3.5" />
            Accès sécurisé
          </span>
        </div>
      </div>

      {/* RIGHT HALF: Full-Height Clean Form Area (Centered with edge-to-edge breathing room) */}
      <div className="lg:col-span-7 xl:col-span-7 bg-[#ECF9EE]/50 flex flex-col justify-between p-6 sm:p-10 md:p-12 lg:p-16 xl:p-20 min-h-dvh">
        <div className="max-w-md xl:max-w-lg w-full mx-auto my-auto py-6">
          {/* Chime Star Icon Header */}
          <div className="mb-6 flex items-center gap-2.5">
            <span className="text-[#1EC677] font-black text-2xl sm:text-3xl leading-none select-none">
              ✦
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#008052] bg-white px-3 py-1 rounded-lg border border-[#CCF2D2]">
              Espace Rédacteurs
            </span>
          </div>

          {/* Form Title & Subtitle */}
          <div className="mb-7 sm:mb-9">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0D4029]">
              Connexion
            </h1>
            <p className="mt-2 text-xs sm:text-sm lg:text-base text-[#4e6b66] leading-relaxed">
              Accédez à vos méditations en cours, au calendrier éditorial et aux outils de diffusion.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Email Field */}
            <div>
              <label
                htmlFor="login-email"
                className="mb-2 block text-xs sm:text-sm font-bold text-[#0D4029]"
              >
                Votre adresse e-mail
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]/60" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="redacteur@rdv-app.org"
                  className="h-12 sm:h-13 w-full rounded-2xl border border-[#CCF2D2] bg-white pl-11 pr-4 text-xs sm:text-sm text-[#0D4029] outline-none transition-all placeholder:text-[#4e6b66]/40 focus:border-[#008052] focus:ring-2 focus:ring-[#008052]/15 shadow-2xs"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="login-password"
                className="mb-2 block text-xs sm:text-sm font-bold text-[#0D4029]"
              >
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]/60" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="h-12 sm:h-13 w-full rounded-2xl border border-[#CCF2D2] bg-white pl-11 pr-12 text-xs sm:text-sm text-[#0D4029] outline-none transition-all placeholder:text-[#4e6b66]/40 focus:border-[#008052] focus:ring-2 focus:ring-[#008052]/15 shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4e6b66]/70 hover:text-[#0D4029] p-1.5 rounded-lg transition-colors"
                  aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="size-4 rounded border-[#CCF2D2] text-[#008052] focus:ring-[#008052]/30 accent-[#008052]"
                />
                <span className="font-medium text-[#4e6b66]">
                  Se souvenir de moi
                </span>
              </label>

              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  alert('Veuillez contacter le responsable de l&apos;équipe LLB pour réinitialiser votre accès.')
                }}
                className="font-bold text-[#008052] hover:underline"
              >
                Mot de passe oublié ?
              </a>
            </div>

            {/* Primary Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="group relative inline-flex h-12 sm:h-13 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#008052] text-sm sm:text-base font-bold text-[#ECF9EE] shadow-md shadow-[#008052]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D4029] hover:shadow-lg hover:shadow-[#008052]/30 active:translate-y-0 active:scale-[0.99] disabled:opacity-75"
              >
                {isLoading ? (
                  <span className="inline-flex items-center gap-2 text-white">
                    <span className="size-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Connexion en cours…
                  </span>
                ) : (
                  <>
                    <span>Se connecter</span>
                    <ArrowRight className="size-4 text-[#1EC677] transition-transform duration-200 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Divider "ou continuer avec" */}
          <div className="relative my-7 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#CCF2D2]" />
            </div>
            <span className="relative bg-[#ECF9EE] px-4 text-xs font-medium text-[#4e6b66]/80">
              ou continuer avec
            </span>
          </div>

          {/* Social / SSO Auth Buttons Row */}
          <div className="grid grid-cols-3 gap-3">
            {/* Google */}
            <button
              type="button"
              onClick={() => {
                setIsLoading(true)
                setTimeout(() => router.push('/dashboard'), 500)
              }}
              className="inline-flex h-12 items-center justify-center rounded-2xl border border-[#CCF2D2] bg-white text-xs font-bold text-[#0D4029] shadow-2xs transition-all hover:border-[#008052]/30 hover:bg-[#ECF9EE] active:scale-95"
              title="Connexion Google Workspace"
            >
              <span className="font-black text-sm">G</span>
            </button>

            {/* LLB ID / SSO */}
            <button
              type="button"
              onClick={() => {
                setIsLoading(true)
                setTimeout(() => router.push('/dashboard'), 500)
              }}
              className="inline-flex h-12 items-center justify-center rounded-2xl border border-[#CCF2D2] bg-white text-xs font-bold text-[#0D4029] shadow-2xs transition-all hover:border-[#008052]/30 hover:bg-[#ECF9EE] active:scale-95"
              title="Connexion Compte LLB"
            >
              <span className="font-bold text-xs">LLB ID</span>
            </button>

            {/* Magic Link / Email */}
            <button
              type="button"
              onClick={() => {
                setIsLoading(true)
                setTimeout(() => router.push('/dashboard'), 500)
              }}
              className="inline-flex h-12 items-center justify-center rounded-2xl border border-[#CCF2D2] bg-white text-xs font-bold text-[#0D4029] shadow-2xs transition-all hover:border-[#008052]/30 hover:bg-[#ECF9EE] active:scale-95"
              title="Lien magique par e-mail"
            >
              <Mail className="size-4 text-[#0D4029]" />
            </button>
          </div>
          {/* Dedicated portal for National Ligues */}
          <div className="mt-6 rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/70 p-4 text-center space-y-2.5">
            <p className="text-xs font-black text-[#0D4029] flex items-center justify-center gap-1.5">
              <span>🌍</span>
              <span>Vous représentez une Ligue Nationale LLB ?</span>
            </p>
            <p className="text-[11px] text-[#4e6b66] leading-relaxed">
              Consultez les requêtes de prière des jeunes de votre pays (Bénin, Côte d&apos;Ivoire, RDC, Togo…) avec votre code PIN à 4 chiffres.
            </p>
            <Link
              href="/ligue"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008052] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#0D4029] transition-all"
            >
              <span>Accéder au Portail Pays (Code PIN)</span>
              <ArrowRight className="size-3.5 text-[#1EC677]" />
            </Link>
          </div>
        </div>

        {/* Bottom Helper Line */}
        <div className="pt-6 text-center text-xs text-[#4e6b66] border-t border-[#CCF2D2]/60">
          <span>Pas encore membre de l&apos;équipe de rédaction ? </span>
          <a
            href="mailto:contact@rdv-app.org"
            className="font-bold text-[#008052] underline hover:text-[#0D4029]"
          >
            Demander un accès
          </a>
        </div>
      </div>
    </div>
  )
}
