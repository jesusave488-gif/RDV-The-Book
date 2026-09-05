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

      {/* HERO SECTION WITH WHITE DOMINANCE — RDV THE APP EN PREMIER PLAN ("À PLAT") */}
      <section className="relative isolate overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-[#CED3DD]/80 bg-gradient-to-b from-white via-[#F5F8FA] to-white">
        {/* Soft Ambient Radial Glows */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-80 sm:w-[36rem] h-80 sm:h-[36rem] bg-[#ECF1FE] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-72 sm:w-[32rem] h-72 sm:h-[32rem] bg-[#E7FAFA] rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
              {/* Top Kicker */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D6FB] bg-[#ECF1FE] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#3C76F1] shadow-2xs">
                <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
                <span>Le Guide Quotidien de la Jeunesse Africaine</span>
              </div>

              {/* Massive Headline putting RDV at the very front */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-black tracking-[-0.035em] text-[#082253] leading-[1.08] sm:leading-[1.03]">
                Ton rendez-vous{' '}
                <span className="inline-block bg-[#ECF1FE] text-[#3C76F1] px-3 sm:px-4 py-0.5 rounded-2xl border border-[#C5D6FB] shadow-2xs">
                  avec Dieu,
                </span>{' '}
                chaque jour sur ton mobile.
              </h1>

              {/* Confident Rich Paragraph */}
              <p className="text-base sm:text-lg lg:text-xl text-[#394E75] leading-relaxed max-w-xl font-normal">
                <strong>RDV The App</strong> transforme 5 minutes quotidiennes en une rencontre vivante avec Jésus-Christ.
                Une pédagogie en 4 étapes créée pour et par la jeunesse d&apos;Afrique francophone, soutenue par les 150 ans d&apos;héritage de la <strong>Ligue pour la Lecture de la Bible</strong>.
              </p>

              {/* Call to actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  href="/connexion"
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-[#3C76F1] px-7 sm:px-8 text-sm sm:text-base font-bold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#305EC1] hover:shadow-medium active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#experience-rdv"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#CED3DD] bg-white px-6 sm:px-7 text-sm sm:text-base font-bold text-[#082253] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3C76F1] hover:bg-[#ECF1FE] hover:text-[#3C76F1] active:translate-y-0 text-center"
                >
                  <Smartphone className="size-4 text-[#3C76F1]" />
                  <span>Découvrir l&apos;app à plat</span>
                </a>
              </div>

              {/* 4 Stats Cards Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-[#CED3DD]/80 pt-6 sm:pt-8 max-w-2xl">
                <div className="flex flex-col bg-white p-3 sm:p-3.5 rounded-2xl border border-[#CED3DD]/70 shadow-2xs">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-[#082253]">14</span>
                    <span className="text-xs font-bold text-[#3C76F1]">Pays</span>
                  </div>
                  <p className="text-[11px] text-[#6B7A98] font-medium mt-0.5 leading-tight">
                    Afrique francophone
                  </p>
                </div>

                <div className="flex flex-col bg-white p-3 sm:p-3.5 rounded-2xl border border-[#CED3DD]/70 shadow-2xs">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-[#082253]">365</span>
                    <span className="text-xs font-bold text-[#10CFC9]">Jours</span>
                  </div>
                  <p className="text-[11px] text-[#6B7A98] font-medium mt-0.5 leading-tight">
                    Méditations / an
                  </p>
                </div>

                <div className="flex flex-col bg-white p-3 sm:p-3.5 rounded-2xl border border-[#CED3DD]/70 shadow-2xs">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-[#082253]">140</span>
                    <span className="text-xs font-bold text-[#00C781]">Nations</span>
                  </div>
                  <p className="text-[11px] text-[#6B7A98] font-medium mt-0.5 leading-tight">
                    Réseau mondial LLB
                  </p>
                </div>

                <div className="flex flex-col bg-white p-3 sm:p-3.5 rounded-2xl border border-[#CED3DD]/70 shadow-2xs">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-[#082253]">100%</span>
                    <span className="text-xs font-bold text-[#FFBB38]">Libre</span>
                  </div>
                  <p className="text-[11px] text-[#6B7A98] font-medium mt-0.5 leading-tight">
                    Gratuit pour les jeunes
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Floating 3D Phone Mockup Area with RDV in Full Display */}
            <div className="lg:col-span-5 relative flex items-center justify-center pt-4 sm:pt-6 lg:pt-0">
              {/* Ambient radial glow */}
              <div className="absolute -inset-4 sm:-inset-10 rounded-full bg-gradient-to-tr from-[#3C76F1]/15 via-[#10CFC9]/15 to-[#ECF1FE] blur-3xl -z-10 pointer-events-none" />

              {/* Floating Phone Container */}
              <div className="relative w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[380px] lg:max-w-[430px] xl:max-w-[460px] flex items-center justify-center">
                {/* Floating UI Badge 1: Top-Left "Méditation du Jour" */}
                <div className="absolute top-6 -left-2 sm:top-8 sm:-left-6 z-20 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 sm:px-4 py-2 text-xs font-bold text-[#082253] shadow-soft border border-[#CED3DD] backdrop-blur-md">
                  <span className="flex size-2 rounded-full bg-[#00C781] animate-pulse" />
                  <span>Méditation du jour</span>
                  <span className="font-extrabold text-[#3C76F1] bg-[#ECF1FE] px-2 py-0.5 rounded-lg text-[11px]">En ligne</span>
                </div>

                {/* Floating UI Badge 2: Mid-Right "Audio & Prière" */}
                <div className="absolute top-1/2 -right-2 sm:-right-6 -translate-y-1/2 z-20 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 sm:px-4 py-2 text-xs font-bold text-[#082253] shadow-soft border border-[#C5D6FB] backdrop-blur-md">
                  <Volume2 className="size-4 text-[#3C76F1]" />
                  <span>Écoute audio</span>
                  <span className="text-[10px] text-[#6B7A98]">5 min</span>
                </div>

                {/* Floating UI Badge 3: Bottom-Left "Série 14 jours" */}
                <div className="absolute bottom-8 -left-2 sm:bottom-12 sm:-left-6 z-20 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 sm:px-4 py-2 text-xs font-bold text-[#082253] shadow-soft border border-[#CED3DD] backdrop-blur-md">
                  <Flame className="size-4 text-[#FFBB38]" />
                  <span className="font-black">14 jours</span>
                  <span className="text-[#6B7A98] font-medium text-[11px]">de fidélité</span>
                </div>

                {/* Soft Drop Shadow under the tilted phone */}
                <div className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-8 sm:h-10 bg-black/15 blur-2xl rounded-full -z-10 pointer-events-none" />

                {/* Realistic 3D Tilted Phone Image */}
                <div className="relative w-full flex items-center justify-center">
                  <Image
                    src="/SVG_PHONE.png"
                    alt="RDV The App - Maquette Smartphone de la méditation quotidienne"
                    width={520}
                    height={980}
                    priority
                    className="w-full h-auto max-h-[480px] sm:max-h-[560px] lg:max-h-[640px] object-contain drop-shadow-[0_20px_40px_rgba(60,118,241,0.22)] select-none"
                  />
                </div>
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
