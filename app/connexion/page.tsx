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
    <div className="min-h-dvh flex items-center justify-center bg-[#F4FAF6] p-4 sm:p-6 lg:p-10 selection:bg-[#D0FF71] selection:text-[#004D43] relative overflow-hidden">
      {/* Subtle background ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50"
      >
        <div className="h-[36rem] w-[36rem] rounded-full bg-gradient-to-tr from-[#EBFFF5] via-[#27EAA6]/20 to-[#D0FF71]/25" />
      </div>

      {/* Main Split Floating Card Container (BrightNest / Chiron Style) */}
      <div className="w-full max-w-5xl overflow-hidden rounded-[32px] border border-[#d2ebe0] bg-white shadow-[0_25px_70px_rgba(24,49,50,0.08)] grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        {/* LEFT COLUMN: Artistic Atmospheric Brand Panel */}
        <div className="lg:col-span-5 relative m-2.5 sm:m-3.5 rounded-[26px] bg-[#183132] p-8 sm:p-10 flex flex-col justify-between overflow-hidden text-white isolate">
          {/* Luminous Mesh Gradient Orbs (Chiron Palette: Forest, Neon, Radiant) */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#004D43] via-[#183132] to-[#0c1f20]" />
          <div className="absolute -top-12 -right-12 size-64 rounded-full bg-[#27EAA6]/30 blur-3xl pointer-events-none animate-pulse" />
          <div className="absolute bottom-1/4 -left-12 size-64 rounded-full bg-[#D0FF71]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 right-0 size-72 rounded-full bg-[#8F93FF]/20 blur-3xl pointer-events-none" />

          {/* Top Brand & Back to Home */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2.5 group">
                <span className="grid size-9 place-items-center rounded-xl bg-[#D0FF71] text-xs font-black text-[#183132] shadow-xs transition-transform duration-200 group-hover:scale-105">
                  R
                </span>
                <span className="text-sm font-extrabold tracking-tight text-white">
                  RDV The App
                </span>
              </Link>

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#EBFFF5] backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
              >
                <ArrowLeft className="size-3" />
                <span>Accueil</span>
              </Link>
            </div>
          </div>

          {/* Bottom Editorial Statement & Quote */}
          <div className="mt-12 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D0FF71] backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-[#27EAA6]" />
              <span>Plateforme Éditoriale</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              Donnez vie à la méditation quotidienne pour{' '}
              <span className="text-[#D0FF71]">14 pays d&apos;Afrique.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#EBFFF5]/75 leading-relaxed font-normal">
              Un espace sécurisé et collaboratif pour composer les 4 étapes, programmer le calendrier
              annuel et synchroniser la Parole avec des milliers de jeunes.
            </p>

            {/* Quick Stats Pill */}
            <div className="pt-2 flex items-center gap-4 text-xs text-[#EBFFF5]/80 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-[#27EAA6]" />
                365 jours continus
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-[#D0FF71]" />
                Accès LLB officiel
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Clean Modern Authentication Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
          <div className="max-w-md w-full mx-auto">
            {/* Geometric Chiron Star Icon Header */}
            <div className="mb-6 flex items-center gap-2">
              <span className="text-[#27EAA6] font-black text-2xl leading-none select-none">
                ✦
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#004D43] bg-[#EBFFF5] px-2.5 py-0.5 rounded-md">
                Espace Rédacteurs
              </span>
            </div>

            {/* Form Title & Subtitle */}
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#183132]">
                Connexion
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#4e6b66] leading-relaxed">
                Accédez à vos méditations en cours, au calendrier éditorial et aux outils de diffusion.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-xs font-bold text-[#183132]"
                >
                  Votre adresse e-mail
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]/60" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="redacteur@rdv-app.org"
                    className="h-12 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/70 pl-10 pr-4 text-xs sm:text-sm text-[#183132] outline-none transition-all placeholder:text-[#4e6b66]/40 focus:border-[#004D43] focus:bg-white focus:ring-2 focus:ring-[#004D43]/15"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-xs font-bold text-[#183132]"
                >
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]/60" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="h-12 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/70 pl-10 pr-11 text-xs sm:text-sm text-[#183132] outline-none transition-all placeholder:text-[#4e6b66]/40 focus:border-[#004D43] focus:bg-white focus:ring-2 focus:ring-[#004D43]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4e6b66]/70 hover:text-[#183132]"
                    aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="size-4 rounded border-[#d2ebe0] text-[#004D43] focus:ring-[#004D43]/30 accent-[#004D43]"
                  />
                  <span className="text-xs font-medium text-[#4e6b66]">
                    Se souvenir de moi
                  </span>
                </label>

                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    alert('Veuillez contacter le responsable de l&apos;équipe LLB pour réinitialiser votre accès.')
                  }}
                  className="text-xs font-bold text-[#004D43] hover:underline"
                >
                  Mot de passe oublié ?
                </a>
              </div>

              {/* Primary Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#004D43] text-sm font-bold text-[#D0FF71] shadow-md shadow-[#004D43]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#183132] hover:shadow-lg hover:shadow-[#004D43]/30 active:translate-y-0 active:scale-[0.99] disabled:opacity-75"
                >
                  {isLoading ? (
                    <span className="inline-flex items-center gap-2 text-white">
                      <span className="size-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Connexion en cours…
                    </span>
                  ) : (
                    <>
                      <span>Se connecter</span>
                      <ArrowRight className="size-4 text-[#D0FF71] transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Divider "ou continuer avec" */}
            <div className="relative my-6 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#d2ebe0]" />
              </div>
              <span className="relative bg-white px-3 text-[11px] font-medium text-[#4e6b66]/80">
                ou continuer avec
              </span>
            </div>

            {/* Social / SSO Auth Buttons Row (Matching the 3 buttons in the screenshot) */}
            <div className="grid grid-cols-3 gap-3">
              {/* Google */}
              <button
                type="button"
                onClick={() => {
                  setIsLoading(true)
                  setTimeout(() => router.push('/dashboard'), 500)
                }}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#d2ebe0] bg-white text-xs font-bold text-[#183132] shadow-2xs transition-all hover:border-[#004D43]/30 hover:bg-[#F4FAF6] active:scale-95"
                title="Connexion Google Workspace"
              >
                <span className="font-extrabold text-sm">G</span>
              </button>

              {/* LLB ID / SSO */}
              <button
                type="button"
                onClick={() => {
                  setIsLoading(true)
                  setTimeout(() => router.push('/dashboard'), 500)
                }}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#d2ebe0] bg-white text-xs font-bold text-[#183132] shadow-2xs transition-all hover:border-[#004D43]/30 hover:bg-[#F4FAF6] active:scale-95"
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
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#d2ebe0] bg-white text-xs font-bold text-[#183132] shadow-2xs transition-all hover:border-[#004D43]/30 hover:bg-[#F4FAF6] active:scale-95"
                title="Lien magique par e-mail"
              >
                <Mail className="size-4 text-[#183132]" />
              </button>
            </div>
          </div>

          {/* Bottom Helper Line */}
          <div className="mt-8 text-center text-xs text-[#4e6b66]">
            <span>Pas encore membre de l&apos;équipe ? </span>
            <a
              href="mailto:contact@rdv-app.org"
              className="font-bold text-[#004D43] underline hover:text-[#183132]"
            >
              Demander un accès
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
