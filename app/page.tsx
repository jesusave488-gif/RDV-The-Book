'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  Globe2,
  Heart,
  Compass,
  Menu,
  X,
  Volume2,
  Flame,
  ExternalLink,
} from 'lucide-react'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F8FA] text-[#082253] selection:bg-[#ECF1FE] selection:text-[#3C76F1] overflow-x-hidden">
      {/* TOP NOTIFICATION BANNER - Heritage Ribbon */}
      <div className="bg-[#082253] text-white py-2 px-4 text-center text-xs sm:text-[13px] font-medium border-b border-[#082253]/20 flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10CFC9]/20 text-[#10CFC9] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider">
          <Globe2 className="size-3" />
          Mouvement Mondial
        </span>
        <span className="hidden sm:inline text-white/90">
          Une initiative de la <strong>Ligue pour la Lecture de la Bible</strong> · Présente dans plus de 140 pays depuis 1867.
        </span>
        <span className="sm:hidden text-white/90">
          Ligue pour la Lecture de la Bible · 140 pays
        </span>
        <a
          href="https://www.laligue.net/qui-sommes-nous/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#10CFC9] hover:underline font-bold text-xs ml-1"
        >
          <span>En savoir plus</span>
          <ExternalLink className="size-3" />
        </a>
      </div>

      {/* TOP NAVIGATION BAR - Clean White & Fully Responsive */}
      <header className="sticky top-0 z-50 border-b border-[#CED3DD]/80 bg-white/95 backdrop-blur-md shadow-2xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <span className="grid size-9 sm:size-10 place-items-center rounded-xl bg-[#3C76F1] text-sm sm:text-base font-black text-white shadow-soft transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <p className="text-base sm:text-lg font-black tracking-tight text-[#082253]">RDV The App</p>
                <span className="size-1.5 rounded-full bg-[#10CFC9] animate-pulse" />
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#6B7A98] font-medium hidden xs:block">
                Ligue pour la Lecture de la Bible
              </p>
            </div>
          </Link>

          {/* Center Navigation Links (desktop) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-bold text-[#394E75]">
            <a href="#formats-quotidien" className="transition-colors hover:text-[#3C76F1]">
              L&apos;Application Mobile
            </a>
            <Link
              href="/ligue"
              className="inline-flex items-center gap-1 rounded-full bg-[#ECF1FE] px-3.5 py-1 text-xs font-bold text-[#3C76F1] border border-[#C5D6FB] hover:bg-[#D8E4FC] transition-colors shadow-2xs"
            >
              <span>Portail Ligues 🌍</span>
            </Link>
          </nav>

          {/* Right Action: Desktop Se Connecter + Mobile Hamburger Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/connexion"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#3C76F1] px-5 py-2.5 text-xs font-bold text-white shadow-soft transition-all hover:bg-[#305EC1] hover-lift active:scale-[0.98]"
            >
              <span>Espace Éditeur</span>
              <ArrowRight className="size-3.5 text-white/90" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="grid size-9 place-items-center rounded-xl border border-[#CED3DD] bg-white text-[#082253] lg:hidden shadow-2xs hover:bg-[#F5F8FA] transition-colors"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5 text-[#3C76F1]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer / Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-[#CED3DD] bg-white px-4 py-5 shadow-lg animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-[#082253]">
              <a
                href="#formats-quotidien"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F8FA] hover:text-[#3C76F1]"
              >
                L&apos;Application Mobile
              </a>
              <Link
                href="/ligue"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors bg-[#ECF1FE] text-[#3C76F1] font-bold flex items-center justify-between border border-[#C5D6FB]"
              >
                <span>Portail Ligues Nationales 🌍</span>
                <span className="text-[10px] bg-[#3C76F1] text-white px-2 py-0.5 rounded-full">14 pays</span>
              </Link>
              <div className="pt-2 border-t border-[#CED3DD]">
                <Link
                  href="/connexion"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#3C76F1] py-3 text-sm font-bold text-white shadow-soft"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-white" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION: Rounded Canvas Card, Title & Subtitle, Main Action + Store Buttons side-by-side, and 2 Phones Side-by-Side */}
      <section className="relative isolate overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Giant Canvas Card with Rounded Corners */}
          <div className="relative overflow-hidden rounded-[2.2rem] sm:rounded-[3rem] lg:rounded-[3.5rem] border border-[#C5D6FB] bg-gradient-to-br from-[#ECF1FE] via-[#F4F7FE] to-[#E5EDFC] p-6 sm:p-10 lg:p-12 xl:p-14 shadow-soft">
            {/* Ambient Background Accents */}
            <div className="absolute top-0 right-0 size-96 rounded-full bg-[#10CFC9]/15 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 size-80 rounded-full bg-[#3C76F1]/10 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* LEFT COLUMN: Kicker, Headline, Subtitle, Main Platform Button & Side-by-Side Stores */}
              <div className="lg:col-span-6 space-y-6 sm:space-y-7 z-10">
                {/* Decorative Sparkle / Star Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D6FB] bg-white/90 backdrop-blur-xs px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1] shadow-2xs">
                  <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
                  <span>Plateforme &amp; Application RDV</span>
                </div>

                {/* Massive Bold Headline with Star ✦ */}
                <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[48px] xl:text-[54px] font-black tracking-[-0.04em] text-[#082253] leading-[1.08] sm:leading-[1.05]">
                  Nourris ta foi chaque jour{' '}
                  <span className="block text-[#3C76F1] mt-1">
                    avec ton RDV quotidien
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span>avec Dieu</span>
                    <span className="text-2xl sm:text-3xl lg:text-4xl text-[#10CFC9] select-none">✦</span>
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg text-[#394E75] font-normal leading-relaxed max-w-xl">
                  La méditation quotidienne qui transforme le quotidien de milliers de jeunes en Afrique francophone.
                </p>

                {/* Action Buttons: Main Button + Side-by-side Stores */}
                <div className="space-y-3.5 pt-1">
                  {/* Primary Button: Accéder à la plateforme */}
                  <div>
                    <Link
                      href="/connexion"
                      className="group inline-flex h-13 sm:h-14 items-center justify-center gap-3 rounded-full bg-[#082253] px-7 sm:px-9 text-sm sm:text-base font-extrabold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3C76F1] hover:shadow-medium active:translate-y-0 active:scale-[0.98]"
                    >
                      <span>Accéder à la plateforme</span>
                      <ArrowRight className="size-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* Store Buttons: Apple Store & Google Play Côte à côte */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {/* Apple Store */}
                    <a
                      href="#experience-rdv"
                      className="group inline-flex h-12 items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white px-4 sm:px-5 text-xs sm:text-sm font-bold text-[#082253] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3C76F1] hover:bg-[#ECF1FE]"
                    >
                      <svg className="size-4.5 fill-current text-[#082253]" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.06 1.71-.93 2.73.99.08 2.01-.48 2.64-1.23z"/>
                      </svg>
                      <span>Apple Store</span>
                      <span className="text-[10px] font-semibold text-[#6B7A98] bg-[#F5F8FA] px-2 py-0.5 rounded-full border border-[#CED3DD]">
                        iOS
                      </span>
                    </a>

                    {/* Google Play */}
                    <a
                      href="#experience-rdv"
                      className="group inline-flex h-12 items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white px-4 sm:px-5 text-xs sm:text-sm font-bold text-[#082253] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3C76F1] hover:bg-[#ECF1FE]"
                    >
                      <svg className="size-4 fill-current text-[#3C76F1]" viewBox="0 0 24 24">
                        <path d="M3.609 1.814L13.793 12 3.61 22.186c-.37-.367-.61-.925-.61-1.586V3.4c0-.661.24-1.219.609-1.586zm11.233 11.233l2.25 2.25-11.458 6.551 9.208-8.801zm2.25-2.094l2.583 1.478c.84.48.84 1.268 0 1.748l-2.583 1.478-2.25-2.25 2.25-2.454zM5.634 3.402l11.458 6.551-2.25 2.25-9.208-8.801z"/>
                      </svg>
                      <span>Google Play</span>
                      <span className="text-[10px] font-semibold text-[#6B7A98] bg-[#F5F8FA] px-2 py-0.5 rounded-full border border-[#CED3DD]">
                        Android
                      </span>
                    </a>
                  </div>
                </div>

                {/* Sublink with pointer */}
                <div className="pt-2 flex items-center gap-4">
                  <a
                    href="#formats-quotidien"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#394E75] hover:text-[#3C76F1] transition-colors"
                  >
                    <span>En savoir plus sur l&apos;application</span>
                    <span className="text-base leading-none">↓</span>
                  </a>
                </div>
              </div>

              {/* RIGHT COLUMN: Two Smartphones Sitting Côte à Côte (Light & Dark) */}
              <div className="lg:col-span-6 relative flex items-center justify-center pt-6 lg:pt-0">
                <div className="flex flex-row items-center justify-center gap-3 sm:gap-5 w-full max-w-[520px]">
                  
                  {/* PHONE 1: Light Mode (Daily Reading & 4 Steps) */}
                  <div className="w-[170px] xs:w-[195px] sm:w-[235px] xl:w-[245px] h-[400px] xs:h-[440px] sm:h-[490px] xl:h-[510px] rounded-[2.4rem] sm:rounded-[2.8rem] bg-white border-4 border-[#CED3DD] p-3 sm:p-4 shadow-xl text-[#082253] flex flex-col justify-between select-none shrink-0 transition-transform duration-300 hover:-translate-y-1">
                    {/* Notch & Status Bar */}
                    <div>
                      <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-[#6B7A98] px-1 pt-0.5 pb-2 border-b border-[#CED3DD]/60">
                        <span className="font-bold">06:00</span>
                        <div className="w-10 sm:w-12 h-3.5 bg-[#082253] rounded-full flex items-center justify-center">
                          <span className="size-1 rounded-full bg-[#10CFC9]" />
                        </div>
                        <span className="font-bold text-[#082253]">100%</span>
                      </div>

                      {/* Header in Phone */}
                      <div className="mt-2.5 px-0.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <span className="grid size-4 sm:size-5 place-items-center rounded bg-[#3C76F1] text-[8px] sm:text-[9px] font-black text-white">R</span>
                            <span className="text-[11px] sm:text-xs font-bold text-[#082253]">Aujourd&apos;hui</span>
                          </div>
                          <span className="text-[9px] sm:text-[10px] font-bold text-[#3C76F1] bg-[#ECF1FE] px-1.5 py-0.5 rounded-full border border-[#C5D6FB]">
                            31 août
                          </span>
                        </div>

                        {/* Meditation Card Preview */}
                        <div className="rounded-xl sm:rounded-2xl border border-[#CED3DD] bg-[#F5F8FA] p-2 sm:p-2.5 shadow-2xs space-y-1">
                          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#10CFC9] block">
                            Psaume 119:105
                          </span>
                          <h4 className="text-[11px] sm:text-xs font-extrabold text-[#082253] leading-tight">
                            Une lumière sur mon sentier
                          </h4>
                          <p className="text-[9px] sm:text-[10px] text-[#6B7A98] line-clamp-2 leading-relaxed">
                            Ta parole est une lampe à mes pieds, et une lumière sur mon sentier...
                          </p>
                        </div>

                        {/* 4 Steps Pills */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-bold text-[#6B7A98] px-0.5">
                            <span>MÉDITATION EN 4 ÉTAPES</span>
                            <span className="text-[#3C76F1]">4 temps</span>
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            <div className="flex items-center gap-1 rounded-lg bg-[#E7FAFA] p-1 border border-[#58DDD9]/40 text-[9px] font-bold text-[#0DA6A1]">
                              <span className="size-3.5 rounded-full bg-[#10CFC9] text-white grid place-items-center text-[7px] font-black">1</span>
                              <span className="truncate">Pause</span>
                            </div>
                            <div className="flex items-center gap-1 rounded-lg bg-[#ECF1FE] p-1 border border-[#C5D6FB] text-[9px] font-bold text-[#3C76F1]">
                              <span className="size-3.5 rounded-full bg-[#3C76F1] text-white grid place-items-center text-[7px] font-black">2</span>
                              <span className="truncate">Bible</span>
                            </div>
                            <div className="flex items-center gap-1 rounded-lg bg-[#EDF1F8] p-1 border border-[#CED3DD] text-[9px] font-bold text-[#082253]">
                              <span className="size-3.5 rounded-full bg-[#082253] text-white grid place-items-center text-[7px] font-black">3</span>
                              <span className="truncate">Médite</span>
                            </div>
                            <div className="flex items-center gap-1 rounded-lg bg-[#E8FAF3] p-1 border border-[#66DDB3]/50 text-[9px] font-bold text-[#008052]">
                              <span className="size-3.5 rounded-full bg-[#00C781] text-white grid place-items-center text-[7px] font-black">4</span>
                              <span className="truncate">Vis-le</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action inside Phone */}
                    <div className="pt-2 border-t border-[#CED3DD]/60">
                      <div className="w-full py-2 bg-[#3C76F1] rounded-xl text-center text-[10px] sm:text-xs font-bold text-white shadow-soft flex items-center justify-center gap-1">
                        <span>Lancer (5 min)</span>
                        <ArrowRight className="size-3" />
                      </div>
                    </div>
                  </div>

                  {/* PHONE 2: Dark Mode (Streak, Audio Wave, 14 African Countries) */}
                  <div className="w-[170px] xs:w-[195px] sm:w-[235px] xl:w-[245px] h-[400px] xs:h-[440px] sm:h-[490px] xl:h-[510px] rounded-[2.4rem] sm:rounded-[2.8rem] bg-[#082253] border-4 border-[#213864] p-3 sm:p-4 shadow-xl text-white flex flex-col justify-between select-none shrink-0 transition-transform duration-300 hover:-translate-y-1">
                    {/* Notch & Dark Status Bar */}
                    <div>
                      <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-white/70 px-1 pt-0.5 pb-2 border-b border-white/10">
                        <span className="font-bold">09:41</span>
                        <div className="w-10 sm:w-12 h-3.5 bg-black rounded-full" />
                        <span className="font-bold text-[#10CFC9]">5G</span>
                      </div>

                      <div className="mt-2.5 px-0.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold uppercase text-[#10CFC9] tracking-wider">RDV Fidélité</span>
                          <span className="text-[9px] bg-white/10 px-1.5 py-0.5 rounded-full font-bold">Août 2026</span>
                        </div>

                        {/* Streak Banner */}
                        <div className="rounded-xl sm:rounded-2xl bg-white/10 p-2 sm:p-2.5 border border-white/10">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] sm:text-xs text-white/80 font-medium">Série en cours</span>
                            <span className="text-xs sm:text-sm font-black text-[#FFBB38]">🔥 14 jours</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-[#10CFC9] rounded-full w-4/5" />
                          </div>
                        </div>

                        {/* Audio Wave Widget */}
                        <div className="rounded-xl sm:rounded-2xl bg-white/10 p-2 sm:p-2.5 border border-white/10 space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-bold">
                            <span className="flex items-center gap-1 text-white">
                              <Volume2 className="size-3 text-[#3C76F1]" />
                              Écoute audio
                            </span>
                            <span className="text-[#10CFC9]">04:32</span>
                          </div>
                          <div className="flex items-center justify-between gap-0.5 py-1">
                            {[10, 20, 16, 26, 18, 12, 24, 28, 14, 20, 10, 22].map((h, i) => (
                              <span
                                key={i}
                                className="w-1 bg-[#10CFC9] rounded-full"
                                style={{ height: `${h * 0.7}px` }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Panafrican Badge */}
                        <div className="rounded-lg bg-[#3C76F1]/30 p-1.5 border border-[#3C76F1]/40 flex items-center justify-between text-[9px]">
                          <span>14 pays unis</span>
                          <span className="font-bold text-[#10CFC9]">Afrique</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action inside Dark Phone */}
                    <div className="pt-2 border-t border-white/10">
                      <div className="w-full py-2 bg-[#3C76F1] rounded-xl text-center text-[10px] sm:text-xs font-bold text-white shadow-soft">
                        Rejoindre la prière
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: TWO HORIZONTAL FEATURE CARDS WITH INSCRIBED IMAGES (OPTION 2 - MOBILITY & YOUTH QUESTIONS) */}
      <section id="formats-quotidien" className="relative isolate bg-white py-14 sm:py-20 border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-3xl mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF1FE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1] mb-3 border border-[#C5D6FB]">
              <Sparkles className="size-3.5 text-[#3C76F1]" />
              <span>Expérience &amp; Mobilité</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#082253]">
              Une application pensée pour ton quotidien de jeune chrétien.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              Que tu sois dans les transports, sur ton campus ou chez toi, ton temps avec Dieu reste simple, profond et adapté à ta vie.
            </p>
          </div>

          {/* Two Large Horizontal Cards (Side-by-Side Grid on Desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* CARD 1: Audio & Offline Experience with Inscribed Youth Image */}
            <div className="group relative overflow-hidden rounded-[2rem] sm:rounded-[2.4rem] border border-[#CED3DD] bg-[#F5F8FA] hover:bg-white p-6 sm:p-8 transition-all duration-300 hover:shadow-medium hover:border-[#3C76F1]/50 flex flex-col justify-between">
              {/* Content Header */}
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10CFC9]/15 px-3 py-1 text-xs font-extrabold text-[#0DA6A1] mb-3">
                  <Volume2 className="size-3.5" />
                  Format Audio &amp; Hors-ligne
                </span>
                <h3 className="text-2xl sm:text-[26px] font-black tracking-tight text-[#082253] leading-snug">
                  En audio ou à l&apos;écrit, même sans réseau
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#6B7A98] leading-relaxed">
                  Écoute ta méditation du matin dans les transports ou lis-la tranquillement chez toi. Télécharge tes contenus d&apos;un clic pour y accéder partout, sans coupure Internet.
                </p>
              </div>

              {/* Inscribed Image with Ambient Rounded Frame & Audio Widget */}
              <div className="mt-6 relative h-52 sm:h-60 w-full rounded-2xl overflow-hidden border border-[#CED3DD]/80 shadow-2xs">
                <Image
                  src="/hero-youth-meditation.jpg"
                  alt="Jeune méditant avec l'application RDV"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082253]/85 via-[#082253]/20 to-transparent" />
                
                {/* Floating Audio Player Widget Inscribed */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 backdrop-blur-md p-3 shadow-soft flex items-center justify-between border border-white/60">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-xl bg-[#3C76F1] text-white shadow-xs">
                      <Volume2 className="size-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#082253]">Méditation Audio du Jour</p>
                      <p className="text-[10px] text-[#6B7A98]">04:32 · Format hors-ligne inclus</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#10CFC9] bg-[#082253] px-3 py-1.5 rounded-full">
                    Écouter
                  </span>
                </div>
              </div>

              {/* Bottom Action Link */}
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center justify-between">
                <a
                  href="#experience-rdv"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#082253] group-hover:text-[#3C76F1] transition-colors"
                >
                  <span>Découvrir les formats d&apos;écoute</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* CARD 2: Real Youth Questions with Inscribed Youth Fellowship Image */}
            <div className="group relative overflow-hidden rounded-[2rem] sm:rounded-[2.4rem] border border-[#CED3DD] bg-[#F5F8FA] hover:bg-white p-6 sm:p-8 transition-all duration-300 hover:shadow-medium hover:border-[#3C76F1]/50 flex flex-col justify-between">
              {/* Content Header */}
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3C76F1]/15 px-3 py-1 text-xs font-extrabold text-[#3C76F1] mb-3">
                  <Heart className="size-3.5" />
                  Défis réels &amp; Thématiques
                </span>
                <h3 className="text-2xl sm:text-[26px] font-black tracking-tight text-[#082253] leading-snug">
                  Des réponses bibliques à tes vraies questions
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#6B7A98] leading-relaxed">
                  Pression des études, amitiés, orientation, relations, identité : des réflexions concrètes et vivantes écrites par des équipiers africains pour éclairer tes choix de tous les jours.
                </p>
              </div>

              {/* Inscribed Image with Ambient Rounded Frame & Thematic Badges */}
              <div className="mt-6 relative h-52 sm:h-60 w-full rounded-2xl overflow-hidden border border-[#CED3DD]/80 shadow-2xs">
                <Image
                  src="/hero-youth-fellowship.jpg"
                  alt="Jeunes chrétiens en communion et méditation"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082253]/85 via-[#082253]/20 to-transparent" />

                {/* Floating Thematic Tags Inscribed */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#082253] shadow-xs">
                    <Heart className="size-3 text-[#E02424]" />
                    #Relations
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#082253] shadow-xs">
                    <Compass className="size-3 text-[#3C76F1]" />
                    #Études &amp; Vocation
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#082253] shadow-xs">
                    <Flame className="size-3 text-[#FFBB38]" />
                    #FoiPratique
                  </span>
                </div>
              </div>

              {/* Bottom Action Link */}
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center justify-between">
                <a
                  href="#pedagogie"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#082253] group-hover:text-[#3C76F1] transition-colors"
                >
                  <span>Explorer les thématiques bibliques</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* FOOTER - Crisp White Dominant with Rich LLB Identity */}
      <footer className="mt-auto border-t border-[#CED3DD]/80 bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-[#3C76F1] text-sm font-black text-white shadow-soft">
                R
              </span>
              <div>
                <p className="text-sm font-bold text-[#082253]">RDV The App</p>
                <p className="text-xs text-[#6B7A98]">
                  Une production de la <strong>Ligue pour la Lecture de la Bible</strong> · 14 pays d&apos;Afrique francophone
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-[#394E75]">
              <a href="#formats-quotidien" className="hover:text-[#3C76F1] transition-colors">
                L&apos;Application Mobile
              </a>
              <span className="text-[#CED3DD]">·</span>
              <Link href="/connexion" className="hover:text-[#3C76F1] transition-colors">
                Espace Éditeur
              </Link>
              <span className="text-[#CED3DD]">·</span>
              <Link href="/ligue" className="hover:text-[#3C76F1] transition-colors">
                Portail 14 Ligues
              </Link>
              <span className="text-[#CED3DD]">·</span>
              <a
                href="https://www.laligue.net"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3C76F1] transition-colors inline-flex items-center gap-1 text-[#3C76F1]"
              >
                <span>laligue.net</span>
                <ExternalLink className="size-3" />
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[#CED3DD]/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7A98]">
            <p>
              © {new Date().getFullYear()} RDV The App · Tous droits réservés. Ligue pour la Lecture de la Bible.
            </p>
            <p className="italic text-[11px] text-[#6B7A98]">
              « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » — Ps 119:105
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
