'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Feather,
  Globe2,
  Heart,
  Menu,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'

// The 4 pedagogical steps data for the interactive presentation
const PEDAGOGY_STEPS = [
  {
    number: '01',
    title: 'Fais une pause',
    tagline: 'Prends le temps de t’arrêter et de te recentrer.',
    description:
      'Faire le calme intérieur, couper les notifications et déposer les soucis de la journée devant Dieu avant d’ouvrir les Écritures.',
    verseOrPrompt: '« Respire. Dieu est là avec toi, maintenant. »',
    detailLabel: 'Silence & Prière',
    image: '/step-1-pause.jpg',
    color: '#8F93FF',
    badgeBg: 'bg-[#F0F1FF] text-[#5c60d8] border-[#D3D6FF]',
  },
  {
    number: '02',
    title: 'Lis la Bible',
    tagline: 'Découvre le passage biblique du jour.',
    description:
      'Un texte court, clair et contextualisé dans une version accessible (Segond 21, Français Courant, NFC) pour nourrir l’intelligence et le cœur.',
    verseOrPrompt: 'Jean 15:5 — « Je suis le cep, vous êtes les sarments. »',
    detailLabel: 'Texte des Écritures',
    image: '/step-2-bible.jpg',
    color: '#004D43',
    badgeBg: 'bg-[#EBFFF5] text-[#004D43] border-[#B8F5D8]',
  },
  {
    number: '03',
    title: 'Médite',
    tagline: 'Réfléchis au message et à ce qu’il signifie pour ta vie.',
    description:
      'Un commentaire vivant, percutant et sans jargon, écrit par des auteurs ancrés dans les réalités quotidiennes de la jeunesse africaine.',
    verseOrPrompt: '« Qu’est-ce que ce texte change dans ma façon d’aimer aujourd’hui ? »',
    detailLabel: 'Éclairage & Sens',
    image: '/step-3-medite.jpg',
    color: '#27EAA6',
    badgeBg: 'bg-[#E6FCF5] text-[#00705a] border-[#A2F4D7]',
  },
  {
    number: '04',
    title: 'Vis-le',
    tagline: 'Transforme la réflexion en action concrète.',
    description:
      'Un défi pratique, une parole à partager ou une décision immédiate pour que la méditation ne reste pas une idée, mais devienne un mode de vie.',
    verseOrPrompt: '« Pose un geste d’encouragement envers un ami avant ce soir. »',
    detailLabel: 'Action Concrète',
    image: '/step-4-vis-le.jpg',
    color: '#D0FF71',
    badgeBg: 'bg-[#F5FFDF] text-[#183132] border-[#E0FFA6]',
  },
]

// The 14 French-speaking African countries where RDV is published and read
const PANAFRICAN_COUNTRIES = [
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
]

