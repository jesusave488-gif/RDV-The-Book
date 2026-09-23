'use client'

import { useState, useMemo } from 'react'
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
  Play,
  Pause,
  Download,
  WifiOff,
  Heart,
  Smartphone,
  Star,
  QrCode,
  Layers,
  ChevronRight,
  ExternalLink,
  MessageSquareHeart,
  Share2,
  Check,
  Compass,
  Users,
  Quote,
  Award,
} from 'lucide-react'
import { NATIONAL_COMMUNITIES } from '@/lib/national-communities'

// Données du Simulateur en 4 Étapes
interface StepInfo {
  step: number
  key: 'pause' | 'bible' | 'medite' | 'vis-le'
  badge: string
  title: string
  subtitle: string
  color: string
  accentBg: string
  borderColor: string
  textColor: string
  tagColor: string
  phoneContent: {
    verseRef?: string
    headline: string
    quote: string
    actionPrompt?: string
    timeEstimate: string
    iconLabel: string
  }
}

const STEPS_DATA: StepInfo[] = [
  {
    step: 1,
    key: 'pause',
    badge: 'Étape 1 · Pause',
    title: 'Faire silence et respirer',
    subtitle: 'Une minute de calme intérieur pour déposer ses fardeaux et se rendre attentif à la présence de Dieu.',
    color: '#10CFC9',
    accentBg: '#E7FAFA',
    borderColor: '#58DDD9',
    textColor: '#0DA6A1',
    tagColor: 'bg-[#10CFC9] text-white',
    phoneContent: {
      headline: 'Inspire... Expire...',
      quote: '« Arrêtez, et sachez que je suis Dieu. » — Psaume 46:10',
      actionPrompt: 'Ferme les yeux 30 secondes. Dépose dans sa main ce qui t’inquiète pour aujourd’hui.',
      timeEstimate: '1 min de calme',
      iconLabel: 'Silence intérieur',
    },
  },
  {
    step: 2,
    key: 'bible',
    badge: 'Étape 2 · Bible',
    title: 'Le texte biblique du jour',
    subtitle: 'Une portion courte, vivante et accessible, sélectionnée pour parler aux réalités des jeunes.',
    color: '#3C76F1',
    accentBg: '#ECF1FE',
    borderColor: '#C5D6FB',
    textColor: '#3C76F1',
    tagColor: 'bg-[#3C76F1] text-white',
    phoneContent: {
      verseRef: 'Psaume 119:105',
      headline: 'Une lampe à mes pieds',
      quote: '« Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. »',
      actionPrompt: 'Lis ce passage une deuxième fois avec attention. Quel mot attire ton regard ?',
      timeEstimate: '2 min de lecture',
      iconLabel: 'Parole Vivante',
    },
  },
  {
    step: 3,
    key: 'medite',
    badge: 'Étape 3 · Médite',
    title: 'Comprendre et sonder son cœur',
    subtitle: 'Des clés concrètes rédigées par des équipes de terrain pour éclairer le texte et réfléchir.',
    color: '#082253',
    accentBg: '#EDF1F8',
    borderColor: '#CED3DD',
    textColor: '#082253',
    tagColor: 'bg-[#082253] text-white',
    phoneContent: {
      headline: 'Dieu éclaire le prochain pas',
      quote: 'Dans la nuit, une lampe n’éclaire pas tout le voyage d’un coup : elle éclaire juste le pas immédiat. Fais confiance à Dieu pour ce pas.',
      actionPrompt: 'Question : Dans quel domaine de ta vie as-tu besoin de la lumière de Dieu en ce moment ?',
      timeEstimate: '2 min de réflexion',
      iconLabel: 'Clé d’application',
    },
  },
  {
    step: 4,
    key: 'vis-le',
    badge: 'Étape 4 · Vis-le',
    title: 'Passer à l’action aujourd’hui',
    subtitle: 'Un défi pratique, mesurable et stimulant pour que la Parole devienne un geste concret dans ta journée.',
    color: '#00C781',
    accentBg: '#E8FAF3',
    borderColor: '#66DDB3',
    textColor: '#008052',
    tagColor: 'bg-[#00C781] text-white',
    phoneContent: {
      headline: 'Défi concret du jour',
      quote: '« Envoie un message d’encouragement sincère ou un verset à un(e) ami(e) qui traverse un doute. »',
      actionPrompt: 'Geste d’amour gratuit · À faire avant ce soir.',
      timeEstimate: 'Défi de la journée',
      iconLabel: 'Action concrète',
    },
  },
]

// Données du Mur de Prière interactif pour le Bento Grid
const INITIAL_PRAYER_WALL = [
  {
    id: 'pw-1',
    author: 'Awa K.',
    city: 'Abidjan',
    country: 'Côte d’Ivoire',
    flag: '🇨🇮',
    message: 'Merci de prier pour mes examens universitaires et pour la paix dans ma famille.',
    prayedCount: 42,
  },
  {
    id: 'pw-2',
    author: 'Paul M.',
    city: 'Lomé',
    country: 'Togo',
    flag: '🇹🇬',
    message: 'Action de grâce pour la guérison de mon petit frère après deux semaines d’hôpital !',
    prayedCount: 89,
  },
  {
    id: 'pw-3',
    author: 'Samuel T.',
    city: 'Kinshasa',
    country: 'RDC',
    flag: '🇨🇩',
    message: 'Force et courage pour témoigner de ma foi au travail sans crainte du rejet.',
    prayedCount: 65,
  },
]

