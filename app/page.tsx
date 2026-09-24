'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  BookOpen,
  Calendar,
  Send,
  ArrowRight,
  CheckCircle2,
  Flame,
  Volume2,
  Globe2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F8FA] text-[#082253] selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* HERO SECTION - Pleine largeur (Full-bleed), non délimitée, fond étendu sans marges blanches */}
      <section className="relative overflow-hidden w-full bg-gradient-to-br from-[#ECF1FE] via-[#F4F7FE] to-[#E5EDFC] border-b border-[#CED3DD]/80 min-h-[88vh] flex flex-col justify-between">
        {/* Halos d'ambiance doux qui baignent tout l'écran */}
        <div className="absolute -top-32 -right-32 size-[520px] rounded-full bg-[#10CFC9]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 size-[520px] rounded-full bg-[#3C76F1]/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-white/40 blur-3xl pointer-events-none -z-10" />

        {/* Container centré pour le contenu (sans cadre ni boîte délimitée) */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 flex-1 flex flex-col justify-between">
          
          {/* BARRE SUPÉRIEURE INTÉGRÉE : Logo, Identité & Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8 border-b border-[#CED3DD]/60">
            {/* Logo RDV The App */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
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

            {/* Badge Kicker : Plateforme & Application RDV */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D6FB] bg-white/95 backdrop-blur-xs px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#3C76F1] shadow-2xs">
              <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
              <span>Plateforme &amp; Application RDV</span>
            </div>
          </div>

          {/* CORPS DE LA HERO : Répartition harmonieuse en 2 colonnes sans délimitation */}
          <div className="my-auto py-8 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            
            {/* COLONNE GAUCHE (7 cols) : Hook, Sous-titre, Boutons d'action et Réassurance */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              {/* Grand Titre Hook (avec étoile ✦) */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[48px] xl:text-[56px] font-black tracking-[-0.035em] text-[#082253] leading-[1.1]">
                Nourris ta foi chaque jour{' '}
                <span className="block text-[#3C76F1] mt-1 sm:mt-2">
                  avec ton RDV quotidien
                </span>
                avec Dieu ✦
              </h1>

              {/* Sous-titre */}
              <p className="text-base sm:text-lg lg:text-xl text-[#394E75] leading-relaxed max-w-2xl font-medium">
                La méditation quotidienne qui transforme le quotidien de milliers de jeunes en Afrique francophone.
              </p>

              {/* Rangée des Boutons : Connectez-vous + Apple Store & Google Play */}
              <div className="pt-1 flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Bouton Principal de Connexion */}
                <Link
                  href="/connexion"
                  className="inline-flex h-13 sm:h-14 items-center justify-center gap-3 rounded-2xl bg-[#082253] px-7 sm:px-8 text-sm sm:text-base font-bold text-white shadow-soft transition-all hover:bg-[#15336C] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>Connectez-vous</span>
                  <ArrowRight className="size-4 text-[#10CFC9]" />
                </Link>

                {/* Boutons Stores Groupés */}
                <div className="flex items-center gap-2 sm:gap-2.5">
                  {/* Apple App Store */}
                  <a
                    href="#telecharger-app"
                    className="inline-flex h-13 sm:h-14 items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white px-4 sm:px-5 text-[#082253] shadow-2xs transition-all hover:border-[#3C76F1] hover:bg-[#F5F8FA] hover:-translate-y-0.5"
                    title="Télécharger sur l'App Store"
                  >
                    <svg className="size-5 sm:size-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.14.65-2.82 1.43-.58.65-1.1 1.74-.96 2.8 1.11.09 2.19-.54 2.82-1.28z" />
                    </svg>
                    <div className="text-left leading-none">
                      <span className="block text-[9px] uppercase tracking-wider text-[#6B7A98] font-medium">Télécharger</span>
                      <span className="text-xs sm:text-sm font-black text-[#082253]">App Store</span>
                    </div>
                  </a>

                  {/* Google Play */}
                  <a
                    href="#telecharger-app"
                    className="inline-flex h-13 sm:h-14 items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white px-4 sm:px-5 text-[#082253] shadow-2xs transition-all hover:border-[#3C76F1] hover:bg-[#F5F8FA] hover:-translate-y-0.5"
                    title="Disponible sur Google Play"
                  >
                    <svg className="size-5 sm:size-6" viewBox="0 0 24 24" aria-hidden="true">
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
                      <span className="text-xs sm:text-sm font-black text-[#082253]">Google Play</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Bandeau de réassurance et présence panafricaine */}
              <div className="pt-2 flex flex-wrap items-center gap-6 sm:gap-8 text-xs sm:text-sm text-[#394E75] font-semibold">
                <span className="inline-flex items-center gap-2">
                  <Globe2 className="size-4 text-[#3C76F1]" />
                  <span>14 pays d&apos;Afrique unis</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="size-4 text-[#10CFC9]" />
                  <span>365 méditations / an</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#00C781]" />
                  <span>Méthode officielle 4 étapes</span>
                </span>
              </div>
            </div>

            {/* COLONNE DROITE (5 cols) : Le portable 3D flottant avec ses badges en orbite */}
            <div className="lg:col-span-5 relative flex items-center justify-center pt-4 sm:pt-6 lg:pt-0">
              {/* Halo radial d'ambiance */}
              <div className="absolute -inset-4 sm:-inset-10 rounded-full bg-gradient-to-tr from-[#3C76F1]/20 via-[#10CFC9]/20 to-[#ECF1FE] blur-3xl -z-10 animate-glow-pulse pointer-events-none" />

              {/* Conteneur du téléphone flottant */}
              <div className="relative w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[380px] lg:max-w-[430px] xl:max-w-[460px] animate-float-slow flex items-center justify-center">
                {/* Badge flottant 1 : Haut-Gauche "Méditation du jour · En ligne" */}
                <div className="absolute top-6 -left-2 sm:top-8 sm:-left-6 z-20 animate-float-badge-1 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 sm:px-4 py-2 text-xs font-bold text-[#082253] shadow-soft border border-[#CED3DD] backdrop-blur-md">
                  <span className="flex size-2 rounded-full bg-[#00C781] animate-pulse" />
                  <span>Méditation du jour</span>
                  <span className="font-extrabold text-[#3C76F1] bg-[#ECF1FE] px-2 py-0.5 rounded-lg text-[11px]">En ligne</span>
                </div>

                {/* Badge flottant 2 : Milieu-Droite "Écoute audio · 5 min" */}
                <div className="absolute top-1/2 -right-2 sm:-right-6 -translate-y-1/2 z-20 animate-float-badge-2 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 sm:px-4 py-2 text-xs font-bold text-[#082253] shadow-soft border border-[#C5D6FB] backdrop-blur-md">
                  <Volume2 className="size-4 text-[#3C76F1]" />
                  <span>Écoute audio</span>
                  <span className="text-[10px] text-[#6B7A98]">5 min</span>
                </div>

                {/* Badge flottant 3 : Bas-Gauche "14 jours de série" */}
                <div className="absolute bottom-8 -left-2 sm:bottom-12 sm:-left-6 z-20 animate-float-badge-1 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 sm:px-4 py-2 text-xs font-bold text-[#082253] shadow-soft border border-[#CED3DD] backdrop-blur-md">
                  <Flame className="size-4 text-[#FFBB38] fill-[#FFBB38]" />
                  <span className="font-black">14 jours</span>
                  <span className="text-[#6B7A98] font-medium text-[11px]">de série</span>
                </div>

                {/* Ombre portée douce sous le smartphone incliné */}
                <div className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-8 sm:h-10 bg-black/20 blur-2xl rounded-full -z-10 pointer-events-none" />

                {/* Image 3D haute définition du smartphone */}
                <div className="relative w-full flex items-center justify-center">
                  <Image
                    src="/SVG_PHONE.png"
                    alt="RDV The App - Maquette Smartphone 3D de la méditation quotidienne"
                    width={520}
                    height={980}
                    priority
                    className="w-full h-auto max-h-[480px] sm:max-h-[560px] lg:max-h-[640px] object-contain drop-shadow-[0_20px_40px_rgba(60,118,241,0.25)] drop-shadow-[0_30px_60px_rgba(8,34,83,0.18)] select-none"
                  />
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
