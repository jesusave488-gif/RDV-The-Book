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

      {/* HERO SECTION WITH 3-LAYER SOFT BLURRED PASTORAL BACKGROUND */}
      <section className="relative isolate overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-border/60">
        {/* Layer 1: The shepherd image, lightly softened (blur ~2px) and scaled */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <Image
            src="/hero-pastoral-bg.jpg"
            alt="Berger avec son troupeau dans un paysage pastoral verdoyant"
            fill
            priority
            className="object-cover object-center scale-105 filter blur-[2px]"
          />
          {/* Layer 2: Light readability overlay with left-to-right gradient (opaque ~92% on left for text, transparent ~55% on right for phone preview) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(247, 249, 245, 0.93) 0%, rgba(247, 249, 245, 0.84) 45%, rgba(247, 249, 245, 0.55) 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f7f9f5]/50 via-transparent to-[#f7f9f5]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Badge: Plateforme d'Administration & Édition */}
              <div className="inline-flex items-center gap-2 rounded-full border border-rdv-green/30 bg-rdv-green-soft/90 px-4 py-1.5 text-xs font-semibold text-rdv-green shadow-2xs backdrop-blur-xs">
                <Sparkles className="size-3.5 text-rdv-green" />
                <span>Plateforme d&apos;Administration &amp; Édition</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[46px] xl:text-[52px] leading-[1.14]">
                La méditation{' '}
                <span className="font-serif italic font-semibold text-rdv-green">
                  qui accompagne chaque jour
                </span>{' '}
                la jeunesse d&apos;Afrique francophone
              </h1>

              {/* Subheading */}
              <p className="text-base text-muted-foreground sm:text-lg leading-relaxed max-w-2xl font-normal">
                Préparez, rédigez et publiez les 365 méditations quotidiennes du{' '}
                <strong className="font-bold text-foreground">RDV The App</strong> qui transforment
                la lecture biblique en une rencontre vivante avec Dieu.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/connexion"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-rdv-green px-7 text-sm font-bold text-white shadow-sm transition-all hover:bg-rdv-green/90 hover:shadow-[0_4px_16px_rgba(63,138,46,0.25)] active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;Espace Éditeur</span>
                  <ArrowRight className="size-4" />
                </Link>

                <a
                  href="#fonctionnalites"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white/90 px-6 text-sm font-semibold text-foreground/80 shadow-2xs transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green backdrop-blur-xs"
                >
                  Explorer les 365 méditations
                </a>
              </div>

              {/* Trust Stats Highlight */}
              <div className="grid grid-cols-3 gap-6 border-t border-border/80 pt-6 max-w-xl">
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-foreground">14 Pays</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">
                    Afrique francophone
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-rdv-green">365 Jours</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">
                    parcours annuel
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-rdv-orange">4 Étapes</p>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">
                    pédagogie de foi
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Phone Mockup as in the Mockup */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              {/* Subtle ambient green glow behind device */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-rdv-green/20 via-rdv-orange/15 to-transparent blur-3xl -z-10" />

              {/* Smartphone Frame */}
              <div className="relative w-full max-w-[340px] sm:max-w-[370px] rounded-[2.8rem] bg-zinc-950 p-3 shadow-[0_25px_60px_-15px_rgba(31,42,27,0.3),0_0_0_1px_rgba(255,255,255,0.1)] border-[4px] border-zinc-800">
                {/* Phone Speaker / Dynamic Island */}
                <div className="mx-auto h-4 w-28 rounded-full bg-zinc-900 mb-2.5 flex items-center justify-center">
                  <div className="size-1.5 rounded-full bg-zinc-700 mr-2" />
                  <div className="h-1 w-8 rounded-full bg-zinc-800" />
                </div>

                {/* Phone Inner Screen Content */}
                <div className="rounded-[2.2rem] bg-white p-5 text-foreground shadow-xs flex flex-col justify-between space-y-4">
                  {/* In-app Header */}
                  <div className="flex items-center justify-between border-b border-border/50 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="grid size-7 place-items-center rounded-lg bg-rdv-green text-white font-black text-xs">
                        R
                      </span>
                      <span className="text-xs font-bold tracking-tight text-foreground">
                        RDV The App
                      </span>
                    </div>
                    <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                      Aujourd&apos;hui
                    </span>
                  </div>

                  {/* Daily Meditation Card */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-rdv-green text-[10px]">
                        Méditation du jour
                      </span>
                      <span className="text-muted-foreground font-medium text-[10px]">31 août</span>
                    </div>

                    <h2 className="text-base sm:text-lg font-extrabold text-foreground tracking-tight">
                      Choix radical
                    </h2>

                    {/* Bible Scripture Box with Italic Serif */}
                    <div className="rounded-xl border border-rdv-green/20 bg-[#f4f8f2] p-3.5 space-y-1.5">
                      <p className="font-serif italic text-xs leading-relaxed text-foreground/85">
                        « Moi, je suis le vrai cep, et mon Père est le vigneron. Tout sarment qui
                        porte du fruit, il l&apos;émonde... »
                      </p>
                      <p className="text-right text-[10px] font-semibold text-muted-foreground">
                        Jean 15.1-8 (Segond 21)
                      </p>
                    </div>
                  </div>

                  {/* 4 Steps Pills */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Les 4 étapes du jeune
                    </p>
                    <div className="grid grid-cols-4 gap-1.5">
                      <div className="rounded-lg bg-[#fce7ef] py-1.5 px-1 text-center">
                        <span className="text-[10px] font-bold text-[#d1477a]">1. Pause</span>
                      </div>
                      <div className="rounded-lg bg-[#e8f2e2] py-1.5 px-1 text-center">
                        <span className="text-[10px] font-bold text-[#3f8a2e]">2. Bible</span>
                      </div>
                      <div className="rounded-lg bg-[#e4eefb] py-1.5 px-1 text-center">
                        <span className="text-[10px] font-bold text-[#2f74c0]">3. Médite</span>
                      </div>
                      <div className="rounded-lg bg-[#fdeadd] py-1.5 px-1 text-center">
                        <span className="text-[10px] font-bold text-[#e8631a]">4. Vis-le</span>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Share Button */}
                  <div className="pt-2 border-t border-border/50">
                    <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/60 px-3 py-2 text-[11px] font-medium text-foreground/80 shadow-2xs">
                      <span className="flex items-center gap-1.5">
                        <Share2 className="size-3 text-muted-foreground" />
                        <span>Partager avec mon groupe</span>
                      </span>
                      <span className="rounded-md bg-[#25D366]/15 px-2 py-0.5 text-[10px] font-bold text-[#1a853e]">
                        WhatsApp
                      </span>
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
