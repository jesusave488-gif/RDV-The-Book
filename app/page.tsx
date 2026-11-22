'use client'

import Link from 'next/link'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { LoginForm } from '@/components/platform/login-form'
import { PLATFORM_FONT } from '@/components/platform/shell'

/* Page d'accueil du site : ce qu'est RDV The App, et la connexion de l'équipe de rédaction
   directement sur la page (e-mail + mot de passe, ou Google). */

export default function LandingPage() {
  return (
    <div className="platform text-white antialiased" style={PLATFORM_FONT}>
      <section className="relative flex min-h-dvh flex-col overflow-hidden bg-[#001530]">
        <span aria-hidden className="pointer-events-none absolute -left-[15%] -top-[35%] size-[80vmax] rounded-full bg-[radial-gradient(closest-side,rgba(1,104,255,0.33),rgba(1,104,255,0))]" />
        <span aria-hidden className="pointer-events-none absolute -bottom-[40%] -right-[20%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgba(63,217,203,0.16),rgba(63,217,203,0))]" />
        <Leaves className="pointer-events-none absolute -left-[60px] bottom-[6%] size-[320px] text-white/[0.04]" />

        <header className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between gap-[12px] px-[20px] py-[16px] sm:px-[40px]">
          <Link href="/" className="flex items-center gap-[9px]" aria-label="RDV The App">
            <span className="grid size-[36px] place-items-center rounded-[11px] bg-[#0168FF] shadow-[0_6px_16px_-8px_#0168FF]">
              <Leaves className="size-[20px]" />
            </span>
            <span className="text-[16px] font-bold tracking-[-0.02em]">RDV The App</span>
          </Link>
        </header>

        <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-[36px] px-[20px] pb-[32px] pt-[8px] sm:px-[40px] lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-[64px] xl:px-[80px]">
          <div className="max-w-[620px]">
            <span className="inline-flex min-h-[30px] items-center gap-[7px] rounded-full bg-white/10 px-[12px] py-[4px] text-[13px] font-medium ring-1 ring-white/10">
              <span className="size-[6px] shrink-0 rounded-full bg-[#12C981]" />
              Ligue pour la Lecture de la Bible · 14 pays d’Afrique francophone
            </span>
            <h1 className="mt-[18px] text-[40px] font-bold leading-[44px] tracking-[-0.035em] sm:text-[56px] sm:leading-[60px]">
              Un rendez-vous avec Dieu, chaque matin.
            </h1>
            <p className="mt-[16px] max-w-[520px] text-[17px] leading-[26px] text-white/70">
              RDV The App accompagne les jeunes dans la lecture de la Bible&nbsp;: quelques minutes, quatre étapes, et une Parole à vivre dans la journée.
            </p>
            <p className="mt-[16px] text-[13.5px] text-white/50">Bientôt sur ton téléphone, Android et iPhone.</p>
          </div>

          {/* Connexion de l'équipe, directement sur la page */}
          <div className="w-full max-w-[420px] rounded-[28px] bg-[var(--surface)] p-[24px] text-[var(--ink)] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] sm:p-[28px] lg:justify-self-end">
            <LoginForm />
          </div>
        </div>
        <p className="relative mx-auto w-full max-w-[1400px] px-[20px] pb-[18px] text-[12px] text-white/35 sm:px-[40px] xl:px-[80px]">© 2026 Ligue pour la Lecture de la Bible · Afrique francophone</p>
      </section>
    </div>
  )
}
