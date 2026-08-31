import Link from 'next/link'
import {
  BookOpen,
  Calendar,
  Send,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  Compass,
  CheckCircle2,
  Users,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground selection:bg-rdv-green-soft selection:text-rdv-green">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="grid size-9 place-items-center rounded-xl bg-rdv-green text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-none">
              <p className="text-base font-bold tracking-tight text-foreground">RDV The App</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground font-medium">Plateforme Éditoriale</p>
            </div>
          </Link>

          {/* Right: Se connecter button */}
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rdv-green px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
            >
              <span>Se connecter</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-28 lg:pb-32">
        {/* Subtle background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 -translate-x-1/2 blur-3xl"
        >
          <div
            className="aspect-[1155/678] w-[68rem] bg-gradient-to-tr from-rdv-green-soft via-[#FCE7EF]/60 to-rdv-orange-soft opacity-70"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-rdv-green/30 bg-rdv-green-soft px-3.5 py-1 text-xs font-semibold text-rdv-green shadow-2xs">
                <Sparkles className="size-3.5 text-rdv-green" />
                <span>Plateforme officielle pour les rédacteurs</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl leading-[1.15]">
                L&apos;espace d&apos;administration du <span className="text-rdv-green">RDV The App</span>
              </h1>

              <p className="text-base text-muted-foreground sm:text-lg leading-relaxed max-w-2xl">
                Préparez et publiez chaque jour la méditation qui accompagne des milliers de jeunes à travers l&apos;Afrique francophone.
              </p>

              {/* Call to actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/connexion"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl bg-rdv-green px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
                >
                  <span>Se connecter</span>
                  <ArrowRight className="size-4" />
                </Link>

                <a
                  href="#fonctionnalites"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-border/90 bg-card px-5 text-sm font-semibold text-foreground/80 transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green"
                >
                  En savoir plus
                </a>
              </div>

              {/* Quick Trust Highlights */}
              <div className="grid grid-cols-3 gap-3 border-t border-border/60 pt-6 max-w-xl">
                <div>
                  <p className="text-lg font-black text-foreground">365 jours</p>
                  <p className="text-xs text-muted-foreground">de méditations par an</p>
                </div>
                <div>
                  <p className="text-lg font-black text-rdv-green">4 étapes</p>
                  <p className="text-xs text-muted-foreground">gabarit pédagogique</p>
                </div>
                <div>
                  <p className="text-lg font-black text-rdv-orange">1 clic</p>
                  <p className="text-xs text-muted-foreground">publication directe</p>
                </div>
              </div>
            </div>

            {/* Right Abstract Spiritual Illustration */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
                {/* Organic Background Gradient Shapes */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-rdv-green-soft via-[#FAF1E6] to-[#FCE7EF] opacity-90 rotate-3 border border-border/80 shadow-lg" />
                <div className="absolute inset-2 rounded-[2.5rem] bg-card/90 backdrop-blur-sm -rotate-2 border border-border shadow-xl p-6 flex flex-col justify-between" />

                {/* Main Abstract Composition */}
                <div className="relative z-10 w-full p-7 flex flex-col justify-between h-full space-y-4">
                  {/* Top card element */}
                  <div className="flex items-center justify-between border-b border-border/50 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-8 place-items-center rounded-xl bg-rdv-green text-white font-bold text-xs">
                        R
                      </span>
                      <div>
                        <p className="text-xs font-bold text-foreground">Méditation quotidienne</p>
                        <p className="text-[10px] text-muted-foreground">Afrique francophone</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                      <CheckCircle2 className="size-3" />
                      Actif
                    </span>
                  </div>

                  {/* Sacred 4-step organic cards stack */}
                  <div className="space-y-2.5 my-auto">
                    <div className="flex items-center gap-3 rounded-xl border border-[#F7D3E1] bg-[#FCE7EF]/60 p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#D1477A] text-[10px] font-bold text-white">
                        1
                      </span>
                      <p className="text-xs font-bold text-[#D1477A]">Fais une pause</p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-[#D3E5CA] bg-[#E8F2E2]/70 p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#3F8A2E] text-[10px] font-bold text-white">
                        2
                      </span>
                      <p className="text-xs font-bold text-[#3F8A2E]">Lis la Bible</p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-[#CDE0F7] bg-[#E4EEFB]/70 p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#2F74C0] text-[10px] font-bold text-white">
                        3
                      </span>
                      <p className="text-xs font-bold text-[#2F74C0]">Médite</p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-[#F9D7C2] bg-[#FDEADD]/70 p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#E8631A] text-[10px] font-bold text-white">
                        4
                      </span>
                      <p className="text-xs font-bold text-[#E8631A]">Vis-le</p>
                    </div>
                  </div>

                  {/* Bottom reassurance badge */}
                  <div className="flex items-center justify-between pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1 font-medium">
                      <Users className="size-3.5 text-rdv-green" />
                      Milliers de jeunes touchés
                    </span>
                    <span className="font-semibold text-rdv-orange">Édition 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION — CE QUE PERMET LA PLATEFORME */}
      <section id="fonctionnalites" className="border-t border-border/80 bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-rdv-green bg-rdv-green-soft px-3 py-1 rounded-full">
              Fonctionnalités Clés
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Ce que permet la plateforme
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Un ensemble d&apos;outils pensé pour concevoir des parcours de méditations bibliques réguliers et inspirants.
            </p>
          </div>

          {/* Three Feature Cards in a row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1: Créer les méditations */}
            <div className="rounded-3xl border border-border/80 bg-background/60 p-6 sm:p-7 shadow-[0_1px_3px_rgba(31,42,27,0.03)] transition-all hover:border-rdv-green/40 hover:shadow-[0_4px_16px_rgba(63,138,46,0.08)] flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-rdv-green-soft text-rdv-green shadow-2xs">
                  <BookOpen className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  Créer les méditations
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Composez les 4 étapes du jour : Fais une pause, Lis la Bible, Médite, Vis-le.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-1.5 text-xs font-semibold text-rdv-green">
                <span>Structure standardisée</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>

            {/* Card 2: Programmer par date */}
            <div className="rounded-3xl border border-border/80 bg-background/60 p-6 sm:p-7 shadow-[0_1px_3px_rgba(31,42,27,0.03)] transition-all hover:border-rdv-green/40 hover:shadow-[0_4px_16px_rgba(63,138,46,0.08)] flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-blue-50 text-[#2F74C0] shadow-2xs">
                  <Calendar className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  Programmer par date
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Préparez vos méditations à l&apos;avance, tout au long de l&apos;année.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-1.5 text-xs font-semibold text-[#2F74C0]">
                <span>Calendrier interactif 365j</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>

            {/* Card 3: Publier en un clic */}
            <div className="rounded-3xl border border-border/80 bg-background/60 p-6 sm:p-7 shadow-[0_1px_3px_rgba(31,42,27,0.03)] transition-all hover:border-rdv-orange/40 hover:shadow-[0_4px_16px_rgba(232,99,26,0.08)] flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-rdv-orange-soft text-rdv-orange shadow-2xs">
                  <Send className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  Publier en un clic
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Envoyez la méditation du jour dans l&apos;application des jeunes.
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

      {/* FOOTER (Minimal) */}
      <footer className="mt-auto border-t border-border/80 bg-background py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-rdv-green text-xs font-bold text-white">
              R
            </span>
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">RDV The App</span> — une production de la Ligue pour la Lecture de la Bible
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
