'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, LogIn, Smartphone } from 'lucide-react'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { Flag } from '@/components/mobile-app/flags'
import { PhonePreview } from '@/components/platform/phone-preview'
import { PLATFORM_FONT } from '@/components/platform/shell'
import { COUNTRIES, TODAY } from '@/lib/mobile-app-data'

/* Page d'accueil du site : ce qu'est RDV The App, en une page simple, et l'accès
   « Se connecter » pour l'équipe de rédaction. Même identité que l'app et la plateforme. */

const STEPS = [
  { n: 1, name: 'Fais une pause', text: 'Un temps pour prier et mettre son cœur devant Dieu, avec un cantique si l’on veut.', color: '#0AA7AB', tint: '#E3F8F5', img: '/step-1-pause.jpg' },
  { n: 2, name: 'Lis ta Bible', text: 'Le passage du jour, verset par verset, dans la version que l’on préfère.', color: '#0168FF', tint: '#EAF2FF', img: '/step-2-bible.jpg' },
  { n: 3, name: 'Médite', text: 'Le commentaire du jour de RDV The Book, et ses questions pour aller plus loin.', color: '#4F5BD5', tint: '#ECEDFD', img: '/step-3-medite.jpg' },
  { n: 4, name: 'Vis-le', text: 'Un défi concret pour la journée, et un verset à partager à ses amis.', color: '#12C981', tint: '#DDF5E7', img: '/step-4-vis-le.jpg' },
]

const SORTED = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'fr'))

