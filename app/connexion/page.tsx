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
  ChevronLeft,
  Sparkles,
  Shield,
  KeyRound,
  Check,
  Globe,
  Loader2,
} from 'lucide-react'

export default function ConnexionPage() {
  const router = useRouter()
  const [role, setRole] = useState<'editor' | 'ligue'>('editor')
  const [email, setEmail] = useState('redacteur@rdv-app.org')
  const [password, setPassword] = useState('••••••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [notification, setNotification] = useState<string | null>(null)

  // Champs spécifiques Ligue Pays (code PIN)
  const [selectedCountry, setSelectedCountry] = useState('ci')
  const [pinCode, setPinCode] = useState('')

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      router.push('/dashboard')
    }, 550)
  }

  function handleLigueSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      router.push('/ligue')
    }, 550)
  }

  function handleQuickDemo() {
    setEmail('redacteur@rdv-app.org')
    setPassword('rdv2026-secret')
    setNotification('Identifiants de démonstration appliqués')
    setTimeout(() => setNotification(null), 3000)
  }

  return (
    <div className="landing min-h-dvh flex flex-col justify-between bg-[#FBFBFD] text-[var(--ink)] selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* Barre supérieure minimaliste façon Apple */}
      <header className="glass-nav sticky top-0 z-50">
        <div className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-5">
          <Link
            href="/"
            className="group flex items-center gap-2 text-[13px] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            aria-label="Retour à l'accueil"
          >
            <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Accueil RDV</span>
          </Link>

          <Link href="/" className="flex items-center gap-2" aria-label="RDV The App">
            <span className="grid size-7 place-items-center rounded-[9px] bg-[var(--ink)] text-[13px] font-bold text-white shadow-xs">
              R
            </span>
            <span className="text-[15px] font-semibold tracking-tight">RDV The App</span>
          </Link>

          <a
            href="mailto:support@rdv-app.org"
            className="text-[13px] text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
          >
            Aide &amp; Support
          </a>
        </div>
      </header>

      {/* Contenu principal centré avec halo discret */}
      <main className="relative flex flex-1 items-center justify-center px-5 py-12 sm:py-16">
        {/* Halo d'ambiance Apple, diffus et doux */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -z-0 size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(60,118,241,0.08),rgba(16,207,201,0.04),transparent)] blur-2xl"
        />

        <div className="relative z-10 w-full max-w-[440px]">
          {/* Notification toast discret */}
          {notification && (
            <div className="mb-4 flex items-center justify-center gap-2 rounded-full border border-[#C5D6FB] bg-white/90 px-4 py-2 text-[12px] font-medium text-[#3C76F1] shadow-soft backdrop-blur-md animate-fade-in">
              <Check className="size-3.5" />
              <span>{notification}</span>
            </div>
          )}

          {/* Carte principale d'authentification */}
          <div className="rounded-[32px] border border-[var(--hairline)] bg-white/95 p-7 sm:p-9 shadow-[0_20px_50px_-20px_rgba(11,22,48,0.08)] backdrop-blur-xl">
            {/* En-tête de la carte */}
            <div className="text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-gradient-to-b from-[#3C76F1] to-[#255ED4] text-white shadow-[0_8px_20px_-4px_rgba(60,118,241,0.4)]">
                <Shield className="size-6" strokeWidth={2.2} />
              </div>

              <h1 className="headline mt-4 text-[26px] sm:text-[30px] tracking-tight">
                Espace sécurisé
              </h1>
              <p className="mt-1 text-[14px] text-[var(--ink-2)]">
                Ligue pour la Lecture de la Bible
              </p>
            </div>

            {/* Segmented Control façon iOS / macOS */}
            <div className="mt-7 grid grid-cols-2 rounded-2xl bg-[#F0F2F6] p-1 text-[13px] font-semibold">
              <button
                type="button"
                onClick={() => setRole('editor')}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 transition-all ${
                  role === 'editor'
                    ? 'bg-white text-[var(--ink)] shadow-xs'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                <span>Rédacteur</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('ligue')}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 transition-all ${
                  role === 'ligue'
                    ? 'bg-white text-[var(--ink)] shadow-xs'
                    : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                <Globe className="size-3.5 text-[#10CFC9]" />
                <span>Ligue Pays</span>
              </button>
            </div>

            {/* FORMULAIRE 1 : RÉDACTEUR & ADMINISTRATEUR */}
            {role === 'editor' ? (
              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-3)]"
                  >
                    Adresse e-mail
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-3)]" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@rdv-app.org"
                      className="h-12 w-full rounded-2xl border border-[var(--hairline)] bg-[#FBFBFD] pl-10 pr-4 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none transition-all focus:border-[#3C76F1] focus:bg-white focus:ring-4 focus:ring-[#3C76F1]/10"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-3)]"
                    >
                      Mot de passe
                    </label>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        alert('Un email de réinitialisation sécurisé sera envoyé à votre administrateur LLB.')
                      }}
                      className="text-[12px] font-medium text-[#3C76F1] hover:underline"
                    >
                      Oublié ?
                    </a>
                  </div>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-3)]" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="h-12 w-full rounded-2xl border border-[var(--hairline)] bg-[#FBFBFD] pl-10 pr-11 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none transition-all focus:border-[#3C76F1] focus:bg-white focus:ring-4 focus:ring-[#3C76F1]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex cursor-pointer items-center gap-2 select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="size-4 rounded-md border-[var(--hairline)] text-[#3C76F1] accent-[#3C76F1] focus:ring-0"
                    />
                    <span className="text-[13px] text-[var(--ink-2)]">Garder ma session active</span>
                  </label>

                  <button
                    type="button"
                    onClick={handleQuickDemo}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--ink-3)] hover:text-[#3C76F1]"
                    title="Remplir avec les identifiants de test"
                  >
                    <Sparkles className="size-3" />
                    <span>Démo</span>
                  </button>
                </div>

                {/* Bouton Principal de Soumission */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#3C76F1] text-[15px] font-semibold text-white shadow-[0_6px_20px_-6px_rgba(60,118,241,0.5)] transition-all hover:bg-[#2F66DB] active:scale-[0.98] disabled:opacity-75"
                >
                  {isLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="size-4 animate-spin" />
                      <span>Connexion en cours…</span>
                    </span>
                  ) : (
                    <>
                      <span>Accéder à l’espace</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                {/* Séparateur */}
                <div className="relative my-6 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[var(--hairline)]" />
                  </div>
                  <span className="relative bg-white px-3 text-[12px] text-[var(--ink-3)]">
                    options de connexion
                  </span>
                </div>

                {/* Connexions Rapides / SSO */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLoading(true)
                      setTimeout(() => router.push('/dashboard'), 450)
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[var(--hairline)] bg-[#FBFBFD] px-3 text-[13px] font-medium text-[var(--ink-2)] transition-all hover:border-[var(--ink)]/20 hover:bg-white hover:text-[var(--ink)] active:scale-[0.98]"
                  >
                    <span className="font-bold text-[#4285F4]">G</span>
                    <span>Workspace</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsLoading(true)
                      setTimeout(() => router.push('/dashboard'), 450)
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[var(--hairline)] bg-[#FBFBFD] px-3 text-[13px] font-medium text-[var(--ink-2)] transition-all hover:border-[var(--ink)]/20 hover:bg-white hover:text-[var(--ink)] active:scale-[0.98]"
                  >
                    <KeyRound className="size-3.5 text-[#3C76F1]" />
                    <span>Lien magique</span>
                  </button>
                </div>
              </form>
            ) : (
              /* FORMULAIRE 2 : LIGUE NATIONALE (PAYS + CODE PIN) */
              <form onSubmit={handleLigueSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="country-select"
                    className="block text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-3)]"
                  >
                    Pays de la Ligue
                  </label>
                  <div className="relative mt-1.5">
                    <Globe className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-3)]" />
                    <select
                      id="country-select"
                      value={selectedCountry}
                      onChange={(e) => setSelectedCountry(e.target.value)}
                      className="h-12 w-full appearance-none rounded-2xl border border-[var(--hairline)] bg-[#FBFBFD] pl-10 pr-10 text-[14px] text-[var(--ink)] outline-none transition-all focus:border-[#3C76F1] focus:bg-white focus:ring-4 focus:ring-[#3C76F1]/10"
                    >
                      <option value="ci">🇨🇮 Côte d’Ivoire (LLB-CI)</option>
                      <option value="bj">🇧🇯 Bénin (LLB-Bénin)</option>
                      <option value="cd">🇨🇩 RDC (LLB-Congo)</option>
                      <option value="tg">🇹🇬 Togo (LLB-Togo)</option>
                      <option value="cm">🇨🇲 Cameroun (LLB-Cameroun)</option>
                      <option value="sn">🇸🇳 Sénégal (LLB-Sénégal)</option>
                      <option value="bf">🇧🇫 Burkina Faso (LLB-BF)</option>
                      <option value="ga">🇬🇦 Gabon (LLB-Gabon)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pin"
                    className="block text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-3)]"
                  >
                    Code d’accès national (PIN)
                  </label>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ink-3)]" />
                    <input
                      id="pin"
                      type="password"
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="••••"
                      className="h-12 w-full tracking-[0.4em] rounded-2xl border border-[var(--hairline)] bg-[#FBFBFD] pl-10 pr-4 text-[16px] text-center font-bold text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none transition-all focus:border-[#10CFC9] focus:bg-white focus:ring-4 focus:ring-[#10CFC9]/10"
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[var(--ink-3)]">
                    Code à 4 chiffres fourni par la coordination régionale LLB.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#082253] text-[15px] font-semibold text-white shadow-soft transition-all hover:bg-[#122F6A] active:scale-[0.98] disabled:opacity-75"
                >
                  {isLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="size-4 animate-spin" />
                      <span>Ouverture du portail…</span>
                    </span>
                  ) : (
                    <>
                      <span>Accéder au Portail National</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                <div className="mt-4 rounded-2xl border border-[#CFF5F4] bg-[#E7FAFA]/60 p-3.5 text-center">
                  <p className="text-[12px] font-semibold text-[#0B918D]">
                    Espace délégués LLB
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#4A5672]">
                    Permet de consulter et d&apos;accompagner les requêtes de prière des jeunes de votre pays.
                  </p>
                </div>
              </form>
            )}

            {/* Pied de la carte */}
            <div className="mt-7 border-t border-[var(--hairline)] pt-5 text-center text-[12px] text-[var(--ink-3)]">
              <span>Nouveau rédacteur ? </span>
              <a
                href="mailto:contact@rdv-app.org"
                className="font-semibold text-[#3C76F1] underline-offset-2 hover:underline"
              >
                Demander une invitation LLB
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer minimaliste discret */}
      <footer className="border-t border-[var(--hairline)] py-5 text-center text-[12px] text-[var(--ink-3)]">
        <div className="mx-auto flex max-w-[1080px] flex-col items-center justify-between gap-2 px-5 sm:flex-row">
          <p>© {new Date().getFullYear()} Ligue pour la Lecture de la Bible · RDV The App</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[var(--ink)]">Confidentialité</a>
            <a href="#" className="hover:text-[var(--ink)]">Sécurité</a>
            <a href="#" className="hover:text-[var(--ink)]">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
