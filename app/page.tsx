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
  PenLine,
  Smartphone,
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
            
            {/* COLONNE GAUCHE (7 cols) : Hook, Sous-titre, Boutons d'action et Stats */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              {/* Kicker label */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D6FB] bg-[#ECF1FE] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#3C76F1]">
                <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
                <span>Ligue pour la Lecture de la Bible</span>
              </div>

              {/* Grand Titre Hook */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[50px] xl:text-[58px] font-black tracking-[-0.035em] text-[#082253] leading-[1.08]">
                La plateforme officielle{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#3C76F1]">RDV The App</span>
                  <span className="absolute inset-x-0 bottom-0.5 h-[6px] bg-[#10CFC9]/30 rounded-sm -z-0" />
                </span>
                <span className="block mt-2 text-[#082253]">pour nourrir la foi au quotidien. ✦</span>
              </h1>

              {/* Sous-titre */}
              <p className="text-base sm:text-lg lg:text-xl text-[#394E75] leading-relaxed max-w-xl font-medium">
                Rédigez, planifiez et publiez chaque méditation depuis l&apos;espace éditeur officiel de la LLB — en 4 étapes, pour des milliers de jeunes en Afrique francophone.
              </p>

              {/* Boutons d'action */}
              <div className="pt-1 flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Bouton Principal : Espace Éditeur */}
                <Link
                  href="/connexion"
                  className="inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#3C76F1] px-6 sm:px-8 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#3C76F1]/30 transition-all hover:bg-[#2A5FD4] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <PenLine className="size-4" />
                  <span>Espace Éditeur</span>
                  <ArrowRight className="size-4 text-[#A8C4FF]" />
                </Link>

                {/* Bouton Secondaire : Découvrir l'app */}
                <a
                  href="#fonctionnalites"
                  className="inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 rounded-2xl border-2 border-[#082253] bg-transparent px-6 sm:px-8 text-sm sm:text-base font-bold text-[#082253] transition-all hover:bg-[#082253] hover:text-white hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <Smartphone className="size-4" />
                  <span>Découvrir l&apos;app</span>
                </a>
              </div>

              {/* Grille de statistiques clés */}
              <div className="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-lg">
                {[
                  { value: '14', label: 'Pays', color: '#3C76F1' },
                  { value: '365', label: 'Jours', color: '#10CFC9' },
                  { value: '4', label: 'Étapes', color: '#00C781' },
                  { value: '100%', label: 'Gratuit', color: '#FFBB38' },
                ].map(({ value, label, color }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center justify-center rounded-2xl border border-[#CED3DD] bg-white px-3 py-4 shadow-2xs transition-all hover:border-[#3C76F1]/40 hover:shadow-soft"
                  >
                    <span className="text-2xl sm:text-3xl font-black" style={{ color }}>{value}</span>
                    <span className="mt-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#6B7A98]">{label}</span>
                  </div>
                ))}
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

                {/* Badge flottant 3 : Bas-Gauche "14 jours de fidélité" */}
                <div className="absolute bottom-8 -left-2 sm:bottom-12 sm:-left-6 z-20 animate-float-badge-1 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 sm:px-4 py-2 text-xs font-bold text-[#082253] shadow-soft border border-[#CED3DD] backdrop-blur-md">
                  <Flame className="size-4 text-[#FFBB38] fill-[#FFBB38]" />
                  <span className="font-black">14 jours</span>
                  <span className="text-[#6B7A98] font-medium text-[11px]">de fidélité</span>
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
