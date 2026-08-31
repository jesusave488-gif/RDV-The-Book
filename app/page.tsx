'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  BookOpen,
  Calendar,
  Send,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Heart,
  Compass,
  CheckCircle2,
  Users,
  Smartphone,
  ChevronRight,
  Bookmark,
  MessageSquareHeart,
  Globe,
  Music,
  Share2,
  Flame,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function LandingPage() {
  const [activeFeature, setActiveFeature] = useState(0)

  const features = [
    {
      id: 0,
      title: 'Engagement biblique en 4 étapes',
      icon: BookOpen,
      iconColor: 'bg-emerald-500 text-white',
      bullets: [
        'Fais une pause avec un temps de silence et de recueillement guidé.',
        'Lis les Écritures avec un texte confortable et les traductions de référence (Segond 21, Français Courant).',
        'Vis-le chaque jour avec un défi pratique et un rappel bienveillant à 14h.',
      ],
      mockupStep: 'Étape 02 · Lis la Bible',
      mockupVerse: 'Jean 15.1-8 (Segond 21)',
      mockupText:
        '« Moi, je suis le vrai cep, et mon Père est le vigneron. Tout sarment qui est en moi et qui ne porte pas de fruit, il le retranche ; et tout sarment qui porte du fruit, il l’émonde... »',
      mockupBadge: 'Méditation du jour',
    },
    {
      id: 1,
      title: 'Passerelle avec le guide papier (RDV The Book)',
      icon: Bookmark,
      iconColor: 'bg-amber-500 text-white',
      bullets: [
        'L’application ne remplace pas le livre : elle invite le jeune à ouvrir son guide papier pour lire le commentaire approfondi.',
        'Repère de page clair (ex : Page 248) et questions pour le journal spirituel personnel.',
        'Alliance parfaite entre la profondeur du texte physique et le rythme de l’application.',
      ],
      mockupStep: 'Étape 03 · Médite & Livre',
      mockupVerse: 'Guide RDV The Book · Page 248',
      mockupText:
        '« Ouvre maintenant ton guide RDV pour découvrir ce que le vigneron fait concrètement pour soigner chaque branche et faire grandir un fruit qui dure. »',
      mockupBadge: 'Pont Livre Papier',
    },
    {
      id: 2,
      title: 'Communauté, Prière & Partage WhatsApp',
      icon: MessageSquareHeart,
      iconColor: 'bg-[#E8631A] text-white',
      bullets: [
        'Mur de prière interactif pour déposer ses besoins et prier les uns pour les autres.',
        'Partage en un clic sur WhatsApp pour stimuler les groupes de jeunes dans 14 pays.',
        'Modération bienveillante des réflexions et encouragements pastoraux.',
      ],
      mockupStep: 'Communauté & Prière',
      mockupVerse: '14 850 jeunes connectés ce matin',
      mockupText:
        'Samuel A. (Cotonou 🇧🇯) : « J’ai décidé de rester fermement attaché à Jésus face aux pressions de mon quartier. » · 48 jeunes prient pour toi 🙏',
      mockupBadge: '14 Pays Connectés',
    },
  ]

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F9F5] text-[#1F2A1B] selection:bg-rdv-green-soft selection:text-rdv-green font-sans">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 border-b border-[#E3EBDD] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="grid size-9 place-items-center rounded-xl bg-rdv-green text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-none">
              <p className="text-base font-extrabold tracking-tight text-[#1F2A1B]">RDV The App</p>
              <p className="text-[10.5px] text-[#6B7A63] font-medium">Ligue pour la Lecture de la Bible</p>
            </div>
          </Link>

          {/* Navigation links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-[#6B7A63]">
            <a href="#pedagogie" className="hover:text-[#1F2A1B] transition-colors">
              Pédagogie 4 Étapes
            </a>
            <a href="#caracteristiques" className="hover:text-[#1F2A1B] transition-colors">
              Fonctionnalités
            </a>
            <a href="#afrique" className="hover:text-[#1F2A1B] transition-colors">
              14 Pays d&apos;Afrique
            </a>
            <Link href="/bibles" className="hover:text-[#1F2A1B] transition-colors">
              Bibles
            </Link>
          </nav>

          {/* Right: Se connecter button */}
          <div className="flex items-center gap-3">
            <Link
              href="/connexion"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-rdv-green px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
            >
              <span>Se connecter</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH VISIBLE SERENE DAWN BACKGROUND IMAGE */}
      <section className="relative min-h-[580px] sm:min-h-[640px] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        {/* Background painterly landscape image clearly visible */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/hero-dawn-bg.jpg"
            alt="Paysage serein à l'aube"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Subtle soft white gradient overlay at bottom and top to blend gracefully */}
          <div className="absolute inset-0 bg-white/40 backdrop-blur-[1.5px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-[#F7F9F5]" />
        </div>

        {/* Centered Content Card */}
        <div className="relative z-10 mx-auto max-w-4xl text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D3E5CA] bg-white/95 px-4 py-1.5 text-xs font-bold text-rdv-green shadow-xs backdrop-blur-md">
            <Sparkles className="size-3.5 text-rdv-green" />
            <span>Plateforme d&apos;Administration & Édition · Afrique francophone</span>
          </div>

          {/* Headline mixing bold sans & italic serif */}
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1F2A1B] sm:text-5xl lg:text-[54px] leading-[1.14]">
            La méditation <span className="font-serif italic font-normal text-rdv-green">qui accompagne chaque jour</span> la jeunesse d&apos;Afrique
          </h1>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#2E3B29] font-medium leading-relaxed bg-white/60 backdrop-blur-xs p-3 rounded-2xl border border-white/60">
            Préparez, rédigez et publiez les 365 méditations quotidiennes du <strong>RDV The App</strong> pour guider des milliers de jeunes dans une rencontre vivante avec la Parole de Dieu.
          </p>

          {/* Call to Actions Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href="/connexion"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-rdv-green px-8 text-sm font-bold text-white shadow-md transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
            >
              <span>Accéder à l&apos;Espace Éditeur</span>
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#D3E5CA] bg-white/95 px-6 text-sm font-bold text-[#1F2A1B] transition-colors hover:border-rdv-green/50 hover:bg-[#E8F2E2] hover:text-rdv-green shadow-xs backdrop-blur-md"
            >
              Explorer les 365 méditations
            </Link>
          </div>

          {/* 3 Metrics Pill Card */}
          <div className="mx-auto max-w-xl rounded-2xl border border-[#D3E5CA]/80 bg-white/90 p-4 shadow-sm backdrop-blur-md">
            <div className="grid grid-cols-3 gap-4 divide-x divide-[#E3EBDD]">
              <div>
                <p className="text-xl font-black text-[#1F2A1B]">14 Pays</p>
                <p className="text-[11.5px] text-[#6B7A63] font-medium">Afrique francophone</p>
              </div>
              <div className="pl-3">
                <p className="text-xl font-black text-rdv-green">365 Jours</p>
                <p className="text-[11.5px] text-[#6B7A63] font-medium">parcours annuel</p>
              </div>
              <div className="pl-3">
                <p className="text-xl font-black text-rdv-orange">4 Étapes</p>
                <p className="text-[11.5px] text-[#6B7A63] font-medium">pédagogie de foi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — CARACTÉRISTIQUES (YOUVERSION ACCORDION STYLE) */}
      <section id="caracteristiques" className="border-t border-[#E3EBDD] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <p className="font-serif italic text-base text-rdv-green font-medium mb-1">
              Caractéristiques —
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1F2A1B] leading-tight">
              <span className="font-serif italic font-normal">La Parole de Dieu</span> pour tous les jours, partout en Afrique
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B7A63] leading-relaxed">
              Une plateforme éditoriale pensée pour nourrir la foi des jeunes au quotidien, en synergie avec le guide papier *RDV The Book*.
            </p>
          </div>

          {/* Accordion + Live Screen Preview */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: 3 Accordion Items */}
            <div className="lg:col-span-6 space-y-4">
              {features.map((feat) => {
                const isActive = activeFeature === feat.id
                const IconComp = feat.icon

                return (
                  <div
                    key={feat.id}
                    onClick={() => setActiveFeature(feat.id)}
                    className={cn(
                      'rounded-3xl border p-5 sm:p-6 transition-all cursor-pointer text-left',
                      isActive
                        ? 'border-rdv-green bg-[#F7F9F5] shadow-xs'
                        : 'border-[#E3EBDD] bg-white hover:border-[#D3E5CA] hover:bg-[#F7F9F5]/40',
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'grid size-10 place-items-center rounded-2xl shadow-2xs font-bold text-xs',
                            isActive ? feat.iconColor : 'bg-[#EEF3EA] text-[#2F4726]',
                          )}
                        >
                          <IconComp className="size-5" />
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#1F2A1B]">
                          {feat.title}
                        </h3>
                      </div>
                      <ChevronRight
                        className={cn(
                          'size-5 text-[#6B7A63] transition-transform duration-200',
                          isActive && 'rotate-90 text-rdv-green',
                        )}
                      />
                    </div>

                    {/* Expanded bullet points */}
                    {isActive && (
                      <div className="mt-4 pt-4 border-t border-[#E3EBDD] space-y-2.5 animate-in fade-in duration-200">
                        {feat.bullets.map((b, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6B7A63] leading-relaxed">
                            <CheckCircle2 className="size-4 shrink-0 text-rdv-green mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              {/* Bottom CTA Button */}
              <div className="pt-2">
                <Link
                  href="/connexion"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-rdv-green px-7 py-3.5 text-sm font-bold text-white shadow-xs hover:bg-rdv-green/90 transition-all active:scale-[0.98]"
                >
                  <span>Accéder à l&apos;Espace Administration</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            {/* Right: Phone Live Showcase matching active accordion */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[380px] rounded-[42px] border-[6px] border-[#1F2A1B] bg-white p-4 shadow-2xl">
                {/* Notch */}
                <div className="mx-auto mb-3 h-4 w-24 rounded-full bg-[#1F2A1B]" />

                <div className="rounded-[28px] bg-[#F7F9F5] p-5 space-y-4 text-left border border-[#E3EBDD]">
                  <div className="flex items-center justify-between border-b border-[#E3EBDD] pb-2.5">
                    <span className="text-xs font-black text-[#1F2A1B]">
                      {features[activeFeature].mockupStep}
                    </span>
                    <span className="rounded-full bg-[#E8F2E2] px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                      {features[activeFeature].mockupBadge}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-[#D3E5CA] bg-white p-4 shadow-2xs space-y-2.5">
                    <p className="text-xs font-bold text-rdv-green">
                      {features[activeFeature].mockupVerse}
                    </p>
                    <p className="font-serif italic text-xs sm:text-sm leading-relaxed text-[#1F2A1B]">
                      {features[activeFeature].mockupText}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-3.5 border border-[#E3EBDD] flex items-center justify-between text-xs font-semibold text-[#6B7A63]">
                    <span>Afrique francophone · 14 Ligues</span>
                    <span className="font-bold text-rdv-orange">2026 / 2027</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-[#E3EBDD] bg-[#F7F9F5] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-rdv-green text-xs font-bold text-white">
              R
            </span>
            <p className="text-xs text-[#6B7A63]">
              <span className="font-bold text-[#1F2A1B]">RDV The App</span> — une production officielle de la Ligue pour la Lecture de la Bible
            </p>
          </div>

          <p className="text-xs text-[#6B7A63]">
            © 2026 RDV The App · Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  )
}