export default function LandingPage() {
  return (
    <div className="platform min-h-dvh bg-[#EEF2F7] text-[#0B1630] antialiased" style={PLATFORM_FONT}>
      {/* ---------------- Bandeau bleu nuit ---------------- */}
      <section className="relative overflow-hidden bg-[#001530] text-white">
        <span aria-hidden className="pointer-events-none absolute -left-[15%] -top-[35%] size-[80vmax] rounded-full bg-[radial-gradient(closest-side,rgba(1,104,255,0.33),rgba(1,104,255,0))]" />
        <span aria-hidden className="pointer-events-none absolute -bottom-[40%] -right-[20%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgba(63,217,203,0.16),rgba(63,217,203,0))]" />

        <header className="relative flex items-center justify-between gap-[12px] px-[20px] py-[16px] sm:px-[40px]">
          <Link href="/" className="flex items-center gap-[9px]" aria-label="RDV The App">
            <span className="grid size-[36px] place-items-center rounded-[11px] bg-[#0168FF] shadow-[0_6px_16px_-8px_#0168FF]">
              <Leaves className="size-[20px]" />
            </span>
            <span className="text-[16px] font-bold tracking-[-0.02em]">RDV The App</span>
          </Link>
          <nav className="flex items-center gap-[8px]">
            <Link href="/application" className="hidden h-[40px] items-center gap-[7px] rounded-full px-[14px] text-[14px] font-semibold text-white/80 hover:bg-white/10 hover:text-white sm:flex">
              <Smartphone className="size-[16px]" />
              Voir l’app
            </Link>
            <Link href="/connexion" className="flex h-[40px] items-center gap-[7px] rounded-full bg-white px-[18px] text-[14px] font-semibold text-[#001530] hover:bg-white/90">
              <LogIn className="size-[16px]" />
              Se connecter
            </Link>
          </nav>
        </header>

        <div className="relative grid items-center gap-[40px] px-[20px] pb-[56px] pt-[24px] sm:px-[40px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:pb-[72px] lg:pt-[32px] xl:px-[80px]">
          <div className="max-w-[620px]">
            <span className="inline-flex h-[30px] items-center gap-[7px] rounded-full bg-white/10 px-[12px] text-[13px] font-medium ring-1 ring-white/10">
              <span className="size-[6px] rounded-full bg-[#12C981]" />
              Ligue pour la Lecture de la Bible · 14 pays d’Afrique francophone
            </span>
            <h1 className="mt-[18px] text-[40px] font-bold leading-[44px] tracking-[-0.035em] sm:text-[56px] sm:leading-[60px]">
              Un rendez-vous avec Dieu, chaque matin.
            </h1>
            <p className="mt-[16px] max-w-[520px] text-[17px] leading-[26px] text-white/70">
              RDV The App accompagne les jeunes dans la lecture de la Bible&nbsp;: quelques minutes, quatre étapes, et une Parole à vivre dans la journée.
            </p>
            <div className="mt-[26px] flex flex-wrap items-center gap-[10px]">
              <Link
                href="/application"
                className="flex h-[50px] items-center gap-[8px] rounded-full bg-[#0168FF] px-[24px] text-[15.5px] font-semibold text-white shadow-[0_10px_24px_-12px_#0168FF] transition-transform hover:bg-[#005CE6] active:scale-[0.98]"
              >
                Découvrir l’app
                <ArrowRight className="size-[18px]" />
              </Link>
              <Link href="/connexion" className="flex h-[50px] items-center gap-[8px] rounded-full bg-white/10 px-[22px] text-[15px] font-semibold text-white ring-1 ring-white/15 hover:bg-white/15">
                Espace de l’équipe
              </Link>
            </div>
            <p className="mt-[16px] text-[13.5px] text-white/50">Bientôt sur ton téléphone, Android et iPhone.</p>
          </div>

          {/* Le vrai écran d'accueil de l'app */}
          <div className="relative mx-auto hidden sm:block">
            <span aria-hidden className="absolute inset-[10%] rounded-full bg-[#0168FF]/30 blur-[70px]" />
            <div className="relative">
              <PhonePreview med={TODAY} screen="today" scale={0.74} />
            </div>
            <div className="absolute -left-[70px] top-[22%] hidden rounded-[18px] bg-[#FFE7C7] px-[14px] py-[10px] text-[#0B1630] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.6)] xl:block">
              <p className="text-[18px] font-bold">🔥 14 jours</p>
              <p className="text-[12px] text-[#4A5672]">d’affilée</p>
            </div>
            <div className="absolute -right-[60px] bottom-[20%] hidden rounded-[18px] bg-[#D6F5E6] px-[14px] py-[10px] text-[#0B1630] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.6)] xl:block">
              <p className="text-[18px] font-bold">05:00</p>
              <p className="text-[12px] text-[#4A5672]">la méditation du jour arrive</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Les 4 étapes ---------------- */}
      <section className="px-[20px] py-[64px] sm:px-[40px] xl:px-[80px]">
        <p className="text-[14px] font-semibold text-[#0168FF]">Le rendez-vous</p>
        <h2 className="mt-[6px] max-w-[640px] text-[32px] font-bold leading-[38px] tracking-[-0.03em] sm:text-[40px] sm:leading-[46px]">Quatre étapes, quelques minutes.</h2>
        <ol className="mt-[28px] grid gap-[14px] sm:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="overflow-hidden rounded-[24px] bg-white shadow-[0_2px_10px_-6px_rgba(15,30,60,0.18),0_0_0_1px_rgba(15,30,60,0.04)]">
              <span className="relative block aspect-[16/10]">
                <Image src={s.img} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-[14px] top-[14px] grid size-[32px] place-items-center rounded-full text-[14px] font-bold text-white shadow" style={{ background: s.color }}>
                  {s.n}
                </span>
              </span>
              <span className="block p-[18px]" style={{ background: `linear-gradient(180deg, ${s.tint} 0%, #fff 70%)` }}>
                <span className="block text-[19px] font-bold tracking-[-0.02em]" style={{ color: s.color }}>
                  {s.name}
                </span>
                <span className="mt-[6px] block text-[14.5px] leading-[21px] text-[#4A5672]">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------------- RDV The Book ---------------- */}
      <section className="px-[20px] sm:px-[40px] xl:px-[80px]">
        <div className="grid items-center gap-[24px] overflow-hidden rounded-[28px] bg-[#DCE9FF] p-[24px] sm:p-[36px] md:grid-cols-[minmax(0,1fr)_220px]">
          <div>
            <p className="text-[14px] font-semibold text-[#0057D9]">Avec RDV The Book</p>
            <h2 className="mt-[6px] text-[28px] font-bold leading-[34px] tracking-[-0.03em] sm:text-[34px] sm:leading-[40px]">L’app et le livre, ensemble.</h2>
            <p className="mt-[10px] max-w-[560px] text-[16px] leading-[24px] text-[#4A5672]">
              Chaque jour, l’app reprend le commentaire de RDV The Book et renvoie à la bonne page. Le livre se lit, l’app accompagne&nbsp;: rappel du matin, Bible, journal et
              communauté.
            </p>
          </div>
          <Image src="/app/rdv-the-book.png" alt="Couverture de RDV The Book" width={220} height={300} className="mx-auto h-auto w-[180px] rotate-[4deg] drop-shadow-[0_18px_24px_rgba(15,40,90,0.3)] md:w-[220px]" />
        </div>
      </section>

      {/* ---------------- 14 pays ---------------- */}
      <section className="px-[20px] py-[64px] sm:px-[40px] xl:px-[80px]">
        <p className="text-[14px] font-semibold text-[#0168FF]">Une seule communauté</p>
        <h2 className="mt-[6px] text-[32px] font-bold leading-[38px] tracking-[-0.03em] sm:text-[40px] sm:leading-[46px]">14 pays, le même rendez-vous.</h2>
        <ul className="mt-[24px] flex flex-wrap gap-[8px]">
          {SORTED.map((c) => (
            <li key={c.id} className="flex h-[42px] items-center gap-[9px] rounded-full bg-white pl-[10px] pr-[16px] text-[14.5px] font-semibold shadow-[0_2px_10px_-6px_rgba(15,30,60,0.18)]">
              <Flag id={c.id} className="h-[16px] w-[22px] rounded-[3px]" />
              {c.name}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------- Pied de page ---------------- */}
      <footer className="bg-[#001530] px-[20px] py-[28px] text-white sm:px-[40px] xl:px-[80px]">
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div className="flex items-center gap-[9px]">
            <span className="grid size-[32px] place-items-center rounded-[10px] bg-[#0168FF]">
              <Leaves className="size-[18px]" />
            </span>
            <span className="leading-[16px]">
              <span className="block text-[14.5px] font-bold">RDV The App</span>
              <span className="block text-[12px] text-white/50">Ligue pour la Lecture de la Bible</span>
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-[6px] text-[13.5px] font-semibold">
            <Link href="/application" className="rounded-full px-[12px] py-[8px] text-white/75 hover:bg-white/10 hover:text-white">
              Voir l’app
            </Link>
            <Link href="/connexion" className="rounded-full bg-white/10 px-[14px] py-[8px] hover:bg-white/15">
              Se connecter
            </Link>
          </nav>
        </div>
        <p className="mt-[18px] text-[12.5px] text-white/40">© 2026 Ligue pour la Lecture de la Bible · Afrique francophone</p>
      </footer>
    </div>
  )
}
