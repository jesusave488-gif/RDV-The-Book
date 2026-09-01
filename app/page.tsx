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
      <section className="relative isolate overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-24 lg:pb-32 border-b border-border/60">
        {/* Pastoral Background Texture & Organic Floating Color Shapes */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <Image
            src="/hero-pastoral-bg.jpg"
            alt="Berger avec son troupeau dans un paysage pastoral verdoyant"
            fill
            priority
            className="object-cover object-center scale-105 filter blur-[2px] opacity-90"
          />
          {/* Light readability overlay with left-to-right gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(247, 249, 245, 0.94) 0%, rgba(247, 249, 245, 0.86) 48%, rgba(247, 249, 245, 0.52) 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f7f9f5]/50 via-transparent to-[#f7f9f5]" />

          {/* Organic floating color shapes for depth */}
          <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-rdv-green-soft/70 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-rdv-orange-soft/60 rounded-full blur-3xl animate-drift-slow pointer-events-none" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-7 text-left">
              {/* Top Serif-Italic Label */}
              <div className="inline-flex items-center gap-2 text-sm sm:text-base font-serif italic text-rdv-green font-semibold">
                <span className="size-1.5 rounded-full bg-rdv-green animate-ping" />
                <span>La plateforme du RDV The App —</span>
              </div>

              {/* Massive Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-[68px] xl:text-[76px] font-black tracking-[-0.035em] text-[#14331E] leading-[1.04]">
                Donnez vie à la méditation{' '}
                <span className="font-serif italic font-semibold text-rdv-green inline-block">
                  de chaque jour
                </span>
              </h1>

              {/* Confident Short Paragraph */}
              <p className="text-base sm:text-lg lg:text-xl text-[#344630] leading-relaxed max-w-xl font-normal">
                Ici, l&apos;équipe compose, programme et publie la méditation quotidienne qui
                accompagne des milliers de jeunes à travers l&apos;Afrique francophone.
              </p>

              {/* Call to actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/connexion"
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-rdv-green px-8 text-sm sm:text-base font-bold text-white shadow-md shadow-rdv-green/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rdv-green/95 hover:shadow-lg hover:shadow-rdv-green/35 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;espace éditeur</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#fonctionnalites"
                  className="inline-flex h-13 items-center justify-center rounded-full border border-border/90 bg-white/85 px-7 text-sm sm:text-base font-bold text-foreground/80 shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green active:translate-y-0"
                >
                  Explorer les méditations
                </a>
              </div>

              {/* Large Expressive Stats Strip */}
              <div className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-border/80 pt-8 max-w-2xl">
                <div>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-foreground to-rdv-green bg-clip-text text-transparent tracking-tight">
                    14 Pays
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground font-semibold mt-1">
                    Afrique francophone
                  </p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-rdv-green tracking-tight">
                    365 Jours
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground font-semibold mt-1">
                    parcours continu
                  </p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-rdv-orange to-amber-600 bg-clip-text text-transparent tracking-tight">
                    4 Étapes
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground font-semibold mt-1">
                    pédagogie de foi
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Floating Phone Mockup Area */}
            <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0">
              {/* Ambient warm glow behind phone */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-rdv-green/25 via-rdv-orange/20 to-emerald-200/30 blur-3xl -z-10 animate-glow-pulse" />

              {/* Floating Phone Shell with Animated Accents */}
              <div className="relative w-full max-w-[320px] sm:max-w-[350px] animate-float-slow">
                {/* Floating UI Badge 1: Top-Left "Publié ✓" */}
                <div className="absolute -top-4 -left-6 z-20 animate-float-badge-1 inline-flex items-center gap-1.5 rounded-2xl bg-white/95 px-3.5 py-2 text-xs font-bold text-rdv-green shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-rdv-green/25 backdrop-blur-md">
                  <span className="flex size-2 rounded-full bg-rdv-green animate-pulse" />
                  <span>Publié</span>
                  <span className="font-black">✓</span>
                </div>

                {/* Floating UI Badge 2: Bottom-Right "31 août" */}
                <div className="absolute -bottom-4 -right-4 z-20 animate-float-badge-2 inline-flex items-center gap-2 rounded-2xl bg-white/95 px-4 py-2 text-xs font-bold text-foreground shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-border/80 backdrop-blur-md">
                  <span className="text-rdv-orange font-black">●</span>
                  <span>31 août</span>
                  <span className="text-muted-foreground font-medium text-[11px]">· Méditation active</span>
                </div>

                {/* Smartphone Shell with Empty Screen for user SVG */}
                <div className="rounded-[3rem] bg-zinc-950 p-3.5 shadow-[0_30px_70px_-15px_rgba(20,51,30,0.35),0_0_0_1px_rgba(255,255,255,0.12)] border-[4px] border-zinc-800">
                  {/* Top Speaker / Dynamic Island */}
                  <div className="mx-auto h-4 w-28 rounded-full bg-zinc-900 mb-3 flex items-center justify-center">
                    <div className="size-1.5 rounded-full bg-zinc-700 mr-2" />
                    <div className="h-1 w-8 rounded-full bg-zinc-800" />
                  </div>

                  {/* Empty Screen Placeholder */}
                  <div className="rounded-[2.4rem] bg-gradient-to-b from-white via-white to-[#f4f7f2] aspect-[9/18.5] w-full flex flex-col items-center justify-center p-6 border border-border/40 shadow-inner relative overflow-hidden">
                    {/* Subtle dot watermark */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#14331E_1px,transparent_1px)] [background-size:16px_16px]" />

                    <div className="relative text-center space-y-3">
                      <div className="grid size-14 place-items-center rounded-2xl bg-rdv-green-soft text-rdv-green mx-auto shadow-2xs">
                        <span className="text-xl font-black">R</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-foreground/70">
                          RDV The App
                        </p>
                        <p className="text-[11px] text-muted-foreground font-medium">
                          Écran de prévisualisation
                        </p>
                      </div>
                    </div>
                  </div>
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
