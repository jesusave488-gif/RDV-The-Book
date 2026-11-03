'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Home,
  BookOpen,
  NotebookPen,
  BarChart2,
  Users,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Shield,
  Volume2,
  Headphones,
  Check,
  CheckCircle2,
  Lock,
  Unlock,
  Sun,
  Moon,
  Flame,
  Globe,
  Sparkles,
  ArrowRight,
  X,
  FileText,
  Mic,
  MessageCircle,
  Share2,
  Phone,
  HelpCircle,
  Info,
  LogOut,
  Bell,
  Play,
  RotateCcw,
  Heart,
  Calendar,
  Smartphone,
  Eye,
  Layers,
  Award,
  BookMarked,
  Music,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Types & États                                                       */
/* ------------------------------------------------------------------ */

type MobileTab = 'today' | 'library' | 'journal' | 'progression' | 'community'

interface EncouragementPost {
  id: string
  author: string
  country: string
  timeAgo: string
  avatar: string
  content: string
  prayersCount: number
}

interface MeditationItem {
  id: string
  date: string
  passage: string
  title: string
  audioDuration: string
  status: 'done' | 'audio' | 'locked'
  image: string
  quote?: string
}

/* ------------------------------------------------------------------ */
/* Données reproduites fidèlement d'après les captures               */
/* ------------------------------------------------------------------ */

const INITIAL_MEDITATIONS: MeditationItem[] = [
  {
    id: 'm1',
    date: 'Jeu. 3 sept.',
    passage: 'Jean 15.1-8',
    title: 'Choix radical',
    audioDuration: '2:45 min',
    status: 'done',
    image: '/hero-youth-fellowship.jpg',
    quote: '« Rester attachée au cep, c’est d’abord m’arrêter. »',
  },
  {
    id: 'm2',
    date: 'Mer. 2 sept.',
    passage: 'Psaume 23',
    title: 'Le berger fidèle',
    audioDuration: '2:50 min',
    status: 'audio',
    image: '/hero-pastoral-bg.jpg',
    quote: '« Il me conduit à des eaux paisibles. »',
  },
  {
    id: 'm3',
    date: 'Mar. 1 sept.',
    passage: 'Romains 12.1-2',
    title: 'Un culte vivant',
    audioDuration: '3:05 min',
    status: 'done',
    image: '/thumb-leaves.png',
  },
  {
    id: 'm4',
    date: 'Lun. 31 août',
    passage: 'Matthieu 6.33',
    title: 'Chercher d’abord',
    audioDuration: '2:40 min',
    status: 'locked',
    image: '/thumb-sunrise.png',
  },
]

const COMMUNITY_COUNTRIES = [
  { id: 'benin', name: 'Bénin', flag: '🇧🇯', activeYouth: '1 920' },
  { id: 'togo', name: 'Togo', flag: '🇹🇬', activeYouth: '1 240', capital: 'Lomé', phone: '+228 90 12 34 56' },
  { id: 'ci', name: 'Côte d’Ivoire', flag: '🇨🇮', activeYouth: '3 410', capital: 'Abidjan', phone: '+225 07 00 11 22' },
  { id: 'rdc', name: 'RDC', flag: '🇨🇩', activeYouth: '2 870', capital: 'Kinshasa', phone: '+243 81 23 45 67' },
  { id: 'cameroun', name: 'Cameroun', flag: '🇨🇲', activeYouth: '2 150', capital: 'Douala', phone: '+237 69 00 11 22' },
  { id: 'burkina', name: 'Burkina', flag: '🇧🇫', activeYouth: '1 640' },
  { id: 'senegal', name: 'Sénégal', flag: '🇸🇳', activeYouth: '1 410' },
]

const INITIAL_POSTS: EncouragementPost[] = [
  {
    id: 'p1',
    author: 'Esther',
    country: 'Cameroun',
    timeAgo: 'il y a 2 h',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
    content: 'Priez pour mes examens de lundi, j’ai peur. 🙏',
    prayersCount: 48,
  },
  {
    id: 'p2',
    author: 'Kevin',
    country: 'RDC',
    timeAgo: 'il y a 5 h',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
    content: 'Merci pour vos prières, mon père va mieux !',
    prayersCount: 112,
  },
]

/* ------------------------------------------------------------------ */
/* Composant Principal du Prototype Mobile Clignotant & Cliquable      */
/* ------------------------------------------------------------------ */

