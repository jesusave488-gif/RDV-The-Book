'use client'

import Link from 'next/link'
import {
  BookOpen,
  Calendar,
  Send,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F8FA] text-[#082253] selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-30 border-b border-[#CED3DD]/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="grid size-9 place-items-center rounded-xl bg-[#3C76F1] text-sm font-black text-white shadow-soft transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-none">
              <p className="text-base font-bold tracking-tight text-[#082253]">RDV The App</p>
              <p className="mt-1 text-[11px] text-[#6B7A98] font-medium">Plateforme Éditoriale</p>
            </div>
          </Link>

          {/* Right: Se connecter button */}
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3C76F1] px-4 py-2 text-xs font-bold text-white shadow-soft transition-all hover:bg-[#305EC1] active:scale-[0.98]"
            >
              <span>Se connecter</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        {/* Subtle background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 -translate-x-1/2 blur-3xl"
        >
          <div
            className="aspect-[1155/678] w-[68rem] bg-gradient-to-tr from-[#ECF1FE] via-[#E7FAFA] to-[#FFF4E5] opacity-80"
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
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D6FB] bg-[#ECF1FE] px-3.5 py-1 text-xs font-semibold text-[#3C76F1] shadow-2xs">
                <Sparkles className="size-3.5 text-[#3C76F1]" />
                <span>Plateforme officielle pour les rédacteurs</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#082253] sm:text-4xl lg:text-5xl leading-[1.15]">
                L&apos;espace d&apos;administration du <span className="text-[#3C76F1]">RDV The App</span>
              </h1>

              <p className="text-base text-[#6B7A98] sm:text-lg leading-relaxed max-w-2xl">
                Préparez et publiez chaque jour la méditation qui accompagne des milliers de jeunes à travers l&apos;Afrique francophone.
              </p>

              {/* Call to actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/connexion"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl bg-[#3C76F1] px-6 text-sm font-bold text-white shadow-soft transition-all hover:bg-[#305EC1] active:scale-[0.98]"
                >
                  <span>Se connecter</span>
                  <ArrowRight className="size-4" />
                </Link>

                <a
                  href="#fonctionnalites"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-[#CED3DD] bg-white px-5 text-sm font-semibold text-[#082253] transition-colors hover:border-[#3C76F1] hover:bg-[#ECF1FE] hover:text-[#3C76F1]"
                >
                  En savoir plus
                </a>
              </div>

              {/* Quick Trust Highlights */}
              <div className="grid grid-cols-3 gap-3 border-t border-[#CED3DD]/60 pt-6 max-w-xl">
                <div>
                  <p className="text-lg font-black text-[#082253]">365 jours</p>
                  <p className="text-xs text-[#6B7A98]">de méditations par an</p>
                </div>
                <div>
                  <p className="text-lg font-black text-[#3C76F1]">4 étapes</p>
                  <p className="text-xs text-[#6B7A98]">gabarit pédagogique</p>
                </div>
                <div>
                  <p className="text-lg font-black text-[#10CFC9]">1 clic</p>
                  <p className="text-xs text-[#6B7A98]">publication directe</p>
                </div>
              </div>
            </div>

            {/* Right Abstract Spiritual Illustration */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
                {/* Organic Background Gradient Shapes */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-[#ECF1FE] via-[#FAF1E6] to-[#E7FAFA] opacity-90 rotate-3 border border-[#CED3DD] shadow-lg" />
                <div className="absolute inset-2 rounded-[2.5rem] bg-white/95 backdrop-blur-sm -rotate-2 border border-[#CED3DD] shadow-xl p-6 flex flex-col justify-between" />

                {/* Main Abstract Composition */}
                <div className="relative z-10 w-full p-7 flex flex-col justify-between h-full space-y-4">
                  {/* Top card element */}
                  <div className="flex items-center justify-between border-b border-[#CED3DD]/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-8 place-items-center rounded-xl bg-[#3C76F1] text-white font-bold text-xs">
                        R
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#082253]">Méditation quotidienne</p>
                        <p className="text-[10px] text-[#6B7A98]">Afrique francophone</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E7FAFA] px-2.5 py-0.5 text-[10px] font-bold text-[#0DA6A1] border border-[#58DDD9]/40">
                      <CheckCircle2 className="size-3" />
                      Actif
                    </span>
                  </div>

                  {/* Sacred 4-step organic cards stack */}
                  <div className="space-y-2.5 my-auto">
                    <div className="flex items-center gap-3 rounded-xl border border-[#58DDD9]/40 bg-[#E7FAFA] p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#10CFC9] text-[10px] font-bold text-white">
                        1
                      </span>
                      <p className="text-xs font-bold text-[#0DA6A1]">Fais une pause</p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-[#C5D6FB] bg-[#ECF1FE] p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#3C76F1] text-[10px] font-bold text-white">
                        2
                      </span>
                      <p className="text-xs font-bold text-[#3C76F1]">Lis la Bible</p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-[#CED3DD] bg-[#EDF1F8] p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#082253] text-[10px] font-bold text-white">
                        3
                      </span>
                      <p className="text-xs font-bold text-[#082253]">Médite</p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-[#66DDB3]/50 bg-[#E8FAF3] p-2.5 shadow-2xs">
                      <span className="grid size-6 place-items-center rounded-md bg-[#00C781] text-[10px] font-bold text-white">
                        4
                      </span>
                      <p className="text-xs font-bold text-[#008052]">Vis-le</p>
                    </div>
                  </div>

                  {/* Bottom reassurance badge */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#CED3DD]/60 text-[11px] text-[#6B7A98]">
                    <span className="flex items-center gap-1 font-medium">
                      <Users className="size-3.5 text-[#3C76F1]" />
                      Milliers de jeunes touchés
                    </span>
                    <span className="font-semibold text-[#10CFC9]">Édition 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION — CE QUE PERMET LA PLATEFORME */}
      <section id="fonctionnalites" className="border-t border-[#CED3DD]/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3C76F1] bg-[#ECF1FE] px-3 py-1 rounded-full border border-[#C5D6FB]">
              Fonctionnalités Clés
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#082253] sm:text-3xl">
              Ce que permet la plateforme
            </h2>
            <p className="mt-2 text-sm text-[#6B7A98] leading-relaxed">
              Un ensemble d&apos;outils pensé pour concevoir des parcours de méditations bibliques réguliers et inspirants.
            </p>
          </div>

          {/* Three Feature Cards in a row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1: Créer les méditations */}
            <div className="rounded-3xl border border-[#CED3DD] bg-[#F5F8FA] p-6 sm:p-7 shadow-soft transition-all hover:border-[#3C76F1]/50 hover:bg-white flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1] border border-[#C5D6FB] shadow-2xs">
                  <BookOpen className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-[#082253]">
                  Créer les méditations
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B7A98]">
                  Composez les 4 étapes du jour : Fais une pause, Lis la Bible, Médite, Vis-le.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center gap-1.5 text-xs font-semibold text-[#3C76F1]">
                <span>Structure standardisée</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>

            {/* Card 2: Programmer par date */}
            <div className="rounded-3xl border border-[#CED3DD] bg-[#F5F8FA] p-6 sm:p-7 shadow-soft transition-all hover:border-[#3C76F1]/50 hover:bg-white flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1] border border-[#C5D6FB] shadow-2xs">
                  <Calendar className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-[#082253]">
                  Programmer par date
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B7A98]">
                  Préparez vos méditations à l&apos;avance, tout au long de l&apos;année.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center gap-1.5 text-xs font-semibold text-[#3C76F1]">
                <span>Calendrier interactif 365j</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>

            {/* Card 3: Publier en un clic */}
            <div className="rounded-3xl border border-[#CED3DD] bg-[#F5F8FA] p-6 sm:p-7 shadow-soft transition-all hover:border-[#10CFC9]/50 hover:bg-white flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-[#E7FAFA] text-[#0DA6A1] border border-[#58DDD9]/40 shadow-2xs">
                  <Send className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-[#082253]">
                  Publier en un clic
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B7A98]">
                  Envoyez la méditation du jour dans l&apos;application des jeunes.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center gap-1.5 text-xs font-semibold text-[#0DA6A1]">
                <span>Distribution immédiate</span>
                <CheckCircle2 className="size-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER (Minimal) */}
      <footer className="mt-auto border-t border-[#CED3DD]/80 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-[#3C76F1] text-xs font-bold text-white">
              R
            </span>
            <p className="text-xs text-[#6B7A98]">
              <span className="font-semibold text-[#082253]">RDV The App</span> — une production de la Ligue pour la Lecture de la Bible
            </p>
          </div>

          <p className="text-xs text-[#6B7A98]">
            © 2026 RDV The App · Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}
