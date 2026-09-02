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
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#F4FAF6] text-[#183132] selection:bg-[#D0FF71] selection:text-[#004D43]">
      {/* TOP NAVIGATION BAR - Chiron / Aeonik Modern Minimalist */}
      <header className="sticky top-0 z-40 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="grid size-9 place-items-center rounded-xl bg-[#004D43] text-sm font-black text-[#D0FF71] shadow-xs transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <p className="text-base font-bold tracking-tight text-[#183132]">RDV The App</p>
                <span className="size-1.5 rounded-full bg-[#27EAA6]" />
              </div>
              <p className="text-[11px] text-[#4e6b66] font-medium">Ligue pour la Lecture de la Bible</p>
            </div>
          </Link>

          {/* Center Navigation Links (desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#183132]/80">
            <a href="#pedagogie" className="transition-colors hover:text-[#004D43]">
              Pédagogie 4 Étapes
            </a>
            <a href="#fonctionnalites" className="transition-colors hover:text-[#004D43]">
              Fonctionnalités
            </a>
            <a href="#pays" className="transition-colors hover:text-[#004D43]">
              14 Pays d&apos;Afrique
            </a>
            <Link href="/bibles" className="transition-colors hover:text-[#004D43]">
              Bibles
            </Link>
          </nav>

          {/* Right: Se connecter button */}
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#004D43] px-5 py-2 text-xs font-bold text-[#D0FF71] shadow-xs transition-all hover:bg-[#183132] active:scale-[0.98]"
            >
              <span>Se connecter</span>
              <ArrowRight className="size-3.5 text-[#D0FF71]" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH CHIRON / AEONIK STYLE */}
      <section className="relative isolate overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 border-b border-[#d2ebe0] bg-[#F4FAF6]">
        {/* Soft Pastoral Background Texture on Right & Organic Ambient Atmosphere */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          {/* Landscape image restricted to the right side behind phone with soft fade */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-3/5 xl:w-7/12 overflow-hidden">
            <Image
              src="/hero-pastoral-bg.jpg"
              alt="Berger avec son troupeau dans un paysage pastoral verdoyant"
              fill
              priority
              className="object-cover object-center scale-105 filter blur-[1px] opacity-70 lg:opacity-80"
            />
            {/* Smooth left-to-right fade overlay so the left side seamlessly transitions to #F4FAF6 */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, #F4FAF6 0%, rgba(244, 250, 246, 0.88) 22%, rgba(244, 250, 246, 0.28) 60%, rgba(244, 250, 246, 0.5) 100%)',
              }}
            />
            {/* Top & bottom soft edge feathering into #F4FAF6 */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#F4FAF6] via-transparent to-[#F4FAF6]" />
          </div>

          {/* Left side guaranteed pure soft mint-white base overlay for optimal text contrast */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-[#F4FAF6] lg:bg-transparent pointer-events-none" />

          {/* Organic floating Chiron color shapes for warm depth behind phone */}
          <div className="absolute top-1/4 right-1/12 w-96 h-96 bg-[#27EAA6]/20 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[26rem] h-[26rem] bg-[#D0FF71]/25 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content Column - Elevated headline block & balanced rhythm */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
              {/* Top Chiron Kicker */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d2ebe0] bg-[#EBFFF5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#004D43] shadow-2xs">
                <span className="size-2 rounded-full bg-[#27EAA6] animate-pulse" />
                <span>La plateforme du RDV The App</span>
              </div>

              {/* Massive Headline (Aeonik Grotesque Impact) */}
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] xl:text-[70px] font-black tracking-[-0.035em] text-[#183132] leading-[1.05]">
                Donnez vie à la méditation{' '}
                <span className="inline-block bg-[#D0FF71] text-[#004D43] px-3.5 py-0.5 rounded-2xl shadow-2xs">
                  de chaque jour
                </span>
              </h1>

              {/* Confident Short Paragraph */}
              <p className="text-base sm:text-lg text-[#324f4b] leading-relaxed max-w-xl font-normal">
                Ici, l&apos;équipe compose, programme et publie la méditation quotidienne qui
                accompagne des milliers de jeunes à travers l&apos;Afrique francophone.
              </p>

              {/* Call to actions */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/connexion"
                  className="group inline-flex h-12 sm:h-12.5 items-center justify-center gap-2.5 rounded-full bg-[#004D43] px-7 sm:px-8 text-sm sm:text-base font-bold text-[#D0FF71] shadow-md shadow-[#004D43]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#183132] hover:shadow-lg hover:shadow-[#004D43]/30 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#D0FF71] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#fonctionnalites"
                  className="inline-flex h-12 sm:h-12.5 items-center justify-center rounded-full border border-[#d2ebe0] bg-white/90 px-6 sm:px-7 text-sm sm:text-base font-bold text-[#183132] shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#004D43]/30 hover:bg-[#EBFFF5] hover:text-[#004D43] active:translate-y-0"
                >
                  Explorer les méditations
                </a>
              </div>

              {/* Neatly Aligned & Consistent Stats Strip */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t border-[#d2ebe0] pt-6 sm:pt-7 max-w-xl">
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132]">
                      14
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#004D43]">
                      Pays
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4e6b66] font-medium mt-0.5">
                    Afrique francophone
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132]">
                      365
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#27EAA6]">
                      Jours
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4e6b66] font-medium mt-0.5">
                    Parcours continu
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#183132]">
                      4
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#8F93FF]">
                      Étapes
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4e6b66] font-medium mt-0.5">
                    Pédagogie de foi
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Floating 3D Phone Mockup Area */}
            <div className="lg:col-span-5 relative flex items-center justify-center pt-6 lg:pt-0">
              {/* Ambient warm radial glow (Chiron green & neon highlights) */}
              <div className="absolute -inset-8 sm:-inset-12 rounded-full bg-gradient-to-tr from-[#004D43]/20 via-[#27EAA6]/20 to-[#D0FF71]/25 blur-3xl -z-10 animate-glow-pulse pointer-events-none" />

              {/* Floating Phone Container */}
              <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[430px] xl:max-w-[460px] animate-float-slow flex items-center justify-center">
                {/* Floating UI Badge 1: Top-Left "Publié ✓" */}
                <div className="absolute top-10 -left-3 sm:-left-6 z-20 animate-float-badge-1 inline-flex items-center gap-2 rounded-2xl bg-white/95 px-4 py-2 text-xs font-bold text-[#004D43] shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-[#27EAA6]/40 backdrop-blur-md">
                  <span className="flex size-2 rounded-full bg-[#27EAA6] animate-pulse" />
                  <span>Publié</span>
                  <span className="font-black text-sm text-[#004D43]">✓</span>
                </div>

                {/* Floating UI Badge 2: Bottom-Right "31 août" */}
                <div className="absolute bottom-16 -right-2 sm:-right-5 z-20 animate-float-badge-2 inline-flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2 text-xs font-bold text-[#183132] shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-[#d2ebe0] backdrop-blur-md">
                  <span className="text-[#8F93FF] font-black text-sm">●</span>
                  <span className="font-extrabold">31 août</span>
                  <span className="text-[#4e6b66] font-medium text-[11px]">· Méditation</span>
                </div>

                {/* Soft Drop Shadow under the tilted phone */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-10 bg-black/25 blur-2xl rounded-full -z-10 pointer-events-none" />

                {/* Realistic 3D Tilted Phone Image (Natural angle preserved, empty screen ready) */}
                <div className="relative w-full flex items-center justify-center">
                  <Image
                    src="/SVG_PHONE.png"
                    alt="RDV The App - Maquette 3D Smartphone"
                    width={520}
                    height={980}
                    priority
                    className="w-full h-auto max-h-[520px] sm:max-h-[580px] lg:max-h-[640px] object-contain drop-shadow-[0_25px_40px_rgba(0,77,67,0.2)] drop-shadow-[0_45px_70px_rgba(0,0,0,0.25)] select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: AFFIRMATION PLEIN ÉCRAN — « Chaque jour. Un rendez-vous. » */}
      <section className="relative isolate overflow-hidden bg-[#F4FAF6] py-20 sm:py-28 lg:py-32 border-b border-[#d2ebe0]">
        {/* Soft atmospheric ambient glow */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[26rem] bg-gradient-to-tr from-[#EBFFF5] via-[#D0FF71]/20 to-[#27EAA6]/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          {/* Small Top Kicker */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#004D43]/20 bg-[#EBFFF5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#004D43] backdrop-blur-xs mb-8">
            <Sparkles className="size-3.5 text-[#004D43]" />
            <span>La conviction fondatrice</span>
          </div>

          {/* Giant Expressive Typography (Aeonik Style) */}
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black tracking-[-0.04em] text-[#183132] leading-[1.03]">
            Chaque jour.{' '}
            <span className="block sm:inline text-[#004D43]">
              Un rendez-vous
            </span>{' '}
            <span className="inline-block bg-[#D0FF71] text-[#004D43] px-4 py-0.5 rounded-2xl shadow-xs">
              qui transforme.
            </span>
          </h2>

          {/* Deep Editorial Subtitle */}
          <p className="mt-8 text-lg sm:text-xl lg:text-2xl text-[#324f4b] font-normal leading-relaxed max-w-3xl mx-auto text-balance">
            Pas un rituel machinal ni un devoir aride, mais une respiration vivante et quotidienne où
            la Parole de Dieu rencontre les réalités concrètes des jeunes d&apos;Afrique francophone.
          </p>

          {/* Floating Pill Highlights Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d2ebe0] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#183132] shadow-2xs">
              <span className="size-2 rounded-full bg-[#004D43]" />
              5 minutes qui changent la journée
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d2ebe0] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#183132] shadow-2xs">
              <span className="size-2 rounded-full bg-[#27EAA6]" />
              Ancré dans les défis des ados &amp; jeunes
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d2ebe0] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#183132] shadow-2xs">
              <span className="size-2 rounded-full bg-[#8F93FF]" />
              100% biblique, accessible et engageant
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: LA PÉDAGOGIE 4 ÉTAPES — VIVANTE & COLORÉE (Chiron Palette) */}
      <section id="pedagogie" className="relative isolate overflow-hidden bg-white py-20 sm:py-28 border-b border-[#d2ebe0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EBFFF5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#004D43] mb-4">
              <BookmarkCheck className="size-3.5 text-[#004D43]" />
              <span>Pédagogie 4 Étapes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#183132]">
              Une méthode simple,{' '}
              <span className="text-[#004D43]">
                profonde et engageante
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4e6b66] leading-relaxed">
              Depuis des décennies, la Ligue pour la Lecture de la Bible accompagne les nouvelles
              générations avec un parcours structuré en 4 temps, rythmé et accessible.
            </p>
          </div>

          {/* 4 Cards Grid - Chiron Palette (Purple, Forest, Neon Green, Radiant Green) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Étape 1: Fais une pause (Chiron Purple #8F93FF) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D3D6FF] bg-[#F0F1FF] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#8F93FF]/15">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#8F93FF] text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-110">
                    1
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#5c60d8] shadow-2xs">
                    Fais une pause
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#183132]">Silence &amp; Prière</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#3c4082]">
                    Faire le calme intérieur, éteindre les distractions et confier sa journée à Dieu
                    avant d&apos;ouvrir les Écritures.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D3D6FF]">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#5c60d8] shadow-2xs">
                  <Heart className="size-3 text-[#8F93FF]" />
                  <span>« Respire. Dieu est là avec toi. »</span>
                </div>
              </div>
            </div>

            {/* Étape 2: Lis la Bible (Chiron Forest Green #004D43 & Mint #EBFFF5) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#B8F5D8] bg-[#EBFFF5] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#004D43]/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#004D43] text-sm font-black text-[#D0FF71] shadow-xs transition-transform duration-200 group-hover:scale-110">
                    2
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#004D43] shadow-2xs">
                    Lis la Bible
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#183132]">Texte des Écritures</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#234b45]">
                    Intégration directe du passage dans la version adaptée (Segond 21, BDS, Français
                    Courant, NFC) avec questions d&apos;observation.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#B8F5D8]">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#004D43] shadow-2xs">
                  <BookOpen className="size-3 text-[#004D43]" />
                  <span>« Que dit ce texte sur Jésus ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 3: Médite (Chiron Neon Green #27EAA6) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#A2F4D7] bg-[#E6FCF5] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#27EAA6]/20">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#27EAA6] text-sm font-black text-[#004D43] shadow-xs transition-transform duration-200 group-hover:scale-110">
                    3
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#00705a] shadow-2xs">
                    Médite
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#183132]">Éclairage &amp; Sens</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1e5349]">
                    Le cœur de la rédaction : un commentaire vivant, percutant et ancré dans les
                    vrais défis des adolescents et jeunes adultes.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#A2F4D7]">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#00705a] shadow-2xs">
                  <Compass className="size-3 text-[#27EAA6]" />
                  <span>« Comment cela éclaire ma vie ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 4: Vis-le (Chiron Radiant Lime #D0FF71) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E0FFA6] bg-[#F5FFDF] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#D0FF71]/25">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#183132] text-sm font-black text-[#D0FF71] shadow-xs transition-transform duration-200 group-hover:scale-110">
                    4
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#183132] shadow-2xs">
                    Vis-le
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#183132]">Action concrète</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#3b4725]">
                    Un défi pratique, un sujet de prière ou une décision pour transformer la parole
                    entendue en obéissance vécue dans la journée.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E0FFA6]">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-[#183132] shadow-2xs">
                  <Send className="size-3 text-[#004D43]" />
                  <span>« Pose un geste d&apos;amour aujourd&apos;hui. »</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LES CHIFFRES EN GRAND — 14 PAYS / 365 JOURS TRAITÉS COMME DES ŒUVRES */}
      <section id="pays" className="relative isolate overflow-hidden bg-[#F4FAF6] py-20 sm:py-28 border-b border-[#d2ebe0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EBFFF5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#004D43] mb-4">
              <Globe2 className="size-3.5 text-[#004D43]" />
              <span>Rayonnement &amp; Fidélité</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#183132]">
              Des chiffres traités{' '}
              <span className="text-[#004D43]">comme des œuvres</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4e6b66] leading-relaxed">
              Une présence vivante sur tout le continent et un engagement ininterrompu auprès de chaque jeune.
            </p>
          </div>

          {/* Two Monumental Masterpiece Cards */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Masterpiece Card 1: 14 Pays Panafricains */}
            <div className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d2ebe0] bg-white p-8 sm:p-10 shadow-sm transition-all duration-300 hover:border-[#004D43]/40 hover:shadow-md">
              {/* Subtle Chiron Green Radial Glow */}
              <div className="absolute -top-16 -right-16 size-72 rounded-full bg-[#27EAA6]/15 blur-3xl -z-10 pointer-events-none" />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter bg-gradient-to-r from-[#183132] to-[#004D43] bg-clip-text text-transparent">
                    14
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#27EAA6]/40 bg-[#EBFFF5] px-3.5 py-1.5 text-xs font-bold text-[#004D43]">
                    <span className="size-2 rounded-full bg-[#27EAA6] animate-pulse" />
                    Panafricain
                  </span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#183132]">
                  Pays d&apos;Afrique francophone unis chaque matin
                </h3>
                <p className="mt-2 text-sm text-[#4e6b66] leading-relaxed">
                  Du Golfe de Guinée aux plateaux de l&apos;Océan Indien, des milliers de jeunes ouvrent la
                  même méditation synchronisée, rédigée par des équipiers locaux de la Ligue.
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
                      className="inline-flex items-center gap-1 rounded-full border border-[#d2ebe0] bg-[#F4FAF6] px-3 py-1 text-xs font-semibold text-[#183132]/80 transition-colors hover:border-[#004D43]/40 hover:text-[#004D43] hover:bg-[#EBFFF5]"
                    >
                      <span className="size-1.5 rounded-full bg-[#27EAA6]" />
                      {country}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#d2ebe0] flex items-center justify-between text-xs text-[#4e6b66] font-medium">
                <span>Réseau LLB Afrique Francophone</span>
                <span className="font-bold text-[#004D43]">Diffusion instantanée</span>
              </div>
            </div>

            {/* Masterpiece Card 2: 365 Jours de Fidélité Continue (Chiron Dark slate & Radiant) */}
            <div className="lg:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#183132] bg-[#183132] p-8 sm:p-10 shadow-sm text-white transition-all duration-300 hover:shadow-xl">
              {/* Subtle Radiant Lime Radial Glow */}
              <div className="absolute -bottom-16 -right-16 size-72 rounded-full bg-[#D0FF71]/15 blur-3xl -z-10 pointer-events-none" />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-[#D0FF71]">
                    365
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D0FF71]/30 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#D0FF71]">
                    <span className="size-2 rounded-full bg-[#D0FF71] animate-pulse" />
                    Sans interruption
                  </span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Jours de parcours spirituel par an
                </h3>
                <p className="mt-2 text-sm text-[#EBFFF5]/70 leading-relaxed">
                  52 semaines de méditations rythmées, programmées à l&apos;avance pour nourrir la foi dans la
                  durée sans aucun jour blanc.
                </p>

                {/* 3 Metric Pills */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-xs font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <Calendar className="size-4 text-[#D0FF71]" />
                      52 thématiques annuelles
                    </span>
                    <span className="font-bold text-[#D0FF71]">100% couvert</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-xs font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <Users className="size-4 text-[#27EAA6]" />
                      Équipe collaborative
                    </span>
                    <span className="font-bold text-[#27EAA6]">Multi-auteurs</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-xs font-semibold text-white">
                    <span className="flex items-center gap-2">
                      <Sparkles className="size-4 text-[#8F93FF]" />
                      Synchronisation automatique
                    </span>
                    <span className="font-bold text-[#8F93FF]">Temps réel</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#EBFFF5]/60 font-medium">
                <span>Calendrier interactif 365j</span>
                <span className="font-bold text-[#D0FF71]">0 jour d&apos;interruption</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CE QUE PERMET LA PLATEFORME + APPEL GRANDIOSE À SE CONNECTER */}
      <section id="fonctionnalites" className="relative isolate overflow-hidden bg-white py-20 sm:py-28 border-b border-[#d2ebe0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EBFFF5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#004D43] mb-4">
              <Sparkles className="size-3.5 text-[#004D43]" />
              <span>Outils Éditoriaux</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#183132]">
              Ce que permet{' '}
              <span className="text-[#004D43]">
                la plateforme RDV
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4e6b66] leading-relaxed">
              Un écosystème conçu sur mesure pour composer, relire, planifier et diffuser des
              méditations bibliques avec précision et simplicité.
            </p>
          </div>

          {/* Three Feature Bento Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-16 sm:mb-24">
            {/* Card 1: Créer & Composer */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d2ebe0] bg-[#F4FAF6] p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#004D43]/40 hover:shadow-md">
              <div>
                <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43] shadow-2xs transition-transform group-hover:scale-105">
                  <BookOpen className="size-7" />
                </div>
                <h3 className="text-xl font-bold text-[#183132]">Éditeur 4 Étapes dédié</h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#4e6b66]">
                  Composez directement les 4 temps de la méditation avec intégration de passages
                  bibliques, suggestions thématiques et mise en forme soignée.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#d2ebe0] flex items-center justify-between text-xs font-bold text-[#004D43]">
                <span>Format standardisé LLB</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Card 2: Calendrier 365 & Relecture */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d2ebe0] bg-[#F4FAF6] p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#8F93FF]/40 hover:shadow-md">
              <div>
                <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-[#F0F1FF] text-[#8F93FF] shadow-2xs transition-transform group-hover:scale-105">
                  <Calendar className="size-7" />
                </div>
                <h3 className="text-xl font-bold text-[#183132]">Calendrier &amp; Relecture</h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#4e6b66]">
                  Visualisez en un clin d&apos;œil les méditations prêtes, en cours de rédaction ou à
                  relire, et planifiez les thématiques à l&apos;avance sur l&apos;année.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#d2ebe0] flex items-center justify-between text-xs font-bold text-[#5c60d8]">
                <span>Suivi de production 365j</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Card 3: Diffusion & Publication */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d2ebe0] bg-[#F4FAF6] p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#27EAA6]/40 hover:shadow-md">
              <div>
                <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-[#E6FCF5] text-[#00705a] shadow-2xs transition-transform group-hover:scale-105">
                  <Send className="size-7 text-[#00705a]" />
                </div>
                <h3 className="text-xl font-bold text-[#183132]">Publication Panafricaine</h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#4e6b66]">
                  Validez la méditation et synchronisez-la instantanément sur les applications mobiles
                  des milliers de jeunes à travers les 14 pays d&apos;Afrique.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#d2ebe0] flex items-center justify-between text-xs font-bold text-[#00705a]">
                <span>Distribution mobile temps réel</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>
          </div>

          {/* Grandiose Final Call-to-Action Banner (Chiron Dark #183132 & Radiant #D0FF71) */}
          <div className="relative overflow-hidden rounded-3xl bg-[#183132] p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            {/* Ambient Lighting Orbs */}
            <div className="absolute top-0 right-0 size-96 rounded-full bg-[#004D43]/60 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 size-96 rounded-full bg-[#D0FF71]/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#D0FF71] backdrop-blur-md">
                <span className="size-2 rounded-full bg-[#D0FF71] animate-pulse" />
                <span>Espace Équipe de Rédaction</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                Prêt à inspirer la jeunesse{' '}
                <span className="text-[#D0FF71]">
                  chaque matin ?
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[#EBFFF5]/80 leading-relaxed max-w-2xl mx-auto">
                Connectez-vous à la plateforme pour rédiger, programmer et faire rayonner la
                méditation quotidienne auprès de milliers d&apos;adolescents et de jeunes adultes.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  href="/connexion"
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-[#D0FF71] px-8 text-sm sm:text-base font-extrabold text-[#183132] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#bcf255] active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#183132] transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/bibles"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 text-sm sm:text-base font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0"
                >
                  Découvrir les Bibles
                </Link>
              </div>

              {/* Reassurance Footer */}
              <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#EBFFF5]/70">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-[#D0FF71]" />
                  Accès sécurisé réservé aux rédacteurs LLB
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe2 className="size-4 text-[#27EAA6]" />
                  14 pays interconnectés
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="size-4 text-[#8F93FF]" />
                  Synchronisation cloud
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-[#d2ebe0] bg-[#F4FAF6] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg bg-[#004D43] text-xs font-bold text-[#D0FF71]">
              R
            </span>
            <p className="text-xs text-[#4e6b66]">
              <span className="font-semibold text-[#183132]">RDV The App</span> — une production de la{' '}
              <strong className="font-semibold text-[#183132]">Ligue pour la Lecture de la Bible</strong>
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
