'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, LogIn, Smartphone } from 'lucide-react'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { PhonePreview } from '@/components/platform/phone-preview'
import { PLATFORM_FONT } from '@/components/platform/shell'
import { TODAY } from '@/lib/mobile-app-data'

/* Page d'accueil du site : ce qu'est RDV The App, en une page simple, et l'accès
   « Se connecter » pour l'équipe de rédaction. Même identité que l'app et la plateforme. */

/* Taille du téléphone selon la hauteur de la fenêtre : il tient toujours en entier. */
function usePhoneScale() {
  const [scale, setScale] = useState(0.66)
  useEffect(() => {
    const fit = () => setScale(Math.min(0.8, Math.max(0.5, (window.innerHeight - 170) / 868)))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return scale
}

export default function LandingPage() {
  const scale = usePhoneScale()
  return (
    <div className="platform text-white antialiased" style={PLATFORM_FONT}>
      <section className="relative flex min-h-dvh flex-col overflow-hidden bg-[#001530]">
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

        <div className="relative grid flex-1 items-center gap-[40px] px-[20px] pb-[40px] pt-[16px] sm:px-[40px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:px-[80px]">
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
              <PhonePreview med={TODAY} screen="today" scale={scale} />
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
        <p className="relative px-[20px] pb-[18px] text-[12px] text-white/35 sm:px-[40px] xl:px-[80px]">© 2026 Ligue pour la Lecture de la Bible · Afrique francophone</p>
      </section>
    </div>
  )
}
