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
  Share2,
  Heart,
  BookmarkCheck,
  Compass,
  MessageCircle,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground selection:bg-rdv-green-soft selection:text-rdv-green">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="grid size-9 place-items-center rounded-xl bg-rdv-green text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-tight">
              <p className="text-base font-bold tracking-tight text-foreground">RDV The App</p>
              <p className="text-[11px] text-muted-foreground font-medium">Ligue pour la Lecture de la Bible</p>
            </div>
          </Link>

          {/* Center Navigation Links (desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-foreground/80">
            <a href="#pedagogie" className="transition-colors hover:text-rdv-green">
              Pédagogie 4 Étapes
            </a>
            <a href="#fonctionnalites" className="transition-colors hover:text-rdv-green">
              Fonctionnalités
            </a>
            <a href="#pays" className="transition-colors hover:text-rdv-green">
              14 Pays d&apos;Afrique
            </a>
            <Link href="/bibles" className="transition-colors hover:text-rdv-green">
              Bibles
            </Link>
          </nav>

          {/* Right: Se connecter button */}
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rdv-green px-5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
            >
              <span>Se connecter</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH BOLD EDITORIAL IMPACT & MOTION */}
      <section className="relative isolate overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 border-b border-border/60 bg-[#F7F9F5]">
        {/* Soft Pastoral Background Texture on Right & Organic Ambient Atmosphere */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          {/* Landscape image restricted to the right side behind phone with soft fade */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-3/5 xl:w-7/12 overflow-hidden">
            <Image
              src="/hero-pastoral-bg.jpg"
              alt="Berger avec son troupeau dans un paysage pastoral verdoyant"
              fill
              priority
              className="object-cover object-center scale-105 filter blur-[1px] opacity-75 lg:opacity-85"
            />
            {/* Smooth left-to-right fade overlay so the left side seamlessly transitions to #F7F9F5 */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, #F7F9F5 0%, rgba(247, 249, 245, 0.85) 20%, rgba(247, 249, 245, 0.25) 60%, rgba(247, 249, 245, 0.45) 100%)',
              }}
            />
            {/* Top & bottom soft edge feathering into #F7F9F5 */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#F7F9F5] via-transparent to-[#F7F9F5]" />
          </div>

          {/* Left side guaranteed pure soft-white base overlay for optimal text contrast */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-[#F7F9F5] lg:bg-transparent pointer-events-none" />

          {/* Organic floating color shapes for warm depth behind phone */}
          <div className="absolute top-1/4 right-1/12 w-96 h-96 bg-rdv-green-soft/70 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[26rem] h-[26rem] bg-rdv-orange-soft/60 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Content Column - Elevated headline block & balanced rhythm */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
              {/* Top Serif-Italic Label */}
              <div className="inline-flex items-center gap-2 text-sm sm:text-base font-serif italic text-rdv-green font-semibold">
                <span className="size-1.5 rounded-full bg-rdv-green animate-ping" />
                <span>La plateforme du RDV The App —</span>
              </div>

              {/* Massive Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] xl:text-[70px] font-black tracking-[-0.035em] text-[#14331E] leading-[1.05]">
                Donnez vie à la méditation{' '}
                <span className="font-serif italic font-semibold text-rdv-green inline-block">
                  de chaque jour
                </span>
              </h1>

              {/* Confident Short Paragraph */}
              <p className="text-base sm:text-lg text-[#344630] leading-relaxed max-w-xl font-normal">
                Ici, l&apos;équipe compose, programme et publie la méditation quotidienne qui
                accompagne des milliers de jeunes à travers l&apos;Afrique francophone.
              </p>

              {/* Call to actions */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/connexion"
                  className="group inline-flex h-12 sm:h-12.5 items-center justify-center gap-2.5 rounded-full bg-rdv-green px-7 sm:px-8 text-sm sm:text-base font-bold text-white shadow-md shadow-rdv-green/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rdv-green/95 hover:shadow-lg hover:shadow-rdv-green/35 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#fonctionnalites"
                  className="inline-flex h-12 sm:h-12.5 items-center justify-center rounded-full border border-border/90 bg-white/85 px-6 sm:px-7 text-sm sm:text-base font-bold text-foreground/80 shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green active:translate-y-0"
                >
                  Explorer les méditations
                </a>
              </div>

              {/* Neatly Aligned & Consistent Stats Strip */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t border-border/80 pt-6 sm:pt-7 max-w-xl">
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#14331E]">
                      14
                    </span>
                    <span className="text-sm sm:text-base font-bold text-rdv-green">
                      Pays
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mt-0.5">
                    Afrique francophone
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#14331E]">
                      365
                    </span>
                    <span className="text-sm sm:text-base font-bold text-rdv-green">
                      Jours
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mt-0.5">
                    Parcours continu
                  </p>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#14331E]">
                      4
                    </span>
                    <span className="text-sm sm:text-base font-bold text-rdv-orange">
                      Étapes
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mt-0.5">
                    Pédagogie de foi
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Floating 3D Phone Mockup Area */}
            <div className="lg:col-span-5 relative flex items-center justify-center pt-6 lg:pt-0">
              {/* Ambient warm radial glow (soft green #3F8A2E + warm orange #E8631A) */}
              <div className="absolute -inset-8 sm:-inset-12 rounded-full bg-gradient-to-tr from-rdv-green/25 via-rdv-orange/18 to-emerald-200/25 blur-3xl -z-10 animate-glow-pulse pointer-events-none" />

              {/* Floating Phone Container */}
              <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[430px] xl:max-w-[460px] animate-float-slow flex items-center justify-center">
                {/* Floating UI Badge 1: Top-Left "Publié ✓" */}
                <div className="absolute top-10 -left-3 sm:-left-6 z-20 animate-float-badge-1 inline-flex items-center gap-2 rounded-2xl bg-white/95 px-4 py-2 text-xs font-bold text-rdv-green shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-rdv-green/25 backdrop-blur-md">
                  <span className="flex size-2 rounded-full bg-rdv-green animate-pulse" />
                  <span>Publié</span>
                  <span className="font-black text-sm">✓</span>
                </div>

                {/* Floating UI Badge 2: Bottom-Right "31 août" */}
                <div className="absolute bottom-16 -right-2 sm:-right-5 z-20 animate-float-badge-2 inline-flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2 text-xs font-bold text-foreground shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-border/80 backdrop-blur-md">
                  <span className="text-rdv-orange font-black text-sm">●</span>
                  <span className="font-extrabold">31 août</span>
                  <span className="text-muted-foreground font-medium text-[11px]">· Méditation</span>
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
                    className="w-full h-auto max-h-[520px] sm:max-h-[580px] lg:max-h-[640px] object-contain drop-shadow-[0_25px_40px_rgba(20,51,30,0.2)] drop-shadow-[0_45px_70px_rgba(0,0,0,0.25)] select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: AFFIRMATION PLEIN ÉCRAN — « Chaque jour. Un rendez-vous. » */}
      <section className="relative isolate overflow-hidden bg-background py-20 sm:py-28 lg:py-32 border-b border-border/70">
        {/* Soft atmospheric ambient glow */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[26rem] bg-gradient-to-tr from-rdv-green-soft/70 via-rdv-orange-soft/40 to-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          {/* Small Top Kicker */}
          <div className="inline-flex items-center gap-2 rounded-full border border-rdv-green/30 bg-rdv-green-soft/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rdv-green backdrop-blur-xs mb-8">
            <Sparkles className="size-3.5 text-rdv-green" />
            <span>La conviction fondatrice</span>
          </div>

          {/* Giant Expressive Typography */}
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black tracking-[-0.04em] text-[#14331E] leading-[1.03]">
            Chaque jour.{' '}
            <span className="block sm:inline font-serif italic font-semibold text-rdv-green">
              Un rendez-vous
            </span>{' '}
            <span className="bg-gradient-to-r from-rdv-orange to-amber-600 bg-clip-text text-transparent">
              qui transforme.
            </span>
          </h2>

          {/* Deep Editorial Subtitle */}
          <p className="mt-8 text-lg sm:text-xl lg:text-2xl text-[#344630] font-normal leading-relaxed max-w-3xl mx-auto text-balance">
            Pas un rituel machinal ni un devoir aride, mais une respiration vivante et quotidienne où
            la Parole de Dieu rencontre les réalités concrètes des jeunes d&apos;Afrique francophone.
          </p>

          {/* Floating Pill Highlights Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-card/90 px-4 py-2 text-xs sm:text-sm font-semibold text-foreground/85 shadow-2xs backdrop-blur-xs">
              <span className="size-2 rounded-full bg-rdv-green" />
              5 minutes qui changent la journée
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-card/90 px-4 py-2 text-xs sm:text-sm font-semibold text-foreground/85 shadow-2xs backdrop-blur-xs">
              <span className="size-2 rounded-full bg-rdv-orange" />
              Ancré dans les défis des ados &amp; jeunes
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-card/90 px-4 py-2 text-xs sm:text-sm font-semibold text-foreground/85 shadow-2xs backdrop-blur-xs">
              <span className="size-2 rounded-full bg-[#2F74C0]" />
              100% biblique, accessible et engageant
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: LA PÉDAGOGIE 4 ÉTAPES — VIVANTE & COLORÉE */}
      <section id="pedagogie" className="relative isolate overflow-hidden bg-card py-20 sm:py-28 border-b border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full bg-rdv-green-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rdv-green mb-4">
              <BookmarkCheck className="size-3.5 text-rdv-green" />
              <span>Pédagogie 4 Étapes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Une méthode simple,{' '}
              <span className="font-serif italic font-semibold text-rdv-green">
                profonde et engageante
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Depuis des décennies, la Ligue pour la Lecture de la Bible accompagne les nouvelles
              générations avec un parcours structuré en 4 temps, rythmé et accessible.
            </p>
          </div>

          {/* 4 Cards Grid - Lively, Color-coded, Editorial */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Étape 1: Fais une pause */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F7D3E1] bg-[#fdf2f6] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#D1477A]/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#D1477A] text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-110">
                    1
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#D1477A] shadow-2xs">
                    Fais une pause
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground">Silence &amp; Prière</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c3e49]">
                    Faire le calme intérieur, éteindre les distractions et confier sa journée à Dieu
                    avant d&apos;ouvrir les Écritures.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F7D3E1]/80">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#D1477A] shadow-2xs">
                  <Heart className="size-3 text-[#D1477A]" />
                  <span>« Respire. Dieu est là avec toi. »</span>
                </div>
              </div>
            </div>

            {/* Étape 2: Lis la Bible */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D3E5CA] bg-[#f2f8ef] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-rdv-green/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#3F8A2E] text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-110">
                    2
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#3F8A2E] shadow-2xs">
                    Lis la Bible
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground">Texte des Écritures</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#2f4628]">
                    Intégration directe du passage dans la version adaptée (Segond 21, BDS, Français
                    Courant, NFC) avec questions d&apos;observation.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D3E5CA]/80">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#3F8A2E] shadow-2xs">
                  <BookOpen className="size-3 text-[#3F8A2E]" />
                  <span>« Que dit ce texte sur Jésus ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 3: Médite */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CDE0F7] bg-[#f0f6fd] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-[#2F74C0]/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#2F74C0] text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-110">
                    3
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#2F74C0] shadow-2xs">
                    Médite
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground">Éclairage &amp; Sens</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#29425d]">
                    Le cœur de la rédaction : un commentaire vivant, percutant et ancré dans les
                    vrais défis des adolescents et jeunes adultes.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#CDE0F7]/80">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#2F74C0] shadow-2xs">
                  <Compass className="size-3 text-[#2F74C0]" />
                  <span>« Comment cela éclaire ma vie ? »</span>
                </div>
              </div>
            </div>

            {/* Étape 4: Vis-le */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F9D7C2] bg-[#fdf3ec] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-rdv-orange/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#E8631A] text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-110">
                    4
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#E8631A] shadow-2xs">
                    Vis-le
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground">Action concrète</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5a3824]">
                    Un défi pratique, un sujet de prière ou une décision pour transformer la parole
                    entendue en obéissance vécue dans la journée.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F9D7C2]/80">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#E8631A] shadow-2xs">
                  <Send className="size-3 text-[#E8631A]" />
                  <span>« Pose un geste d&apos;amour aujourd&apos;hui. »</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LES CHIFFRES EN GRAND — 14 PAYS / 365 JOURS TRAITÉS COMME DES ŒUVRES */}
      <section id="pays" className="relative isolate overflow-hidden bg-background py-20 sm:py-28 border-b border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full bg-rdv-green-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rdv-green mb-4">
              <Globe2 className="size-3.5 text-rdv-green" />
              <span>Rayonnement &amp; Fidélité</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Des chiffres traités{' '}
              <span className="font-serif italic font-semibold text-rdv-green">comme des œuvres</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Une présence vivante sur tout le continent et un engagement ininterrompu auprès de chaque jeune.
            </p>
          </div>

          {/* Two Monumental Masterpiece Cards */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Masterpiece Card 1: 14 Pays Panafricains */}
            <div className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/90 bg-card p-8 sm:p-10 shadow-sm transition-all duration-300 hover:border-rdv-green/40 hover:shadow-md">
              {/* Subtle Warm Green Radial Glow */}
              <div className="absolute -top-16 -right-16 size-72 rounded-full bg-rdv-green-soft/80 blur-3xl -z-10 pointer-events-none" />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter bg-gradient-to-r from-[#14331E] to-rdv-green bg-clip-text text-transparent">
                    14
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rdv-green/30 bg-rdv-green-soft px-3.5 py-1.5 text-xs font-bold text-rdv-green">
                    <span className="size-2 rounded-full bg-rdv-green animate-pulse" />
                    Panafricain
                  </span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Pays d&apos;Afrique francophone unis chaque matin
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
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
                      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-xs font-semibold text-foreground/80 transition-colors hover:border-rdv-green/40 hover:text-rdv-green hover:bg-rdv-green-soft/50"
                    >
                      <span className="size-1.5 rounded-full bg-rdv-green" />
                      {country}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground font-medium">
                <span>Réseau LLB Afrique Francophone</span>
                <span className="font-bold text-rdv-green">Diffusion instantanée</span>
              </div>
            </div>

            {/* Masterpiece Card 2: 365 Jours de Fidélité Continue */}
            <div className="lg:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/90 bg-card p-8 sm:p-10 shadow-sm transition-all duration-300 hover:border-rdv-orange/40 hover:shadow-md">
              {/* Subtle Warm Orange Radial Glow */}
              <div className="absolute -bottom-16 -right-16 size-72 rounded-full bg-rdv-orange-soft/80 blur-3xl -z-10 pointer-events-none" />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-[#14331E]">
                    365
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rdv-orange/30 bg-rdv-orange-soft px-3.5 py-1.5 text-xs font-bold text-rdv-orange">
                    <span className="size-2 rounded-full bg-rdv-orange animate-pulse" />
                    Sans interruption
                  </span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Jours de parcours spirituel par an
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  52 semaines de méditations rythmées, programmées à l&apos;avance pour nourrir la foi dans la
                  durée sans aucun jour blanc.
                </p>

                {/* 3 Metric Pills */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between rounded-2xl bg-muted/60 px-4 py-3 text-xs font-semibold text-foreground/90">
                    <span className="flex items-center gap-2">
                      <Calendar className="size-4 text-rdv-orange" />
                      52 thématiques annuelles
                    </span>
                    <span className="font-bold text-rdv-orange">100% couvert</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-muted/60 px-4 py-3 text-xs font-semibold text-foreground/90">
                    <span className="flex items-center gap-2">
                      <Users className="size-4 text-rdv-green" />
                      Équipe collaborative
                    </span>
                    <span className="font-bold text-rdv-green">Multi-auteurs</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-muted/60 px-4 py-3 text-xs font-semibold text-foreground/90">
                    <span className="flex items-center gap-2">
                      <Sparkles className="size-4 text-[#2F74C0]" />
                      Synchronisation automatique
                    </span>
                    <span className="font-bold text-[#2F74C0]">Temps réel</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground font-medium">
                <span>Calendrier interactif 365j</span>
                <span className="font-bold text-rdv-orange">0 jour d&apos;interruption</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CE QUE PERMET LA PLATEFORME + APPEL GRANDIOSE À SE CONNECTER */}
      <section id="fonctionnalites" className="relative isolate overflow-hidden bg-card py-20 sm:py-28 border-b border-border/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full bg-rdv-green-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rdv-green mb-4">
              <Sparkles className="size-3.5 text-rdv-green" />
              <span>Outils Éditoriaux</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Ce que permet{' '}
              <span className="font-serif italic font-semibold text-rdv-green">
                la plateforme RDV
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Un écosystème conçu sur mesure pour composer, relire, planifier et diffuser des
              méditations bibliques avec précision et simplicité.
            </p>
          </div>

          {/* Three Feature Bento Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-16 sm:mb-24">
            {/* Card 1: Créer & Composer */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/90 bg-background p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-rdv-green/40 hover:shadow-md">
              <div>
                <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-rdv-green-soft text-rdv-green shadow-2xs transition-transform group-hover:scale-105">
                  <BookOpen className="size-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Éditeur 4 Étapes dédié</h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  Composez directement les 4 temps de la méditation avec intégration de passages
                  bibliques, suggestions thématiques et mise en forme soignée.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-bold text-rdv-green">
                <span>Format standardisé LLB</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Card 2: Calendrier 365 & Relecture */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/90 bg-background p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2F74C0]/40 hover:shadow-md">
              <div>
                <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-blue-50 text-[#2F74C0] shadow-2xs transition-transform group-hover:scale-105">
                  <Calendar className="size-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Calendrier &amp; Relecture</h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  Visualisez en un clin d&apos;œil les méditations prêtes, en cours de rédaction ou à
                  relire, et planifiez les thématiques à l&apos;avance sur l&apos;année.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-bold text-[#2F74C0]">
                <span>Suivi de production 365j</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>

            {/* Card 3: Diffusion & Publication */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/90 bg-background p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-rdv-orange/40 hover:shadow-md">
              <div>
                <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-rdv-orange-soft text-rdv-orange shadow-2xs transition-transform group-hover:scale-105">
                  <Send className="size-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Publication Panafricaine</h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  Validez la méditation et synchronisez-la instantanément sur les applications mobiles
                  des milliers de jeunes à travers les 14 pays d&apos;Afrique.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-bold text-rdv-orange">
                <span>Distribution mobile temps réel</span>
                <CheckCircle2 className="size-4" />
              </div>
            </div>
          </div>

          {/* Grandiose Final Call-to-Action Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-[#14331E] p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            {/* Ambient Lighting Orbs */}
            <div className="absolute top-0 right-0 size-96 rounded-full bg-rdv-green/30 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 size-96 rounded-full bg-rdv-orange/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white/90 backdrop-blur-md">
                <span className="size-2 rounded-full bg-rdv-orange animate-pulse" />
                <span>Espace Équipe de Rédaction</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                Prêt à inspirer la jeunesse{' '}
                <span className="font-serif italic font-semibold text-emerald-300">
                  chaque matin ?
                </span>
              </h2>

              <p className="text-base sm:text-lg text-emerald-100/80 leading-relaxed max-w-2xl mx-auto">
                Connectez-vous à la plateforme pour rédiger, programmer et faire rayonner la
                méditation quotidienne auprès de milliers d&apos;adolescents et de jeunes adultes.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  href="/connexion"
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-white px-8 text-sm sm:text-base font-extrabold text-[#14331E] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 text-[#14331E] transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/bibles"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 text-sm sm:text-base font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0"
                >
                  Découvrir les Bibles
                </Link>
              </div>

              {/* Reassurance Footer */}
              <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-emerald-200/70">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-emerald-300" />
                  Accès sécurisé réservé aux rédacteurs LLB
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe2 className="size-4 text-emerald-300" />
                  14 pays interconnectés
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="size-4 text-emerald-300" />
                  Synchronisation cloud
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-border/80 bg-background py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg bg-rdv-green text-xs font-bold text-white">
              R
            </span>
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">RDV The App</span> — une production de la{' '}
              <strong className="font-semibold text-foreground">Ligue pour la Lecture de la Bible</strong>
            </p>
          </div>

          <p className="text-xs text-muted-foreground">
            © 2026 RDV The App · Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}
