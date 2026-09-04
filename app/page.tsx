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
  Palette,
  Check,
  Flame,
  Clock,
  ExternalLink,
} from 'lucide-react'

// Pinterest 2026 Color Swatches Definition
const PINTEREST_PALETTE = [
  {
    id: 'wasabi',
    name: 'Wasabi',
    hex: '#E9F056',
    rgb: '233, 240, 86',
    role: 'Énergie & Vitalité',
    desc: 'Lueur acidulée, badges dynamiques et signaux en direct pour capter la jeunesse.',
    textColor: '#2A2E05',
    buttonColor: '#E9F056',
    ringColor: 'ring-[#E9F056]',
    bgTint: 'bg-[#FBFDEB]',
  },
  {
    id: 'orange-topaze',
    name: 'Orange Topaze',
    hex: '#FF5C34',
    rgb: '255, 92, 52',
    role: 'Action & CTA',
    desc: 'Chaleur solaire africaine, boutons d’action principaux et appels transformateurs.',
    textColor: '#ffffff',
    buttonColor: '#FF5C34',
    ringColor: 'ring-[#FF5C34]',
    bgTint: 'bg-[#FFF2EE]',
  },
  {
    id: 'cool-blue',
    name: 'Cool Blue',
    hex: '#D7EFFF',
    rgb: '215, 239, 255',
    role: 'Paix & Contemplation',
    desc: 'Fraîcheur céleste, atmosphère apaisante pour le silence et la méditation.',
    textColor: '#1B4965',
    buttonColor: '#D7EFFF',
    ringColor: 'ring-[#D7EFFF]',
    bgTint: 'bg-[#F0F8FF]',
  },
  {
    id: 'cassis',
    name: 'Cassis',
    hex: '#351E28',
    rgb: '53, 30, 40',
    role: 'Ancrage & Typographie',
    desc: 'Aubergine mûre profonde, typographie éditoriale luxueuse et structure solide.',
    textColor: '#ffffff',
    buttonColor: '#351E28',
    ringColor: 'ring-[#351E28]',
    bgTint: 'bg-[#F7EFF3]',
  },
  {
    id: 'vert-sauge',
    name: 'Vert Sauge',
    hex: '#AEB8A0',
    rgb: '174, 184, 160',
    role: 'Sérénité & Parole',
    desc: 'Teinte botanique apaisante, bordures feutrées et enracinement dans l’Écriture.',
    textColor: '#2D3823',
    buttonColor: '#AEB8A0',
    ringColor: 'ring-[#AEB8A0]',
    bgTint: 'bg-[#F3F6F0]',
  },
]