// Témoignages
const TESTIMONIALS = [
  {
    author: 'Marc K.',
    age: 21,
    city: 'Abidjan',
    country: 'Côte d’Ivoire',
    flag: '🇨🇮',
    role: 'Étudiant en informatique',
    content:
      '« Avant, j’avais du mal à lire la Bible régulièrement. Avec les 4 étapes et l’audio de 5 minutes chaque matin dans le bus, c’est devenu mon repère indispensable. Ma journée commence dans la paix. »',
    stars: 5,
  },
  {
    author: 'Gloria D.',
    age: 19,
    city: 'Lomé',
    country: 'Togo',
    flag: '🇹🇬',
    role: 'Lycéenne en terminale',
    content:
      '« Le mode hors-ligne a tout changé pour moi. Même quand le forfait expire à la maison, mes 30 jours de méditation sont sauvegardés. Et le défi "Vis-le" m’aide à poser des actes d’amour concrets. »',
    stars: 5,
  },
  {
    author: 'David N.',
    age: 24,
    city: 'Kinshasa',
    country: 'RDC',
    flag: '🇨🇩',
    role: 'Jeune professionnel',
    content:
      '« Savoir qu’au même moment, des milliers de frères et sœurs au Cameroun, au Bénin et au Sénégal méditent le même passage crée une vraie communion fraternelle. C’est bien plus qu’une simple app. »',
    stars: 5,
  },
]

