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
  Volume2,
  Flame,
  Check,
  ChevronRight,
  Quote,
  Clock,
  Smartphone,
  ExternalLink,
} from 'lucide-react'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeStepTab, setActiveStepTab] = useState<number>(0)

  const stepsData = [
    {
      num: 1,
      name: 'Fais une pause',
      subtitle: 'Silence & Respiration intérieure',
      badgeColor: 'bg-[#10CFC9]',
      lightBg: 'bg-[#E7FAFA]',
      borderColor: 'border-[#58DDD9]/50',
      textColor: 'text-[#0DA6A1]',
      quote: '« Éteins le bruit du monde pendant 60 secondes. Dieu est déjà là avec toi. »',
      description:
        'Avant de lire, faire silence. Respirer profondément, déposer le tumulte des réseaux sociaux, les inquiétudes du jour, et ouvrir son cœur à la présence bienveillante de Dieu.',
      actionLabel: 'Moment de recueillement',
      image: '/step-1-pause.jpg',
    },
    {
      num: 2,
      name: 'Lis la Bible',
      subtitle: 'Texte biblique & Regard attentif',
      badgeColor: 'bg-[#3C76F1]',
      lightBg: 'bg-[#ECF1FE]',
      borderColor: 'border-[#C5D6FB]',
      textColor: 'text-[#3C76F1]',
      quote: '« Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » — Psaume 119:105',
      description:
        'Lire le passage biblique du jour dans une traduction vivante et accessible (Segond 21, Parole de Vie, Français Courant). Observer ce que le texte révèle sur Jésus.',
      actionLabel: 'Lecture guidée & Questions',
      image: '/step-2-bible.jpg',
    },
    {
      num: 3,
      name: 'Médite & Comprends',
      subtitle: 'Éclairage & Résonance quotidienne',
      badgeColor: 'bg-[#082253]',
      lightBg: 'bg-[#EDF1F8]',
      borderColor: 'border-[#CED3DD]',
      textColor: 'text-[#082253]',
      quote: '« Comment cette vérité biblique éclaire-t-elle les dilemmes réels de ma jeunesse ? »',
      description:
        'Un commentaire court, percutant et direct, rédigé par des équipiers africains de la Ligue. Il fait le pont entre le texte ancien et les défis actuels : relations, études, avenir, intégrité.',
      actionLabel: 'Commentaire contemporain',
      image: '/step-3-medite.jpg',
    },
    {
      num: 4,
      name: 'Vis-le & Agis',
      subtitle: 'Action concrète & Prière d’engagement',
      badgeColor: 'bg-[#00C781]',
      lightBg: 'bg-[#E8FAF3]',
      borderColor: 'border-[#66DDB3]/50',
      textColor: 'text-[#008052]',
      quote: '« La foi n’est pas une idée abstraite : pose un geste concret d’amour aujourd’hui. »',
      description:
        'Transformer la réflexion en obéissance vécue : un défi pratique à relever dans la journée, une parole de réconciliation, un sujet de prière précis ou un geste d’entraide.',
      actionLabel: 'Défi pratique & Prière',
      image: '/step-4-vis-le.jpg',
    },
  ]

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
            <a href="#experience-rdv" className="transition-colors hover:text-[#3C76F1]">
              L&apos;Expérience RDV
            </a>
            <a href="#pedagogie" className="transition-colors hover:text-[#3C76F1]">
              Pédagogie 4 Étapes
            </a>
            <a href="#histoire-llb" className="transition-colors hover:text-[#3C76F1]">
              Notre Histoire (1867)
            </a>
            <a href="#pays" className="transition-colors hover:text-[#3C76F1]">
              14 Pays d&apos;Afrique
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
                href="#experience-rdv"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F8FA] hover:text-[#3C76F1]"
              >
                L&apos;Expérience RDV
              </a>
              <a
                href="#pedagogie"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F8FA] hover:text-[#3C76F1]"
              >
                Pédagogie 4 Étapes
              </a>
              <a
                href="#histoire-llb"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F8FA] hover:text-[#3C76F1]"
              >
                Notre Histoire (1867)
              </a>
              <a
                href="#pays"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F8FA] hover:text-[#3C76F1]"
              >
                14 Pays d&apos;Afrique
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

      {/* SECTION 1: « RDV À PLAT » — L'EXPÉRIENCE DU JOUR EN DÉTAIL */}
      <section id="experience-rdv" className="relative isolate overflow-hidden bg-white py-16 sm:py-22 lg:py-28 border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF1FE] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#3C76F1] mb-3 sm:mb-4 border border-[#C5D6FB] shadow-2xs">
              <Sparkles className="size-3.5 text-[#3C76F1]" />
              <span>RDV The App à plat</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#082253]">
              Comment vit-on{' '}
              <span className="text-[#3C76F1]">le RDV chaque matin ?</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              Voici exactement ce que découvre un jeune lorsqu&apos;il ouvre l&apos;application : une expérience claire, engageante, sans distraction, guidée pas à pas vers Dieu.
            </p>
          </div>

          {/* Interactive Flat Simulator / Presentation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step Selection Buttons (Left side) */}
            <div className="lg:col-span-5 space-y-3">
              {stepsData.map((step, idx) => {
                const isActive = activeStepTab === idx
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStepTab(idx)}
                    className={`w-full text-left p-4 sm:p-5 rounded-3xl border transition-all duration-200 flex items-start gap-4 ${
                      isActive
                        ? 'bg-white border-[#3C76F1] shadow-medium ring-2 ring-[#3C76F1]/20 -translate-y-0.5'
                        : 'bg-[#F5F8FA] border-[#CED3DD] hover:bg-white hover:border-[#3C76F1]/50 hover:shadow-soft'
                    }`}
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-2xl text-sm font-black text-white shadow-soft ${step.badgeColor}`}
                    >
                      {step.num}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-[#082253] truncate">
                          {step.name}
                        </h3>
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${step.lightBg} ${step.textColor} border ${step.borderColor}`}
                        >
                          Étape {step.num}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B7A98] font-medium mt-0.5">
                        {step.subtitle}
                      </p>
                      <p className="text-xs text-[#394E75] mt-2 line-clamp-2 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Step Interactive Simulator Card (Right side - Pure White dominance) */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#CED3DD] bg-white shadow-medium">
                {/* Simulator Top Header bar with the active step color */}
                <div
                  className={`p-5 sm:p-6 text-white transition-colors duration-300 flex items-center justify-between ${stepsData[activeStepTab].badgeColor}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-xl bg-white text-[#082253] font-black text-sm shadow-soft">
                      {stepsData[activeStepTab].num}
                    </span>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-white/80 font-bold">
                        Étape {stepsData[activeStepTab].num} sur 4
                      </span>
                      <h4 className="text-lg sm:text-xl font-black text-white leading-tight">
                        {stepsData[activeStepTab].name}
                      </h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-xs">
                    <Clock className="size-3.5" />
                    <span>~1 à 2 min</span>
                  </div>
                </div>

                {/* Simulator Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Real Image Preview */}
                  <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-2xl border border-[#CED3DD]/60 shadow-2xs">
                    <Image
                      src={stepsData[activeStepTab].image}
                      alt={stepsData[activeStepTab].name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <span className="rounded-lg bg-black/50 px-2.5 py-1 text-xs font-bold backdrop-blur-xs">
                        {stepsData[activeStepTab].subtitle}
                      </span>
                      <span className="text-xs text-white/90 font-medium">
                        Guide RDV
                      </span>
                    </div>
                  </div>

                  {/* Quote / Highlight */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#ECF1FE] border border-[#C5D6FB] relative">
                    <Quote className="size-5 text-[#3C76F1] mb-1.5 opacity-80" />
                    <p className="text-sm sm:text-base font-semibold text-[#082253] italic leading-relaxed">
                      {stepsData[activeStepTab].quote}
                    </p>
                  </div>

                  {/* In-depth explanation */}
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-[#6B7A98] mb-2">
                      Ce que l&apos;adolescent ou jeune adulte vit :
                    </h5>
                    <p className="text-sm sm:text-base text-[#394E75] leading-relaxed">
                      {stepsData[activeStepTab].description}
                    </p>
                  </div>

                  {/* Action row */}
                  <div className="pt-4 border-t border-[#CED3DD]/70 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#082253]">
                      <Check className="size-4 text-[#00C781]" />
                      <span>{stepsData[activeStepTab].actionLabel}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveStepTab((activeStepTab + 1) % stepsData.length)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#082253] text-white px-4 py-2 text-xs font-bold hover:bg-[#3C76F1] transition-colors shadow-2xs"
                    >
                      <span>Étape suivante</span>
                      <ChevronRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: NOTRE HISTOIRE & NOTRE IDENTITÉ (Issu de laligue.net) */}
      <section id="histoire-llb" className="relative isolate overflow-hidden bg-[#F5F8FA] py-16 sm:py-22 lg:py-28 border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Label */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#3C76F1] mb-3 sm:mb-4 border border-[#C5D6FB] shadow-2xs">
              <Globe2 className="size-3.5 text-[#3C76F1]" />
              <span>Plus de 150 ans de fidélité</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#082253]">
              L&apos;Héritage fondateur de la{' '}
              <span className="text-[#3C76F1]">Ligue pour la Lecture de la Bible</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              RDV The App s&apos;inscrit dans une longue et magnifique histoire née sur une plage en 1867, aujourd&apos;hui vivante dans 140 pays à travers le monde.
            </p>
          </div>

          {/* Historical Story Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-12">
            {/* Story Card: 1867 Josiah Spiers */}
            <div className="lg:col-span-7 rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 lg:p-10 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-4xl sm:text-5xl font-black text-[#3C76F1] tracking-tight">1867</span>
                  <span className="rounded-full bg-[#ECF1FE] px-3 py-1 text-xs font-bold text-[#3C76F1] border border-[#C5D6FB]">
                    Llandudno, Pays de Galles
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#082253] mb-3">
                  « Dieu est amour » tracé dans le sable
                </h3>
                <p className="text-sm sm:text-base text-[#394E75] leading-relaxed mb-4">
                  Tout a commencé avec <strong>Josiah Spiers</strong>, qui désirait ardemment que les enfants puissent entendre le message de Jésus et comprendre combien Dieu les aime. Un jour, sur une plage galloise, il traça les mots <em>« Dieu est amour »</em> dans le sable.
                </p>
                <p className="text-sm sm:text-base text-[#394E75] leading-relaxed">
                  Attirés par ce geste, les enfants s&apos;attroupèrent et décorèrent les lettres avec des coquillages et des algues pendant que Josiah leur racontait les histoires de Jésus. De cette étincelle créative est né un mouvement mondial destiné à rendre la Bible accessible, vivante et quotidienne.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-[#CED3DD]/80 flex items-center justify-between text-xs text-[#6B7A98] font-medium">
                <span>Fondateur : Josiah Spiers &amp; Rév. William Cadman</span>
                <span className="font-bold text-[#3C76F1]">Scripture Union International</span>
              </div>
            </div>

            {/* Scripture Anchor Card: Psaume 119:105 */}
            <div className="lg:col-span-5 rounded-3xl border border-[#082253] bg-gradient-to-br from-[#082253] via-[#082253] to-[#123985] p-6 sm:p-8 lg:p-10 text-white shadow-soft flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-[#10CFC9] border border-white/10 mb-6">
                  <BookmarkCheck className="size-3.5" />
                  <span>Verset de Référence</span>
                </div>
                <Quote className="size-10 text-[#10CFC9]/40 mb-3" />
                <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight mb-4">
                  « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. »
                </h3>
                <p className="text-sm font-bold text-[#10CFC9] uppercase tracking-wider">
                  — Psaume 119:105
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-white/15 text-xs text-white/80 leading-relaxed">
                Ce verset guide chaque méditation de RDV The App : éclairer concrètement le sentier quotidien des jeunes au cœur du 21e siècle.
              </div>
            </div>
          </div>

          {/* The 3 Core Pillars of La Ligue (from laligue.net) */}
          <div className="bg-white rounded-3xl border border-[#CED3DD] p-6 sm:p-10 shadow-soft">
            <h3 className="text-xl sm:text-2xl font-bold text-[#082253] text-center mb-8">
              Les trois missions fondamentales de la Ligue pour chaque jeune
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pillar 1 */}
              <div className="flex flex-col p-5 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD]/70">
                <div className="grid size-12 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1] font-black text-lg mb-4 border border-[#C5D6FB]">
                  1
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#082253] mb-2">
                  Une foi personnelle en Jésus-Christ
                </h4>
                <p className="text-xs sm:text-sm text-[#394E75] leading-relaxed">
                  Permettre à chaque jeune de découvrir l&apos;Évangile non pas comme un dogme rigide, mais comme une relation vivante et transformatrice avec le Sauveur.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="flex flex-col p-5 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD]/70">
                <div className="grid size-12 place-items-center rounded-2xl bg-[#E7FAFA] text-[#0DA6A1] font-black text-lg mb-4 border border-[#58DDD9]/50">
                  2
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#082253] mb-2">
                  Grandir vers la maturité chrétienne
                </h4>
                <p className="text-xs sm:text-sm text-[#394E75] leading-relaxed">
                  Offrir les outils pour méditer la Parole avec discernement, affermir sa compréhension des Écritures et bâtir un caractère solide et intègre.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="flex flex-col p-5 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD]/70">
                <div className="grid size-12 place-items-center rounded-2xl bg-[#E8FAF3] text-[#008052] font-black text-lg mb-4 border border-[#66DDB3]/50">
                  3
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#082253] mb-2">
                  S&apos;engager et servir le monde
                </h4>
                <p className="text-xs sm:text-sm text-[#394E75] leading-relaxed">
                  Devenir un membre actif dans son Église locale et un serviteur plein de compassion pour répondre aux besoins concrets de sa communauté.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LES 14 PAYS D'AFRIQUE FRANCOPHONE */}
      <section id="pays" className="relative isolate overflow-hidden bg-white py-16 sm:py-22 lg:py-28 border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF1FE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1] mb-3 sm:mb-4 border border-[#C5D6FB] shadow-2xs">
              <Globe2 className="size-3.5 text-[#3C76F1]" />
              <span>Réseau Panafricain</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#082253]">
              14 Pays d&apos;Afrique unis{' '}
              <span className="text-[#3C76F1]">autour de la même Parole</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              Chaque jour à 6h00 du matin, des milliers de jeunes ouvrent la même méditation synchronisée, rédigée par des équipiers locaux de la Ligue.
            </p>
          </div>

          {/* 14 Countries Badges Grid */}
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3 sm:gap-4 mb-10">
            {[
              { name: 'Bénin', flag: '🇧🇯' },
              { name: 'Burkina Faso', flag: '🇧🇫' },
              { name: 'Cameroun', flag: '🇨🇲' },
              { name: 'Centrafrique', flag: '🇨🇫' },
              { name: 'Congo', flag: '🇨🇬' },
              { name: 'Côte d’Ivoire', flag: '🇨🇮' },
              { name: 'Gabon', flag: '🇬🇦' },
              { name: 'Guinée', flag: '🇬🇳' },
              { name: 'Mali', flag: '🇲🇱' },
              { name: 'Niger', flag: '🇳🇪' },
              { name: 'RDC', flag: '🇨🇩' },
              { name: 'Sénégal', flag: '🇸🇳' },
              { name: 'Tchad', flag: '🇹🇩' },
              { name: 'Togo', flag: '🇹🇬' },
            ].map((item) => (
              <div
                key={item.name}
                className="flex flex-col items-center justify-center p-3.5 rounded-2xl border border-[#CED3DD] bg-[#F5F8FA] hover:bg-white hover:border-[#3C76F1] hover:shadow-soft transition-all duration-200 text-center hover-lift"
              >
                <span className="text-2xl sm:text-3xl mb-1">{item.flag}</span>
                <span className="text-xs font-bold text-[#082253]">{item.name}</span>
                <span className="text-[10px] text-[#6B7A98] font-medium mt-0.5">Ligue Nationale</span>
              </div>
            ))}
          </div>

          {/* Callout box to the Ligue Portal */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#ECF1FE] border border-[#C5D6FB] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <h4 className="text-lg font-bold text-[#082253]">
                Vous êtes responsable ou équipier d&apos;une Ligue Nationale ?
              </h4>
              <p className="text-xs sm:text-sm text-[#394E75]">
                Accédez à votre espace pays pour consulter le calendrier de publication, vos statistiques locales et coordonner votre équipe.
              </p>
            </div>
            <Link
              href="/ligue"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#3C76F1] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-soft hover:bg-[#305EC1] transition-colors"
            >
              <span>Accéder au Portail Ligues</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: POURQUOI LES ÉQUIPES CHOISISSENT LA PLATEFORME RDV */}
      <section className="relative isolate overflow-hidden bg-[#F5F8FA] py-16 sm:py-22 lg:py-28 border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1] mb-3 sm:mb-4 border border-[#C5D6FB] shadow-2xs">
              <ShieldCheck className="size-3.5 text-[#3C76F1]" />
              <span>Écosystème Éditorial Conçu sur Mesure</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#082253]">
              L&apos;outil des équipes de rédaction{' '}
              <span className="text-[#3C76F1]">panafricaines</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              Une plateforme tout-en-un pour composer à plusieurs mains, relire, planifier les 365 jours de l&apos;année et imprimer facilement les guides et prières.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                <div className="size-12 rounded-2xl bg-[#ECF1FE] text-[#3C76F1] grid place-items-center mb-5 border border-[#C5D6FB]">
                  <BookOpen className="size-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#082253] mb-2.5">
                  Éditeur 4 Étapes Vivant
                </h3>
                <p className="text-xs sm:text-sm text-[#394E75] leading-relaxed">
                  Composez directement les 4 temps de la méditation avec intégration de passages bibliques, suggestions thématiques et mise en forme soignée.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center justify-between text-xs font-bold text-[#3C76F1]">
                <span>Standard pédagogique LLB</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                <div className="size-12 rounded-2xl bg-[#ECF1FE] text-[#3C76F1] grid place-items-center mb-5 border border-[#C5D6FB]">
                  <Calendar className="size-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#082253] mb-2.5">
                  Planification 365 Jours
                </h3>
                <p className="text-xs sm:text-sm text-[#394E75] leading-relaxed">
                  Visualisez en un clin d&apos;œil les méditations prêtes, en cours de rédaction ou à relire, et planifiez les thématiques à l&apos;avance sur l&apos;année.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center justify-between text-xs font-bold text-[#3C76F1]">
                <span>0 jour blanc garanti</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                <div className="size-12 rounded-2xl bg-[#ECF1FE] text-[#3C76F1] grid place-items-center mb-5 border border-[#C5D6FB]">
                  <Send className="size-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#082253] mb-2.5">
                  Impression &amp; Export PDF
                </h3>
                <p className="text-xs sm:text-sm text-[#394E75] leading-relaxed">
                  Exportez et imprimez les prières et méditations au format PDF élégant, parfait pour les camps bibliques, les groupes de jeunes et les églises.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center justify-between text-xs font-bold text-[#3C76F1]">
                <span>Génération instantanée</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>
          </div>

          {/* Grandiose Final Call-to-Action Banner */}
          <div className="mt-12 sm:mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#3C76F1] to-[#305EC1] p-6 sm:p-10 lg:p-14 text-white shadow-soft">
            <div className="absolute top-0 right-0 size-72 sm:size-96 rounded-full bg-[#10CFC9]/25 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 size-72 sm:size-96 rounded-full bg-[#082253]/30 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md border border-white/25">
                <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
                <span>Rejoignez l&apos;Équipe Éditoriale</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
                Prêt à nourrir la foi des jeunes{' '}
                <span className="text-[#10CFC9]">chaque matin ?</span>
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed max-w-2xl mx-auto">
                Connectez-vous à la plateforme pour rédiger, programmer et faire rayonner la méditation quotidienne auprès de milliers d&apos;adolescents et de jeunes adultes en Afrique francophone.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
                <Link
                  href="/connexion"
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-white px-7 sm:px-8 text-sm sm:text-base font-extrabold text-[#082253] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECF1FE] active:translate-y-0 active:scale-[0.98] hover-lift"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#3C76F1] transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/bibles"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 sm:px-7 text-sm sm:text-base font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0 text-center"
                >
                  Découvrir les Bibles
                </Link>
              </div>

              {/* Reassurance strip */}
              <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-white/80">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-[#10CFC9]" />
                  Accès réservé aux équipiers LLB
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe2 className="size-4 text-white" />
                  14 pays interconnectés
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="size-4 text-[#10CFC9]" />
                  Synchronisation cloud
                </span>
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
                  Une production de la <strong>Ligue pour la Lecture de la Bible</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#394E75]">
              <a href="#experience-rdv" className="hover:text-[#3C76F1] transition-colors">
                L&apos;Expérience RDV
              </a>
              <span className="text-[#CED3DD]">·</span>
              <a href="#pedagogie" className="hover:text-[#3C76F1] transition-colors">
                Pédagogie 4 Étapes
              </a>
              <span className="text-[#CED3DD]">·</span>
              <a href="#histoire-llb" className="hover:text-[#3C76F1] transition-colors">
                Histoire LLB (1867)
              </a>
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
