'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  BookOpen,
  Calendar,
  Send,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Flame,
  Volume2,
  Heart,
  Compass,
  Globe2,
  ShieldCheck,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F8FA] text-[#082253] selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 border-b border-[#CED3DD]/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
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

          {/* Right: Se connecter button */}
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3C76F1] px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-bold text-white shadow-soft transition-all hover:bg-[#305EC1] active:scale-[0.98]"
            >
              <span>Espace Éditeur</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION CONTAINER - Fidèle au croquis manuscrit */}
      <section className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Grand Container Arrondi (Canvas Style) */}
          <div className="relative overflow-hidden rounded-[2.2rem] sm:rounded-[3rem] lg:rounded-[3.5rem] border border-[#C5D6FB] bg-gradient-to-br from-[#ECF1FE] via-[#F4F7FE] to-[#E5EDFC] p-6 sm:p-10 lg:p-12 xl:p-14 shadow-soft">
            {/* Halos d'ambiance doux */}
            <div className="absolute -top-24 -right-24 size-96 rounded-full bg-[#10CFC9]/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 size-96 rounded-full bg-[#3C76F1]/12 blur-3xl pointer-events-none" />

            {/* PARTIE HAUTE : Badge, Titre Hook, Sous-titre et Boutons */}
            <div className="max-w-3xl space-y-5 sm:space-y-6">
              {/* Badge Kicker (du croquis : Plateforme & Application RDV) */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D6FB] bg-white/90 backdrop-blur-xs px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1] shadow-2xs">
                <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
                <span>Plateforme &amp; Application RDV</span>
              </div>

              {/* Grand Titre Hook (avec étoile ✦) */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[46px] xl:text-[52px] font-black tracking-[-0.03em] text-[#082253] leading-[1.12]">
                Nourris ta foi chaque jour{' '}
                <span className="text-[#3C76F1]">avec ton RDV quotidien</span> avec Dieu ✦
              </h1>

              {/* Sous-titre */}
              <p className="text-base sm:text-lg text-[#394E75] leading-relaxed max-w-2xl font-medium">
                La méditation quotidienne qui transforme le quotidien de milliers de jeunes en Afrique francophone.
              </p>

              {/* Rangée des Boutons : Accéder à la plateforme + Apple Store & Google Play */}
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Bouton Principal : Accéder à la plateforme */}
                <Link
                  href="/connexion"
                  className="inline-flex h-12 sm:h-13 items-center justify-center gap-3 rounded-2xl bg-[#082253] px-6 sm:px-7 text-sm font-bold text-white shadow-soft transition-all hover:bg-[#15336C] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>Accéder à la plateforme</span>
                  <ArrowRight className="size-4 text-[#10CFC9]" />
                </Link>

                {/* Boutons Stores Groupés */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                  {/* Apple App Store */}
                  <a
                    href="#telecharger-app"
                    className="inline-flex h-12 sm:h-13 items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white px-4 sm:px-4.5 text-[#082253] shadow-2xs transition-all hover:border-[#3C76F1] hover:bg-[#F5F8FA] hover:-translate-y-0.5"
                    title="Télécharger sur l'App Store"
                  >
                    <svg className="size-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.14.65-2.82 1.43-.58.65-1.1 1.74-.96 2.8 1.11.09 2.19-.54 2.82-1.28z" />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[9px] uppercase tracking-wider text-[#6B7A98] font-medium">Télécharger</span>
                      <span className="text-xs font-black text-[#082253]">App Store</span>
                    </div>
                  </a>

                  {/* Google Play */}
                  <a
                    href="#telecharger-app"
                    className="inline-flex h-12 sm:h-13 items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white px-4 sm:px-4.5 text-[#082253] shadow-2xs transition-all hover:border-[#3C76F1] hover:bg-[#F5F8FA] hover:-translate-y-0.5"
                    title="Disponible sur Google Play"
                  >
                    <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M3.609 1.814L13.793 12 3.61 22.186c-.347-.367-.56-.91-.56-1.636V3.45c0-.726.213-1.269.56-1.636z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M17.156 8.637l-3.363 3.363 3.363 3.363 3.793-2.189c.758-.438.758-1.91 0-2.348l-3.793-2.189z"
                      />
                      <path
                        fill="#EA4335"
                        d="M3.609 1.814l10.184 10.186 3.363-3.363L6.082 2.378c-.758-.438-1.812-.224-2.473.564z"
                      />
                      <path
                        fill="#34A853"
                        d="M3.609 22.186l13.547-7.822-3.363-3.363L3.61 22.186c.66.788 1.715 1.002 2.472.564z"
                      />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[9px] uppercase tracking-wider text-[#6B7A98] font-medium">Disponible sur</span>
                      <span className="text-xs font-black text-[#082253]">Google Play</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* PARTIE BASSE DU CROQUIS : « Des jeunes » & « 2 phones » */}
            <div className="mt-10 sm:mt-12 lg:mt-14 pt-8 border-t border-[#C5D6FB]/70 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* BLOC GAUCHE DU CROQUIS : « Des jeunes » */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                {/* Carte visuelle avec photo de jeunes */}
                <div className="group relative rounded-3xl overflow-hidden border border-[#CED3DD] bg-white shadow-soft transition-all duration-300 hover:shadow-md">
                  <div className="relative h-56 sm:h-64 w-full">
                    <Image
                      src="/hero-youth-fellowship.jpg"
                      alt="Jeunes en communion et méditation biblique"
                      fill
                      priority
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082253]/90 via-[#082253]/30 to-transparent" />

                    {/* Badge flottant en haut : 14 pays */}
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#082253] shadow-xs">
                      <Globe2 className="size-3.5 text-[#3C76F1]" />
                      <span>14 pays d&apos;Afrique unis</span>
                    </div>

                    {/* Badges thématiques en bas de l'image */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-[#082253]">
                        <Heart className="size-3 text-[#E02424]" />
                        #FoiQuotidienne
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-[#082253]">
                        <Compass className="size-3 text-[#3C76F1]" />
                        #Orientation
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-[#082253]">
                        <Flame className="size-3 text-[#FFBB38]" />
                        #JeunesseActive
                      </span>
                    </div>
                  </div>

                  {/* Contenu textuel de la carte Jeunesse */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#10CFC9] uppercase tracking-wider">
                        Témoignage &amp; Impact
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3C76F1]">
                        <Users className="size-3.5" />
                        +10 000 jeunes actifs
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#082253]">
                      Une génération connectée chaque matin à la Parole
                    </h3>

                    <p className="text-xs sm:text-sm text-[#6B7A98] leading-relaxed">
                      Chaque méditation est rédigée pour rejoindre les adolescents et jeunes adultes dans leurs défis réels : foi, études, amitiés et engagement.
                    </p>
                  </div>
                </div>
              </div>

              {/* BLOC DROIT DU CROQUIS : « 2 phones » */}
              <div className="lg:col-span-6 relative flex items-center justify-center pt-4 lg:pt-0">
                <div className="relative w-full max-w-[380px] sm:max-w-[420px] h-[480px] sm:h-[530px] flex items-center justify-center">
                  
                  {/* PHONE 2 (Arrière-plan - Mode Sombre Marine `#082253`) */}
                  <div className="absolute right-2 sm:right-4 top-4 w-[210px] sm:w-[240px] h-[410px] sm:h-[460px] rounded-[2.5rem] bg-[#082253] border-4 border-[#213864] p-4 shadow-xl text-white transform rotate-[7deg] opacity-90 transition-transform duration-300 hover:rotate-[4deg] z-10 overflow-hidden flex flex-col justify-between select-none">
                    {/* Top status bar dark */}
                    <div className="flex items-center justify-between text-[9px] text-[#A6B7D4] px-1 border-b border-white/10 pb-2">
                      <span className="font-bold">06:00</span>
                      <div className="w-10 h-3 bg-white/10 rounded-full" />
                      <span className="font-bold">98%</span>
                    </div>

                    {/* Dark phone content */}
                    <div className="my-auto space-y-3.5 px-1">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#FFBB38] border border-white/15">
                        <Flame className="size-3 text-[#FFBB38]" />
                        <span>14 jours de série</span>
                      </div>

                      <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-white">
                          <Volume2 className="size-3.5 text-[#10CFC9]" />
                          <span>Écoute audio · 04:32</span>
                        </div>
                        {/* Fake audio bars */}
                        <div className="flex items-center gap-1 h-5 pt-1">
                          <span className="w-1 h-3 bg-[#10CFC9] rounded-full animate-pulse" />
                          <span className="w-1 h-5 bg-[#10CFC9] rounded-full" />
                          <span className="w-1 h-2 bg-white/30 rounded-full" />
                          <span className="w-1 h-4 bg-[#10CFC9] rounded-full" />
                          <span className="w-1 h-5 bg-[#3C76F1] rounded-full" />
                          <span className="w-1 h-3 bg-[#10CFC9] rounded-full" />
                          <span className="w-1 h-1 bg-white/30 rounded-full" />
                          <span className="w-1 h-4 bg-[#10CFC9] rounded-full" />
                          <span className="w-1 h-2 bg-white/30 rounded-full" />
                          <span className="w-1 h-5 bg-[#10CFC9] rounded-full animate-pulse" />
                        </div>
                      </div>

                      <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-[10px] text-[#A6B7D4] space-y-1">
                        <p className="font-bold text-white">Prière de la communauté</p>
                        <p className="line-clamp-2">Seigneur, affermis mes pas dans ta vérité aujourd&apos;hui...</p>
                      </div>
                    </div>

                    {/* Bottom pill dark */}
                    <div className="w-20 h-1 bg-white/20 rounded-full mx-auto" />
                  </div>

                  {/* PHONE 1 (Premier plan - Mode Clair / Blanc & Design System) */}
                  <div className="absolute left-2 sm:left-4 top-0 w-[230px] sm:w-[260px] h-[440px] sm:h-[490px] rounded-[2.5rem] bg-white border-4 border-[#CED3DD] p-4 shadow-2xl text-[#082253] transform -rotate-[4deg] transition-transform duration-300 hover:rotate-0 z-20 overflow-hidden flex flex-col justify-between select-none">
                    {/* Phone Dynamic Island & Status Bar */}
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-[#6B7A98] px-2 pt-0.5 pb-2 border-b border-[#CED3DD]/60">
                        <span className="font-bold">06:00</span>
                        <div className="w-12 h-3.5 bg-[#082253] rounded-full flex items-center justify-center">
                          <span className="size-1 rounded-full bg-[#10CFC9]" />
                        </div>
                        <span className="font-bold text-[#082253]">100%</span>
                      </div>

                      {/* Header in Phone */}
                      <div className="mt-3 px-1 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="grid size-5 place-items-center rounded-md bg-[#3C76F1] text-[9px] font-black text-white">
                              R
                            </span>
                            <span className="text-xs font-bold text-[#082253]">Aujourd&apos;hui</span>
                          </div>
                          <span className="text-[10px] font-bold text-[#3C76F1] bg-[#ECF1FE] px-2 py-0.5 rounded-full border border-[#C5D6FB]">
                            Méditation du jour
                          </span>
                        </div>

                        {/* Meditation Card Preview */}
                        <div className="rounded-2xl border border-[#CED3DD] bg-[#F5F8FA] p-2.5 shadow-2xs space-y-1.5">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-[#10CFC9] block">
                            Psaume 119:105
                          </span>
                          <h4 className="text-xs font-extrabold text-[#082253] leading-tight">
                            Une lampe à mes pieds
                          </h4>
                          <p className="text-[9px] text-[#6B7A98] line-clamp-2 leading-relaxed">
                            Ta parole est une lampe à mes pieds, et une lumière sur mon sentier...
                          </p>
                        </div>

                        {/* 4 Steps Pills preview inside phone */}
                        <div className="space-y-1.5 pt-0.5">
                          <div className="flex items-center justify-between text-[8px] font-bold text-[#6B7A98] px-1">
                            <span>PARCOURS DU JOUR</span>
                            <span className="text-[#3C76F1]">4 temps</span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            <div className="flex items-center gap-1.5 rounded-xl bg-[#E7FAFA] p-1.5 border border-[#58DDD9]/40 text-[9px] font-bold text-[#0DA6A1]">
                              <span className="size-3.5 rounded-full bg-[#10CFC9] text-white grid place-items-center text-[7px] font-black">
                                1
                              </span>
                              <span>Pause</span>
                            </div>
                            <div className="flex items-center gap-1.5 rounded-xl bg-[#ECF1FE] p-1.5 border border-[#C5D6FB] text-[9px] font-bold text-[#3C76F1]">
                              <span className="size-3.5 rounded-full bg-[#3C76F1] text-white grid place-items-center text-[7px] font-black">
                                2
                              </span>
                              <span>Bible</span>
                            </div>
                            <div className="flex items-center gap-1.5 rounded-xl bg-[#EDF1F8] p-1.5 border border-[#CED3DD] text-[9px] font-bold text-[#082253]">
                              <span className="size-3.5 rounded-full bg-[#082253] text-white grid place-items-center text-[7px] font-black">
                                3
                              </span>
                              <span>Médite</span>
                            </div>
                            <div className="flex items-center gap-1.5 rounded-xl bg-[#E8FAF3] p-1.5 border border-[#66DDB3]/50 text-[9px] font-bold text-[#008052]">
                              <span className="size-3.5 rounded-full bg-[#00C781] text-white grid place-items-center text-[7px] font-black">
                                4
                              </span>
                              <span>Vis-le</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA in Phone */}
                    <div className="pt-2 border-t border-[#CED3DD]/60">
                      <div className="w-full py-2 bg-[#3C76F1] rounded-xl text-center text-[11px] font-bold text-white shadow-soft flex items-center justify-center gap-1">
                        <span>Lancer la méditation (5 min)</span>
                        <ArrowRight className="size-3" />
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION : CE QUE PERMET LA PLATEFORME */}
      <section id="fonctionnalites" className="border-t border-[#CED3DD]/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-[#082253] tracking-tight">
              Ce que permet la plateforme
            </h2>
            <p className="text-sm sm:text-base text-[#6B7A98]">
              Un espace pensé pour les rédacteurs et équipes de la Ligue pour la Lecture de la Bible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Rédiger en 4 étapes */}
            <div className="rounded-3xl border border-[#CED3DD] bg-[#F5F8FA] p-6 sm:p-7 shadow-soft transition-all hover:border-[#3C76F1]/50 hover:bg-white flex flex-col justify-between">
              <div>
                <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1] border border-[#C5D6FB] shadow-2xs">
                  <BookOpen className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-[#082253]">
                  Rédiger en 4 étapes
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6B7A98]">
                  Structurez chaque méditation avec la méthode pédagogique : Pause, Bible, Médite et Vis-le.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#CED3DD]/60 flex items-center gap-1.5 text-xs font-semibold text-[#3C76F1]">
                <span>Gabarit pédagogique officiel</span>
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
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6B7A98]">
                  Préparez vos méditations à l&apos;avance tout au long de l&apos;année sur un calendrier 365 jours.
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
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6B7A98]">
                  Envoyez instantanément la méditation du jour dans l&apos;application mobile des milliers de jeunes.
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

      {/* FOOTER */}
      <footer className="mt-auto border-t border-[#CED3DD]/80 bg-white py-8 sm:py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg bg-[#3C76F1] text-xs font-bold text-white shadow-2xs">
              R
            </span>
            <p className="text-xs text-[#6B7A98]">
              <span className="font-bold text-[#082253]">RDV The App</span> — une production de la{' '}
              <strong className="text-[#082253]">Ligue pour la Lecture de la Bible</strong>
            </p>
          </div>

          <p className="text-xs text-[#6B7A98] italic">
            « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » — Ps 119:105
          </p>

          <p className="text-xs text-[#6B7A98]">
            © {new Date().getFullYear()} RDV The App · Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}
