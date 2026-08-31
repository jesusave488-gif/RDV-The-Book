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
  Zap,
  WifiOff,
  BatteryCharging,
  Download,
  Check,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function LandingPage() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      id: 0,
      number: '01',
      title: 'Fais une pause',
      badge: 'Calme & Silence',
      badgeColor: 'bg-rose-100 text-[#D1477A] border-rose-200',
      tagline: '1 à 2 minutes de recueillement avant d’ouvrir le texte.',
      description:
        'Respire, calme ton esprit et invite le Saint-Esprit à te parler. Un court audio de silence guidé ou un chant doux t’aide à te déconnecter du bruit environnant.',
      mockupStep: 'Étape 01 · Fais une pause',
      mockupVerse: 'Silence & Recueillement',
      mockupText:
        '« Arrêtez, et sachez que je suis Dieu. » (Psaume 46:11) — Prends 1 minute de calme pour déposer tes soucis de la journée.',
      mockupBadge: 'Temps de calme guidé',
    },
    {
      id: 1,
      number: '02',
      title: 'Lis la Bible',
      badge: 'Parole Vivante',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      tagline: 'Des passages courts avec des traductions claires.',
      description:
        'Accède au texte biblique du jour en Segond 21, Parole de Vie ou Français Courant. Ajuste la taille de police et lis confortablement, même en plein soleil ou la nuit.',
      mockupStep: 'Étape 02 · Lis la Bible',
      mockupVerse: 'Jean 15.1-8 (Segond 21)',
      mockupText:
        '« Moi, je suis le vrai cep, et mon Père est le vigneron. Tout sarment qui est en moi et qui ne porte pas de fruit, il le retranche ; et tout sarment qui porte du fruit, il l’émonde afin qu’il porte encore plus de fruit. »',
      mockupBadge: '100% Hors-ligne',
    },
    {
      id: 2,
      number: '03',
      title: 'Médite & Livre',
      badge: 'Passerelle Papier',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
      tagline: 'Le pont interactif avec ton guide physique RDV The Book.',
      description:
        'L’application te donne la page précise du livre papier (ex : Page 248) pour lire le commentaire approfondi des auteurs de la Ligue, puis noter tes réponses dans ton journal intime.',
      mockupStep: 'Étape 03 · Médite & Livre',
      mockupVerse: 'Guide RDV The Book · Page 248',
      mockupText:
        '« Ouvre ton guide RDV à la page 248 pour découvrir ce que le vigneron fait concrètement pour soigner chaque branche. » · Note ta réponse dans ton journal personnel.',
      mockupBadge: 'Pont Guide Papier',
    },
    {
      id: 3,
      number: '04',
      title: 'Vis-le',
      badge: 'Action Concrète',
      badgeColor: 'bg-orange-100 text-orange-900 border-orange-200',
      tagline: 'Un défi pratique et un rappel bienveillant à 14h.',
      description:
        'La méditation ne s’arrête pas à la lecture : elle devient un acte de foi dans ta journée. Un rappel discret à 14h t’encourage à vivre ton engagement.',
      mockupStep: 'Étape 04 · Vis-le',
      mockupVerse: 'Défi pratique du jour',
      mockupText:
        '« Aujourd’hui, identifie une mauvaise fréquentation ou une distraction inutile et remplace-la par 15 minutes de prière ou de service. »',
      mockupBadge: 'Rappel Push 14:00',
    },
  ]

  const countries = [
    { name: 'Bénin', flag: '🇧🇯' },
    { name: 'Côte d’Ivoire', flag: '🇨🇮' },
    { name: 'RDC', flag: '🇨🇩' },
    { name: 'Cameroun', flag: '🇨🇲' },
    { name: 'Togo', flag: '🇹🇬' },
    { name: 'Burkina Faso', flag: '🇧🇫' },
    { name: 'Sénégal', flag: '🇸🇳' },
    { name: 'Gabon', flag: '🇬🇦' },
    { name: 'Madagascar', flag: '🇲🇬' },
    { name: 'Mali', flag: '🇲🇱' },
    { name: 'Congo', flag: '🇨🇬' },
    { name: 'Guinée', flag: '🇬🇳' },
    { name: 'Niger', flag: '🇳🇪' },
    { name: 'Tchad', flag: '🇹🇩' },
  ]

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F9F5] text-[#1F2A1B] selection:bg-rdv-green-soft selection:text-rdv-green font-sans">
      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 border-b border-[#E3EBDD] bg-[#F7F9F5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="grid size-8.5 place-items-center rounded-xl bg-rdv-green text-sm font-black text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-none">
              <div className="flex items-center gap-1.5">
                <p className="text-base font-extrabold tracking-tight text-[#1F2A1B]">RDV The App</p>
                <span className="rounded-md bg-rdv-green-soft px-1.5 py-0.2 text-[9px] font-black text-rdv-green">
                  LITE
                </span>
              </div>
              <p className="text-[10px] text-[#6B7A63] font-medium">Ligue pour la Lecture de la Bible</p>
            </div>
          </Link>

          {/* Navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-bold text-[#6B7A63]">
            <a href="#pourquoi-lite" className="hover:text-[#1F2A1B] transition-colors">
              Pourquoi Lite ?
            </a>
            <a href="#pedagogie" className="hover:text-[#1F2A1B] transition-colors">
              Les 4 Étapes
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
              <span>Administration</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION LITE (BIBLE APP LITE STYLE) */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Painterly Dawn Background with Luminous Gradient Overlay */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/hero-dawn-bg.jpg"
            alt="Paysage d'aube sereine"
            fill
            priority
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F9F5] via-[#F7F9F5]/90 to-[#F7F9F5]/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F7F9F5]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Headline & Value Proposition */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Badge Lite */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D3E5CA] bg-white/90 px-3.5 py-1 text-xs font-bold text-rdv-green shadow-2xs backdrop-blur-xs">
                <Zap className="size-3.5 text-rdv-orange" />
                <span>RDV The App Lite · Moins de 15 Mo · 100% Hors-Ligne</span>
              </div>

              {/* Hybrid Headline */}
              <h1 className="text-3xl font-extrabold tracking-tight text-[#1F2A1B] sm:text-4xl lg:text-[46px] leading-[1.18]">
                La Parole de Dieu, <span className="font-serif italic font-normal text-rdv-green">légère et accessible partout,</span> même sans connexion
              </h1>

              {/* Subtitle */}
              <p className="text-base text-[#4A5742] sm:text-lg leading-relaxed max-w-2xl font-normal">
                Une application ultra-fluide et légère, conçue pour accompagner quotidiennement la jeunesse de <strong>14 pays d’Afrique francophone</strong> à travers un temps de méditation vivant, structuré et connecté au livre papier.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/connexion"
                  className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-rdv-green px-7 text-sm font-bold text-white shadow-sm transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
                >
                  <Download className="size-4" />
                  <span>Télécharger l&apos;Application Lite</span>
                </Link>

                <Link
                  href="/dashboard"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#D3E5CA] bg-white/90 px-6 text-sm font-bold text-[#1F2A1B] transition-colors hover:border-rdv-green/50 hover:bg-[#E8F2E2] hover:text-rdv-green shadow-2xs backdrop-blur-xs"
                >
                  Accéder à la Plateforme Éditeur
                </Link>
              </div>

              {/* Feature Chips */}
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold text-[#4A5742]">
                <span className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-rdv-green" />
                  0 Data consommée hors-ligne
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-rdv-green" />
                  Compatible tous smartphones
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-rdv-green" />
                  100% Gratuit
                </span>
              </div>
            </div>

            {/* Right Column: Phone Mockup showcasing Lite App */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[350px]">
                <div className="absolute inset-0 -m-6 rounded-[48px] bg-gradient-to-tr from-[#E8F2E2]/90 via-[#FAF1E6]/80 to-[#FDEADD]/90 blur-sm shadow-xl" />

                {/* Smartphone Device Frame */}
                <div className="relative rounded-[44px] border-[6px] border-[#1F2A1B] bg-white p-3.5 shadow-2xl overflow-hidden">
                  <div className="mx-auto mb-3 h-4 w-24 rounded-full bg-[#1F2A1B]" />

                  {/* Phone Screen */}
                  <div className="rounded-[30px] bg-[#F7F9F5] p-4 space-y-3.5 text-left border border-[#E3EBDD]/60">
                    {/* Top status bar inside phone */}
                    <div className="flex items-center justify-between border-b border-[#E3EBDD] pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="grid size-6 place-items-center rounded-lg bg-rdv-green text-[10px] font-black text-white">
                          R
                        </span>
                        <span className="text-[11px] font-bold text-[#1F2A1B]">RDV Lite</span>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800">
                        <WifiOff className="size-2.5" />
                        Hors-ligne actif
                      </span>
                    </div>

                    {/* Meditation card inside phone */}
                    <div className="rounded-2xl border border-[#D3E5CA] bg-white p-4 shadow-2xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-rdv-green">
                          Méditation du jour
                        </span>
                        <span className="text-[10px] text-[#6B7A63]">31 août</span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#1F2A1B] leading-tight">
                        Choix radical
                      </h3>
                      <p className="font-serif italic text-xs leading-relaxed text-[#1F2A1B]/90 bg-[#F7F9F5] p-2.5 rounded-xl border-l-2 border-rdv-green">
                        « Moi, je suis le vrai cep, et mon Père est le vigneron... »
                      </p>
                      <div className="flex items-center justify-between text-[10px] font-bold text-rdv-green pt-1">
                        <span>Jean 15.1-8 (S21)</span>
                        <span className="text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                          Livre p. 248 📖
                        </span>
                      </div>
                    </div>

                    {/* 4 Steps Pills */}
                    <div className="grid grid-cols-4 gap-1.5 text-center">
                      <div className="rounded-xl bg-[#FCE7EF] p-1.5 border border-[#F7D3E1]">
                        <p className="text-[9px] font-bold text-[#D1477A]">1. Pause</p>
                      </div>
                      <div className="rounded-xl bg-[#E8F2E2] p-1.5 border border-[#D3E5CA]">
                        <p className="text-[9px] font-bold text-[#3F8A2E]">2. Bible</p>
                      </div>
                      <div className="rounded-xl bg-[#E4EEFB] p-1.5 border border-[#CDE0F7]">
                        <p className="text-[9px] font-bold text-[#2F74C0]">3. Médite</p>
                      </div>
                      <div className="rounded-xl bg-[#FDEADD] p-1.5 border border-[#F9D7C2]">
                        <p className="text-[9px] font-bold text-[#E8631A]">4. Vis-le</p>
                      </div>
                    </div>

                    {/* WhatsApp Quick Share */}
                    <div className="rounded-xl bg-white p-2.5 border border-[#E3EBDD] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Share2 className="size-3.5 text-emerald-600" />
                        <span className="text-[11px] font-bold text-[#1F2A1B]">Partager sur WhatsApp</span>
                      </div>
                      <span className="text-[9.5px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        Groupe Jeunes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 — POURQUOI LITE ? (LES 4 ATOUTS MAJEURS POUR L'AFRIQUE) */}
      <section id="pourquoi-lite" className="border-t border-[#E3EBDD] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-rdv-green bg-rdv-green-soft px-3.5 py-1 rounded-full">
              Pensé pour le terrain
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F2A1B]">
              Pourquoi choisir <span className="font-serif italic font-normal text-rdv-green">RDV The App Lite</span> ?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6B7A63] leading-relaxed">
              Une conception optimisée pour répondre aux réalités technologiques et économiques des jeunes en Afrique francophone.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Moins de 15 Mo */}
            <div className="rounded-3xl border border-[#E3EBDD] bg-[#F7F9F5]/70 p-6 flex flex-col justify-between hover:border-rdv-green/40 hover:shadow-xs transition-all">
              <div className="space-y-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-emerald-100 text-emerald-800 font-bold">
                  <Zap className="size-5.5" />
                </span>
                <h3 className="text-base font-bold text-[#1F2A1B]">Ultra Légère (-15 Mo)</h3>
                <p className="text-xs text-[#6B7A63] leading-relaxed">
                  Ne sature pas le stockage de votre téléphone et s’installe en quelques secondes même sur les connexions lentes.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#E3EBDD] text-[11px] font-bold text-rdv-green flex items-center gap-1">
                <CheckCircle2 className="size-3.5" />
                <span>Tous smartphones Android</span>
              </div>
            </div>

            {/* Card 2: 100% Hors-Ligne */}
            <div className="rounded-3xl border border-[#E3EBDD] bg-[#F7F9F5]/70 p-6 flex flex-col justify-between hover:border-rdv-green/40 hover:shadow-xs transition-all">
              <div className="space-y-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-blue-100 text-[#2F74C0] font-bold">
                  <WifiOff className="size-5.5" />
                </span>
                <h3 className="text-base font-bold text-[#1F2A1B]">100% Hors-Ligne</h3>
                <p className="text-xs text-[#6B7A63] leading-relaxed">
                  Téléchargez les méditations une fois et méditez chaque jour sans avoir besoin de connexion ni de forfait Internet.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#E3EBDD] text-[11px] font-bold text-[#2F74C0] flex items-center gap-1">
                <CheckCircle2 className="size-3.5" />
                <span>Cache local 365 jours</span>
              </div>
            </div>

            {/* Card 3: Économe en batterie */}
            <div className="rounded-3xl border border-[#E3EBDD] bg-[#F7F9F5]/70 p-6 flex flex-col justify-between hover:border-rdv-green/40 hover:shadow-xs transition-all">
              <div className="space-y-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-orange-100 text-[#E8631A] font-bold">
                  <BatteryCharging className="size-5.5" />
                </span>
                <h3 className="text-base font-bold text-[#1F2A1B]">Économe en Batterie</h3>
                <p className="text-xs text-[#6B7A63] leading-relaxed">
                  Conçue pour consommer un minimum d’énergie, avec un mode nuit reposant pour vos yeux et votre batterie.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#E3EBDD] text-[11px] font-bold text-[#E8631A] flex items-center gap-1">
                <CheckCircle2 className="size-3.5" />
                <span>Autonomie préservée</span>
              </div>
            </div>

            {/* Card 4: Pont avec le guide papier */}
            <div className="rounded-3xl border border-[#E3EBDD] bg-[#F7F9F5]/70 p-6 flex flex-col justify-between hover:border-rdv-green/40 hover:shadow-xs transition-all">
              <div className="space-y-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-amber-100 text-amber-900 font-bold">
                  <Bookmark className="size-5.5 text-amber-700" />
                </span>
                <h3 className="text-base font-bold text-[#1F2A1B]">Pont RDV The Book</h3>
                <p className="text-xs text-[#6B7A63] leading-relaxed">
                  L’application renvoie vers la page du guide physique pour lire le commentaire approfondi des auteurs de la Ligue.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#E3EBDD] text-[11px] font-bold text-amber-800 flex items-center gap-1">
                <CheckCircle2 className="size-3.5" />
                <span>Complémentarité parfaite</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — LES 4 ÉTAPES AVEC SÉLECTEUR INTERACTIF */}
      <section id="pedagogie" className="border-t border-[#E3EBDD] bg-[#F7F9F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <p className="font-serif italic text-base text-rdv-green font-medium mb-1">
              Pédagogie de la foi —
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1F2A1B] leading-tight">
              Les 4 étapes qui transforment <span className="font-serif italic font-normal text-rdv-green">chaque matinée</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B7A63] leading-relaxed">
              Un parcours quotidien éprouvé par la Ligue pour la Lecture de la Bible pour bâtir une habitude spirituelle solide.
            </p>
          </div>

          {/* Interactive Steps Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: 4 Step Tabs */}
            <div className="lg:col-span-6 space-y-3.5">
              {steps.map((s) => {
                const isActive = activeStep === s.id
                return (
                  <div
                    key={s.id}
                    onClick={() => setActiveStep(s.id)}
                    className={cn(
                      'rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer text-left',
                      isActive
                        ? 'border-rdv-green bg-white shadow-xs'
                        : 'border-[#E3EBDD] bg-white/60 hover:border-[#D3E5CA] hover:bg-white',
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'grid size-8 place-items-center rounded-xl font-black text-xs',
                            isActive ? 'bg-rdv-green text-white' : 'bg-muted text-muted-foreground',
                          )}
                        >
                          {s.number}
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-[#1F2A1B]">{s.title}</h3>
                          <p className="text-xs text-[#6B7A63]">{s.tagline}</p>
                        </div>
                      </div>
                      <ChevronRight
                        className={cn(
                          'size-4 text-[#6B7A63] transition-transform duration-200',
                          isActive && 'rotate-90 text-rdv-green',
                        )}
                      />
                    </div>

                    {isActive && (
                      <p className="mt-3 pt-3 border-t border-[#E3EBDD] text-xs text-[#4A5742] leading-relaxed animate-in fade-in duration-200">
                        {s.description}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Right: Phone Live Showcase matching active step */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[380px] rounded-[42px] border-[6px] border-[#1F2A1B] bg-white p-4 shadow-2xl">
                <div className="mx-auto mb-3 h-4 w-24 rounded-full bg-[#1F2A1B]" />

                <div className="rounded-[28px] bg-[#F7F9F5] p-5 space-y-4 text-left border border-[#E3EBDD]">
                  <div className="flex items-center justify-between border-b border-[#E3EBDD] pb-2.5">
                    <span className="text-xs font-black text-[#1F2A1B]">
                      {steps[activeStep].mockupStep}
                    </span>
                    <span className="rounded-full bg-[#E8F2E2] px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                      {steps[activeStep].mockupBadge}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-[#D3E5CA] bg-white p-4 shadow-2xs space-y-2.5">
                    <p className="text-xs font-bold text-rdv-green">
                      {steps[activeStep].mockupVerse}
                    </p>
                    <p className="font-serif italic text-xs sm:text-sm leading-relaxed text-[#1F2A1B]">
                      {steps[activeStep].mockupText}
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

      {/* SECTION 3 — LES 14 PAYS D'AFRIQUE FRANCOPHONE */}
      <section id="afrique" className="border-t border-[#E3EBDD] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-rdv-green bg-rdv-green-soft px-3.5 py-1 rounded-full">
              Une même communauté
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F2A1B]">
              Présent dans <span className="font-serif italic font-normal text-rdv-green">14 pays d’Afrique</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6B7A63]">
              Des dizaines de milliers de jeunes lisent le même passage biblique chaque matin.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 max-w-5xl mx-auto">
            {countries.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-[#E3EBDD] bg-[#F7F9F5] p-3 text-center shadow-2xs hover:border-rdv-green/50 transition-colors"
              >
                <span className="text-2xl">{c.flag}</span>
                <p className="mt-1 text-xs font-bold text-[#1F2A1B]">{c.name}</p>
              </div>
            ))}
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
              <span className="font-bold text-[#1F2A1B]">RDV The App Lite</span> — une production officielle de la Ligue pour la Lecture de la Bible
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