export default function MobileAppPage() {
  const [activeTab, setActiveTab] = useState<MobileTab>('today')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showMeditationFlow, setShowMeditationFlow] = useState(false)
  const [flowStep, setFlowStep] = useState<1 | 2 | 3 | 4 | 5>(1)
  const [viewOriginalScreenshot, setViewOriginalScreenshot] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // États interactifs d'utilisation
  const [completedToday, setCompletedToday] = useState(false)
  const [streakCount, setStreakCount] = useState(8)
  const [posts, setPosts] = useState<EncouragementPost[]>(INITIAL_POSTS)
  const [userPrayedPosts, setUserPrayedPosts] = useState<Record<string, boolean>>({})
  const [selectedCountryId, setSelectedCountryId] = useState('togo')
  const [activeAudioPlaying, setActiveAudioPlaying] = useState<string | null>(null)
  const [libraryFilter, setLibraryFilter] = useState<'all' | 'unread' | 'audio' | 'favorites'>('all')

  // Réglages profil
  const [reminders, setReminders] = useState({
    daily: true,
    challenge: true,
    community: true,
  })

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((c) => (c === msg ? null : c))
    }, 2800)
  }

  function handlePrayToggle(postId: string) {
    const isPrayed = !!userPrayedPosts[postId]
    setUserPrayedPosts((prev) => ({ ...prev, [postId]: !isPrayed }))
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, prayersCount: p.prayersCount + (isPrayed ? -1 : 1) } : p,
      ),
    )
    showToast(!isPrayed ? 'Vous priez avec cette personne 🙏' : 'Prière retirée')
  }

  function handleCompleteMeditation() {
    setCompletedToday(true)
    setStreakCount((c) => c + 1)
    setShowMeditationFlow(false)
    setFlowStep(1)
    showToast('Félicitations ! Votre RDV du jour est validé 🔥')
  }

  // Obtenir la capture d'écran correspondante au tab actif
  const currentScreenshotSrc = () => {
    if (showProfile) return '/screenshots/screen-profile.jpg'
    switch (activeTab) {
      case 'today':
        return '/screenshots/screen-today.jpg'
      case 'library':
        return '/screenshots/screen-library.jpg'
      case 'journal':
        return '/screenshots/screen-journal.jpg'
      case 'community':
        return '/screenshots/screen-community.jpg'
      default:
        return '/screenshots/screen-today.jpg'
    }
  }

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-[#0B1630] font-sans flex flex-col items-center justify-start lg:py-8 lg:px-4">
      {/* ---------------- BARRE SUPÉRIEURE DE CONTRÔLE DÉMO (HORS SMARTPHONE) ---------------- */}
      <header className="w-full max-w-5xl mb-6 flex flex-wrap items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#4A5672] shadow-2xs hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft className="size-4" />
            <span>Retour au Studio</span>
          </Link>
          <div className="hidden sm:block">
            <h1 className="text-[16px] font-bold text-[#0B1630]">
              Simulateur Mobile Interactif · RDV The App
            </h1>
            <p className="text-[12px] text-[#8690A8]">
              Reproduction 1:1 cliquable des captures réelles de l’application
            </p>
          </div>
        </div>

        {/* Bouton de bascule Comparateur (Code interactif vs Capture réelle) */}
        <div className="flex items-center gap-2 bg-white p-1 rounded-full border border-slate-200 shadow-2xs">
          <button
            type="button"
            onClick={() => setViewOriginalScreenshot(false)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all',
              !viewOriginalScreenshot
                ? 'bg-[#0071E3] text-white shadow-xs'
                : 'text-[#4A5672] hover:text-[#0B1630]',
            )}
          >
            <Smartphone className="size-3.5" />
            <span>Mode Cliquable (React)</span>
          </button>
          <button
            type="button"
            onClick={() => setViewOriginalScreenshot(true)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all',
              viewOriginalScreenshot
                ? 'bg-[#0B1630] text-white shadow-xs'
                : 'text-[#4A5672] hover:text-[#0B1630]',
            )}
          >
            <Eye className="size-3.5" />
            <span>Voir Capture Originale</span>
          </button>
        </div>
      </header>

      {/* ---------------- CHÂSSIS SMARTPHONE iPHONE 16 ---------------- */}
      <main className="relative w-full max-w-[400px] h-[844px] bg-white rounded-[50px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border-[10px] border-[#1C1C1E] overflow-hidden flex flex-col select-none">
        {/* Dynamic Island Apple */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[116px] h-[30px] bg-black rounded-full z-50 flex items-center justify-between px-3">
          <div className="size-2.5 rounded-full bg-[#1A1A1A] border border-white/10" />
          <div className="size-2 rounded-full bg-[#0047AB]/50 ring-1 ring-blue-400/20" />
        </div>

        {/* Barre de statut iOS (09:41, wifi, batterie) */}
        <div
          className={cn(
            'h-11 px-7 flex items-center justify-between text-[13px] font-semibold z-40 shrink-0 pt-1 transition-colors',
            isDarkMode ? 'text-white' : 'text-[#0B1630]',
          )}
        >
          <span>09:41</span>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="font-bold tracking-tighter">5G</span>
            <div className="w-5 h-2.5 border border-current rounded-xs p-0.5 flex items-center">
              <div className="h-full w-4/5 bg-current rounded-2xs" />
            </div>
          </div>
        </div>

        {/* Toast Flottant de notification à l'intérieur du smartphone */}
        {toastMessage && (
          <div className="absolute top-14 left-4 right-4 z-50 rounded-2xl bg-[#0B1630] text-white px-4 py-2.5 text-[13px] font-medium shadow-xl flex items-center justify-between animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-amber-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-white/60 hover:text-white"
            >
              <X className="size-3.5" />
            </button>
          </div>
        )}

        {/* ---------------- VUE COMPARATIVE : IMAGE ORIGINALE ---------------- */}
        {viewOriginalScreenshot ? (
          <div className="flex-1 overflow-y-auto bg-black relative flex flex-col items-center justify-start">
            <div className="relative w-full h-full min-h-[750px]">
              <Image
                src={currentScreenshotSrc()}
                alt="Capture réelle"
                fill
                className="object-cover object-top"
                unoptimized
              />
            </div>
            <div className="absolute bottom-6 bg-black/75 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-full border border-white/20">
              Capture d’écran originale de l’app
            </div>
          </div>
        ) : (
          /* ---------------- VUE INTERACTIVE (REACT CLIQUABLE) ---------------- */
          <div
            className={cn(
              'flex-1 flex flex-col min-h-0 overflow-hidden transition-colors',
              isDarkMode ? 'bg-[#0B1220] text-white' : 'bg-[#FBFBFD] text-[#0B1630]',
            )}
          >
            {/* CORPS DE L'ÉCRAN (DÉFILANT) */}
            <div className="flex-1 overflow-y-auto px-4 pb-24 pt-1 space-y-4 scrollbar-none">
              {/* ======================================================== */}
              {/* 1. ÉCRAN AUJOURD'HUI                                     */}
              {/* ======================================================== */}
              {activeTab === 'today' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  {/* Top Bar : Avatar Sarah, Bonjour Sarah, Toggle Soleil/Lune */}
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => setShowProfile(true)}
                      className="flex items-center gap-2.5 text-left group"
                    >
                      <div className="relative size-11 rounded-full overflow-hidden border-2 border-white shadow-xs group-hover:ring-2 group-hover:ring-[#0071E3] transition-all">
                        <Image
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                          alt="Sarah Kouassi"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="text-[16px] font-bold leading-tight">Bonjour Sarah</p>
                          <span>☀️</span>
                        </div>
                        <p className="text-[11px] text-[#8690A8] font-medium">
                          Vendredi 4 Septembre 2026
                        </p>
                      </div>
                    </button>

                    {/* Day / Night Toggle Pill */}
                    <div className="flex items-center bg-slate-200/70 dark:bg-slate-800 p-0.5 rounded-full">
                      <button
                        type="button"
                        onClick={() => setIsDarkMode(false)}
                        className={cn(
                          'p-1.5 rounded-full transition-all',
                          !isDarkMode ? 'bg-[#0071E3] text-white shadow-xs' : 'text-slate-500',
                        )}
                        aria-label="Mode jour"
                      >
                        <Sun className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsDarkMode(true)}
                        className={cn(
                          'p-1.5 rounded-full transition-all',
                          isDarkMode ? 'bg-slate-900 text-amber-300 shadow-xs' : 'text-slate-500',
                        )}
                        aria-label="Mode nuit"
                      >
                        <Moon className="size-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Badges d'état (14 850 jeunes / 8 jours d'affilée) */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-1.5 rounded-full bg-[#E0F7F6] px-3 py-1.5 text-[11px] font-medium text-[#0A7370]">
                      <span className="size-2 rounded-full bg-[#0A7370] animate-pulse" />
                      <span className="truncate">14 850 jeunes ce matin</span>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 rounded-full bg-[#FFF4E5] px-3 py-1.5 text-[11px] font-semibold text-[#C76A00]">
                      <Flame className="size-3.5 fill-[#C76A00] text-[#C76A00]" />
                      <span>{streakCount} jours d’affilée</span>
                    </div>
                  </div>

                  {/* CARTE HERO : Méditation "Choix radical" */}
                  <div className="relative rounded-[26px] overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
                    <div className="relative h-[280px] w-full">
                      <Image
                        src="/hero-youth-fellowship.jpg"
                        alt="Choix radical"
                        fill
                        className="object-cover"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1630] via-[#0B1630]/40 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-4 text-white flex flex-col justify-end">
                        <span className="self-start rounded-full bg-[#0071E3]/90 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white mb-1.5">
                          Jean 15.1-8 (Segond 21 / BDS)
                        </span>
                        <h2 className="text-[24px] font-black tracking-tight leading-tight mb-1">
                          Choix radical
                        </h2>
                        <p className="text-[12px] text-white/90 italic font-serif leading-relaxed line-clamp-2">
                          Quel est le choix le plus radical que tu aies fait récemment ? Suivre
                          Jésus, c’est parfois accepter de tout réorienter.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* BOUTON PRIMAIRE : COMMENCER MON RENDEZ-VOUS */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowMeditationFlow(true)
                      setFlowStep(1)
                    }}
                    className={cn(
                      'w-full py-3.5 px-5 rounded-full font-semibold text-[14px] flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]',
                      completedToday
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0071E3] hover:bg-[#005bb5] text-white shadow-blue-500/25',
                    )}
                  >
                    {completedToday ? (
                      <>
                        <CheckCircle2 className="size-4" />
                        <span>Rendez-vous terminé (Revoir)</span>
                      </>
                    ) : (
                      <>
                        <span>Commencer mon rendez-vous (4 étapes · 3 min)</span>
                        <ArrowRight className="size-4" />
                      </>
                    )}
                  </button>

                  {/* SECTION "TA SEMAINE" */}
                  <div className="rounded-[22px] bg-white dark:bg-slate-900/80 p-3.5 border border-slate-100 dark:border-slate-800 shadow-2xs">
                    <p className="text-[13px] font-bold text-[#0B1630] dark:text-white mb-2.5">
                      Ta semaine
                    </p>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {[
                        { day: 'Lun', state: 'done' },
                        { day: 'Mar', state: 'done' },
                        { day: 'Mer', state: 'done' },
                        { day: 'Jeu', state: 'done' },
                        { day: 'Ven', state: completedToday ? 'done' : 'today' },
                        { day: 'Sam', state: 'future' },
                        { day: 'Dim', state: 'future' },
                      ].map((item, idx) => (
                        <div key={item.day} className="flex flex-col items-center gap-1.5">
                          <span className="text-[10px] font-semibold text-[#8690A8] uppercase">
                            {item.day}
                          </span>
                          {item.state === 'done' ? (
                            <div className="size-7 rounded-full bg-[#34D399] text-white flex items-center justify-center shadow-2xs">
                              <Check className="size-3.5 stroke-[3]" />
                            </div>
                          ) : item.state === 'today' ? (
                            <div className="size-7 rounded-full border-2 border-[#0071E3] bg-white dark:bg-slate-900 flex items-center justify-center animate-pulse">
                              <span className="size-2 rounded-full bg-[#0071E3]" />
                            </div>
                          ) : (
                            <div className="size-7 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 2. ÉCRAN BIBLIOTHÈQUE                                    */}
              {/* ======================================================== */}
              {activeTab === 'library' && (
                <div className="space-y-3.5 animate-in fade-in duration-150">
                  {/* Barre de recherche */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="flex-1 flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-[13px]">
                      <Search className="size-4 text-[#8690A8]" />
                      <input
                        type="text"
                        placeholder="Rechercher une méditation"
                        className="bg-transparent text-[13px] outline-hidden w-full placeholder:text-[#8690A8]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast('Filtres avancés')}
                      className="size-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#4A5672] dark:text-slate-300"
                    >
                      <SlidersHorizontal className="size-4" />
                    </button>
                  </div>

                  {/* Chips de filtres */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px] font-medium">
                    <button
                      type="button"
                      onClick={() => setLibraryFilter('all')}
                      className={cn(
                        'rounded-full px-3 py-1.5 shrink-0 transition-all',
                        libraryFilter === 'all'
                          ? 'bg-[#0071E3] text-white shadow-xs'
                          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#4A5672]',
                      )}
                    >
                      Toutes
                    </button>
                    <button
                      type="button"
                      onClick={() => setLibraryFilter('unread')}
                      className={cn(
                        'rounded-full px-3 py-1.5 shrink-0 transition-all',
                        libraryFilter === 'unread'
                          ? 'bg-[#0071E3] text-white shadow-xs'
                          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#4A5672]',
                      )}
                    >
                      Non lues
                    </button>
                    <button
                      type="button"
                      onClick={() => setLibraryFilter('audio')}
                      className={cn(
                        'rounded-full px-3 py-1.5 shrink-0 transition-all',
                        libraryFilter === 'audio'
                          ? 'bg-[#0071E3] text-white shadow-xs'
                          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#4A5672]',
                      )}
                    >
                      Audio écoutés
                    </button>
                    <button
                      type="button"
                      onClick={() => setLibraryFilter('favorites')}
                      className={cn(
                        'rounded-full px-3 py-1.5 shrink-0 transition-all',
                        libraryFilter === 'favorites'
                          ? 'bg-[#0071E3] text-white shadow-xs'
                          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#4A5672]',
                      )}
                    >
                      ⭐ Favoris
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Parcours par livre de la Bible')}
                      className="rounded-full px-3 py-1.5 shrink-0 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#4A5672]"
                    >
                      📖 Par livre
                    </button>
                  </div>

                  {/* Sélecteur de mois */}
                  <div className="flex items-center justify-between px-2 text-[13px] font-semibold">
                    <button
                      type="button"
                      onClick={() => showToast('Mois précédent : Août')}
                      className="flex items-center gap-1 text-[#8690A8] hover:text-[#0B1630]"
                    >
                      <ChevronLeft className="size-4" />
                      <span>Août</span>
                    </button>

                    <div className="rounded-full bg-[#EBF2FF] dark:bg-blue-950/50 px-3 py-1 text-[#0071E3] flex items-center gap-1.5">
                      <span>Septembre</span>
                      <Calendar className="size-3.5" />
                    </div>

                    <button
                      type="button"
                      onClick={() => showToast('Mois suivant : Octobre')}
                      className="flex items-center gap-1 text-[#8690A8] hover:text-[#0B1630]"
                    >
                      <span>Octobre</span>
                      <ChevronRight className="size-4" />
                    </button>
                  </div>

                  {/* Carte Bannière Série "Les héros de la foi" */}
                  <div
                    onClick={() => showToast('Ouverture de la série : Les héros de la foi')}
                    className="cursor-pointer rounded-[20px] bg-gradient-to-r from-[#F0F5FF] to-[#E8F0FE] dark:from-slate-800 dark:to-slate-800/80 p-3.5 border border-blue-100 dark:border-slate-700 flex items-center gap-3 shadow-2xs hover:shadow-xs transition-all"
                  >
                    <div className="size-11 rounded-xl bg-[#0B214D] text-amber-400 flex items-center justify-center shrink-0 shadow-xs">
                      <Shield className="size-6 fill-amber-400 text-[#0B214D]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-[#0B1630] dark:text-white truncate">
                        Série · Les héros de la foi · 7 jours
                      </p>
                      <p className="text-[11px] text-[#4A5672] dark:text-slate-300 truncate">
                        Grandir par l’exemple de ceux qui ont marché avec Dieu.
                      </p>
                    </div>
                    <ChevronRight className="size-4 text-[#8690A8]" />
                  </div>

                  {/* Liste des Méditations */}
                  <div className="space-y-2">
                    {INITIAL_MEDITATIONS.map((med) => (
                      <div
                        key={med.id}
                        onClick={() => {
                          showToast(`Méditation : ${med.title}`)
                          setShowMeditationFlow(true)
                        }}
                        className="cursor-pointer rounded-[20px] bg-white dark:bg-slate-900/80 p-2.5 border border-slate-100 dark:border-slate-800 flex items-center gap-3 shadow-2xs hover:shadow-xs transition-all active:scale-[0.99]"
                      >
                        <div className="relative size-16 rounded-[14px] overflow-hidden shrink-0">
                          <Image src={med.image} alt={med.title} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-[#8690A8] font-medium">{med.date}</p>
                          <p className="text-[11px] font-bold text-[#0071E3] truncate">
                            {med.passage}
                          </p>
                          <p className="text-[14px] font-bold text-[#0B1630] dark:text-white truncate">
                            {med.title}
                          </p>
                          <div className="flex items-center gap-1 text-[10px] text-[#8690A8] mt-0.5">
                            <Mic className="size-3" />
                            <span>{med.audioDuration}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 pr-1">
                          {med.status === 'done' && (
                            <div className="size-6 rounded-full bg-[#10B981] text-white flex items-center justify-center">
                              <Check className="size-3.5 stroke-[3]" />
                            </div>
                          )}
                          {med.status === 'audio' && (
                            <div className="size-6 rounded-full bg-blue-100 dark:bg-blue-900/50 text-[#0071E3] flex items-center justify-center">
                              <Headphones className="size-3.5" />
                            </div>
                          )}
                          {med.status === 'locked' && (
                            <div className="size-6 rounded-full bg-slate-100 dark:bg-slate-800 text-[#8690A8] flex items-center justify-center">
                              <Unlock className="size-3.5" />
                            </div>
                          )}
                          <ChevronRight className="size-4 text-[#8690A8]" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 3. ÉCRAN MON JOURNAL                                     */}
              {/* ======================================================== */}
              {activeTab === 'journal' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="pt-1">
                    <h2 className="text-[22px] font-black text-[#0B1630] dark:text-white">
                      Mon Journal
                    </h2>
                    <p className="text-[12px] text-[#4A5672] dark:text-slate-300">
                      Écrire. Prier. Grandir avec Dieu.
                    </p>
                  </div>

                  {/* 3 Stat cards : 24 réflexions, 12 défis, Note vocale */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-[18px] bg-[#E6F8F8] dark:bg-teal-950/40 p-2.5 text-center border border-teal-100/50 dark:border-teal-900/30">
                      <div className="size-6 rounded-full bg-teal-500/20 text-teal-700 dark:text-teal-300 flex items-center justify-center mx-auto mb-1">
                        <FileText className="size-3.5" />
                      </div>
                      <p className="text-[17px] font-black text-[#0B1630] dark:text-white">24</p>
                      <p className="text-[9px] text-[#4A5672] dark:text-slate-300 font-medium leading-tight">
                        réflexions rédigées
                      </p>
                    </div>

                    <div className="rounded-[18px] bg-[#ECFDF5] dark:bg-emerald-950/40 p-2.5 text-center border border-emerald-100/50 dark:border-emerald-900/30">
                      <div className="size-6 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto mb-1">
                        <Check className="size-3.5" />
                      </div>
                      <p className="text-[17px] font-black text-[#0B1630] dark:text-white">12</p>
                      <p className="text-[9px] text-[#4A5672] dark:text-slate-300 font-medium leading-tight">
                        défis validés
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => showToast('Enregistrement note vocale lancé 🎙️')}
                      className="rounded-[18px] bg-[#F0FDF4] dark:bg-slate-800 p-2.5 flex flex-col items-center justify-center border border-emerald-100/50 hover:bg-emerald-50 transition-colors"
                    >
                      <div className="size-7 rounded-full bg-[#0D9488] text-white flex items-center justify-center shadow-xs">
                        <Mic className="size-4" />
                      </div>
                      <p className="text-[10px] font-bold text-[#0D9488] mt-1.5">Note vocale</p>
                    </button>
                  </div>

                  {/* Mes Notes de méditation */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[13px] font-bold text-[#0B1630] dark:text-white">
                        Mes Notes de méditation
                      </p>
                      <button
                        type="button"
                        onClick={() => showToast('Historique complet des notes')}
                        className="text-[11px] font-semibold text-[#0071E3] hover:underline"
                      >
                        Voir tout &gt;
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="rounded-[20px] bg-white dark:bg-slate-900/80 p-3 border border-slate-100 dark:border-slate-800 shadow-2xs">
                        <div className="flex items-center justify-between text-[11px] text-[#8690A8] mb-1">
                          <span>Jeu. 3 sept. · Jean 15.1-8</span>
                          <div className="flex items-center gap-1 text-[#0D9488]">
                            <div className="size-5 rounded-full bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center">
                              <Mic className="size-3" />
                            </div>
                            <ChevronRight className="size-3.5 text-[#8690A8]" />
                          </div>
                        </div>
                        <p className="text-[13px] font-bold italic font-serif text-[#0B1630] dark:text-white mb-1">
                          « Rester attachée au cep, c’est d’abord m’arrêter. »
                        </p>
                        <p className="text-[11px] text-[#4A5672] dark:text-slate-300 line-clamp-2 leading-relaxed">
                          Aujourd’hui, j’ai compris que ma vie porte du fruit quand je reste
                          connectée à Jésus. Même dans la pression des cours...
                        </p>
                      </div>

                      <div className="rounded-[20px] bg-white dark:bg-slate-900/80 p-3 border border-slate-100 dark:border-slate-800 shadow-2xs">
                        <div className="flex items-center justify-between text-[11px] text-[#8690A8] mb-1">
                          <span>Mer. 2 sept. · Psaume 23</span>
                          <div className="flex items-center gap-1 text-[#0D9488]">
                            <div className="size-5 rounded-full bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center">
                              <Mic className="size-3" />
                            </div>
                            <ChevronRight className="size-3.5 text-[#8690A8]" />
                          </div>
                        </div>
                        <p className="text-[13px] font-bold italic font-serif text-[#0B1630] dark:text-white mb-1">
                          « Il me conduit à des eaux paisibles. »
                        </p>
                        <p className="text-[11px] text-[#4A5672] dark:text-slate-300 line-clamp-2 leading-relaxed">
                          Dieu me donne du repos, même quand tout semble difficile. Je veux lui
                          faire davantage confiance pour ma famille.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Mon Carnet de Prières */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[13px] font-bold text-[#0B1630] dark:text-white">
                        Mon Carnet de Prières
                      </p>
                      <button
                        type="button"
                        onClick={() => showToast('Ajout d’un sujet de prière')}
                        className="text-[11px] font-semibold text-[#0071E3] hover:underline"
                      >
                        Voir tout &gt;
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {/* En cours */}
                      <div className="rounded-[20px] bg-[#FFF8ED] dark:bg-amber-950/30 p-3 border border-amber-200/50 dark:border-amber-900/40">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold text-[#9A4B00] dark:text-amber-300 flex items-center gap-1">
                            En cours 🙏
                          </span>
                          <span className="size-4 rounded-full bg-amber-200/80 text-[10px] font-bold text-[#9A4B00] flex items-center justify-center">
                            2
                          </span>
                        </div>
                        <div className="space-y-1.5 text-[11px] text-[#0B1630] dark:text-slate-200 font-medium">
                          <div className="flex items-center justify-between">
                            <span className="truncate">🟡 Mes examens</span>
                            <ChevronRight className="size-3 text-[#8690A8]" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="truncate">🟡 Ma famille à Lomé</span>
                            <ChevronRight className="size-3 text-[#8690A8]" />
                          </div>
                        </div>
                      </div>

                      {/* Prières exaucées */}
                      <div className="rounded-[20px] bg-[#ECFDF5] dark:bg-emerald-950/30 p-3 border border-emerald-200/50 dark:border-emerald-900/40">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold text-[#059669] dark:text-emerald-300 flex items-center gap-1">
                            Exaucées ✨
                          </span>
                          <span className="size-4 rounded-full bg-emerald-200/80 text-[10px] font-bold text-[#059669] flex items-center justify-center">
                            1
                          </span>
                        </div>
                        <div className="text-[11px] text-[#0B1630] dark:text-slate-200 font-medium">
                          <div className="flex items-center justify-between">
                            <span className="truncate">🟢 Stage à Abidjan</span>
                            <ChevronRight className="size-3 text-[#8690A8]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Flashback Il y a 1 an */}
                  <div
                    onClick={() => showToast('Méditation souvenir : Philippiens 4.6')}
                    className="cursor-pointer rounded-[18px] bg-[#F0F4FF] dark:bg-blue-950/40 p-3 border border-blue-100 dark:border-blue-900/40 flex items-center gap-3"
                  >
                    <div className="size-8 rounded-full bg-[#0071E3] text-white flex items-center justify-center shrink-0">
                      <Calendar className="size-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-[#8690A8]">Il y a 1 an</p>
                      <p className="text-[12px] font-bold text-[#0B1630] dark:text-white truncate">
                        tu méditais sur Philippiens 4.6
                      </p>
                    </div>
                    <ChevronRight className="size-4 text-[#8690A8]" />
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 4. ÉCRAN PROGRESSION                                     */}
              {/* ======================================================== */}
              {activeTab === 'progression' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="pt-1">
                    <h2 className="text-[22px] font-black text-[#0B1630] dark:text-white">
                      Ma Progression
                    </h2>
                    <p className="text-[12px] text-[#4A5672] dark:text-slate-300">
                      Constance, trophées et croissance spirituelle.
                    </p>
                  </div>

                  {/* Anneau / Taux d'achèvement */}
                  <div className="rounded-[24px] bg-white dark:bg-slate-900/80 p-4 border border-slate-100 dark:border-slate-800 shadow-2xs flex items-center gap-4">
                    <div className="relative size-20 rounded-full border-6 border-[#0071E3] flex items-center justify-center shrink-0">
                      <span className="text-[16px] font-black text-[#0B1630] dark:text-white">
                        82%
                      </span>
                    </div>
                    <div>
                      <p className="text-[14px] font-bold text-[#0B1630] dark:text-white">
                        Rythme de Septembre
                      </p>
                      <p className="text-[11px] text-[#4A5672] dark:text-slate-300 mt-0.5">
                        Tu as complété 22 méditations ce mois-ci. Plus que 8 pour le badge d’or !
                      </p>
                    </div>
                  </div>

                  {/* Badges débloqués */}
                  <div>
                    <p className="text-[13px] font-bold text-[#0B1630] dark:text-white mb-2">
                      Mes Trophées & Badges
                    </p>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-[18px] bg-white dark:bg-slate-900/80 p-3 border border-slate-100 dark:border-slate-800 shadow-2xs">
                        <div className="size-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-1 text-[18px]">
                          🔥
                        </div>
                        <p className="text-[11px] font-bold">7 jours non-stop</p>
                        <p className="text-[9px] text-[#8690A8]">Débloqué</p>
                      </div>
                      <div className="rounded-[18px] bg-white dark:bg-slate-900/80 p-3 border border-slate-100 dark:border-slate-800 shadow-2xs">
                        <div className="size-10 rounded-full bg-blue-100 text-[#0071E3] flex items-center justify-center mx-auto mb-1 text-[18px]">
                          📖
                        </div>
                        <p className="text-[11px] font-bold">Lecteur Jean</p>
                        <p className="text-[9px] text-[#8690A8]">Débloqué</p>
                      </div>
                      <div className="rounded-[18px] bg-white dark:bg-slate-900/80 p-3 border border-slate-100 dark:border-slate-800 shadow-2xs opacity-60">
                        <div className="size-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-1 text-[18px]">
                          👑
                        </div>
                        <p className="text-[11px] font-bold">30 jours fidèles</p>
                        <p className="text-[9px] text-[#8690A8]">En cours (22/30)</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 5. ÉCRAN COMMUNAUTÉ                                      */}
              {/* ======================================================== */}
              {activeTab === 'community' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="pt-1 flex items-center justify-between">
                    <div>
                      <h2 className="text-[22px] font-black text-[#0B1630] dark:text-white">
                        Communauté
                      </h2>
                      <p className="text-[12px] text-[#4A5672] dark:text-slate-300">
                        14 pays unis pour la même mission 🌍
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast('Membres connectés')}
                      className="size-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#4A5672]"
                    >
                      <Users className="size-4" />
                    </button>
                  </div>

                  {/* CARTE TOGO (Ligue Locale + WhatsApp) */}
                  <div className="relative rounded-[22px] overflow-hidden shadow-md">
                    <div className="relative h-[135px] w-full">
                      <Image
                        src="/hero-warm-dawn.jpg"
                        alt="Togo Lomé"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between">
                        <div className="text-white">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[16px]">🇹🇬</span>
                            <span className="text-[15px] font-black leading-tight">Togo 🇹🇬</span>
                          </div>
                          <p className="text-[11px] text-white/80">Ligue locale · Lomé</p>
                        </div>

                        <a
                          href="https://wa.me/22890123456"
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-[#25D366] text-white font-bold text-[11px] px-3 py-1.5 flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-95 transition-all"
                        >
                          <Phone className="size-3 fill-current" />
                          <span>Contacter sur WhatsApp →</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Chips des 14 pays */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-[11px]">
                    {COMMUNITY_COUNTRIES.map((c) => {
                      const isSelected = selectedCountryId === c.id
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setSelectedCountryId(c.id)
                            showToast(`Pays sélectionné : ${c.name} ${c.flag}`)
                          }}
                          className={cn(
                            'rounded-2xl px-3 py-2 shrink-0 border transition-all text-left flex items-center gap-2',
                            isSelected
                              ? 'bg-blue-50/80 border-[#0071E3] text-[#0071E3] font-bold shadow-2xs'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-[#0B1630] dark:text-slate-200',
                          )}
                        >
                          <span className="text-[18px]">{c.flag}</span>
                          <div>
                            <p className="leading-none text-[11px] font-bold">{c.name}</p>
                            <p className="text-[10px] text-[#8690A8] font-normal leading-tight mt-0.5">
                              {c.activeYouth}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Mur d'encouragement */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[13px] font-bold text-[#0B1630] dark:text-white">
                        Mur d’encouragement
                      </p>
                      <button
                        type="button"
                        onClick={() => showToast('Ouverture du mur complet')}
                        className="text-[11px] font-semibold text-[#0071E3] hover:underline"
                      >
                        Tout voir &gt;
                      </button>
                    </div>

                    <div className="space-y-2">
                      {posts.map((post) => {
                        const hasPrayed = !!userPrayedPosts[post.id]
                        return (
                          <div
                            key={post.id}
                            className="rounded-[20px] bg-white dark:bg-slate-900/80 p-3.5 border border-slate-100 dark:border-slate-800 shadow-2xs space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="relative size-8 rounded-full overflow-hidden">
                                  <Image
                                    src={post.avatar}
                                    alt={post.author}
                                    fill
                                    className="object-cover"
                                  />
                                </div>
                                <div>
                                  <p className="text-[12px] font-bold leading-tight">
                                    {post.author}
                                  </p>
                                  <p className="text-[10px] text-[#8690A8]">
                                    {post.country} · {post.timeAgo}
                                  </p>
                                </div>
                              </div>
                              <span className="text-[#8690A8] text-[12px]">•••</span>
                            </div>

                            <p className="text-[13px] text-[#0B1630] dark:text-white font-medium leading-relaxed">
                              {post.content}
                            </p>

                            <button
                              type="button"
                              onClick={() => handlePrayToggle(post.id)}
                              className={cn(
                                'rounded-full px-3.5 py-1.5 text-[11px] font-bold flex items-center gap-1.5 transition-all active:scale-95 shadow-2xs',
                                hasPrayed
                                  ? 'bg-[#0071E3] text-white shadow-blue-500/20'
                                  : 'bg-[#FFF4E5] text-[#9A4B00] hover:bg-amber-100',
                              )}
                            >
                              <span>🙏 Je prie avec toi 🙏</span>
                              <span>{post.prayersCount}</span>
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Témoignages Vidéos */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[13px] font-bold text-[#0B1630] dark:text-white">
                        Témoignages
                      </p>
                      <button
                        type="button"
                        onClick={() => showToast('Tous les témoignages')}
                        className="text-[11px] font-semibold text-[#0071E3] hover:underline"
                      >
                        Tout voir &gt;
                      </button>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                      <div
                        onClick={() => showToast('Lecture vidéo 1')}
                        className="cursor-pointer relative size-36 rounded-[20px] overflow-hidden shrink-0 shadow-xs group"
                      >
                        <Image
                          src="/hero-youth-meditation.jpg"
                          alt="Témoignage 1"
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="size-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#0B1630] shadow-md group-hover:scale-110 transition-transform">
                            <Play className="size-4 fill-current ml-0.5" />
                          </div>
                        </div>
                        <p className="absolute bottom-2 inset-x-2 text-[10px] text-white font-bold leading-tight line-clamp-2">
                          “Comment RDV a transformé ma vie de prière au campus”
                        </p>
                      </div>

                      <div
                        onClick={() => showToast('Lecture vidéo 2')}
                        className="cursor-pointer relative size-36 rounded-[20px] overflow-hidden shrink-0 shadow-xs group"
                      >
                        <Image
                          src="/step-2-bible.jpg"
                          alt="Témoignage 2"
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="size-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#0B1630] shadow-md group-hover:scale-110 transition-transform">
                            <Play className="size-4 fill-current ml-0.5" />
                          </div>
                        </div>
                        <p className="absolute bottom-2 inset-x-2 text-[10px] text-white font-bold leading-tight line-clamp-2">
                          “Une nouvelle façon de marcher avec Dieu”
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ======================================================== */}
            {/* BARRE DE NAVIGATION INFÉRIEURE (TAB BAR iOS)              */}
            {/* ======================================================== */}
            <div
              className={cn(
                'absolute bottom-0 inset-x-0 h-[80px] border-t backdrop-blur-xl flex flex-col justify-between px-3 pt-2 pb-1 z-40 transition-colors',
                isDarkMode
                  ? 'bg-[#0B1220]/90 border-slate-800 text-slate-400'
                  : 'bg-white/95 border-slate-200/70 text-[#8690A8]',
              )}
            >
              <div className="grid grid-cols-5 gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('today')}
                  className={cn(
                    'flex flex-col items-center gap-1 transition-all',
                    activeTab === 'today'
                      ? 'text-[#0071E3] font-bold'
                      : 'hover:text-[#0B1630] dark:hover:text-white',
                  )}
                >
                  <Home className="size-5" />
                  <span className="text-[10px] tracking-tight">Aujourd’hui</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('library')}
                  className={cn(
                    'flex flex-col items-center gap-1 transition-all',
                    activeTab === 'library'
                      ? 'text-[#0071E3] font-bold'
                      : 'hover:text-[#0B1630] dark:hover:text-white',
                  )}
                >
                  <BookOpen className="size-5" />
                  <span className="text-[10px] tracking-tight">Bibliothèque</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('journal')}
                  className={cn(
                    'flex flex-col items-center gap-1 transition-all',
                    activeTab === 'journal'
                      ? 'text-[#0071E3] font-bold'
                      : 'hover:text-[#0B1630] dark:hover:text-white',
                  )}
                >
                  <NotebookPen className="size-5" />
                  <span className="text-[10px] tracking-tight">Journal</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('progression')}
                  className={cn(
                    'flex flex-col items-center gap-1 transition-all',
                    activeTab === 'progression'
                      ? 'text-[#0071E3] font-bold'
                      : 'hover:text-[#0B1630] dark:hover:text-white',
                  )}
                >
                  <BarChart2 className="size-5" />
                  <span className="text-[10px] tracking-tight">Progression</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('community')}
                  className={cn(
                    'flex flex-col items-center gap-1 transition-all',
                    activeTab === 'community'
                      ? 'text-[#0071E3] font-bold'
                      : 'hover:text-[#0B1630] dark:hover:text-white',
                  )}
                >
                  <Users className="size-5" />
                  <span className="text-[10px] tracking-tight">Communauté</span>
                </button>
              </div>

              {/* iOS Home Indicator Bar */}
              <div className="w-32 h-1 bg-black/40 dark:bg-white/40 rounded-full mx-auto" />
            </div>

            {/* ======================================================== */}
            {/* MODAL PROFIL & PARAMÈTRES (SCREENSHOT 2)                 */}
            {/* ======================================================== */}
            {showProfile && (
              <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-50 flex flex-col justify-end animate-in fade-in duration-200">
                <div className="bg-[#F8F9FA] dark:bg-slate-900 rounded-t-[32px] p-4 max-h-[92%] overflow-y-auto space-y-4 border-t border-white/20 shadow-2xl scrollbar-none animate-in slide-in-from-bottom-6 duration-200">
                  {/* Drag Handle & Close Button */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto -mr-6" />
                    <button
                      type="button"
                      onClick={() => setShowProfile(false)}
                      className="size-7 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[#4A5672]"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  {/* Header Utilisateur */}
                  <div className="flex items-center gap-3">
                    <div className="relative size-14 rounded-full overflow-hidden border-2 border-white shadow-xs">
                      <Image
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                        alt="Sarah Kouassi"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-black leading-tight text-[#0B1630] dark:text-white">
                        Sarah Kouassi
                      </h3>
                      <p className="text-[12px] text-[#4A5672] dark:text-slate-300 font-medium flex items-center gap-1 mt-0.5">
                        <span>🇨🇮</span>
                        <span>Côte d’Ivoire · Abidjan</span>
                      </p>
                    </div>
                  </div>

                  {/* 3 Pills stats : 8 jours, 22 méditations, 12 défis */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-full bg-[#FFF4E5] py-1.5 px-2 text-center text-[#9A4B00] font-bold text-[11px] flex items-center justify-center gap-1">
                      <Flame className="size-3.5 fill-current" />
                      <span>{streakCount} jours</span>
                    </div>
                    <div className="rounded-full bg-[#EBF2FF] py-1.5 px-2 text-center text-[#0071E3] font-bold text-[11px] flex items-center justify-center gap-1">
                      <BookOpen className="size-3.5" />
                      <span>22 médit.</span>
                    </div>
                    <div className="rounded-full bg-[#ECFDF5] py-1.5 px-2 text-center text-[#059669] font-bold text-[11px] flex items-center justify-center gap-1">
                      <Award className="size-3.5" />
                      <span>12 défis</span>
                    </div>
                  </div>

                  {/* Section Rappels */}
                  <div className="rounded-[22px] bg-white dark:bg-slate-800 p-3.5 space-y-3 border border-slate-100 dark:border-slate-700 shadow-2xs">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8690A8]">
                      Rappels
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 rounded-full bg-blue-50 dark:bg-blue-900/40 text-[#0071E3] flex items-center justify-center">
                          <Bell className="size-4" />
                        </div>
                        <div>
                          <p className="text-[12px] font-bold leading-tight">Rappel quotidien</p>
                          <p className="text-[11px] text-[#8690A8]">06:30</p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={reminders.daily}
                        onChange={(e) =>
                          setReminders((prev) => ({ ...prev, daily: e.target.checked }))
                        }
                        className="toggle-checkbox size-5 accent-[#0071E3] cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 rounded-full bg-blue-50 dark:bg-blue-900/40 text-[#0071E3] flex items-center justify-center">
                          <Award className="size-4" />
                        </div>
                        <div>
                          <p className="text-[12px] font-bold leading-tight">Rappel du défi</p>
                          <p className="text-[11px] text-[#8690A8]">14:00</p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={reminders.challenge}
                        onChange={(e) =>
                          setReminders((prev) => ({ ...prev, challenge: e.target.checked }))
                        }
                        className="toggle-checkbox size-5 accent-[#0071E3] cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 rounded-full bg-blue-50 dark:bg-blue-900/40 text-[#0071E3] flex items-center justify-center">
                          <Users className="size-4" />
                        </div>
                        <div>
                          <p className="text-[12px] font-bold leading-tight">
                            Notifications communauté
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={reminders.community}
                        onChange={(e) =>
                          setReminders((prev) => ({ ...prev, community: e.target.checked }))
                        }
                        className="toggle-checkbox size-5 accent-[#0071E3] cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Section Préférences */}
                  <div className="rounded-[22px] bg-white dark:bg-slate-800 p-3.5 space-y-2.5 border border-slate-100 dark:border-slate-700 shadow-2xs text-[13px]">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8690A8]">
                      Préférences
                    </p>

                    <div
                      onClick={() => setIsDarkMode((v) => !v)}
                      className="flex items-center justify-between cursor-pointer py-1"
                    >
                      <div className="flex items-center gap-2.5">
                        <Moon className="size-4 text-[#0071E3]" />
                        <span className="font-medium">Apparence</span>
                      </div>
                      <span className="text-[#8690A8] text-[12px] flex items-center">
                        {isDarkMode ? 'Sombre' : 'Clair'} &gt;
                      </span>
                    </div>

                    <div
                      onClick={() => showToast('Changement version biblique')}
                      className="flex items-center justify-between cursor-pointer py-1"
                    >
                      <div className="flex items-center gap-2.5">
                        <BookOpen className="size-4 text-[#0071E3]" />
                        <span className="font-medium">Version biblique</span>
                      </div>
                      <span className="text-[#8690A8] text-[12px] flex items-center">
                        Segond 21 &gt;
                      </span>
                    </div>

                    <div
                      onClick={() => showToast('Changement de langue')}
                      className="flex items-center justify-between cursor-pointer py-1"
                    >
                      <div className="flex items-center gap-2.5">
                        <Globe className="size-4 text-[#0071E3]" />
                        <span className="font-medium">Langue</span>
                      </div>
                      <span className="text-[#8690A8] text-[12px] flex items-center">
                        Français &gt;
                      </span>
                    </div>
                  </div>

                  {/* Section Autres */}
                  <div className="rounded-[22px] bg-white dark:bg-slate-800 p-3.5 space-y-2.5 border border-slate-100 dark:border-slate-700 shadow-2xs text-[13px]">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8690A8]">
                      Autres
                    </p>

                    <a
                      href="https://wa.me/22507001122"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between py-1"
                    >
                      <div className="flex items-center gap-2.5">
                        <MessageCircle className="size-4 text-[#25D366]" />
                        <span className="font-medium">Ma Ligue locale</span>
                      </div>
                      <span className="text-[#8690A8] text-[12px]">WhatsApp &gt;</span>
                    </a>

                    <div
                      onClick={() => showToast('Aide et contact support')}
                      className="flex items-center justify-between cursor-pointer py-1"
                    >
                      <div className="flex items-center gap-2.5">
                        <HelpCircle className="size-4 text-[#0071E3]" />
                        <span className="font-medium">Aide et contact</span>
                      </div>
                      <span className="text-[#8690A8] text-[12px]">&gt;</span>
                    </div>

                    <div
                      onClick={() => showToast('À propos de la Ligue pour la Lecture de la Bible')}
                      className="flex items-center justify-between cursor-pointer py-1"
                    >
                      <div className="flex items-center gap-2.5">
                        <Info className="size-4 text-[#0071E3]" />
                        <span className="font-medium">À propos de la LLB</span>
                      </div>
                      <span className="text-[#8690A8] text-[12px]">&gt;</span>
                    </div>
                  </div>

                  {/* Bouton Se Déconnecter */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowProfile(false)
                      showToast('Déconnexion effectuée')
                    }}
                    className="w-full py-3 rounded-full bg-[#FEE2E2] dark:bg-rose-950/40 text-[#DC2626] font-bold text-[13px] flex items-center justify-center gap-2 hover:bg-rose-100 transition-colors"
                  >
                    <LogOut className="size-4" />
                    <span>Se déconnecter</span>
                  </button>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* FLOW 4 ÉTAPES : COMMENCER MON RENDEZ-VOUS                */}
            {/* ======================================================== */}
            {showMeditationFlow && (
              <div className="absolute inset-0 bg-white dark:bg-slate-900 z-50 flex flex-col animate-in fade-in duration-200">
                {/* Header Flow */}
                <div className="px-4 py-3 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      if (flowStep > 1) setFlowStep((s) => (s - 1) as any)
                      else setShowMeditationFlow(false)
                    }}
                    className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#4A5672]"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-[#0071E3] uppercase tracking-wider">
                      Étape {flowStep} sur 4
                    </p>
                    <p className="text-[13px] font-black text-[#0B1630] dark:text-white">
                      {flowStep === 1 && '1. Prie (Avant la lecture)'}
                      {flowStep === 2 && '2. Lis (Le texte biblique)'}
                      {flowStep === 3 && '3. Médite (Comprendre le sens)'}
                      {flowStep === 4 && '4. Prie & Agis (Mise en pratique)'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowMeditationFlow(false)}
                    className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#4A5672]"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                {/* Contenu Déroulé par Étape */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {flowStep === 1 && (
                    <div className="space-y-4 text-center py-6">
                      <div className="size-16 rounded-full bg-teal-100 dark:bg-teal-900/50 text-[#0B918D] flex items-center justify-center mx-auto text-[24px]">
                        🙏
                      </div>
                      <h3 className="text-[20px] font-black">Fais silence dans ton cœur</h3>
                      <p className="text-[13px] text-[#4A5672] dark:text-slate-300 leading-relaxed max-w-xs mx-auto">
                        « Seigneur, calme mon esprit agité. Parle à mon cœur à travers ta Parole ce
                        matin. »
                      </p>
                      <button
                        type="button"
                        onClick={() => showToast('Chant doux démarré')}
                        className="rounded-full bg-slate-100 dark:bg-slate-800 px-4 py-2 text-[12px] font-semibold text-[#0071E3] inline-flex items-center gap-2"
                      >
                        <Music className="size-3.5" />
                        <span>Écouter un moment de louange doux</span>
                      </button>
                    </div>
                  )}

                  {flowStep === 2 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-950/40 p-2.5 rounded-2xl">
                        <span className="text-[12px] font-bold text-[#0071E3]">Jean 15.1-8</span>
                        <span className="text-[10px] text-[#8690A8]">Segond 21</span>
                      </div>
                      <div className="text-[14px] leading-relaxed space-y-2 text-[#0B1630] dark:text-slate-200">
                        <p>
                          <span className="font-bold text-[#0071E3] mr-1">1</span>
                          « C’est moi qui suis le vrai cep, et mon Père est le vigneron. »
                        </p>
                        <p>
                          <span className="font-bold text-[#0071E3] mr-1">4</span>
                          « Demeurez en moi et je demeurerai en vous. Tout comme le sarment ne peut
                          pas porter de fruit par lui-même s’il ne demeure attaché au cep, vous non
                          plus vous ne le pouvez pas si vous ne demeurez en moi. »
                        </p>
                        <p>
                          <span className="font-bold text-[#0071E3] mr-1">5</span>
                          « Je suis le cep, vous êtes les sarments. Celui qui demeure en moi porte
                          beaucoup de fruit, car sans moi vous ne pouvez rien faire. »
                        </p>
                      </div>
                    </div>
                  )}

                  {flowStep === 3 && (
                    <div className="space-y-3">
                      <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 p-3.5 border border-amber-200/50">
                        <p className="text-[11px] font-bold text-[#C76A00] mb-1">
                          Question de réflexion
                        </p>
                        <p className="text-[13px] font-semibold leading-snug">
                          Quel est le choix le plus radical que tu aies fait récemment pour rester
                          fidèle à Dieu ?
                        </p>
                      </div>
                      <p className="text-[13px] text-[#4A5672] dark:text-slate-300 leading-relaxed">
                        Un sarment ne produit pas de raisins en forçant ou en s’agitant : il reste
                        attaché au cep et la sève circule. Pour un jeune étudiant ou jeune pro en
                        Afrique, c’est une vraie libération : ta valeur ne dépend pas de ton
                        agitation, mais de ta relation intime avec Jésus.
                      </p>
                    </div>
                  )}

                  {flowStep === 4 && (
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 p-4 border border-emerald-200/50 space-y-2">
                        <p className="text-[12px] font-bold text-[#059669]">
                          🎯 Défi concret du jour
                        </p>
                        <p className="text-[14px] font-semibold leading-relaxed">
                          « Avant ta prochaine réunion ou cours, prends 30 secondes en silence pour
                          dire : Jésus, je reste branché à toi. »
                        </p>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[12px] font-bold">Ta décision / Ta prière :</label>
                        <textarea
                          placeholder="Écris ce que tu retiens aujourd'hui..."
                          rows={3}
                          className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 text-[13px] outline-hidden focus:border-[#0071E3]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Navigation Flow */}
                <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                  {flowStep < 4 ? (
                    <button
                      type="button"
                      onClick={() => setFlowStep((s) => (s + 1) as any)}
                      className="w-full py-3.5 rounded-full bg-[#0071E3] text-white font-bold text-[14px] shadow-md flex items-center justify-center gap-2"
                    >
                      <span>Étape suivante</span>
                      <ArrowRight className="size-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleCompleteMeditation}
                      className="w-full py-3.5 rounded-full bg-emerald-600 text-white font-bold text-[14px] shadow-md flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="size-4" />
                      <span>Valider mon RDV du jour</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Guide d'interaction en bas */}
      <footer className="mt-4 text-center text-[12px] text-[#8690A8] max-w-md">
        💡 Cliquez sur l’avatar de Sarah pour voir le profil, sur la barre du bas pour changer
        d’onglet, ou sur « Commencer mon rendez-vous » pour tester les 4 étapes !
      </footer>
    </div>
  )
}