export default function LandingPage() {
  // États interactifs
  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const currentStep = STEPS_DATA[activeStepIndex]

  // État lecteur audio du Bento Grid
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [audioSpeed, setAudioSpeed] = useState<'1x' | '1.25x' | '1.5x'>('1x')

  // État interactif du mur de prière (J'ai prié pour toi)
  const [prayerWall, setPrayerWall] = useState(INITIAL_PRAYER_WALL)
  const [prayedSet, setPrayedSet] = useState<Set<string>>(new Set())

  // Version biblique active
  const [bibleVersion, setBibleVersion] = useState<'S21' | 'PDV' | 'BFC'>('S21')

  const handlePrayClick = (id: string) => {
    if (prayedSet.has(id)) return
    setPrayedSet((prev) => new Set(prev).add(id))
    setPrayerWall((prev) =>
      prev.map((item) => (item.id === id ? { ...item, prayedCount: item.prayedCount + 1 } : item))
    )
  }

  // Liste des ligues nationales partenaires (filtrer le global)
  const nationalLeagues = useMemo(() => {
    return NATIONAL_COMMUNITIES.filter((c) => c.id !== 'global')
  }, [])

  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F8FA] text-[#082253] selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* ─────────────────────────────────────────────────────────────
          1. NAVBAR FLOTTANTE GLASSMORPHISM
         ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 w-full border-b border-[#CED3DD]/70 bg-white/90 backdrop-blur-md transition-all">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo & Marque */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="grid size-10 place-items-center rounded-xl bg-[#3C76F1] text-base font-black text-white shadow-soft transition-transform duration-200 group-hover:scale-105">
              R
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-tight text-[#082253]">RDV The App</span>
                <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
              </div>
              <p className="text-[11px] text-[#6B7A98] font-medium hidden sm:block">
                Ligue pour la Lecture de la Bible
              </p>
            </div>
          </Link>

          {/* Navigation Liens Ancre */}
          <nav className="hidden md:flex items-center gap-7 text-xs lg:text-sm font-bold text-[#394E75]">
            <a href="#simulateur" className="hover:text-[#3C76F1] transition-colors">
              La Méthode 4 Étapes
            </a>
            <a href="#fonctionnalites" className="hover:text-[#3C76F1] transition-colors">
              Fonctionnalités
            </a>
            <a href="#panafricain" className="hover:text-[#3C76F1] transition-colors">
              14 Pays Unis
            </a>
            <a href="#temoignages" className="hover:text-[#3C76F1] transition-colors">
              Témoignages
            </a>
          </nav>

          {/* Actions : Espace LLB + Télécharger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Espace Équipe LLB */}
            <Link
              href="/connexion"
              className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border border-[#CED3DD] bg-white px-3 sm:px-4 text-xs font-bold text-[#082253] shadow-2xs transition-all hover:border-[#3C76F1] hover:text-[#3C76F1]"
              title="Accès aux rédacteurs et équipes des Ligues nationales"
            >
              <Users className="size-3.5 text-[#3C76F1]" />
              <span className="hidden xs:inline">Espace LLB</span>
              <span className="xs:hidden">LLB</span>
            </Link>

            {/* Bouton Télécharger l'App */}
            <a
              href="#telecharger"
              className="inline-flex h-9 sm:h-10 items-center gap-2 rounded-xl bg-[#082253] px-3.5 sm:px-4 text-xs font-bold text-white shadow-soft transition-all hover:bg-[#15336C] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Télécharger l&apos;App</span>
              <ArrowRight className="size-3.5 text-[#10CFC9]" />
            </a>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION IMMERSIVE & GRAND FORMAT
         ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden w-full bg-gradient-to-br from-[#ECF1FE] via-[#F4F7FE] to-[#E5EDFC] border-b border-[#CED3DD]/80 py-12 sm:py-16 lg:py-20 flex flex-col justify-center">
        {/* Halos lumineux d'ambiance */}
        <div className="absolute -top-32 -right-32 size-[520px] rounded-full bg-[#10CFC9]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 size-[520px] rounded-full bg-[#3C76F1]/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[650px] rounded-full bg-white/45 blur-3xl pointer-events-none -z-10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-center">
            
            {/* COLONNE GAUCHE (7 cols) : Accroche, Stores, Badges */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
              
              {/* Badge Kicker officiel */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5D6FB] bg-white/95 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#3C76F1] shadow-2xs">
                <span className="size-2 rounded-full bg-[#10CFC9] animate-pulse" />
                <span>Application &amp; Plateforme Officielle LLB</span>
              </div>

              {/* Titre Hook */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[46px] xl:text-[54px] font-black tracking-[-0.035em] text-[#082253] leading-[1.12]">
                Nourris ta foi chaque jour{' '}
                <span className="block text-[#3C76F1] mt-1 sm:mt-2">
                  avec ton RDV quotidien
                </span>
                avec Dieu ✦
              </h1>

              {/* Sous-titre */}
              <p className="text-base sm:text-lg lg:text-xl text-[#394E75] leading-relaxed max-w-2xl font-medium mx-auto lg:mx-0">
                La méditation biblique en 5 minutes qui transforme le quotidien de dizaines de milliers de jeunes à travers 14 pays d’Afrique francophone.
              </p>

              {/* Boutons d'Action Principaux */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                {/* Apple App Store */}
                <a
                  href="#telecharger"
                  className="inline-flex h-13 sm:h-14 items-center gap-3 rounded-2xl border border-[#CED3DD] bg-white px-5 sm:px-6 text-[#082253] shadow-soft transition-all hover:border-[#3C76F1] hover:bg-[#F5F8FA] hover:-translate-y-0.5"
                  title="Télécharger sur l'App Store"
                >
                  <svg className="size-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.14.65-2.82 1.43-.58.65-1.1 1.74-.96 2.8 1.11.09 2.19-.54 2.82-1.28z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] uppercase tracking-wider text-[#6B7A98] font-medium">Télécharger sur</span>
                    <span className="text-sm sm:text-base font-black text-[#082253]">App Store</span>
                  </div>
                </a>

                {/* Google Play */}
                <a
                  href="#telecharger"
                  className="inline-flex h-13 sm:h-14 items-center gap-3 rounded-2xl border border-[#CED3DD] bg-white px-5 sm:px-6 text-[#082253] shadow-soft transition-all hover:border-[#3C76F1] hover:bg-[#F5F8FA] hover:-translate-y-0.5"
                  title="Disponible sur Google Play"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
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
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] uppercase tracking-wider text-[#6B7A98] font-medium">Disponible sur</span>
                    <span className="text-sm sm:text-base font-black text-[#082253]">Google Play</span>
                  </div>
                </a>

                {/* Espace Équipe LLB */}
                <Link
                  href="/connexion"
                  className="inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#082253] px-6 text-sm font-bold text-white shadow-soft transition-all hover:bg-[#15336C] hover:-translate-y-0.5"
                >
                  <span>Espace Rédacteurs</span>
                  <ArrowRight className="size-4 text-[#10CFC9]" />
                </Link>
              </div>

              {/* Bandeau de réassurance / Chiffres clés */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-8 text-xs sm:text-sm text-[#394E75] font-semibold">
                <span className="inline-flex items-center gap-2">
                  <Star className="size-4 text-[#FFBB38] fill-[#FFBB38]" />
                  <span>4.9/5 · Recommandé</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe2 className="size-4 text-[#3C76F1]" />
                  <span>14 pays d’Afrique</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <WifiOff className="size-4 text-[#10CFC9]" />
                  <span>100% Hors-ligne</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#00C781]" />
                  <span>100% Gratuit</span>
                </span>
              </div>
            </div>

            {/* COLONNE DROITE (5 cols) : Mockup Smartphone Photoréaliste avec halo */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              {/* Badge flottant supérieur : Jeunes en ligne */}
              <div className="absolute -top-4 -left-4 sm:left-4 z-30 flex items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white/95 p-3 shadow-lg backdrop-blur-xs">
                <div className="relative size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#00C781] opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-[#00C781]" />
                </div>
                <div className="text-left leading-none">
                  <p className="text-[10px] text-[#6B7A98] font-bold uppercase">Ce matin</p>
                  <p className="text-xs font-extrabold text-[#082253]">1 420 jeunes en ligne</p>
                </div>
              </div>

              {/* Smartphone stylisé */}
              <div className="relative w-full max-w-[320px] sm:max-w-[340px] rounded-[3rem] bg-white border-[6px] border-[#082253] p-4 shadow-2xl text-[#082253] overflow-hidden">
                {/* Dynamic Island */}
                <div className="flex items-center justify-between text-[10px] text-[#6B7A98] px-3 pt-1 pb-2 border-b border-[#CED3DD]/60">
                  <span className="font-bold">06:00</span>
                  <div className="w-14 h-4 bg-[#082253] rounded-full flex items-center justify-center">
                    <span className="size-1.5 rounded-full bg-[#10CFC9]" />
                  </div>
                  <span className="font-bold text-[#082253]">100%</span>
                </div>

                {/* Contenu de l'écran du Phone */}
                <div className="py-4 space-y-4 text-left">
                  {/* Salutation & Flamme */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-[#6B7A98]">Bonjour Marc,</p>
                      <h3 className="text-sm font-extrabold text-[#082253]">Ton RDV d&apos;aujourd&apos;hui</h3>
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD688]/30 px-2.5 py-1 text-[11px] font-extrabold text-[#9E6E00] border border-[#FFD688]">
                      <Flame className="size-3.5 fill-[#FFBB38] text-[#FFBB38]" />
                      <span>14 jours</span>
                    </div>
                  </div>

                  {/* Carte Méditation */}
                  <div className="rounded-2xl border border-[#C5D6FB] bg-gradient-to-br from-[#ECF1FE] to-[#F4F7FE] p-3.5 shadow-2xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-[#3C76F1] uppercase tracking-wider">
                        Psaume 119:105
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0DA6A1] bg-[#E7FAFA] px-2 py-0.5 rounded-full">
                        <Volume2 className="size-3" />
                        <span>04:12</span>
                      </span>
                    </div>
                    <h4 className="text-xs font-black text-[#082253] leading-snug">
                      Une lampe à mes pieds dans l&apos;obscurité
                    </h4>
                    <p className="text-[10px] text-[#394E75] leading-relaxed line-clamp-2">
                      « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier... »
                    </p>
                  </div>

                  {/* 4 Étapes Visuelles en pilules */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[9px] font-bold text-[#6B7A98] px-1">
                      <span>PARCOURS DU JOUR</span>
                      <span className="text-[#3C76F1]">4 temps · 5 min</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                      <div className="flex items-center gap-1.5 rounded-xl bg-[#E7FAFA] p-2 border border-[#58DDD9]/50 text-[#0DA6A1]">
                        <span className="size-4 rounded-full bg-[#10CFC9] text-white grid place-items-center text-[8px] font-black">1</span>
                        <span>Pause</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-xl bg-[#ECF1FE] p-2 border border-[#C5D6FB] text-[#3C76F1]">
                        <span className="size-4 rounded-full bg-[#3C76F1] text-white grid place-items-center text-[8px] font-black">2</span>
                        <span>Bible</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-xl bg-[#EDF1F8] p-2 border border-[#CED3DD] text-[#082253]">
                        <span className="size-4 rounded-full bg-[#082253] text-white grid place-items-center text-[8px] font-black">3</span>
                        <span>Médite</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-xl bg-[#E8FAF3] p-2 border border-[#66DDB3] text-[#008052]">
                        <span className="size-4 rounded-full bg-[#00C781] text-white grid place-items-center text-[8px] font-black">4</span>
                        <span>Vis-le</span>
                      </div>
                    </div>
                  </div>

                  {/* Bouton Lancer */}
                  <div className="pt-2">
                    <a
                      href="#simulateur"
                      className="w-full py-3 bg-[#3C76F1] hover:bg-[#305EC1] transition-colors rounded-xl text-center text-xs font-bold text-white shadow-soft flex items-center justify-center gap-2"
                    >
                      <Play className="size-3.5 fill-white" />
                      <span>Démarrer le RDV (5 min)</span>
                    </a>
                  </div>
                </div>

                {/* Barre Home indicator */}
                <div className="w-24 h-1 bg-[#CED3DD] rounded-full mx-auto mt-2" />
              </div>

              {/* Badge flottant inférieur : Méditation audio */}
              <div className="absolute -bottom-4 -right-4 sm:right-4 z-30 flex items-center gap-2.5 rounded-2xl border border-[#CED3DD] bg-white/95 p-3 shadow-lg backdrop-blur-xs">
                <div className="grid size-9 place-items-center rounded-xl bg-[#ECF1FE] text-[#3C76F1]">
                  <Volume2 className="size-5" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[10px] text-[#6B7A98] font-bold">Audio immersif</p>
                  <p className="text-xs font-black text-[#082253]">Écoute dans les transports</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. LE SIMULATEUR INTERACTIF EN 4 ÉTAPES
         ───────────────────────────────────────────────────────────── */}
      <section id="simulateur" className="py-16 sm:py-24 bg-white border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* En-tête de section */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF1FE] border border-[#C5D6FB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1]">
              <Sparkles className="size-3.5 text-[#3C76F1]" />
              <span>Simulateur Interactif</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#082253] tracking-tight">
              La méthode en 4 temps : simple, profonde et transformatrice
            </h2>
            <p className="text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              Clique sur chaque étape pour voir comment l’application guide les jeunes chaque jour en 5 minutes chrono.
            </p>
          </div>

          {/* Grille : Tabs d'étapes à gauche & Smartphone interactif à droite */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Colonne Gauche (7 cols) : Les 4 cartes cliquables */}
            <div className="lg:col-span-7 space-y-4">
              {STEPS_DATA.map((step, idx) => {
                const isSelected = idx === activeStepIndex
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`w-full text-left p-5 sm:p-6 rounded-3xl border-2 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#3C76F1] bg-white shadow-soft translate-x-1 sm:translate-x-2'
                        : 'border-[#CED3DD]/70 bg-[#F5F8FA] hover:border-[#3C76F1]/50 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Numéro avec couleur dédiée */}
                      <span
                        className="grid size-10 shrink-0 place-items-center rounded-2xl text-sm font-black text-white shadow-2xs"
                        style={{ backgroundColor: step.color }}
                      >
                        {step.step}
                      </span>

                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-xs font-extrabold uppercase tracking-wider"
                            style={{ color: step.textColor }}
                          >
                            {step.badge}
                          </span>
                          {isSelected && (
                            <span className="text-[11px] font-bold text-[#3C76F1] bg-[#ECF1FE] px-2.5 py-0.5 rounded-full border border-[#C5D6FB] flex items-center gap-1">
                              <span>Actif sur l&apos;écran</span>
                              <ChevronRight className="size-3" />
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-[#082253]">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#6B7A98] leading-relaxed">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Colonne Droite (5 cols) : Écran du Smartphone réactif en direct */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] rounded-[3rem] bg-[#082253] border-[6px] border-[#213864] p-4 sm:p-5 shadow-2xl text-white overflow-hidden transition-all duration-300">
                
                {/* Barre statut Phone */}
                <div className="flex items-center justify-between text-[10px] text-[#A6B7D4] px-2 pt-0.5 pb-2.5 border-b border-white/10">
                  <span className="font-bold">06:05</span>
                  <div className="w-12 h-3.5 bg-white/20 rounded-full" />
                  <span className="font-bold">RDV App</span>
                </div>

                {/* Entête de l'étape courante */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full text-white shadow-2xs"
                      style={{ backgroundColor: currentStep.color }}
                    >
                      Étape {currentStep.step} / 4 · {currentStep.phoneContent.iconLabel}
                    </span>
                    <span className="text-[10px] font-bold text-[#A6B7D4]">
                      {currentStep.phoneContent.timeEstimate}
                    </span>
                  </div>

                  {/* Barre de progression dans le parcours */}
                  <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(currentStep.step / 4) * 100}%`,
                        backgroundColor: currentStep.color,
                      }}
                    />
                  </div>

                  {/* Carte centrale animée selon l'étape */}
                  <div className="rounded-2xl bg-white/5 border border-white/15 p-4 space-y-3">
                    {currentStep.phoneContent.verseRef && (
                      <span className="inline-block text-[11px] font-bold text-[#10CFC9] uppercase tracking-wider">
                        {currentStep.phoneContent.verseRef}
                      </span>
                    )}
                    <h4 className="text-base font-black text-white leading-tight">
                      {currentStep.phoneContent.headline}
                    </h4>
                    <p className="text-xs text-[#CED3DD] leading-relaxed italic bg-white/5 p-3 rounded-xl border border-white/10">
                      {currentStep.phoneContent.quote}
                    </p>
                    {currentStep.phoneContent.actionPrompt && (
                      <div className="rounded-xl bg-white/10 p-3 text-[11px] text-white font-medium border border-white/15 flex items-start gap-2">
                        <Check className="size-4 shrink-0 text-[#10CFC9] mt-0.5" />
                        <span>{currentStep.phoneContent.actionPrompt}</span>
                      </div>
                    )}
                  </div>

                  {/* Bouton pour avancer à l'étape suivante */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveStepIndex((prev) => (prev + 1) % 4)}
                      className="w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-soft transition-transform active:scale-95"
                      style={{ backgroundColor: currentStep.color, color: '#FFFFFF' }}
                    >
                      <span>
                        {activeStepIndex === 3 ? 'Terminer la méditation 🎉' : 'Passer à l’étape suivante'}
                      </span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>

                {/* Bottom home indicator */}
                <div className="w-20 h-1 bg-white/20 rounded-full mx-auto mt-4" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. BENTO GRID HAUTE PRÉCISION (LES SUPER-POUVOIRS)
         ───────────────────────────────────────────────────────────── */}
      <section id="fonctionnalites" className="py-16 sm:py-24 bg-[#F5F8FA] border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E7FAFA] border border-[#58DDD9]/50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0DA6A1]">
              <Layers className="size-3.5 text-[#0DA6A1]" />
              <span>Expérience Complète</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#082253] tracking-tight">
              Conçu pour le quotidien des jeunes en Afrique
            </h2>
            <p className="text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              Une technologie robuste pensée pour fonctionner partout : en bus, au village, avec ou sans réseau.
            </p>
          </div>

          {/* Grille Bento */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            
            {/* BENTO 1 (7 cols) : Lecteur Audio & Podcast Interactif */}
            <div className="md:col-span-7 rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1] border border-[#C5D6FB]">
                    <Volume2 className="size-6" />
                  </div>
                  <span className="text-xs font-bold text-[#3C76F1] bg-[#ECF1FE] px-3 py-1 rounded-full border border-[#C5D6FB]">
                    Audio &amp; Podcast 365j
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#082253]">
                  Méditation audio : écoute même en marchant
                </h3>
                <p className="mt-2 text-sm text-[#6B7A98] leading-relaxed">
                  Chaque méditation est enregistrée par des voix chaleureuses et entraînantes. Idéal pendant tes trajets en taxi-moto, en bus ou avant de dormir.
                </p>
              </div>

              {/* Lecteur Audio Interactif Simulable */}
              <div className="mt-6 rounded-2xl border border-[#CED3DD] bg-[#F5F8FA] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                      className="size-11 rounded-full bg-[#3C76F1] hover:bg-[#305EC1] text-white grid place-items-center shadow-soft transition-transform active:scale-95"
                    >
                      {isPlayingAudio ? <Pause className="size-5 fill-white" /> : <Play className="size-5 fill-white ml-0.5" />}
                    </button>
                    <div>
                      <p className="text-xs font-extrabold text-[#082253]">Psaume 119:105 · Voix Abidjan</p>
                      <p className="text-[11px] text-[#6B7A98] font-medium">
                        {isPlayingAudio ? 'Lecture en cours · 01:24 / 04:12' : 'Appuie pour écouter l’extrait'}
                      </p>
                    </div>
                  </div>

                  {/* Sélecteur de vitesse */}
                  <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#CED3DD] text-[10px] font-bold">
                    {(['1x', '1.25x', '1.5x'] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setAudioSpeed(spd)}
                        className={`px-2 py-0.5 rounded-lg transition-colors ${
                          audioSpeed === spd ? 'bg-[#3C76F1] text-white' : 'text-[#6B7A98] hover:text-[#082253]'
                        }`}
                      >
                        {spd}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Waveform animée */}
                <div className="flex items-center gap-1.5 h-7 pt-1 px-1">
                  {[40, 70, 30, 90, 60, 100, 45, 80, 55, 95, 75, 50, 85, 65, 35, 90, 60, 40].map((h, i) => (
                    <span
                      key={i}
                      className={`flex-1 rounded-full transition-all duration-300 ${
                        isPlayingAudio ? 'bg-[#10CFC9] animate-pulse' : 'bg-[#CED3DD]'
                      }`}
                      style={{ height: `${isPlayingAudio ? Math.max(20, (h * Math.random()).toFixed(0)) : h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* BENTO 2 (5 cols) : Séries & Motivation (Flammes) */}
            <div className="md:col-span-5 rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#FFD688]/30 text-[#9E6E00] border border-[#FFD688]">
                    <Flame className="size-6 text-[#FFBB38] fill-[#FFBB38]" />
                  </div>
                  <span className="text-xs font-bold text-[#9E6E00] bg-[#FFD688]/30 px-3 py-1 rounded-full border border-[#FFD688]">
                    Gamification &amp; Régularité
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#082253]">
                  Bâtis une habitude durable
                </h3>
                <p className="mt-2 text-sm text-[#6B7A98] leading-relaxed">
                  Active les notifications personnalisées à l’heure de ton réveil et maintiens ta flamme de série allumée chaque jour.
                </p>
              </div>

              {/* Visuel flamme et notification simulée */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD]">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🔥</span>
                    <div>
                      <p className="text-sm font-black text-[#082253]">14 Jours consécutifs</p>
                      <p className="text-[11px] text-[#6B7A98]">Prochain palier : Badge 21 jours</p>
                    </div>
                  </div>
                  <Award className="size-5 text-[#FFBB38]" />
                </div>
                <div className="p-3 rounded-xl bg-[#ECF1FE] border border-[#C5D6FB] text-xs text-[#3C76F1] font-bold flex items-center gap-2">
                  <Calendar className="size-4 shrink-0" />
                  <span>Rappel doux chaque matin à 06:00</span>
                </div>
              </div>
            </div>

            {/* BENTO 3 (5 cols) : 100% Hors-ligne */}
            <div className="md:col-span-5 rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#E8FAF3] text-[#008052] border border-[#66DDB3]">
                    <WifiOff className="size-6" />
                  </div>
                  <span className="text-xs font-bold text-[#008052] bg-[#E8FAF3] px-3 py-1 rounded-full border border-[#66DDB3]">
                    Zéro Dépendance Réseau
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#082253]">
                  100% Fonctionnel Hors-ligne
                </h3>
                <p className="mt-2 text-sm text-[#6B7A98] leading-relaxed">
                  L’application pré-télécharge automatiquement 30 jours de lectures. Même en zone blanche ou sans forfait data, ta méditation s’ouvre instantanément.
                </p>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD] space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#082253]">
                  <span className="flex items-center gap-1.5">
                    <Download className="size-3.5 text-[#00C781]" />
                    <span>Synchronisation locale</span>
                  </span>
                  <span className="text-[#00C781]">30 jours prêts</span>
                </div>
                <div className="w-full bg-[#CED3DD]/50 rounded-full h-2">
                  <div className="h-full bg-[#00C781] rounded-full w-full" />
                </div>
                <p className="text-[10px] text-[#6B7A98]">Poids ultra-léger : moins de 15 Mo sur ton téléphone.</p>
              </div>
            </div>

            {/* BENTO 4 (7 cols) : Mur de Prière Communautaire Panafricain */}
            <div className="md:col-span-7 rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#E7FAFA] text-[#0DA6A1] border border-[#58DDD9]">
                    <MessageSquareHeart className="size-6" />
                  </div>
                  <span className="text-xs font-bold text-[#0DA6A1] bg-[#E7FAFA] px-3 py-1 rounded-full border border-[#58DDD9]">
                    Intercession en Direct
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#082253]">
                  Mur de prière : porte les fardeaux de tes pairs
                </h3>
                <p className="mt-2 text-sm text-[#6B7A98] leading-relaxed">
                  Partage tes sujets de prière ou soutiens les requêtes d’autres jeunes en Côte d’Ivoire, au Togo, en RDC et dans 14 pays.
                </p>
              </div>

              {/* Intentions interactives réelles */}
              <div className="mt-6 space-y-2.5">
                {prayerWall.map((item) => {
                  const hasPrayed = prayedSet.has(item.id)
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD] flex items-center justify-between gap-3 text-left transition-all hover:bg-white"
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{item.flag}</span>
                          <span className="text-xs font-black text-[#082253]">{item.author}</span>
                          <span className="text-[10px] text-[#6B7A98]">({item.city})</span>
                        </div>
                        <p className="text-xs text-[#394E75] line-clamp-1">{item.message}</p>
                      </div>

                      {/* Bouton J'ai prié */}
                      <button
                        type="button"
                        onClick={() => handlePrayClick(item.id)}
                        className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                          hasPrayed
                            ? 'bg-[#E8FAF3] text-[#008052] border border-[#66DDB3]'
                            : 'bg-white hover:bg-[#ECF1FE] text-[#3C76F1] border border-[#CED3DD]'
                        }`}
                      >
                        <Heart className={`size-3.5 ${hasPrayed ? 'fill-[#00C781] text-[#00C781]' : ''}`} />
                        <span>{hasPrayed ? 'Prié !' : 'J’ai prié'}</span>
                        <span className="text-[10px] font-black opacity-80">({item.prayedCount})</span>
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. PRÉSENCE PANAFRICAINE & ÉCOSYSTÈME LLB (14 PAYS)
         ───────────────────────────────────────────────────────────── */}
      <section id="panafricain" className="py-16 sm:py-24 bg-white border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Colonne Gauche (6 cols) : Histoire & Rôle des Ligues */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF1FE] border border-[#C5D6FB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1]">
                <Globe2 className="size-3.5 text-[#3C76F1]" />
                <span>Réseau Panafricain LLB</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#082253] tracking-tight leading-tight">
                14 pays d’Afrique unis par la même Parole chaque matin
              </h2>
              <p className="text-base sm:text-lg text-[#394E75] leading-relaxed">
                Une initiative portée par la <strong>Ligue pour la Lecture de la Bible</strong> (fondée en 1867), au service de la jeunesse chrétienne. Chaque série est contextualisée par des éducateurs et pasteurs locaux.
              </p>

              {/* Chiffres d'impact */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD]">
                  <p className="text-2xl sm:text-3xl font-black text-[#3C76F1]">14</p>
                  <p className="text-xs text-[#6B7A98] font-bold mt-1">Pays participants</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD]">
                  <p className="text-2xl sm:text-3xl font-black text-[#10CFC9]">365</p>
                  <p className="text-xs text-[#6B7A98] font-bold mt-1">Méditations / an</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD] col-span-2 sm:col-span-1">
                  <p className="text-2xl sm:text-3xl font-black text-[#00C781]">1867</p>
                  <p className="text-xs text-[#6B7A98] font-bold mt-1">Héritage Scripture Union</p>
                </div>
              </div>

              {/* Passerelle directe vers le portail des Ligues */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#ECF1FE] to-[#F5F8FA] border border-[#C5D6FB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-extrabold text-[#082253]">Vous êtes une équipe nationale LLB ?</h4>
                  <p className="text-xs text-[#6B7A98]">Accédez au portail de rédaction et de modération pastorale.</p>
                </div>
                <Link
                  href="/ligue"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#082253] px-4 text-xs font-bold text-white shadow-soft hover:bg-[#15336C] shrink-0"
                >
                  <span>Portail Ligues</span>
                  <ArrowRight className="size-3.5 text-[#10CFC9]" />
                </Link>
              </div>
            </div>

            {/* Colonne Droite (6 cols) : Les 14 Drapeaux et Ligues */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#CED3DD] bg-[#F5F8FA] p-6 sm:p-8 shadow-soft space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#CED3DD]">
                  <span className="text-xs font-bold text-[#6B7A98] uppercase">Ligues Nationales Partenaires</span>
                  <span className="text-xs font-extrabold text-[#3C76F1]">Afrique Francophone</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                  {nationalLeagues.map((nat) => (
                    <div
                      key={nat.id}
                      className="p-3 rounded-2xl bg-white border border-[#CED3DD] flex items-center gap-3 shadow-2xs hover:border-[#3C76F1] transition-all"
                    >
                      <span className="text-2xl">{nat.flag}</span>
                      <div className="leading-tight">
                        <p className="text-xs font-bold text-[#082253]">{nat.shortName}</p>
                        <p className="text-[10px] text-[#6B7A98]">{nat.cities[0]}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-[#6B7A98] text-center pt-2">
                  Bénin · Côte d’Ivoire · RDC · Cameroun · Togo · Sénégal · Burkina Faso · Guinée · Gabon · Tchad · Mali · Niger · Centrafrique · Congo
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. TÉMOIGNAGES & VOIX DES JEUNES
         ───────────────────────────────────────────────────────────── */}
      <section id="temoignages" className="py-16 sm:py-24 bg-[#F5F8FA] border-b border-[#CED3DD]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF1FE] border border-[#C5D6FB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3C76F1]">
              <Quote className="size-3.5 text-[#3C76F1]" />
              <span>Social Proof</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#082253] tracking-tight">
              Ce que les jeunes en disent
            </h2>
            <p className="text-base sm:text-lg text-[#6B7A98] leading-relaxed">
              Des retours authentiques de lecteurs qui ont transformé leur routine matinale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-soft flex flex-col justify-between hover:border-[#3C76F1]/50 transition-all"
              >
                <div className="space-y-4">
                  {/* Étoiles */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star key={i} className="size-4 text-[#FFBB38] fill-[#FFBB38]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#394E75] leading-relaxed italic">
                    {t.content}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#CED3DD]/60 flex items-center gap-3">
                  <span className="text-2xl">{t.flag}</span>
                  <div>
                    <p className="text-sm font-black text-[#082253]">
                      {t.author}, {t.age} ans
                    </p>
                    <p className="text-xs text-[#6B7A98]">
                      {t.city} ({t.country}) · {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. CALL TO ACTION FINAL & QR CODE
         ───────────────────────────────────────────────────────────── */}
      <section id="telecharger" className="relative py-16 sm:py-24 bg-gradient-to-br from-[#082253] via-[#0D2F6B] to-[#04112A] text-white overflow-hidden">
        {/* Halos d'ambiance */}
        <div className="absolute top-0 right-0 size-[450px] rounded-full bg-[#10CFC9]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 size-[450px] rounded-full bg-[#3C76F1]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Texte et Boutons (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#10CFC9] border border-white/15">
                <Sparkles className="size-3.5 text-[#10CFC9]" />
                <span>Disponible Dès Maintenant</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Prêt(e) pour ton premier RDV avec Dieu demain matin ?
              </h2>

              <p className="text-base sm:text-lg text-[#CED3DD] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Télécharge gratuitement l’application sur ton smartphone. 5 minutes par jour qui changeront ton année.
              </p>

              {/* Boutons Store Blancs */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                {/* App Store */}
                <a
                  href="#"
                  className="inline-flex h-14 items-center gap-3 rounded-2xl bg-white px-6 text-[#082253] shadow-soft hover:bg-[#F5F8FA] transition-all hover:-translate-y-0.5"
                >
                  <svg className="size-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.14.65-2.82 1.43-.58.65-1.1 1.74-.96 2.8 1.11.09 2.19-.54 2.82-1.28z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] uppercase tracking-wider text-[#6B7A98] font-medium">Télécharger</span>
                    <span className="text-sm font-black text-[#082253]">App Store</span>
                  </div>
                </a>

                {/* Google Play */}
                <a
                  href="#"
                  className="inline-flex h-14 items-center gap-3 rounded-2xl bg-white px-6 text-[#082253] shadow-soft hover:bg-[#F5F8FA] transition-all hover:-translate-y-0.5"
                >
                  <svg className="size-6" viewBox="0 0 24 24" aria-hidden="true">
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
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] uppercase tracking-wider text-[#6B7A98] font-medium">Disponible sur</span>
                    <span className="text-sm font-black text-[#082253]">Google Play</span>
                  </div>
                </a>
              </div>
            </div>

            {/* QR Code interactif (5 cols) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-6 sm:p-8 backdrop-blur-md text-center space-y-4 max-w-sm w-full">
                <div className="bg-white p-4 rounded-2xl mx-auto size-48 grid place-items-center shadow-lg">
                  <QrCode className="size-40 text-[#082253]" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-extrabold text-white">Scanne avec ton smartphone</p>
                  <p className="text-xs text-[#CED3DD]">Lien direct vers l&apos;application sur les stores officiels</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. FOOTER MODERNE ÉPURÉ
         ───────────────────────────────────────────────────────────── */}
      <footer className="border-t border-[#CED3DD]/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-[#CED3DD]/60">
            
            {/* Col 1 : Logo & Description */}
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-xl bg-[#3C76F1] text-xs font-black text-white shadow-2xs">
                  R
                </span>
                <span className="text-lg font-black text-[#082253]">RDV The App</span>
              </div>
              <p className="text-xs text-[#6B7A98] leading-relaxed max-w-sm">
                La méditation quotidienne officielle de la Ligue pour la Lecture de la Bible. Présente depuis 1867 pour accompagner chacun dans la découverte vivante de l&apos;Écriture.
              </p>
              <p className="text-xs text-[#394E75] italic">
                « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » — Ps 119:105
              </p>
            </div>

            {/* Col 2 : Pour les Jeunes */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#082253]">Pour les Jeunes</h4>
              <ul className="space-y-1.5 text-xs text-[#6B7A98]">
                <li><a href="#simulateur" className="hover:text-[#3C76F1]">Les 4 étapes</a></li>
                <li><a href="#fonctionnalites" className="hover:text-[#3C76F1]">L&apos;audio 365j</a></li>
                <li><a href="#fonctionnalites" className="hover:text-[#3C76F1]">Le mode hors-ligne</a></li>
                <li><a href="#telecharger" className="hover:text-[#3C76F1]">Télécharger l&apos;app</a></li>
              </ul>
            </div>

            {/* Col 3 : Pour les Ligues & Rédacteurs */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#082253]">Équipes LLB</h4>
              <ul className="space-y-1.5 text-xs text-[#6B7A98]">
                <li><Link href="/connexion" className="hover:text-[#3C76F1]">Espace Rédacteurs</Link></li>
                <li><Link href="/ligue" className="hover:text-[#3C76F1]">Portail des 14 Ligues</Link></li>
                <li><Link href="/communaute" className="hover:text-[#3C76F1]">Modération &amp; Prières</Link></li>
                <li><Link href="/dashboard" className="hover:text-[#3C76F1]">Tableau de bord</Link></li>
              </ul>
            </div>

          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7A98]">
            <p>© {new Date().getFullYear()} RDV The App · Ligue pour la Lecture de la Bible. Tous droits réservés.</p>
            <div className="flex items-center gap-4">
              <span>Confidentialité</span>
              <span>·</span>
              <span>Conditions d&apos;utilisation</span>
              <span>·</span>
              <span>Contact LLB</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
