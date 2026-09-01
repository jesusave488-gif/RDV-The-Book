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

      {/* SECTION PÉDAGOGIE 4 ÉTAPES */}
      <section id="pedagogie" className="border-t border-border/80 bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-rdv-green bg-rdv-green-soft px-3 py-1 rounded-full">
              Pédagogie 4 Étapes
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Une méthode simple,{' '}
              <span className="font-serif italic text-rdv-green">profonde et engageante</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Chaque jour, les rédacteurs construisent la méditation selon le parcours en 4 temps
              éprouvé de la Ligue pour la Lecture de la Bible.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Étape 1 */}
            <div className="rounded-3xl border border-[#F7D3E1] bg-[#fdf2f6] p-6 shadow-2xs transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="grid size-9 place-items-center rounded-xl bg-[#D1477A] text-sm font-black text-white">
                  1
                </span>
                <span className="text-xs font-bold text-[#D1477A]">Fais une pause</span>
              </div>
              <h3 className="text-base font-bold text-foreground">Silence &amp; Prière</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Inviter le jeune à faire le calme, se déconnecter des distractions et confier son
                cœur à Dieu avant d&apos;ouvrir le texte.
              </p>
            </div>

            {/* Étape 2 */}
            <div className="rounded-3xl border border-[#D3E5CA] bg-[#f2f8ef] p-6 shadow-2xs transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="grid size-9 place-items-center rounded-xl bg-[#3F8A2E] text-sm font-black text-white">
                  2
                </span>
                <span className="text-xs font-bold text-[#3F8A2E]">Lis la Bible</span>
              </div>
              <h3 className="text-base font-bold text-foreground">Texte des Écritures</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Intégration directe du passage dans la version choisie (Segond 21, BDS, Français
                Courant, etc.) avec questions d&apos;observation.
              </p>
            </div>

            {/* Étape 3 */}
            <div className="rounded-3xl border border-[#CDE0F7] bg-[#f0f6fd] p-6 shadow-2xs transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="grid size-9 place-items-center rounded-xl bg-[#2F74C0] text-sm font-black text-white">
                  3
                </span>
                <span className="text-xs font-bold text-[#2F74C0]">Médite</span>
              </div>
              <h3 className="text-base font-bold text-foreground">Éclairage &amp; Sens</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Le cœur de la rédaction : un commentaire vivant, accessible et ancré dans les
                défis réels des adolescents et jeunes adultes.
              </p>
            </div>

            {/* Étape 4 */}
            <div className="rounded-3xl border border-[#F9D7C2] bg-[#fdf3ec] p-6 shadow-2xs transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <span className="grid size-9 place-items-center rounded-xl bg-[#E8631A] text-sm font-black text-white">
                  4
                </span>
                <span className="text-xs font-bold text-[#E8631A]">Vis-le</span>
              </div>
              <h3 className="text-base font-bold text-foreground">Action concrète</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Un défi pratique, un sujet de prière ou une décision pour transformer la parole
                entendue en obéissance vécue dans la journée.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION FONCTIONNALITÉS CLÉS */}
      <section id="fonctionnalites" className="border-t border-border/80 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-rdv-green bg-rdv-green-soft px-3 py-1 rounded-full">
              Fonctionnalités Clés
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Ce que permet la plateforme
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Un ensemble d&apos;outils pensé pour concevoir des parcours de méditations bibliques
              réguliers, collaboratifs et inspirants.
            </p>
          </div>

          {/* Three Feature Cards in a row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1: Créer les méditations */}
            <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-7 shadow-xs transition-all hover:border-rdv-green/40 hover:shadow-[0_4px_16px_rgba(63,138,46,0.08)] flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-rdv-green-soft text-rdv-green shadow-2xs">
                  <BookOpen className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Créer les méditations</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Composez les 4 étapes du jour : Fais une pause, Lis la Bible, Médite, Vis-le
                  avec un éditeur riche et intuitif.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-1.5 text-xs font-semibold text-rdv-green">
                <span>Structure standardisée</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>

            {/* Card 2: Programmer par date */}
            <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-7 shadow-xs transition-all hover:border-rdv-green/40 hover:shadow-[0_4px_16px_rgba(63,138,46,0.08)] flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-blue-50 text-[#2F74C0] shadow-2xs">
                  <Calendar className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Programmer par date</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Préparez vos méditations à l&apos;avance, suivez les statuts de relecture et
                  gardez le cap tout au long de l&apos;année.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-1.5 text-xs font-semibold text-[#2F74C0]">
                <span>Calendrier interactif 365j</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>

            {/* Card 3: Publier en un clic */}
            <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-7 shadow-xs transition-all hover:border-rdv-orange/40 hover:shadow-[0_4px_16px_rgba(232,99,26,0.08)] flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-rdv-orange-soft text-rdv-orange shadow-2xs">
                  <Send className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Publier en un clic</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Envoyez la méditation du jour synchronisée instantanément sur les applications
                  mobiles des jeunes dans 14 pays.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-1.5 text-xs font-semibold text-rdv-orange">
                <span>Distribution immédiate</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14 PAYS D'AFRIQUE */}
      <section id="pays" className="border-t border-border/80 bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border/80 bg-gradient-to-tr from-rdv-green-soft/60 via-background to-rdv-orange-soft/40 p-8 sm:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rdv-green bg-rdv-green-soft px-3 py-1 rounded-full">
                  <Globe2 className="size-3.5" />
                  Rayonnement panafricain
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  Présent auprès de la jeunesse dans{' '}
                  <span className="font-serif italic text-rdv-green">14 pays francophones</span>
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Bénin, Burkina Faso, Burundi, Cameroun, Centrafrique, Congo, Côte d&apos;Ivoire,
                  Gabon, Guinée, Madagascar, Mali, Niger, RDC, Sénégal, Tchad, Togo...
                  Une communauté unie chaque matin autour de la même Parole vivante.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
                <Link
                  href="/connexion"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-rdv-green px-7 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
                >
                  <span>Rejoindre l&apos;équipe de rédaction</span>
                  <ArrowRight className="size-4" />
                </Link>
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