// 4 Pedagogical Steps for Interactive Simulator
const SIMULATOR_STEPS = [
  {
    step: 1,
    title: 'Pause & Prière',
    sub: 'Silence & Respiration',
    verse: '« Arrêtez, et sachez que je suis Dieu. » — Psaume 46:11',
    excerpt: 'Pose ton téléphone quelques secondes. Respire profondément. Remets cette journée entre les mains du Père avant de lire.',
    theme: 'cassis',
    badgeBg: 'bg-[#351E28]',
    badgeText: 'text-[#F7EFF3]',
    cardBorder: 'border-[#351E28]/25',
    accentColor: '#351E28',
    bgClass: 'bg-[#F7EFF3]',
  },
  {
    step: 2,
    title: 'Lis la Bible',
    sub: 'Parole Vivante',
    verse: '« Ta parole est une lampe à mes pieds, une lumière sur mon sentier. » — Psaume 119:105',
    excerpt: 'Lecture du texte du jour en Segond 21. Observe les verbes clés, les promesses divines et la situation des disciples.',
    theme: 'vert-sauge',
    badgeBg: 'bg-[#47533B]',
    badgeText: 'text-[#F3F6F0]',
    cardBorder: 'border-[#AEB8A0]',
    accentColor: '#AEB8A0',
    bgClass: 'bg-[#F3F6F0]',
  },
  {
    step: 3,
    title: 'Médite',
    sub: 'Éclairage du Cœur',
    verse: '« Que ces paroles restent gravées dans ton cœur. » — Deutéronome 6:6',
    excerpt: 'Comment ce passage résonne avec mes amitiés, mes études, mes inquiétudes ? Qu’est-ce que Dieu me chuchote aujourd’hui ?',
    theme: 'cool-blue',
    badgeBg: 'bg-[#1B4965]',
    badgeText: 'text-[#D7EFFF]',
    cardBorder: 'border-[#D7EFFF]',
    accentColor: '#1B4965',
    bgClass: 'bg-[#D7EFFF]/40',
  },
  {
    step: 4,
    title: 'Vis-le',
    sub: 'Action du Jour',
    verse: '« Mettez en pratique la parole, et ne vous contentez pas de l’écouter. » — Jacques 1:22',
    excerpt: 'Un défi pratique : envoie un message d’encouragement à un ami isolé et pardonne à celui qui t’a blessé.',
    theme: 'orange-topaze',
    badgeBg: 'bg-[#FF5C34]',
    badgeText: 'text-white',
    cardBorder: 'border-[#FF5C34]/40',
    accentColor: '#FF5C34',
    bgClass: 'bg-[#FFF2EE]',
  },
]

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeStep, setActiveStep] = useState<number>(1)
  const [selectedColor, setSelectedColor] = useState<string>('wasabi')

  const currentStepData = SIMULATOR_STEPS.find((s) => s.step === activeStep) || SIMULATOR_STEPS[0]
  const currentColorData = PINTEREST_PALETTE.find((c) => c.id === selectedColor) || PINTEREST_PALETTE[0]

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF9F5] text-[#351E28] selection:bg-[#E9F056] selection:text-[#351E28] overflow-x-hidden font-sans">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-50 border-b border-[#E8E4DD] bg-[#FAF9F5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="grid size-9 place-items-center rounded-2xl bg-[#351E28] text-sm font-black text-[#E9F056] shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
              R
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <p className="text-base font-black tracking-tight text-[#351E28]">RDV The App</p>
                <span className="size-2 rounded-full bg-[#E9F056] border border-[#351E28]/30 animate-pulse" />
              </div>
              <p className="text-[11px] text-[#6B5F64] font-medium hidden xs:block">
                Ligue pour la Lecture de la Bible · 14 Pays
              </p>
            </div>
          </Link>

          {/* Center Navigation Links (desktop) */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-xs font-bold uppercase tracking-wider text-[#351E28]/80">
            <a href="#palette" className="transition-colors hover:text-[#FF5C34]">
              Palette 2026
            </a>
            <a href="#pedagogie" className="transition-colors hover:text-[#FF5C34]">
              Pédagogie 4 Étapes
            </a>
            <a href="#simulateur" className="transition-colors hover:text-[#FF5C34]">
              Simulateur
            </a>
            <a href="#pays" className="transition-colors hover:text-[#FF5C34]">
              14 Pays
            </a>
            <a href="#fonctionnalites" className="transition-colors hover:text-[#FF5C34]">
              Éditeur
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/connexion"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5C34] px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-[#FF5C34]/25 transition-all hover:bg-[#E84920] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              <span>Se connecter</span>
              <ArrowRight className="size-3.5 text-[#E9F056]" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="grid size-9 place-items-center rounded-xl border border-[#E8E4DD] bg-white text-[#351E28] md:hidden shadow-xs hover:bg-[#F7EFF3] transition-colors"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5 text-[#351E28]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#E8E4DD] bg-white/95 px-4 py-5 backdrop-blur-lg shadow-lg animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-3 text-sm font-bold text-[#351E28]">
              <a
                href="#palette"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F7EFF3] hover:text-[#FF5C34]"
              >
                Palette Pinterest 2026
              </a>
              <a
                href="#pedagogie"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F7EFF3] hover:text-[#FF5C34]"
              >
                Pédagogie 4 Étapes
              </a>
              <a
                href="#simulateur"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F7EFF3] hover:text-[#FF5C34]"
              >
                Simulateur en Direct
              </a>
              <a
                href="#pays"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F7EFF3] hover:text-[#FF5C34]"
              >
                14 Pays d&apos;Afrique
              </a>
              <a
                href="#fonctionnalites"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F7EFF3] hover:text-[#FF5C34]"
              >
                Fonctionnalités Éditeur
              </a>
              <div className="pt-2 border-t border-[#E8E4DD]">
                <Link
                  href="/connexion"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5C34] py-3 text-sm font-extrabold text-white shadow-md shadow-[#FF5C34]/25"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#E9F056]" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION WITH PINTEREST 2026 ATMOSPHERE */}
      <section className="relative isolate overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-[#E8E4DD] bg-[#FAF9F5]">
        {/* Ambient Color Glows (Wasabi, Topaze, Cool Blue) */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-16 right-1/4 size-96 rounded-full bg-[#E9F056]/25 blur-3xl animate-drift-slow" />
          <div className="absolute top-1/3 right-10 size-80 rounded-full bg-[#FF5C34]/15 blur-3xl animate-glow-pulse" />
          <div className="absolute -bottom-10 left-10 size-96 rounded-full bg-[#D7EFFF]/60 blur-3xl animate-drift-slow" />
          <div className="absolute top-10 left-1/4 size-72 rounded-full bg-[#AEB8A0]/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
              {/* Top Pill / Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#AEB8A0]/60 bg-white/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#351E28] shadow-xs backdrop-blur-xs">
                <span className="size-2.5 rounded-full bg-[#E9F056] border border-[#351E28]/40 animate-pulse" />
                <span>Nouvelle Identité Pinterest 2026</span>
                <span className="rounded-full bg-[#FF5C34] px-2 py-0.5 text-[10px] font-black text-white">
                  365 Jours
                </span>
              </div>

              {/* Massive Bold Headline */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[56px] xl:text-[66px] font-black tracking-[-0.035em] text-[#351E28] leading-[1.06]">
                Donnez vie à la méditation{' '}
                <span className="relative inline-block px-3 py-0.5 mt-1 sm:mt-0">
                  <span className="absolute inset-0 bg-[#E9F056] -rotate-1 rounded-2xl shadow-xs -z-10" />
                  <span className="text-[#351E28]">de chaque jour</span>
                </span>
              </h1>

              {/* Editorial Subtitle */}
              <p className="text-base sm:text-lg lg:text-xl text-[#6B5F64] leading-relaxed max-w-xl font-normal">
                Plateforme d&apos;édition et de publication de RDV The App : composez les 4 étapes
                quotidiennes qui accompagnent des milliers de jeunes à travers les{' '}
                <strong className="font-extrabold text-[#351E28]">14 pays d&apos;Afrique francophone</strong>.
              </p>

              {/* Call To Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/connexion"
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-[#FF5C34] px-7 sm:px-9 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-[#FF5C34]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E84920] hover:shadow-xl hover:shadow-[#FF5C34]/40 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#E9F056] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#simulateur"
                  className="inline-flex h-13 items-center justify-center rounded-full border-2 border-[#AEB8A0] bg-white/90 px-6 sm:px-8 text-sm sm:text-base font-bold text-[#351E28] shadow-xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#351E28] hover:bg-[#F7EFF3] text-center"
                >
                  Tester le simulateur
                </a>
              </div>

              {/* Quick Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 border-t border-[#E8E4DD] pt-6 max-w-xl">
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#351E28]">
                      14
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#FF5C34]">
                      Pays
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#6B5F64] font-medium mt-0.5">
                    Afrique francophone
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#351E28]">
                      365
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#AEB8A0]">
                      Jours
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#6B5F64] font-medium mt-0.5">
                    Parcours continu
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#351E28]">
                      4
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#1B4965]">
                      Étapes
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#6B5F64] font-medium mt-0.5">
                    Pédagogie de foi
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Phone Container with Live Dynamic Step Cards */}
            <div className="lg:col-span-5 relative flex flex-col items-center justify-center pt-6 lg:pt-0">
              {/* Dynamic Glow matching active step */}
              <div
                className="absolute -inset-6 rounded-full blur-3xl opacity-40 transition-all duration-500 pointer-events-none"
                style={{
                  backgroundColor: currentStepData.accentColor,
                }}
              />

              {/* Step Quick Switcher Pills above the phone */}
              <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-[#E8E4DD] shadow-md mb-4 z-20">
                {SIMULATOR_STEPS.map((s) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(s.step)}
                    className={`px-3 py-1 text-xs font-extrabold rounded-full transition-all ${
                      activeStep === s.step
                        ? `${s.badgeBg} ${s.badgeText} shadow-sm scale-105`
                        : 'text-[#6B5F64] hover:text-[#351E28] hover:bg-[#F3F1EC]'
                    }`}
                  >
                    {s.step}. {s.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Floating Phone with Interactive Content */}
              <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[370px] animate-float-slow">
                {/* Floating Top Badge */}
                <div className="absolute -top-3 -left-3 z-30 animate-float-badge-1 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 py-1.5 text-xs font-black text-[#351E28] shadow-md border border-[#E8E4DD]">
                  <span className="size-2 rounded-full bg-[#E9F056] border border-[#351E28]/40 animate-pulse" />
                  <span>Étape {activeStep} / 4</span>
                </div>

                {/* Floating Bottom Badge */}
                <div className="absolute -bottom-3 -right-3 z-30 animate-float-badge-2 inline-flex items-center gap-2 rounded-2xl bg-[#FF5C34] px-3.5 py-1.5 text-xs font-black text-white shadow-md">
                  <span>En direct</span>
                  <span className="rounded-full bg-white/20 px-1.5 py-0.2 text-[10px]">14 pays</span>
                </div>

                {/* Phone Realistic Frame */}
                <div className="relative rounded-[42px] border-[10px] border-[#351E28] bg-white overflow-hidden shadow-2xl shadow-[#351E28]/25 aspect-[9/18] flex flex-col">
                  {/* Speaker notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#351E28] rounded-full z-40" />

                  {/* Phone Header Banner */}
                  <div className="pt-8 pb-3 px-4 border-b border-[#E8E4DD] bg-[#FAF9F5] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-lg bg-[#351E28] text-[10px] font-black text-[#E9F056]">
                        R
                      </span>
                      <span className="text-xs font-black text-[#351E28]">RDV The App</span>
                    </div>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#E9F056] text-[#351E28]">
                      Aujourd&apos;hui
                    </span>
                  </div>

                  {/* Phone Screen Dynamic Body */}
                  <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto space-y-3 bg-[#FAF9F5]">
                    {/* Featured Today Card */}
                    <div className={`p-4 rounded-2xl border ${currentStepData.cardBorder} ${currentStepData.bgClass} space-y-2 transition-all duration-300`}>
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${currentStepData.badgeBg} ${currentStepData.badgeText}`}>
                          Étape {currentStepData.step} : {currentStepData.sub}
                        </span>
                        <Sparkles className="size-3.5 text-[#FF5C34]" />
                      </div>
                      <h4 className="text-base font-black text-[#351E28] leading-tight">
                        {currentStepData.title}
                      </h4>
                      <p className="text-[11px] font-serif italic text-[#351E28]/90 leading-snug border-l-2 border-[#FF5C34] pl-2">
                        {currentStepData.verse}
                      </p>
                      <p className="text-[11px] text-[#6B5F64] leading-relaxed pt-1">
                        {currentStepData.excerpt}
                      </p>
                    </div>

                    {/* Step Navigation Dots */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#E8E4DD]">
                      <span className="text-[10px] font-bold text-[#6B5F64]">
                        Progression : {activeStep * 25}%
                      </span>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map((dot) => (
                          <span
                            key={dot}
                            className={`size-2 rounded-full transition-all ${
                              activeStep === dot
                                ? 'w-5 bg-[#FF5C34]'
                                : 'bg-[#AEB8A0]/50'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION PALETTE PINTEREST 2026 INTERACTIVE SHOWCASE */}
      <section id="palette" className="relative isolate overflow-hidden bg-white py-16 sm:py-24 border-b border-[#E8E4DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F5] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#351E28] mb-3 border border-[#E8E4DD]">
              <Palette className="size-3.5 text-[#FF5C34]" />
              <span>La Palette Pinterest 2026</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#351E28]">
              Une harmonie chromatique{' '}
              <span className="text-[#FF5C34]">d&apos;un tout au tout</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#6B5F64] leading-relaxed">
              5 nuances soigneusement calibrées pour créer une identité vibrante, élégante et profondément adaptée à la jeunesse d&apos;Afrique.
            </p>
          </div>

          {/* 5 Swatches Cards Grid (replicating the Pinterest pin buttons & cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {PINTEREST_PALETTE.map((swatch) => {
              const isSelected = selectedColor === swatch.id
              return (
                <div
                  key={swatch.id}
                  onClick={() => setSelectedColor(swatch.id)}
                  className={`group cursor-pointer relative flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 shadow-sm border ${
                    isSelected
                      ? `ring-4 ${swatch.ringColor} border-transparent shadow-lg`
                      : 'border-[#E8E4DD] hover:border-[#351E28]/40'
                  } ${swatch.bgTint}`}
                >
                  <div className="space-y-4">
                    {/* Header with button simulation */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#6B5F64]">
                        2026
                      </span>
                      {/* Textile Button Mockup from the Pinterest reference */}
                      <div
                        className="size-8 rounded-full shadow-md flex items-center justify-center border-2 border-white/80 transition-transform group-hover:scale-110"
                        style={{ backgroundColor: swatch.hex }}
                      >
                        <div className="grid grid-cols-2 gap-1 p-1">
                          <span className="size-1 rounded-full bg-white/70" />
                          <span className="size-1 rounded-full bg-white/70" />
                          <span className="size-1 rounded-full bg-white/70" />
                          <span className="size-1 rounded-full bg-white/70" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-[#351E28] tracking-tight">
                        {swatch.name}
                      </h3>
                      <p className="text-xs font-mono font-bold text-[#6B5F64] mt-0.5">
                        {swatch.hex}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#351E28]/10">
                      <p className="text-xs font-bold text-[#351E28]">{swatch.role}</p>
                      <p className="text-[11px] text-[#6B5F64] mt-1 leading-snug">
                        {swatch.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#351E28]/10 flex items-center justify-between text-[10px] font-extrabold text-[#351E28]">
                    <span>RGB {swatch.rgb}</span>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 text-[#FF5C34]">
                        <Check className="size-3" /> Actif
                      </span>
                    ) : (
                      <span className="text-[#6B5F64] group-hover:text-[#351E28]">Explorer</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Dynamic Explanatory Banner for Selected Color */}
          <div className="mt-8 rounded-3xl border border-[#E8E4DD] bg-[#FAF9F5] p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="size-12 rounded-2xl shadow-md flex items-center justify-center text-sm font-black border border-white"
                style={{
                  backgroundColor: currentColorData.hex,
                  color: currentColorData.textColor,
                }}
              >
                ●
              </div>
              <div>
                <p className="text-sm font-black text-[#351E28]">
                  {currentColorData.name} ({currentColorData.hex}) — {currentColorData.role}
                </p>
                <p className="text-xs text-[#6B5F64] mt-0.5 max-w-2xl">
                  {currentColorData.desc} Cette couleur est intégrée à travers toutes les pages du tableau de bord, de l&apos;éditeur et des Bibles.
                </p>
              </div>
            </div>
            <Link
              href="/editeur"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#351E28] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#FF5C34] transition-colors"
            >
              <span>Voir dans l&apos;éditeur</span>
              <ArrowRight className="size-3.5 text-[#E9F056]" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION PÉDAGOGIE 4 ÉTAPES */}
      <section id="pedagogie" className="relative isolate overflow-hidden bg-[#FAF9F5] py-16 sm:py-24 border-b border-[#E8E4DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#351E28] mb-3 border border-[#E8E4DD]">
              <BookmarkCheck className="size-3.5 text-[#FF5C34]" />
              <span>La Méthode LLB</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#351E28]">
              4 étapes quotidiennes pour{' '}
              <span className="text-[#FF5C34]">nourrir la foi</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#6B5F64] leading-relaxed">
              Une progression spirituelle éprouvée, structurée pour que chaque jeune puisse s&apos;arrêter, écouter, comprendre et agir.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {/* Étape 1: Fais une pause (Cassis) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#351E28]/20 bg-[#F7EFF3] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
              <div className="space-y-4">
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-xs">
                  <Image
                    src="/step-1-pause.jpg"
                    alt="Étape 1 : Moment de pause et calme intérieur"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-[#351E28]/80 px-2 py-0.5 text-[10px] font-bold text-[#F7EFF3] backdrop-blur-xs">
                    Calme &amp; Recueillement
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#351E28] text-sm font-black text-[#E9F056] shadow-xs">
                    1
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#351E28] shadow-xs border border-[#351E28]/10">
                    Fais une pause
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-[#351E28]">Silence &amp; Prière</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5F64]">
                    Faire le calme intérieur, éteindre les bruits et confier sa journée à Dieu avant d&apos;ouvrir les Écritures.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#351E28]/10">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#351E28] shadow-xs">
                  <Heart className="size-3 text-[#FF5C34]" />
                  <span>« Respire. Dieu est là avec toi. »</span>
                </div>
              </div>
            </div>

            {/* Étape 2: Lis la Bible (Vert Sauge) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#AEB8A0] bg-[#F3F6F0] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
              <div className="space-y-4">
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-xs">
                  <Image
                    src="/step-2-bible.jpg"
                    alt="Étape 2 : Lecture attentive de la Bible ouverte"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-[#47533B]/80 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                    Lecture des Écritures
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#47533B] text-sm font-black text-[#E9F056] shadow-xs">
                    2
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#47533B] shadow-xs border border-[#AEB8A0]/40">
                    Lis la Bible
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-[#351E28]">Texte des Écritures</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5F64]">
                    Intégration directe du passage dans la version adaptée (Segond 21, BDS, Français Courant, NFC) avec questions d&apos;observation.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#AEB8A0]/40">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#47533B] shadow-xs">
                  <BookOpen className="size-3 text-[#47533B]" />
                  <span>« Que dit ce texte sur Jésus ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 3: Médite (Cool Blue) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D7EFFF] bg-[#F0F8FF] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
              <div className="space-y-4">
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-xs">
                  <Image
                    src="/step-3-medite.jpg"
                    alt="Étape 3 : Écriture et réflexion dans un carnet personnel"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-[#1B4965]/80 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                    Réflexion &amp; Carnet
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#1B4965] text-sm font-black text-[#D7EFFF] shadow-xs">
                    3
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#1B4965] shadow-xs border border-[#D7EFFF]">
                    Médite
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-[#351E28]">Éclairage &amp; Sens</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5F64]">
                    Un commentaire vivant, percutant et ancré dans les vrais défis des adolescents et jeunes adultes.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D7EFFF]">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#1B4965] shadow-xs">
                  <Compass className="size-3 text-[#1B4965]" />
                  <span>« Comment cela éclaire ma vie ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 4: Vis-le (Orange Topaze) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FF5C34]/40 bg-[#FFF2EE] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
              <div className="space-y-4">
                <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/60 shadow-xs">
                  <Image
                    src="/step-4-vis-le.jpg"
                    alt="Étape 4 : Vivre sa foi concrètement en communauté"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 rounded-lg bg-[#FF5C34]/80 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                    Action Quotidienne
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-2xl bg-[#FF5C34] text-sm font-black text-white shadow-xs">
                    4
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#FF5C34] shadow-xs border border-[#FF5C34]/30">
                    Vis-le
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-[#351E28]">Mise en pratique</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5F64]">
                    Un défi pratique, un sujet de prière ou une décision pour incarner la foi dans ses relations, l&apos;école ou le travail.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#FF5C34]/30">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#FF5C34] shadow-xs">
                  <Send className="size-3 text-[#FF5C34]" />
                  <span>« Pose un geste d&apos;amour aujourd&apos;hui. »</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14 PAYS & 365 JOURS */}
      <section id="pays" className="relative isolate overflow-hidden bg-white py-16 sm:py-24 border-b border-[#E8E4DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Card 1: 14 Pays */}
            <div className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E4DD] bg-[#FAF9F5] p-6 sm:p-10 shadow-sm">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-[#351E28]">
                    14
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F056] px-3.5 py-1 text-xs font-black text-[#351E28]">
                    <span className="size-2 rounded-full bg-[#351E28] animate-pulse" />
                    Panafricain
                  </span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-[#351E28]">
                  Pays d&apos;Afrique francophone unis chaque matin
                </h3>
                <p className="mt-2 text-sm text-[#6B5F64] leading-relaxed">
                  Du Golfe de Guinée aux plateaux de l&apos;Océan Indien, des milliers de jeunes ouvrent la même méditation synchronisée, rédigée par des équipiers locaux de la Ligue.
                </p>

                {/* Country Tags Cloud */}
                <div className="mt-6 flex flex-wrap gap-2 pt-2">
                  {[
                    'Bénin',
                    'Burkina Faso',
                    'Burundi',
                    'Cameroun',
                    'Centrafrique',
                    'Congo',
                    'Côte d’Ivoire',
                    'Gabon',
                    'Guinée',
                    'Madagascar',
                    'Mali',
                    'Niger',
                    'RDC',
                    'Sénégal',
                    'Tchad',
                    'Togo',
                  ].map((country) => (
                    <span
                      key={country}
                      className="inline-flex items-center gap-1 rounded-full border border-[#AEB8A0]/60 bg-white px-3 py-1 text-xs font-bold text-[#351E28] shadow-xs hover:border-[#FF5C34] transition-colors"
                    >
                      <span className="size-1.5 rounded-full bg-[#FF5C34]" />
                      {country}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E4DD] flex items-center justify-between text-xs text-[#6B5F64] font-bold">
                <span>Réseau LLB Afrique Francophone</span>
                <span className="text-[#FF5C34]">Diffusion instantanée</span>
              </div>
            </div>

            {/* Card 2: 365 Jours Continu */}
            <div className="lg:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#351E28] p-6 sm:p-10 shadow-lg text-white">
              <div className="absolute top-0 right-0 size-64 rounded-full bg-[#FF5C34]/20 blur-3xl pointer-events-none" />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-[#E9F056]">
                    365
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9F056]/30 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#E9F056]">
                    <span className="size-2 rounded-full bg-[#E9F056] animate-pulse" />
                    Sans interruption
                  </span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Jours de parcours par an
                </h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                  52 semaines de méditations thématiques, programmées à l&apos;avance pour nourrir la foi dans la durée sans aucun jour blanc.
                </p>

                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-xs font-bold text-white">
                    <span className="flex items-center gap-2">
                      <Calendar className="size-4 text-[#E9F056]" />
                      52 thématiques annuelles
                    </span>
                    <span className="text-[#E9F056]">100% couvert</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-xs font-bold text-white">
                    <span className="flex items-center gap-2">
                      <Users className="size-4 text-[#D7EFFF]" />
                      Équipe collaborative LLB
                    </span>
                    <span className="text-[#D7EFFF]">Multi-auteurs</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-xs font-bold text-white">
                    <span className="flex items-center gap-2">
                      <Sparkles className="size-4 text-[#FF5C34]" />
                      Synchronisation automatique
                    </span>
                    <span className="text-[#FF5C34]">Temps réel</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/60 font-bold">
                <span>Calendrier interactif 365j</span>
                <span className="text-[#E9F056]">0 jour d&apos;interruption</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION ÉDITEUR & APPEL À SE CONNECTER */}
      <section id="fonctionnalites" className="relative isolate overflow-hidden bg-[#FAF9F5] py-16 sm:py-24 border-b border-[#E8E4DD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#351E28] mb-3 border border-[#E8E4DD]">
              <Sparkles className="size-3.5 text-[#FF5C34]" />
              <span>Outils Éditoriaux</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#351E28]">
              Une plateforme taillée pour{' '}
              <span className="text-[#FF5C34]">la rédaction</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base lg:text-lg text-[#6B5F64] leading-relaxed">
              Tout a été pensé pour que les auteurs et coordinateurs puissent créer avec plaisir et rapidité.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 mb-12 sm:mb-16">
            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-7 shadow-sm space-y-4 hover:-translate-y-1 transition-all">
              <div className="size-12 rounded-2xl bg-[#FFF2EE] text-[#FF5C34] grid place-items-center font-black">
                <BookOpen className="size-6" />
              </div>
              <h3 className="text-xl font-black text-[#351E28]">Éditeur 4 Étapes</h3>
              <p className="text-xs sm:text-sm text-[#6B5F64] leading-relaxed">
                Chaque étape a sa colonne dédiée avec insertion de passages bibliques, calcul du temps de lecture et validation instantanée.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-7 shadow-sm space-y-4 hover:-translate-y-1 transition-all">
              <div className="size-12 rounded-2xl bg-[#FBFDEB] text-[#351E28] grid place-items-center font-black border border-[#E9F056]">
                <Calendar className="size-6 text-[#FF5C34]" />
              </div>
              <h3 className="text-xl font-black text-[#351E28]">Calendrier 365 Jours</h3>
              <p className="text-xs sm:text-sm text-[#6B5F64] leading-relaxed">
                Vue mensuelle interactive des 12 mois de 2026 : suivez le statut de publication et repérez immédiatement les dates à finaliser.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-7 shadow-sm space-y-4 hover:-translate-y-1 transition-all">
              <div className="size-12 rounded-2xl bg-[#F0F8FF] text-[#1B4965] grid place-items-center font-black border border-[#D7EFFF]">
                <Send className="size-6 text-[#1B4965]" />
              </div>
              <h3 className="text-xl font-black text-[#351E28]">Notification &amp; Push</h3>
              <p className="text-xs sm:text-sm text-[#6B5F64] leading-relaxed">
                Préparez les notifications push envoyées chaque matin sur les téléphones des jeunes avec prévisualisation fidèle.
              </p>
            </div>
          </div>

          {/* Grand Call-To-Action Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-[#351E28] p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            <div className="absolute top-0 right-0 size-96 rounded-full bg-[#FF5C34]/30 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 size-80 rounded-full bg-[#E9F056]/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#E9F056] backdrop-blur-md">
                <span className="size-2 rounded-full bg-[#E9F056] animate-pulse" />
                <span>Plateforme de Rédaction &amp; Diffusion</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Prêt à inspirer la jeunesse{' '}
                <span className="text-[#FF5C34]">chaque matin ?</span>
              </h2>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl mx-auto">
                Rejoignez l&apos;équipe éditoriale pour composer, relire et programmer les méditations quotidiennes qui transforment la vie de milliers de jeunes.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/connexion"
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-[#FF5C34] px-8 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-[#FF5C34]/30 transition-all hover:bg-[#E84920] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#E9F056] transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/bibles"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 text-sm sm:text-base font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:-translate-y-0.5"
                >
                  Consulter les Bibles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-[#E8E4DD] bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-xl bg-[#351E28] text-xs font-black text-[#E9F056]">
              R
            </span>
            <p className="text-xs text-[#6B5F64]">
              <span className="font-extrabold text-[#351E28]">RDV The App</span> — Ligue pour la Lecture de la Bible · Afrique Francophone
            </p>
          </div>

          <p className="text-xs text-[#6B5F64] font-medium">
            Design Système Pinterest 2026 · Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}
