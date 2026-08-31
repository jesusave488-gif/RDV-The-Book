'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Sparkles,
  Layers,
  Calendar,
  Image as ImageIcon,
  BarChart3,
  CheckCircle2,
  BookOpen,
  Lock,
  ChevronRight,
  ShieldCheck,
  Check,
  Flame,
  Globe,
  SlidersHorizontal,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col font-sans selection:bg-rdv-orange selection:text-white bg-[#F7F9F5]">
      {/* ========================================================================= */}
      {/* SECTION 1 — HERO (DARK, SPECTACULAR)                                      */}
      {/* Deep forest green #07150A fading to near-black with warm sunrise glow   */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-[#07150A] text-white border-b border-white/10">
        {/* Warm Sunrise / Dawn ambient glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Warm Orange Sunrise glow bottom-right */}
          <div className="absolute -right-24 bottom-0 size-[680px] rounded-full bg-gradient-to-tl from-[#E8631A]/35 via-[#E8631A]/10 to-transparent blur-[120px]" />
          {/* Deep Forest Green ambient light top-left */}
          <div className="absolute -left-32 -top-24 size-[720px] rounded-full bg-gradient-to-br from-[#3F8A2E]/25 via-[#1A4212]/15 to-transparent blur-[140px]" />
          {/* Subtle grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />
        </div>

        {/* TOP NAVIGATION BAR (On Dark Background) */}
        <header className="relative z-30 border-b border-white/10 bg-[#07150A]/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            {/* Left: Logo & Brand */}
            <Link href="/" className="flex items-center gap-3 group">
              <span className="grid size-9.5 place-items-center rounded-xl bg-rdv-green text-sm font-black text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                R
              </span>
              <div className="leading-tight">
                <div className="flex items-center gap-2">
                  <p className="text-base font-extrabold tracking-tight text-white">RDV The App</p>
                  <span className="rounded-md border border-white/20 bg-white/10 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white/80">
                    Administration
                  </span>
                </div>
                <p className="text-[10.5px] text-white/60 font-medium">Ligue pour la Lecture de la Bible</p>
              </div>
            </Link>

            {/* Center: Nav links */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-white/70">
              <a href="#plateforme" className="hover:text-white transition-colors">
                La plateforme
              </a>
              <Link href="/dashboard" className="hover:text-white transition-colors">
                Méditations
              </Link>
              <Link href="/bibles" className="hover:text-white transition-colors">
                Bibles
              </Link>
              <a href="#plateforme" className="hover:text-white transition-colors">
                Aide & Guide
              </a>
            </nav>

            {/* Right: Orange prominent 'Se connecter' button */}
            <div className="flex items-center gap-3">
              <Link
                href="/connexion"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-rdv-orange px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#E8631A]/20 transition-all hover:bg-rdv-orange/90 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Se connecter</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </header>

        {/* HERO MAIN CONTENT */}
        <div className="relative z-20 mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8 lg:pt-24 lg:pb-32">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
            {/* LEFT SIDE — THE MESSAGE */}
            <div className="lg:col-span-6 space-y-6 text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-bold text-white/90 backdrop-blur-md shadow-2xs">
                <Sparkles className="size-3.5 text-rdv-orange" />
                <span>Plateforme Éditoriale Officielle</span>
              </div>

              {/* Big Headline Mixing Sans & Serif Italic */}
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[50px] leading-[1.14]">
                L&apos;espace qui donne vie à la{' '}
                <span className="font-serif italic font-normal text-amber-200">
                  méditation de chaque jour.
                </span>
              </h1>

              {/* Clear Paragraph */}
              <p className="text-sm sm:text-base text-white/75 leading-relaxed font-normal max-w-xl">
                Ici, l&apos;équipe prépare, met en forme et publie chaque jour la méditation qui accompagne des milliers de jeunes à travers l&apos;Afrique francophone. Composez les quatre étapes, programmez, publiez — tout en un seul endroit.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/connexion"
                  className="inline-flex h-12.5 items-center justify-center gap-3 rounded-full bg-rdv-orange px-7 text-sm font-bold text-white shadow-xl shadow-[#E8631A]/25 transition-all hover:bg-rdv-orange/90 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Se connecter</span>
                  <ArrowRight className="size-4" />
                </Link>

                <a
                  href="#plateforme"
                  className="inline-flex h-12.5 items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 text-sm font-bold text-white transition-all hover:bg-white/10 hover:border-white/40 backdrop-blur-sm"
                >
                  Découvrir la plateforme
                </a>
              </div>

              {/* Quick Trust Highlights */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 max-w-md">
                <div>
                  <p className="text-xl font-extrabold text-white">365 Jours</p>
                  <p className="text-[11px] text-white/55 font-medium">cycle annuel</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-rdv-green">4 Étapes</p>
                  <p className="text-[11px] text-white/55 font-medium">pédagogie de foi</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-rdv-orange">14 Pays</p>
                  <p className="text-[11px] text-white/55 font-medium">jeunesse africaine</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE — LARGE 3D FLOATING PLATFORM PREVIEW */}
            <div className="lg:col-span-6 relative flex items-center justify-center perspective-[1200px]">
              {/* Backlight Glow Behind Frame */}
              <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#3F8A2E]/30 via-[#E8631A]/25 to-transparent blur-2xl -z-10" />

              {/* 3D Tilted App Frame */}
              <div className="w-full max-w-[560px] rounded-2xl border border-white/20 bg-[#0E1F12]/90 backdrop-blur-2xl p-3 sm:p-4 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:rotate-0 rotate-1 sm:rotate-2 hover:scale-[1.01]">
                {/* Window Top Controls */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-rose-500/80" />
                    <span className="size-2.5 rounded-full bg-amber-500/80" />
                    <span className="size-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-0.5 text-[10px] font-bold text-white/80">
                    <Lock className="size-2.5 text-rdv-green" />
                    <span>rdv-the-app.admin · Éditeur 31 août</span>
                  </div>
                  <span className="rounded-full bg-rdv-green/30 px-2 py-0.5 text-[9.5px] font-bold text-emerald-400 border border-emerald-400/30">
                    Prêt pour l&apos;App
                  </span>
                </div>

                {/* Inside Platform: Miniature 4-column Editor Preview */}
                <div className="rounded-xl bg-[#09150B] p-3 border border-white/10 space-y-3 text-left">
                  {/* Top bar inside preview */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div>
                      <p className="text-xs font-bold text-white">Choix radical</p>
                      <p className="text-[10px] text-white/60">31 août 2026 · Jean 15.1-8</p>
                    </div>
                    <span className="rounded-md bg-rdv-orange px-2 py-0.5 text-[9.5px] font-black text-white">
                      Publié
                    </span>
                  </div>

                  {/* 4 Columns Row inside Preview */}
                  <div className="grid grid-cols-4 gap-2">
                    {/* Phase 1 */}
                    <div className="rounded-lg border border-[#D1477A]/40 bg-[#D1477A]/10 p-2 space-y-1.5">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-rose-300">
                        <span>01</span>
                        <span className="truncate">Pause</span>
                      </div>
                      <p className="text-[8.5px] text-white/70 line-clamp-2">
                        Temps de silence guidé 1 min...
                      </p>
                    </div>

                    {/* Phase 2 */}
                    <div className="rounded-lg border border-[#3F8A2E]/50 bg-[#3F8A2E]/15 p-2 space-y-1.5">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-300">
                        <span>02</span>
                        <span className="truncate">Bible</span>
                      </div>
                      <p className="text-[8.5px] text-white/70 line-clamp-2 font-serif italic">
                        « Moi, je suis le vrai cep... »
                      </p>
                    </div>

                    {/* Phase 3 */}
                    <div className="rounded-lg border border-[#2F74C0]/50 bg-[#2F74C0]/15 p-2 space-y-1.5">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-sky-300">
                        <span>03</span>
                        <span className="truncate">Médite</span>
                      </div>
                      <p className="text-[8.5px] text-amber-300 line-clamp-2">
                        📖 Guide papier p. 248
                      </p>
                    </div>

                    {/* Phase 4 */}
                    <div className="rounded-lg border border-[#E8631A]/50 bg-[#E8631A]/15 p-2 space-y-1.5">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-amber-300">
                        <span>04</span>
                        <span className="truncate">Vis-le</span>
                      </div>
                      <p className="text-[8.5px] text-white/70 line-clamp-2">
                        Défi concret · Rappel 14h
                      </p>
                    </div>
                  </div>

                  {/* Bottom bar inside preview */}
                  <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[9.5px] text-white/60">
                    <span>Distribution synchronisée dans 14 pays</span>
                    <span className="text-emerald-400 font-bold">14 850 jeunes actifs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2 — CE QUE PERMET LA PLATEFORME (LIGHT, CLEAN)                   */}
      {/* Seamless transition to soft white #F7F9F5 base                            */}
      {/* ========================================================================= */}
      <section id="plateforme" className="relative py-20 sm:py-28 bg-[#F7F9F5] text-[#1F2A1B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
            {/* LEFT SIDE — FEATURE GROUPS */}
            <div className="lg:col-span-6 space-y-8 text-left">
              {/* Header */}
              <div className="space-y-2">
                <p className="font-serif italic text-base font-semibold text-rdv-green">
                  La plateforme —
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1F2A1B] leading-tight">
                  Tout ce qu&apos;il faut pour préparer le rendez-vous quotidien
                </h2>
              </div>

              {/* 4 Feature Groups */}
              <div className="space-y-5">
                {/* Feature 1 */}
                <div className="flex items-start gap-4 rounded-2xl border border-[#E3EBDD] bg-white p-4.5 shadow-2xs hover:border-rdv-green/50 transition-colors">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-rdv-green-soft text-rdv-green">
                    <Layers className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#1F2A1B]">Composer les 4 étapes</h3>
                    <p className="mt-1 text-xs text-[#6B7A63] leading-relaxed">
                      Fais une pause, Lis la Bible, Médite, Vis-le : montez la méditation du jour bloc par bloc.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4 rounded-2xl border border-[#E3EBDD] bg-white p-4.5 shadow-2xs hover:border-rdv-green/50 transition-colors">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#2F74C0]">
                    <Calendar className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#1F2A1B]">Programmer et publier</h3>
                    <p className="mt-1 text-xs text-[#6B7A63] leading-relaxed">
                      Préparez vos méditations à l&apos;avance et publiez-les en un clic.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-4 rounded-2xl border border-[#E3EBDD] bg-white p-4.5 shadow-2xs hover:border-rdv-green/50 transition-colors">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-purple-50 text-purple-700">
                    <ImageIcon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#1F2A1B]">Gérer les médias</h3>
                    <p className="mt-1 text-xs text-[#6B7A63] leading-relaxed">
                      Images, audio et vidéos, organisés et réutilisables.
                    </p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="flex items-start gap-4 rounded-2xl border border-[#E3EBDD] bg-white p-4.5 shadow-2xs hover:border-rdv-green/50 transition-colors">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-rdv-orange-soft text-rdv-orange">
                    <BarChart3 className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#1F2A1B]">Suivre l&apos;impact</h3>
                    <p className="mt-1 text-xs text-[#6B7A63] leading-relaxed">
                      Mesurez combien de jeunes méditent, et où, à travers 14 pays.
                    </p>
                  </div>
                </div>
              </div>

              {/* Primary Green CTA Button */}
              <div className="pt-2">
                <Link
                  href="/connexion"
                  className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-rdv-green px-8 text-sm font-bold text-white shadow-md shadow-[#3F8A2E]/20 transition-all hover:bg-rdv-green/90 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Se connecter</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE — CLEAN, BRIGHT PREVIEW OF DASHBOARD */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[540px] rounded-3xl border border-[#E3EBDD] bg-white p-5 shadow-xl space-y-4 text-left">
                {/* Header in light preview */}
                <div className="flex items-center justify-between border-b border-[#E3EBDD] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="grid size-7 place-items-center rounded-lg bg-rdv-green text-xs font-black text-white">
                      R
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#1F2A1B]">Collection 2026 / 2027</p>
                      <p className="text-[10px] text-[#6B7A63]">365 méditations programmées</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                    86% Prêt (315/365)
                  </span>
                </div>

                {/* Progress bar inside preview */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10.5px] font-bold text-[#6B7A63]">
                    <span>Août 2026</span>
                    <span className="text-rdv-green">31 / 31 complété</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-rdv-green rounded-full w-full" />
                  </div>
                </div>

                {/* Cards Grid Preview */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl border border-[#E3EBDD] bg-[#F7F9F5] p-3 space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-rdv-green">31 août</span>
                      <span className="text-emerald-700 bg-emerald-100 px-1.5 rounded">Publié</span>
                    </div>
                    <p className="text-xs font-extrabold text-[#1F2A1B] line-clamp-1">Choix radical</p>
                    <p className="text-[10px] text-[#6B7A63] line-clamp-2">
                      Quel est le choix le plus radical que tu aies fait ?
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E3EBDD] bg-[#F7F9F5] p-3 space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-rdv-green">30 août</span>
                      <span className="text-emerald-700 bg-emerald-100 px-1.5 rounded">Publié</span>
                    </div>
                    <p className="text-xs font-extrabold text-[#1F2A1B] line-clamp-1">Invitation</p>
                    <p className="text-[10px] text-[#6B7A63] line-clamp-2">
                      Venez à moi, vous tous qui êtes fatigués...
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E3EBDD] bg-[#F7F9F5] p-3 space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-rdv-green">29 août</span>
                      <span className="text-emerald-700 bg-emerald-100 px-1.5 rounded">Publié</span>
                    </div>
                    <p className="text-xs font-extrabold text-[#1F2A1B] line-clamp-1">Les autres d’abord</p>
                    <p className="text-[10px] text-[#6B7A63] line-clamp-2">
                      Considérez les autres comme supérieurs...
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E3EBDD] bg-[#F7F9F5] p-3 space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-rdv-orange">28 août</span>
                      <span className="text-orange-700 bg-orange-100 px-1.5 rounded">Brouillon</span>
                    </div>
                    <p className="text-xs font-extrabold text-[#1F2A1B] line-clamp-1">Le poids du pardon</p>
                    <p className="text-[10px] text-[#6B7A63] line-clamp-2">
                      Pardonner, est-ce oublier ?
                    </p>
                  </div>
                </div>

                {/* Footer in light preview */}
                <div className="flex items-center justify-between pt-2 border-t border-[#E3EBDD] text-[11px] text-[#6B7A63]">
                  <span className="flex items-center gap-1 font-semibold">
                    <Globe className="size-3.5 text-rdv-green" />
                    14 Ligues connectées
                  </span>
                  <span className="font-bold text-rdv-orange">Cycle 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FOOTER (MINIMAL, ON LIGHT)                                                */}
      {/* ========================================================================= */}
      <footer className="mt-auto border-t border-[#E3EBDD] bg-white py-8 text-[#6B7A63]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-6 place-items-center rounded-md bg-rdv-green text-xs font-black text-white">
              R
            </span>
            <p className="text-xs">
              <span className="font-bold text-[#1F2A1B]">RDV The App</span> — une production de la Ligue pour la Lecture de la Bible · 2026
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <Link href="/connexion" className="hover:text-[#1F2A1B] transition-colors font-medium">
              Espace Administrateur
            </Link>
            <Link href="/bibles" className="hover:text-[#1F2A1B] transition-colors font-medium">
              Bibles
            </Link>
            <span className="text-border">•</span>
            <span className="text-[11px]">Tous droits réservés</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