// Editorial workflow steps
const EDITORIAL_WORKFLOW = [
  {
    step: '01',
    name: 'Rédiger',
    role: 'Auteurs de terrain',
    desc: 'Rédaction de méditations adaptées aux questionnements réels de la jeunesse.',
  },
  {
    step: '02',
    name: 'Relire',
    role: 'Comité pédagogique',
    desc: 'Harmonisation du ton, clarté stylistique et fidélité théologique.',
  },
  {
    step: '03',
    name: 'Valider',
    role: 'Responsables nationaux LLB',
    desc: 'Contrôle qualité et validation institutionnelle multi-pays.',
  },
  {
    step: '04',
    name: 'Programmer',
    role: 'Planification 365j',
    desc: 'Ordonnancement sans aucun jour blanc tout au long de l’année civile.',
  },
  {
    step: '05',
    name: 'Publier',
    role: 'Distribution instantanée',
    desc: 'Synchronisation cloud automatique sur les smartphones des jeunes.',
  },
]

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeStepIndex, setActiveStepIndex] = useState(0)

  const activeStep = PEDAGOGY_STEPS[activeStepIndex]

  return (
    <div className="min-h-dvh flex flex-col bg-[#F4FAF6] text-[#183132] selection:bg-[#D0FF71] selection:text-[#004D43] antialiased">
      {/* ========================================================================= */}
      {/* 1. NAVIGATION — LÉGÈRE, ÉLÉGANTE ET ÉPURÉE                                 */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-50 border-b border-[#d2ebe0]/80 bg-[#F4FAF6]/90 backdrop-blur-md transition-all">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand & Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="grid size-8 place-items-center rounded-xl bg-[#004D43] text-xs font-black text-[#D0FF71] shadow-xs transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-tight">
              <span className="text-sm sm:text-base font-black tracking-tight text-[#183132]">
                RDV
              </span>
              <span className="text-xs font-medium text-[#4e6b66] ml-1.5 hidden sm:inline">
                · The App
              </span>
            </div>
          </Link>

          {/* Center Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#183132]/80">
            <a href="#decouvrir" className="transition-colors hover:text-[#004D43]">
              Découvrir
            </a>
            <a href="#comment-ca-marche" className="transition-colors hover:text-[#004D43]">
              Comment ça marche
            </a>
            <a href="#mission" className="transition-colors hover:text-[#004D43]">
              La mission
            </a>
            <a href="#a-propos" className="transition-colors hover:text-[#004D43]">
              À propos
            </a>
          </nav>

          {/* Right Action: Se Connecter + CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="text-xs font-bold text-[#183132] hover:text-[#004D43] transition-colors px-2 py-1"
            >
              Se connecter
            </Link>

            <a
              href="#decouvrir"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs transition-all duration-150 hover:bg-[#183132] active:scale-[0.98]"
            >
              <span>Découvrir RDV</span>
              <ArrowRight className="size-3.5 text-[#D0FF71]" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="grid size-9 place-items-center rounded-xl border border-[#d2ebe0] bg-white text-[#183132] md:hidden shadow-2xs hover:bg-[#EBFFF5] transition-colors"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4 text-[#004D43]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#d2ebe0] bg-white px-5 py-5 shadow-lg animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-[#183132]">
              <a
                href="#decouvrir"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 transition-colors hover:bg-[#EBFFF5] hover:text-[#004D43]"
              >
                Découvrir
              </a>
              <a
                href="#comment-ca-marche"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 transition-colors hover:bg-[#EBFFF5] hover:text-[#004D43]"
              >
                Comment ça marche
              </a>
              <a
                href="#mission"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 transition-colors hover:bg-[#EBFFF5] hover:text-[#004D43]"
              >
                La mission
              </a>
              <a
                href="#a-propos"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 transition-colors hover:bg-[#EBFFF5] hover:text-[#004D43]"
              >
                À propos
              </a>

              <div className="pt-3 border-t border-[#d2ebe0] flex flex-col gap-2">
                <Link
                  href="/connexion"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl border border-[#004D43] py-2.5 text-xs font-bold text-[#004D43] transition-colors hover:bg-[#EBFFF5]"
                >
                  Se connecter
                </Link>
                <a
                  href="#decouvrir"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#004D43] py-2.5 text-xs font-bold text-[#D0FF71] shadow-xs"
                >
                  <span>Découvrir RDV</span>
                  <ArrowRight className="size-3.5" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* ========================================================================= */}
        {/* 2. HERO SECTION — CLAIR, IMPACTANT, COMPRIS EN MOINS DE 5 SECONDES         */}
        {/* ========================================================================= */}
        <section className="relative isolate overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-32 border-b border-[#d2ebe0]">
          {/* Subtle Warm Dawn Atmosphere Texture on the right */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute inset-y-0 right-0 w-full lg:w-3/5 overflow-hidden opacity-40 sm:opacity-65">
              <Image
                src="/hero-warm-dawn.jpg"
                alt="Aurore africaine lumineuse et chaleureuse sur la savane au lever du soleil"
                fill
                priority
                className="object-cover object-center filter blur-[0.5px]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to right, #F4FAF6 0%, rgba(244, 250, 246, 0.95) 20%, rgba(244, 250, 246, 0.45) 60%, rgba(244, 250, 246, 0.7) 100%)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#F4FAF6] via-transparent to-[#F4FAF6]" />
            </div>
            <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-[#F4FAF6]/90 lg:bg-transparent" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Column: Emotion, Message & Conversion */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
                {/* Discrete Label */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d2ebe0] bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#004D43] shadow-2xs backdrop-blur-xs">
                  <span className="size-1.5 rounded-full bg-[#27EAA6]" />
                  <span>Méditation Quotidienne · Ligue pour la Lecture de la Bible</span>
                </div>

                {/* Hero Headline — Court, Fort, Mémorable */}
                <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-black tracking-[-0.035em] text-[#183132] leading-[1.08] sm:leading-[1.04]">
                  Chaque jour,{' '}
                  <span className="block text-[#004D43]">un rendez-vous</span>{' '}
                  <span className="inline-block bg-[#D0FF71] text-[#004D43] px-3 py-0.5 rounded-2xl shadow-2xs mt-1 sm:mt-0">
                    avec Dieu.
                  </span>
                </h1>

                {/* Subtitle — Court & Précis */}
                <p className="text-base sm:text-lg text-[#324f4b] leading-relaxed max-w-xl font-normal">
                  RDV accompagne chaque jour les jeunes dans un temps de pause, de lecture de la
                  Bible, de méditation et de mise en pratique concrète.
                </p>

                {/* CTAs Hiérarchisés */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <a
                    href="#decouvrir"
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#004D43] px-7 text-sm font-bold text-[#D0FF71] shadow-md shadow-[#004D43]/20 transition-all duration-200 hover:bg-[#183132] hover:shadow-lg active:scale-[0.98]"
                  >
                    <span>Découvrir RDV</span>
                    <ArrowRight className="size-4 text-[#D0FF71] transition-transform duration-200 group-hover:translate-x-1" />
                  </a>

                  <Link
                    href="/connexion"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-[#d2ebe0] bg-white/95 px-6 text-sm font-bold text-[#183132] shadow-2xs backdrop-blur-xs transition-all duration-200 hover:bg-[#EBFFF5] hover:text-[#004D43] hover:border-[#004D43]/30"
                  >
                    Accès rédacteurs &amp; éditeurs
                  </Link>
                </div>
              </div>

              {/* Right Column: Hero Visual — Mockup Réaliste de Lecture */}
              <div className="lg:col-span-5 flex items-center justify-center pt-2 sm:pt-4 lg:pt-0">
                <div className="relative w-full max-w-[320px] sm:max-w-[350px]">
                  {/* Soft Background Glow */}
                  <div className="absolute -inset-4 rounded-3xl bg-[#27EAA6]/20 blur-2xl -z-10" />

                  {/* Editorial Smartphone Frame */}
                  <div className="relative rounded-[36px] border-4 border-[#183132] bg-white p-3 shadow-2xl">
                    {/* Speaker notch */}
                    <div className="mx-auto h-4 w-28 rounded-full bg-[#183132] mb-2" />

                    {/* App Screen Content */}
                    <div className="rounded-[26px] bg-[#F4FAF6] border border-[#d2ebe0] p-4 text-[#183132] space-y-3">
                      {/* Top App Header */}
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#4e6b66]">
                        <span className="text-[#004D43]">Aujourd&apos;hui · 31 août</span>
                        <span className="rounded-full bg-[#EBFFF5] px-2 py-0.5 text-[#004D43] text-[10px]">
                          3 min
                        </span>
                      </div>

                      {/* Meditation Hero Banner */}
                      <div className="rounded-2xl bg-[#004D43] p-4 text-white space-y-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#D0FF71]">
                          Méditation du jour
                        </span>
                        <h2 className="text-lg font-black leading-tight">Choix radical</h2>
                        <p className="text-[11px] text-[#EBFFF5]/90 line-clamp-2">
                          Demeurer en Christ, ce n’est pas un effort passif mais une décision vivante de chaque instant.
                        </p>
                      </div>

                      {/* 4 Steps Micro-Progress Tracker */}
                      <div className="rounded-2xl border border-[#d2ebe0] bg-white p-3 space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-bold">
                          <span className="text-[#4e6b66]">Progression</span>
                          <span className="text-[#004D43]">Étape 2 / 4</span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                          <div className="h-1.5 rounded-full bg-[#8F93FF]" />
                          <div className="h-1.5 rounded-full bg-[#004D43]" />
                          <div className="h-1.5 rounded-full bg-[#d2ebe0]" />
                          <div className="h-1.5 rounded-full bg-[#d2ebe0]" />
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-[#183132] pt-1">
                          <BookOpen className="size-3 text-[#004D43]" />
                          <span className="font-semibold">Jean 15:1-8 (Segond 21)</span>
                        </div>
                      </div>

                      {/* Action Pill */}
                      <div className="rounded-xl bg-[#EBFFF5] border border-[#27EAA6]/40 p-2.5 flex items-center justify-between text-[10px] font-bold text-[#004D43]">
                        <span>Défi pratique du jour</span>
                        <Check className="size-3 text-[#004D43]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. SOCIAL PROOF & CRÉDIBILITÉ — SOBRE ET ÉDITORIAL                          */}
        {/* ========================================================================= */}
        <section className="border-b border-[#d2ebe0] bg-white py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#d2ebe0]">
              {/* Stat 1 */}
              <div className="flex flex-col items-start sm:items-center sm:text-center pt-4 sm:pt-0 sm:px-6">
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-[#004D43]">
                  14 pays
                </span>
                <span className="mt-1 text-sm font-bold text-[#183132]">
                  Une communauté panafricaine
                </span>
                <p className="text-xs text-[#4e6b66] mt-0.5">
                  Des milliers de jeunes unis chaque matin dans la même lecture.
                </p>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col items-start sm:items-center sm:text-center pt-4 sm:pt-0 sm:px-6">
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-[#004D43]">
                  365 jours
                </span>
                <span className="mt-1 text-sm font-bold text-[#183132]">
                  Un rendez-vous quotidien
                </span>
                <p className="text-xs text-[#4e6b66] mt-0.5">
                  Un parcours spirituel continu, sans aucun jour blanc sur l’année.
                </p>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col items-start sm:items-center sm:text-center pt-4 sm:pt-0 sm:px-6">
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-[#004D43]">
                  4 étapes
                </span>
                <span className="mt-1 text-sm font-bold text-[#183132]">
                  Une méthode simple et profonde
                </span>
                <p className="text-xs text-[#4e6b66] mt-0.5">
                  De la pause intérieure à la mise en pratique dans la vie réelle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. SECTION « POURQUOI RDV ? » — LE PROBLÈME & LA RÉPONSE HUMAINE           */}
        {/* ========================================================================= */}
        <section id="mission" className="border-b border-[#d2ebe0] bg-[#F4FAF6] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#004D43]">
              Pourquoi RDV existe ?
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132] leading-tight text-balance">
              Dans un quotidien rempli de bruit, il devient difficile de prendre le temps de s’arrêter.
            </h2>

            <p className="text-base sm:text-lg text-[#4e6b66] leading-relaxed max-w-2xl mx-auto">
              Entre les notifications incessantes, les études et les défis du quotidien, la vie spirituelle
              est souvent la première à être bousculée. RDV a été conçu pour créer un sanctuaire quotidien,
              court et accessible pour :
            </p>

            {/* 4 Key Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
              <div className="rounded-2xl border border-[#d2ebe0] bg-white p-4 text-center shadow-2xs">
                <span className="text-sm font-bold text-[#8F93FF]">01</span>
                <h3 className="text-base font-black text-[#183132] mt-1">S’arrêter</h3>
                <p className="text-[11px] text-[#4e6b66] mt-1">Faire silence</p>
              </div>

              <div className="rounded-2xl border border-[#d2ebe0] bg-white p-4 text-center shadow-2xs">
                <span className="text-sm font-bold text-[#004D43]">02</span>
                <h3 className="text-base font-black text-[#183132] mt-1">Lire</h3>
                <p className="text-[11px] text-[#4e6b66] mt-1">Écouter la Parole</p>
              </div>

              <div className="rounded-2xl border border-[#d2ebe0] bg-white p-4 text-center shadow-2xs">
                <span className="text-sm font-bold text-[#00705a]">03</span>
                <h3 className="text-base font-black text-[#183132] mt-1">Réfléchir</h3>
                <p className="text-[11px] text-[#4e6b66] mt-1">Comprendre le sens</p>
              </div>

              <div className="rounded-2xl border border-[#d2ebe0] bg-white p-4 text-center shadow-2xs">
                <span className="text-sm font-bold text-[#183132]">04</span>
                <h3 className="text-base font-black text-[#183132] mt-1">Agir</h3>
                <p className="text-[11px] text-[#4e6b66] mt-1">Vivre sa foi</p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. LES 4 ÉTAPES — EXPÉRIENCE INTERACTIVE                                  */}
        {/* ========================================================================= */}
        <section id="comment-ca-marche" className="border-b border-[#d2ebe0] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#004D43]">
                La méthode
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132]">
                Un rendez-vous en 4 étapes.
              </h2>
              <p className="text-sm sm:text-base text-[#4e6b66]">
                Cliquez sur une étape pour découvrir comment elle se vit concrètement.
              </p>
            </div>

            {/* Desktop & Tablet: Interactive Stepper with Synchronized View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: 4 Step Buttons */}
              <div className="lg:col-span-6 space-y-3">
                {PEDAGOGY_STEPS.map((step, idx) => {
                  const isActive = idx === activeStepIndex
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-200 flex items-start gap-4 ${
                        isActive
                          ? 'border-[#004D43] bg-[#EBFFF5] shadow-sm'
                          : 'border-[#d2ebe0] bg-[#F4FAF6]/60 hover:bg-[#F4FAF6] hover:border-[#4e6b66]/30'
                      }`}
                    >
                      <span
                        className={`grid size-9 sm:size-10 place-items-center rounded-xl text-xs sm:text-sm font-black transition-colors ${
                          isActive
                            ? 'bg-[#004D43] text-[#D0FF71]'
                            : 'bg-white border border-[#d2ebe0] text-[#183132]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-base sm:text-lg font-black text-[#183132]">
                            {step.title}
                          </h3>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              isActive ? 'bg-white text-[#004D43]' : 'text-[#4e6b66]'
                            }`}
                          >
                            {step.detailLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-[#4e6b66] leading-relaxed">
                          {step.tagline}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Right: Real Interactive Step Card & Real Illustrative Photo */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[#d2ebe0] bg-[#F4FAF6] p-6 sm:p-8 space-y-5 shadow-sm">
                  {/* Real Photo Preview */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl border border-white shadow-2xs">
                    <Image
                      src={activeStep.image}
                      alt={activeStep.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-lg bg-black/50 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
                      Étape {activeStep.number} · {activeStep.detailLabel}
                    </span>
                  </div>

                  {/* Step Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-[#183132]">{activeStep.title}</h3>
                    <p className="text-sm text-[#4e6b66] leading-relaxed">
                      {activeStep.description}
                    </p>
                  </div>

                  {/* Quote / Scriptural Prompt */}
                  <div className="rounded-2xl border border-white bg-white p-4 shadow-2xs">
                    <p className="text-xs sm:text-sm font-semibold italic text-[#004D43]">
                      {activeStep.verseOrPrompt}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. SECTION « UNE EXPÉRIENCE PENSÉE POUR CHAQUE JOUR »                      */}
        {/* ========================================================================= */}
        <section id="decouvrir" className="border-b border-[#d2ebe0] bg-[#F4FAF6] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#004D43]">
                Expérience de lecture
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132]">
                Une expérience pensée pour chaque jour.
              </h2>
              <p className="text-sm sm:text-base text-[#4e6b66]">
                À quoi ressemble une vraie méditation RDV ? Voici l’anatomie d’un rendez-vous matinal.
              </p>
            </div>

            {/* Editorial Meditation Mockup */}
            <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-10 shadow-sm max-w-3xl mx-auto space-y-6">
              {/* Header Meta */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d2ebe0] pb-4">
                <div>
                  <span className="text-xs font-bold text-[#004D43]">Lundi 31 août 2026</span>
                  <h3 className="text-2xl font-black text-[#183132] tracking-tight">
                    Choix radical
                  </h3>
                </div>
                <span className="rounded-full bg-[#EBFFF5] px-3.5 py-1 text-xs font-bold text-[#004D43] border border-[#27EAA6]/40">
                  Jean 15:1-8
                </span>
              </div>

              {/* Scripture Passage Quote */}
              <div className="rounded-2xl border-l-4 border-[#004D43] bg-[#F4FAF6] p-4 sm:p-5">
                <span className="text-[11px] font-bold text-[#4e6b66] uppercase tracking-wider block mb-1">
                  Texte du jour (Segond 21)
                </span>
                <p className="text-sm sm:text-base font-serif italic text-[#183132] leading-relaxed">
                  « Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je
                  demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire. »
                </p>
              </div>

              {/* Reflection / Commentary */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#004D43]">
                  Éclairage &amp; Sens
                </span>
                <p className="text-sm text-[#324f4b] leading-relaxed">
                  Demeurer en Jésus, ce n’est pas un effort anxieux pour essayer d’être parfait. C’est
                  rester branché à la source, comme une branche sur son tronc. Face aux choix de tes
                  études, de tes amitiés et de ton avenir, où puises-tu ton énergie aujourd’hui ?
                </p>
              </div>

              {/* Action of the Day */}
              <div className="rounded-2xl bg-[#EBFFF5] border border-[#27EAA6]/40 p-4 flex items-start gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#004D43] text-xs font-black text-[#D0FF71]">
                  ✓
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#004D43]">Défi concret</h4>
                  <p className="text-xs sm:text-sm text-[#183132] mt-0.5 font-medium">
                    Prends 2 minutes avant de commencer ta journée pour confier à Dieu ta décision la plus importante de la semaine.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. DIMENSION AFRICAINE — UNE COMMUNAUTÉ QUI GRANDIT                       */}
        {/* ========================================================================= */}
        <section className="border-b border-[#d2ebe0] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#004D43]">
                Afrique francophone
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132]">
                Un même rendez-vous, des milliers de vies, à travers l’Afrique.
              </h2>
              <p className="text-sm sm:text-base text-[#4e6b66] leading-relaxed max-w-2xl mx-auto">
                Chaque matin, la même parole est lue et méditée par des étudiants, lycéens et jeunes professionnels
                de Dakar à Antananarivo, de Cotonou à Kinshasa.
              </p>
            </div>

            {/* Contemporary Elegant Country Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {PANAFRICAN_COUNTRIES.map((country) => (
                <div
                  key={country}
                  className="rounded-xl border border-[#d2ebe0] bg-[#F4FAF6] p-3 text-center transition-colors hover:border-[#004D43]/40 hover:bg-[#EBFFF5]"
                >
                  <span className="size-1.5 rounded-full bg-[#27EAA6] inline-block mb-1" />
                  <p className="text-xs font-bold text-[#183132] truncate">{country}</p>
                </div>
              ))}
            </div>

            {/* Quiet Real Impact Note */}
            <div className="text-center pt-2">
              <p className="text-xs text-[#4e6b66]">
                Produit et coordonné par le réseau des Ligues pour la Lecture de la Bible d’Afrique francophone.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 8. POUR LES ÉQUIPES ÉDITORIALES — LA RIGUEUR DU WORKFLOW                   */}
        {/* ========================================================================= */}
        <section id="a-propos" className="border-b border-[#d2ebe0] bg-[#F4FAF6] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#004D43]">
                Pour les équipes éditoriales
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132]">
                Chaque rendez-vous est préparé avec soin.
              </h2>
              <p className="text-sm sm:text-base text-[#4e6b66]">
                Derrière chaque méditation se trouve une véritable chaîne éditoriale collaborative et rigoureuse.
              </p>
            </div>

            {/* Workflow 5 Steps Graphic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {EDITORIAL_WORKFLOW.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#d2ebe0] bg-white p-5 space-y-2 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#004D43]">{item.step}</span>
                    <span className="text-[10px] font-bold text-[#4e6b66]">{item.role}</span>
                  </div>
                  <h3 className="text-base font-black text-[#183132]">{item.name}</h3>
                  <p className="text-xs text-[#4e6b66] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Reassurance Badge */}
            <div className="rounded-2xl border border-[#d2ebe0] bg-white p-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#183132]">Vous faites partie de l’équipe de rédaction ?</h4>
                <p className="text-xs text-[#4e6b66]">
                  Accédez directement à votre calendrier de composition et aux outils de relecture.
                </p>
              </div>
              <Link
                href="/connexion"
                className="shrink-0 rounded-full bg-[#004D43] px-5 py-2 text-xs font-bold text-[#D0FF71] transition-all hover:bg-[#183132]"
              >
                Ouvrir l’espace éditeur
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 9. CTA FINAL — ÉMOTIONNEL & CONVERSION                                    */}
        {/* ========================================================================= */}
        <section className="bg-[#183132] text-white py-16 sm:py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 size-80 rounded-full bg-[#004D43]/60 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 size-80 rounded-full bg-[#D0FF71]/15 blur-3xl pointer-events-none" />

          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6 relative z-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D0FF71]">
              Ton rendez-vous quotidien
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-balance">
              Et si aujourd’hui était le jour où tu prenais enfin le temps de t’arrêter ?
            </h2>

            <p className="text-sm sm:text-base text-[#EBFFF5]/80 max-w-xl mx-auto leading-relaxed">
              Quelques minutes chaque matin pour écouter, réfléchir et vivre une foi vivante.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#decouvrir"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#D0FF71] px-8 text-sm font-black text-[#183132] shadow-lg transition-all hover:bg-[#bcf255] active:scale-[0.98]"
              >
                Commencer mon rendez-vous
              </a>
              <Link
                href="/connexion"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 text-sm font-bold text-[#EBFFF5] backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Espace éditorial LLB
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ========================================================================= */}
      {/* 10. FOOTER — MINIMAL, CLAIR ET INSTITUTIONNEL LLB                         */}
      {/* ========================================================================= */}
      <footer className="border-t border-[#d2ebe0] bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-lg bg-[#004D43] text-xs font-black text-[#D0FF71]">
                R
              </span>
              <div>
                <p className="text-sm font-black text-[#183132]">RDV The App</p>
                <p className="text-[11px] text-[#4e6b66]">
                  Un rendez-vous quotidien avec Dieu.
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#4e6b66]">
              <a href="#decouvrir" className="hover:text-[#004D43] transition-colors">
                Découvrir
              </a>
              <a href="#comment-ca-marche" className="hover:text-[#004D43] transition-colors">
                Comment ça marche
              </a>
              <a href="#mission" className="hover:text-[#004D43] transition-colors">
                La mission
              </a>
              <a href="#a-propos" className="hover:text-[#004D43] transition-colors">
                À propos
              </a>
              <Link href="/connexion" className="hover:text-[#004D43] transition-colors">
                Espace éditeur
              </Link>
            </nav>
          </div>

          <div className="border-t border-[#d2ebe0]/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#4e6b66]">
            <p>
              Une production de la{' '}
              <strong className="font-semibold text-[#183132]">Ligue pour la Lecture de la Bible</strong> · Réseau Afrique Francophone.
            </p>
            <p>© 2026 RDV The App · Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
