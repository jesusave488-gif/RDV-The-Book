'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  BookOpen,
  Calendar,
  Send,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Globe2,
  Heart,
  BookmarkCheck,
  Compass,
  Menu,
  X,
} from 'lucide-react'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-dvh flex flex-col bg-[#F4FAF6] text-[#183132] selection:bg-[#D0FF71] selection:text-[#004D43] overflow-x-hidden">
      {/* TOP NAVIGATION BAR - Chiron / Aeonik Modern Minimalist & Fully Responsive */}
      <header className="sticky top-0 z-50 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <span className="grid size-8 sm:size-9 place-items-center rounded-xl bg-[#008052] text-xs sm:text-sm font-black text-[#ECF9EE] shadow-xs transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <p className="text-sm sm:text-base font-bold tracking-tight text-[#0D4029]">RDV The App</p>
                <span className="size-1.5 rounded-full bg-[#1EC677]" />
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#4e6b66] font-medium hidden xs:block">
                Ligue pour la Lecture de la Bible
              </p>
            </div>
          </Link>

          {/* Center Navigation Links (desktop) */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-semibold text-[#0D4029]/80">
            <a href="#pedagogie" className="transition-colors hover:text-[#008052]">
              Pédagogie 4 Étapes
            </a>
            <a href="#fonctionnalites" className="transition-colors hover:text-[#008052]">
              Fonctionnalités
            </a>
            <a href="#pays" className="transition-colors hover:text-[#008052]">
              14 Pays d&apos;Afrique
            </a>
            <Link
              href="/ligue"
              className="inline-flex items-center gap-1 rounded-full bg-[#CCF2D2]/60 px-3 py-1 text-xs font-bold text-[#008052] hover:bg-[#CCF2D2] transition-colors"
            >
              <span>Portail Ligues 🌍</span>
            </Link>
          </nav>

          {/* Right Action: Desktop Se Connecter + Mobile Hamburger Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/connexion"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#008052] px-4 sm:px-5 py-2 text-xs font-bold text-[#ECF9EE] shadow-xs transition-all hover:bg-[#0D4029] active:scale-[0.98]"
            >
              <span>Se connecter</span>
              <ArrowRight className="size-3.5 text-[#1EC677]" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="grid size-9 place-items-center rounded-xl border border-[#CCF2D2] bg-white text-[#0D4029] md:hidden shadow-2xs hover:bg-[#ECF9EE] transition-colors"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5 text-[#008052]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#CCF2D2] bg-white/95 px-4 py-5 backdrop-blur-lg shadow-lg animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-[#0D4029]">
              <a
                href="#pedagogie"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#ECF9EE] hover:text-[#008052]"
              >
                Pédagogie 4 Étapes
              </a>
              <a
                href="#fonctionnalites"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#ECF9EE] hover:text-[#008052]"
              >
                Fonctionnalités
              </a>
              <a
                href="#pays"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#ECF9EE] hover:text-[#008052]"
              >
                14 Pays d&apos;Afrique
              </a>
              <Link
                href="/ligue"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors bg-[#ECF9EE] text-[#008052] font-bold flex items-center justify-between"
              >
                <span>Portail Ligues Pays 🌍</span>
                <span className="text-[10px] bg-[#008052] text-white px-2 py-0.5 rounded-full">14 pays</span>
              </Link>
              <div className="pt-2 border-t border-[#CCF2D2]">
                <Link
                  href="/connexion"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#008052] py-3 text-sm font-bold text-[#ECF9EE] shadow-sm"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#1EC677]" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION WITH CHIME GROTESQUE STYLE & FULL RESPONSIVENESS */}
      <section className="relative isolate overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-18 lg:pt-14 lg:pb-22 border-b border-[#CCF2D2] bg-[#ECF9EE]">
        {/* Soft Pastoral Background Texture on Right & Organic Ambient Atmosphere */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          {/* Landscape image restricted to the right side behind phone with soft fade */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-3/5 xl:w-7/12 overflow-hidden opacity-50 sm:opacity-80">
            <Image
              src="/hero-warm-dawn.jpg"
              alt="Aurore africaine lumineuse et chaleureuse sur la savane au lever du soleil"
              fill
              priority
              className="object-cover object-center scale-105 filter blur-[0.5px]"
            />
            {/* Smooth left-to-right fade overlay so the left side seamlessly transitions to #ECF9EE */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, #ECF9EE 0%, rgba(236, 249, 238, 0.95) 22%, rgba(236, 249, 238, 0.35) 65%, rgba(236, 249, 238, 0.55) 100%)',
              }}
            />
            {/* Top & bottom soft edge feathering into #ECF9EE with warm morning glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#ECF9EE] via-transparent to-[#ECF9EE]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1EC677]/10 via-transparent to-[#CCF2D2]/20 mix-blend-overlay" />
          </div>

          {/* Left side guaranteed pure soft mint-white base overlay for optimal text contrast */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-[#ECF9EE]/90 lg:bg-transparent pointer-events-none" />

          {/* Organic floating Chime color shapes */}
          <div className="absolute top-1/4 right-1/12 w-72 sm:w-96 h-72 sm:h-96 bg-[#1EC677]/20 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-[26rem] h-64 sm:h-[26rem] bg-[#CCF2D2]/40 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
              {/* Top Kicker */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CCF2D2] bg-white px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#008052] shadow-2xs">
                <span className="size-2 rounded-full bg-[#1EC677] animate-pulse" />
                <span>La plateforme du RDV The App</span>
              </div>

              {/* Massive Headline (Aeonik Grotesque Impact) */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[58px] xl:text-[68px] font-black tracking-[-0.035em] text-[#0D4029] leading-[1.08] sm:leading-[1.04]">
                Donnez vie à la méditation{' '}
                <span className="inline-block bg-[#CCF2D2] text-[#008052] px-2.5 sm:px-3.5 py-0.5 rounded-xl sm:rounded-2xl shadow-2xs mt-1 sm:mt-0">
                  de chaque jour
                </span>
              </h1>

              {/* Confident Short Paragraph */}
              <p className="text-sm sm:text-base lg:text-lg text-[#324f4b] leading-relaxed max-w-xl font-normal">
                Ici, l&apos;équipe compose, programme et publie la méditation quotidienne qui
                accompagne des milliers de jeunes à travers l&apos;Afrique francophone.
              </p>

              {/* Call to actions - Full width on small screens */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/connexion"
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#008052] px-6 sm:px-8 text-sm sm:text-base font-bold text-[#ECF9EE] shadow-md shadow-[#008052]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D4029] hover:shadow-lg hover:shadow-[#008052]/30 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#1EC677] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#fonctionnalites"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#CCF2D2] bg-white/90 px-6 sm:px-7 text-sm sm:text-base font-bold text-[#0D4029] shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#008052]/30 hover:bg-[#ECF9EE] hover:text-[#008052] active:translate-y-0 text-center"
                >
                  Explorer les méditations
                </a>
              </div>

              {/* Neatly Aligned & Consistent Stats Strip (Responsive Grid) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8 border-t border-[#CCF2D2] pt-5 sm:pt-7 max-w-xl">
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1 sm:gap-1.5">
                    <span className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0D4029]">
                      14
                    </span>
                    <span className="text-xs sm:text-base font-bold text-[#008052]">
                      Pays
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#4e6b66] font-medium mt-0.5 leading-tight">
                    Afrique francophone
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1 sm:gap-1.5">
                    <span className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0D4029]">
                      365
                    </span>
                    <span className="text-xs sm:text-base font-bold text-[#1EC677]">
                      Jours
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#4e6b66] font-medium mt-0.5 leading-tight">
                    Parcours continu
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1 sm:gap-1.5">
                    <span className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0D4029]">
                      4
                    </span>
                    <span className="text-xs sm:text-base font-bold text-[#00464F]">
                      Étapes
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#4e6b66] font-medium mt-0.5 leading-tight">
                    Pédagogie de foi
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Floating 3D Phone Mockup Area (Responsive resizing) */}
            <div className="lg:col-span-5 relative flex items-center justify-center pt-4 sm:pt-6 lg:pt-0">
              {/* Ambient radial glow */}
              <div className="absolute -inset-4 sm:-inset-10 rounded-full bg-gradient-to-tr from-[#008052]/20 via-[#1EC677]/20 to-[#CCF2D2]/30 blur-3xl -z-10 animate-glow-pulse pointer-events-none" />

              {/* Floating Phone Container */}
              <div className="relative w-full max-w-[270px] xs:max-w-[310px] sm:max-w-[360px] lg:max-w-[420px] xl:max-w-[450px] animate-float-slow flex items-center justify-center">
                {/* Floating UI Badge 1: Top-Left "Publié ✓" */}
                <div className="absolute top-6 -left-1 sm:top-10 sm:-left-4 z-20 animate-float-badge-1 inline-flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-white/95 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-[#008052] shadow-md border border-[#CCF2D2] backdrop-blur-md">
                  <span className="flex size-2 rounded-full bg-[#1EC677] animate-pulse" />
                  <span>Publié</span>
                  <span className="font-black text-xs sm:text-sm text-[#008052]">✓</span>
                </div>

                {/* Floating UI Badge 2: Bottom-Right "31 août" */}
                <div className="absolute bottom-10 -right-1 sm:bottom-16 sm:-right-4 z-20 animate-float-badge-2 inline-flex items-center gap-2 rounded-xl sm:rounded-2xl bg-white/95 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-[#0D4029] shadow-md border border-[#CCF2D2] backdrop-blur-md">
                  <span className="text-[#008052] font-black text-xs sm:text-sm">●</span>
                  <span className="font-extrabold">31 août</span>
                  <span className="text-[#4e6b66] font-medium text-[10px] sm:text-[11px] hidden xs:inline">· Méditation</span>
                </div>

                {/* Soft Drop Shadow under the tilted phone */}
                <div className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-8 sm:h-10 bg-black/25 blur-2xl rounded-full -z-10 pointer-events-none" />

                {/* Realistic 3D Tilted Phone Image */}
                <div className="relative w-full flex items-center justify-center">
                  <Image
                    src="/SVG_PHONE.png"
                    alt="RDV The App - Maquette 3D Smartphone"
                    width={520}
                    height={980}
                    priority
                    className="w-full h-auto max-h-[460px] sm:max-h-[540px] lg:max-h-[620px] object-contain drop-shadow-[0_20px_35px_rgba(0,128,82,0.2)] drop-shadow-[0_35px_60px_rgba(0,0,0,0.22)] select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: AFFIRMATION PLEIN ÉCRAN — « Chaque jour. Un rendez-vous. » */}
      <section className="relative isolate overflow-hidden bg-[#ECF9EE] py-14 sm:py-20 lg:py-28 border-b border-[#CCF2D2]">
        {/* Soft atmospheric ambient glow */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] sm:w-[42rem] h-[20rem] sm:h-[26rem] bg-gradient-to-tr from-[#ECF9EE] via-[#CCF2D2]/40 to-[#1EC677]/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          {/* Small Top Kicker */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#008052]/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#008052] backdrop-blur-xs mb-6 sm:mb-8 shadow-2xs">
            <Sparkles className="size-3.5 text-[#008052]" />
            <span>La conviction fondatrice</span>
          </div>

          {/* Giant Expressive Typography (Aeonik Style) */}
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-black tracking-[-0.04em] text-[#0D4029] leading-[1.08] sm:leading-[1.03]">
            Chaque jour.{' '}
            <span className="block sm:inline text-[#008052]">
              Un rendez-vous
            </span>{' '}
            <span className="inline-block bg-[#CCF2D2] text-[#008052] px-3 sm:px-4 py-0.5 rounded-xl sm:rounded-2xl shadow-xs mt-1 sm:mt-0">
              qui transforme.
            </span>
          </h2>

          {/* Deep Editorial Subtitle */}
          <p className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-[#324f4b] font-normal leading-relaxed max-w-3xl mx-auto text-balance px-2">
            Pas un rituel machinal ni un devoir aride, mais une respiration vivante et quotidienne où
            la Parole de Dieu rencontre les réalités concrètes des jeunes d&apos;Afrique francophone.
          </p>

          {/* Floating Pill Highlights Strip */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CCF2D2] bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#0D4029] shadow-2xs">
              <span className="size-2 rounded-full bg-[#008052]" />
              5 minutes qui changent la journée
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CCF2D2] bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#0D4029] shadow-2xs">
              <span className="size-2 rounded-full bg-[#1EC677]" />
              Ancré dans les défis des jeunes
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CCF2D2] bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#0D4029] shadow-2xs">
              <span className="size-2 rounded-full bg-[#00464F]" />
              100% biblique &amp; engageant
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: LA PÉDAGOGIE 4 ÉTAPES — VIVANTE & COLORÉE (Chime Palette) */}
      <section id="pedagogie" className="relative isolate overflow-hidden bg-white py-16 sm:py-22 lg:py-28 border-b border-[#CCF2D2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF9EE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#008052] mb-3 sm:mb-4 border border-[#CCF2D2]">
              <BookmarkCheck className="size-3.5 text-[#008052]" />
              <span>Pédagogie 4 Étapes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#0D4029]">
              Une méthode simple,{' '}
              <span className="text-[#008052]">
                profonde et engageante
              </span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#4e6b66] leading-relaxed">
              Depuis des décennies, la Ligue pour la Lecture de la Bible accompagne les nouvelles
              générations avec un parcours structuré en 4 temps, rythmé et accessible.
            </p>
          </div>

          {/* 4 Cards Grid - Chime Palette with Real Step Photos (1 col mobile, 2 col tablet, 4 col desktop) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {/* Étape 1: Fais une pause (Chime Aspiration #250A2D / #FDE8FF) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F7BDFE]/60 bg-[#FDE8FF]/40 p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#F7BDFE]/20">
              <div className="space-y-3.5">
                {/* Real Illustrative Photo */}
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-2xs">
                  <Image
                    src="/step-1-pause.jpg"
                    alt="Étape 1 : Moment de pause et calme intérieur"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                    Calme &amp; Recueillement
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#250A2D] text-sm font-black text-[#FDE8FF] shadow-xs transition-transform duration-200 group-hover:scale-110">
                    1
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#250A2D] shadow-2xs">
                    Fais une pause
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0D4029]">Silence &amp; Prière</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#250A2D]/80">
                    Faire le calme intérieur, éteindre les distractions et confier sa journée à Dieu
                    avant d&apos;ouvrir les Écritures.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#F7BDFE]/40">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#250A2D] shadow-2xs">
                  <Heart className="size-3 text-[#250A2D]" />
                  <span>« Respire. Dieu est là avec toi. »</span>
                </div>
              </div>
            </div>

            {/* Étape 2: Lis la Bible (Chime Green 700 #008052 & Green 50 #ECF9EE) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CCF2D2] bg-[#ECF9EE]/60 p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#008052]/10">
              <div className="space-y-3.5">
                {/* Real Illustrative Photo */}
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-2xs">
                  <Image
                    src="/step-2-bible.jpg"
                    alt="Étape 2 : Lecture attentive de la Bible ouverte"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                    Lecture des Écritures
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#008052] text-sm font-black text-[#ECF9EE] shadow-xs transition-transform duration-200 group-hover:scale-110">
                    2
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#008052] shadow-2xs">
                    Lis la Bible
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0D4029]">Texte des Écritures</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#008052]/90">
                    Intégration directe du passage dans la version adaptée (Segond 21, BDS, Français
                    Courant, NFC) avec questions d&apos;observation.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#CCF2D2]">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#008052] shadow-2xs">
                  <BookOpen className="size-3 text-[#008052]" />
                  <span>« Que dit ce texte sur Jésus ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 3: Médite (Chime Security #00464F / #E5FFF9) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#B0E9E5] bg-[#E5FFF9]/50 p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#00464F]/15">
              <div className="space-y-3.5">
                {/* Real Illustrative Photo */}
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-2xs">
                  <Image
                    src="/step-3-medite.jpg"
                    alt="Étape 3 : Écriture et réflexion dans un carnet personnel"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                    Réflexion &amp; Carnet
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#00464F] text-sm font-black text-[#E5FFF9] shadow-xs transition-transform duration-200 group-hover:scale-110">
                    3
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#00464F] shadow-2xs">
                    Médite
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0D4029]">Éclairage &amp; Sens</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#00464F]/90">
                    Le cœur de la rédaction : un commentaire vivant, percutant et ancré dans les
                    vrais défis des adolescents et jeunes adultes.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#B0E9E5]">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#00464F] shadow-2xs">
                  <Compass className="size-3 text-[#00464F]" />
                  <span>« Comment cela éclaire ma vie ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 4: Vis-le (Chime Freedom #BA4627 / #FDF8CB) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FFD600]/50 bg-[#FDF8CB]/50 p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#BA4627]/15">
              <div className="space-y-3.5">
                {/* Real Illustrative Photo */}
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-2xs">
                  <Image
                    src="/step-4-vis-le.jpg"
                    alt="Étape 4 : Vivre sa foi concrètement en communauté"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                    Foi Vécue &amp; Action
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#BA4627] text-sm font-black text-[#FDF8CB] shadow-xs transition-transform duration-200 group-hover:scale-110">
                    4
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#BA4627] shadow-2xs">
                    Vis-le
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0D4029]">Action concrète</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#BA4627]/90">
                    Un défi pratique, un sujet de prière ou une décision pour transformer la parole
                    entendue en obéissance vécue dans la journée.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#FFD600]/40">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#BA4627] shadow-2xs">
                  <Send className="size-3 text-[#BA4627]" />
                  <span>« Pose un geste d&apos;amour aujourd&apos;hui. »</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LES CHIFFRES EN GRAND — 14 PAYS / 365 JOURS TRAITÉS COMME DES ŒUVRES */}
      <section id="pays" className="relative isolate overflow-hidden bg-[#ECF9EE] py-16 sm:py-22 lg:py-28 border-b border-[#CCF2D2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#008052] mb-3 sm:mb-4 border border-[#CCF2D2]">
              <Globe2 className="size-3.5 text-[#008052]" />
              <span>Rayonnement &amp; Fidélité</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#0D4029]">
              Des chiffres traités{' '}
              <span className="text-[#008052]">comme des œuvres</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#4e6b66] leading-relaxed">
              Une présence vivante sur tout le continent et un engagement ininterrompu auprès de chaque jeune.
            </p>
          </div>

          {/* Two Monumental Masterpiece Cards */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Masterpiece Card 1: 14 Pays Panafricains */}
            <div className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CCF2D2] bg-white p-6 sm:p-8 lg:p-10 shadow-sm transition-all duration-300 hover:border-[#008052]/40 hover:shadow-md">
              {/* Subtle Chime Green Radial Glow */}
              <div className="absolute -top-16 -right-16 size-72 rounded-full bg-[#1EC677]/15 blur-3xl -z-10 pointer-events-none" />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-5xl xs:text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter bg-gradient-to-r from-[#0D4029] to-[#008052] bg-clip-text text-transparent">
                    14
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CCF2D2] bg-[#ECF9EE] px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs font-bold text-[#008052]">
                    <span className="size-2 rounded-full bg-[#1EC677] animate-pulse" />
                    Panafricain
                  </span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0D4029]">
                  Pays d&apos;Afrique francophone unis chaque matin
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#4e6b66] leading-relaxed">
                  Du Golfe de Guinée aux plateaux de l&apos;Océan Indien, des milliers de jeunes ouvrent la
                  même méditation synchronisée, rédigée par des équipiers locaux de la Ligue.
                </p>

                {/* Country Tags Cloud */}
                <div className="mt-6 flex flex-wrap gap-1.5 sm:gap-2 pt-2">
                  {[
                    'Bénin',
                    'Burkina Faso',
                    'Cameroun',
                    'Centrafrique',
                    'Congo',
                    'Côte d’Ivoire',
                    'Gabon',
                    'Guinée',
                    'Mali',
                    'Niger',
                    'RDC',
                    'Sénégal',
                    'Tchad',
                    'Togo',
                  ].map((country) => (
                    <span
                      key={country}
                      className="inline-flex items-center gap-1 rounded-full border border-[#CCF2D2] bg-[#ECF9EE] px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#0D4029]/80 transition-colors hover:border-[#008052]/40 hover:text-[#008052] hover:bg-white"
                    >
                      <span className="size-1.5 rounded-full bg-[#1EC677]" />
                      {country}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#CCF2D2] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4e6b66] font-medium">
                <span>Réseau LLB Afrique Francophone</span>
                <span className="font-bold text-[#008052]">Diffusion instantanée</span>
              </div>
            </div>

            {/* Masterpiece Card 2: 365 Jours de Fidélité Continue */}
            <div className="lg:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#0D4029] bg-[#0D4029] p-6 sm:p-8 lg:p-10 shadow-sm text-white transition-all duration-300 hover:shadow-xl">
              {/* Subtle Green 500 Radial Glow */}
              <div className="absolute -bottom-16 -right-16 size-72 rounded-full bg-[#1EC677]/15 blur-3xl -z-10 pointer-events-none" />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-5xl xs:text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-[#1EC677]">
                    365
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1EC677]/30 bg-white/10 px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs font-bold text-[#1EC677]">
                    <span className="size-2 rounded-full bg-[#1EC677] animate-pulse" />
                    Sans interruption
                  </span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white">
                  Jours de parcours spirituel par an
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#ECF9EE]/70 leading-relaxed">
                  52 semaines de méditations rythmées, programmées à l&apos;avance pour nourrir la foi dans la
                  durée sans aucun jour blanc.
                </p>

                {/* 3 Metric Pills */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <Calendar className="size-4 text-[#1EC677]" />
                      52 thématiques annuelles
                    </span>
                    <span className="font-bold text-[#1EC677]">100% couvert</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <Users className="size-4 text-[#CCF2D2]" />
                      Équipe collaborative
                    </span>
                    <span className="font-bold text-[#CCF2D2]">Multi-auteurs</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <Sparkles className="size-4 text-[#1EC677]" />
                      Synchronisation automatique
                    </span>
                    <span className="font-bold text-[#1EC677]">Temps réel</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#ECF9EE]/60 font-medium">
                <span>Calendrier interactif 365j</span>
                <span className="font-bold text-[#1EC677]">0 jour d&apos;interruption</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CE QUE PERMET LA PLATEFORME + APPEL GRANDIOSE À SE CONNECTER */}
      <section id="fonctionnalites" className="relative isolate overflow-hidden bg-white py-16 sm:py-22 lg:py-28 border-b border-[#CCF2D2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF9EE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#008052] mb-3 sm:mb-4 border border-[#CCF2D2]">
              <Sparkles className="size-3.5 text-[#008052]" />
              <span>Outils Éditoriaux</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#0D4029]">
              Ce que permet{' '}
              <span className="text-[#008052]">
                la plateforme RDV
              </span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#4e6b66] leading-relaxed">
              Un écosystème conçu sur mesure pour composer, relire, planifier et diffuser des
              méditations bibliques avec précision et simplicité.
            </p>
          </div>

          {/* Three Feature Bento Cards */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3 mb-12 sm:mb-20">
            {/* Card 1: Créer & Composer */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CCF2D2] bg-[#ECF9EE]/60 p-6 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#008052]/40 hover:shadow-md">
              <div>
                <div className="mb-5 sm:mb-6 grid size-12 sm:size-14 place-items-center rounded-2xl bg-white text-[#008052] shadow-2xs transition-transform group-hover:scale-105 border border-[#CCF2D2]">
                  <BookOpen className="size-6 sm:size-7" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0D4029]">Éditeur 4 Étapes dédié</h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4e6b66]">
                  Composez directement les 4 temps de la méditation avec intégration de passages
                  bibliques, suggestions thématiques et mise en forme soignée.
                </p>
              </div>
              <div className="mt-6 sm:mt-8 pt-4 border-t border-[#CCF2D2] flex items-center justify-between text-xs font-bold text-[#008052]">
                <span>Format standardisé LLB</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Card 2: Calendrier 365 & Relecture */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CCF2D2] bg-[#ECF9EE]/60 p-6 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#008052]/40 hover:shadow-md">
              <div>
                <div className="mb-5 sm:mb-6 grid size-12 sm:size-14 place-items-center rounded-2xl bg-white text-[#008052] shadow-2xs transition-transform group-hover:scale-105 border border-[#CCF2D2]">
                  <Calendar className="size-6 sm:size-7" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0D4029]">Calendrier &amp; Relecture</h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4e6b66]">
                  Visualisez en un clin d&apos;œil les méditations prêtes, en cours de rédaction ou à
                  relire, et planifiez les thématiques à l&apos;avance sur l&apos;année.
                </p>
              </div>
              <div className="mt-6 sm:mt-8 pt-4 border-t border-[#CCF2D2] flex items-center justify-between text-xs font-bold text-[#008052]">
                <span>Suivi de production 365j</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Card 3: Diffusion & Publication */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CCF2D2] bg-[#ECF9EE]/60 p-6 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#008052]/40 hover:shadow-md">
              <div>
                <div className="mb-5 sm:mb-6 grid size-12 sm:size-14 place-items-center rounded-2xl bg-white text-[#008052] shadow-2xs transition-transform group-hover:scale-105 border border-[#CCF2D2]">
                  <Send className="size-6 sm:size-7 text-[#008052]" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0D4029]">Publication Panafricaine</h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4e6b66]">
                  Validez la méditation et synchronisez-la instantanément sur les applications mobiles
                  des milliers de jeunes à travers les 14 pays d&apos;Afrique.
                </p>
              </div>
              <div className="mt-6 sm:mt-8 pt-4 border-t border-[#CCF2D2] flex items-center justify-between text-xs font-bold text-[#008052]">
                <span>Distribution mobile temps réel</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>
          </div>

          {/* Grandiose Final Call-to-Action Banner (Chime Green 900 #0D4029 & Chime Green 500 #1EC677) */}
          <div className="relative overflow-hidden rounded-3xl bg-[#0D4029] p-6 sm:p-10 lg:p-14 xl:p-16 text-white shadow-2xl">
            {/* Ambient Lighting Orbs */}
            <div className="absolute top-0 right-0 size-72 sm:size-96 rounded-full bg-[#008052]/60 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 size-72 sm:size-96 rounded-full bg-[#1EC677]/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1EC677] backdrop-blur-md">
                <span className="size-2 rounded-full bg-[#1EC677] animate-pulse" />
                <span>Espace Équipe de Rédaction</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
                Prêt à inspirer la jeunesse{' '}
                <span className="text-[#1EC677]">
                  chaque matin ?
                </span>
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-[#ECF9EE]/80 leading-relaxed max-w-2xl mx-auto">
                Connectez-vous à la plateforme pour rédiger, programmer et faire rayonner la
                méditation quotidienne auprès de milliers d&apos;adolescents et de jeunes adultes.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-3 sm:pt-4">
                <Link
                  href="/connexion"
                  className="group inline-flex h-12 sm:h-13 items-center justify-center gap-3 rounded-full bg-[#1EC677] px-6 sm:px-8 text-sm sm:text-base font-extrabold text-[#052316] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#CCF2D2] active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#052316] transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/bibles"
                  className="inline-flex h-12 sm:h-13 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 sm:px-7 text-sm sm:text-base font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0 text-center"
                >
                  Découvrir les Bibles
                </Link>
              </div>

              {/* Reassurance Footer */}
              <div className="pt-4 sm:pt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-[#ECF9EE]/70">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 sm:size-4 text-[#1EC677]" />
                  Accès réservé LLB
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe2 className="size-3.5 sm:size-4 text-[#CCF2D2]" />
                  14 pays interconnectés
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="size-3.5 sm:size-4 text-[#1EC677]" />
                  Synchronisation cloud
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-[#CCF2D2] bg-[#ECF9EE] py-6 sm:py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg bg-[#008052] text-xs font-bold text-[#ECF9EE]">
              R
            </span>
            <p className="text-xs text-[#4e6b66]">
              <span className="font-semibold text-[#0D4029]">RDV The App</span> — une production de la{' '}
              <strong className="font-semibold text-[#0D4029]">Ligue pour la Lecture de la Bible</strong>
            </p>
          </div>

          <p className="text-xs text-[#4e6b66]">
            © 2026 RDV The App · Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}
