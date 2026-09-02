'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  BarChart3,
  Users,
  Globe,
  Flame,
  Share2,
  TrendingUp,
  BookOpen,
  Calendar,
  Download,
  CheckCircle2,
  Filter,
  Sparkles,
  Heart,
  MessageCircle,
  Clock,
  ChevronDown,
  X,
  FileText,
  ShieldCheck,
  Smartphone,
  Award,
  ArrowUpRight,
  Compass,
  Headphones,
  WifiOff,
  Database,
  Layers,
  Check,
  AlertCircle,
  BookMarked,
  Sunrise,
  Moon,
  GraduationCap,
  Shield,
  HelpCircle,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

type TimePeriod = 'today' | '7days' | 'month' | 'year'

interface NationalMetrics {
  code: string
  name: string
  flag: string
  capitalHub: string
  activeUsers: number
  offlineRate: string
  audioListeners: number
  privateNotesTaken: number
  publicShared: number
  topBibleVersion: string
  completionRate: string
  status: 'optimal' | 'growing' | 'attention'
}

const NATIONAL_DATA: NationalMetrics[] = [
  {
    code: 'TG',
    name: 'Togo',
    flag: '🇹🇬',
    capitalHub: 'Lomé & Kara',
    activeUsers: 2480,
    offlineRate: '86%',
    audioListeners: 1040,
    privateNotesTaken: 3120,
    publicShared: 184,
    topBibleVersion: 'Segond 21 (58%)',
    completionRate: '79%',
    status: 'optimal',
  },
  {
    code: 'BJ',
    name: 'Bénin',
    flag: '🇧🇯',
    capitalHub: 'Cotonou & Parakou',
    activeUsers: 4210,
    offlineRate: '83%',
    audioListeners: 1780,
    privateNotesTaken: 5490,
    publicShared: 320,
    topBibleVersion: 'Segond 21 (52%)',
    completionRate: '78%',
    status: 'optimal',
  },
  {
    code: 'CI',
    name: 'Côte d’Ivoire',
    flag: '🇨🇮',
    capitalHub: 'Abidjan & Bouaké',
    activeUsers: 3890,
    offlineRate: '78%',
    audioListeners: 1820,
    privateNotesTaken: 4890,
    publicShared: 295,
    topBibleVersion: 'Bible du Semeur (46%)',
    completionRate: '74%',
    status: 'optimal',
  },
  {
    code: 'CD',
    name: 'Rép. Dém. du Congo',
    flag: '🇨🇩',
    capitalHub: 'Kinshasa & Lubumbashi',
    activeUsers: 3420,
    offlineRate: '91%',
    audioListeners: 1190,
    privateNotesTaken: 4120,
    publicShared: 210,
    topBibleVersion: 'Français Courant (55%)',
    completionRate: '72%',
    status: 'growing',
  },
  {
    code: 'CM',
    name: 'Cameroun',
    flag: '🇨🇲',
    capitalHub: 'Yaoundé & Douala',
    activeUsers: 2750,
    offlineRate: '82%',
    audioListeners: 1120,
    privateNotesTaken: 3480,
    publicShared: 190,
    topBibleVersion: 'Segond 21 (51%)',
    completionRate: '76%',
    status: 'optimal',
  },
  {
    code: 'BF',
    name: 'Burkina Faso',
    flag: '🇧🇫',
    capitalHub: 'Ouagadougou & Bobo',
    activeUsers: 1640,
    offlineRate: '89%',
    audioListeners: 680,
    privateNotesTaken: 2010,
    publicShared: 115,
    topBibleVersion: 'Français Courant (58%)',
    completionRate: '71%',
    status: 'growing',
  },
  {
    code: 'SN',
    name: 'Sénégal',
    flag: '🇸🇳',
    capitalHub: 'Dakar & Thiès',
    activeUsers: 1410,
    offlineRate: '79%',
    audioListeners: 640,
    privateNotesTaken: 1820,
    publicShared: 98,
    topBibleVersion: 'Segond 21 (49%)',
    completionRate: '68%',
    status: 'growing',
  },
  {
    code: 'GA',
    name: 'Gabon',
    flag: '🇬🇦',
    capitalHub: 'Libreville & Port-Gentil',
    activeUsers: 1120,
    offlineRate: '74%',
    audioListeners: 590,
    privateNotesTaken: 1460,
    publicShared: 84,
    topBibleVersion: 'Segond 21 (53%)',
    completionRate: '75%',
    status: 'optimal',
  },
  {
    code: 'MG',
    name: 'Madagascar',
    flag: '🇲🇬',
    capitalHub: 'Antananarivo',
    activeUsers: 980,
    offlineRate: '87%',
    audioListeners: 390,
    privateNotesTaken: 1220,
    publicShared: 68,
    topBibleVersion: 'Français Courant (61%)',
    completionRate: '70%',
    status: 'growing',
  },
  {
    code: 'CG',
    name: 'Congo',
    flag: '🇨🇬',
    capitalHub: 'Brazzaville & Pointe-Noire',
    activeUsers: 860,
    offlineRate: '85%',
    audioListeners: 360,
    privateNotesTaken: 1080,
    publicShared: 56,
    topBibleVersion: 'Segond 21 (50%)',
    completionRate: '69%',
    status: 'growing',
  },
  {
    code: 'GN',
    name: 'Guinée',
    flag: '🇬🇳',
    capitalHub: 'Conakry',
    activeUsers: 720,
    offlineRate: '88%',
    audioListeners: 290,
    privateNotesTaken: 890,
    publicShared: 48,
    topBibleVersion: 'Français Courant (54%)',
    completionRate: '65%',
    status: 'growing',
  },
  {
    code: 'ML',
    name: 'Mali',
    flag: '🇲🇱',
    capitalHub: 'Bamako',
    activeUsers: 590,
    offlineRate: '92%',
    audioListeners: 220,
    privateNotesTaken: 710,
    publicShared: 38,
    topBibleVersion: 'Français Courant (59%)',
    completionRate: '64%',
    status: 'growing',
  },
  {
    code: 'TD',
    name: 'Tchad',
    flag: '🇹🇩',
    capitalHub: 'N’Djaména',
    activeUsers: 480,
    offlineRate: '94%',
    audioListeners: 170,
    privateNotesTaken: 580,
    publicShared: 32,
    topBibleVersion: 'Français Courant (62%)',
    completionRate: '67%',
    status: 'attention',
  },
  {
    code: 'NE',
    name: 'Niger',
    flag: '🇳🇪',
    capitalHub: 'Niamey',
    activeUsers: 360,
    offlineRate: '95%',
    audioListeners: 130,
    privateNotesTaken: 430,
    publicShared: 22,
    topBibleVersion: 'Français Courant (66%)',
    completionRate: '63%',
    status: 'attention',
  },
]

export default function StatistiquesPage() {
  const [period, setPeriod] = useState<TimePeriod>('month')
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>('ALL')
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [showExportModal, setShowExportModal] = useState(false)

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  function handleExportReport() {
    setShowExportModal(false)
    showToast('📊 Rapport d’impact stratégique 2026 téléchargé avec succès.')
  }

  const activeCountry = useMemo(() => {
    if (selectedCountryCode === 'ALL') return null
    return NATIONAL_DATA.find((c) => c.code === selectedCountryCode) || null
  }, [selectedCountryCode])

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4FAF6] text-[#183132] lg:flex-row selection:bg-[#D0FF71] selection:text-[#004D43]">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Header */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                  Tableau de Bord &amp; Impact Stratégique RDV
                </h1>
                <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#004D43]">
                  14 pays francophones
                </span>
              </div>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Santé éditoriale des 365 jours, rituels de méditation des jeunes, et ancrage biblique sur le terrain
              </p>
            </div>

            {/* Right Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Period Selector Tabs */}
              <div className="flex items-center rounded-2xl border border-[#d2ebe0] bg-white p-1 shadow-2xs">
                {[
                  { key: 'today', label: 'Aujourd’hui' },
                  { key: '7days', label: '7 jours' },
                  { key: 'month', label: 'Août 2026' },
                  { key: 'year', label: 'Année 365j' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setPeriod(tab.key as TimePeriod)
                      showToast(`Période filtrée : ${tab.label}`)
                    }}
                    className={cn(
                      'rounded-xl px-3 py-1 text-xs font-bold transition-all',
                      period === tab.key
                        ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                        : 'text-[#4e6b66] hover:text-[#183132]',
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Export Button */}
              <button
                type="button"
                onClick={() => setShowExportModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] px-4 py-2 text-xs font-bold text-[#004D43] hover:bg-[#EBFFF5]/80 shadow-2xs transition-all"
              >
                <Download className="size-3.5" />
                <span>Bilan Officiel LLB (PDF)</span>
              </button>
            </div>
          </div>
        </header>

        {/* SUB-HEADER: 14 NATIONS QUICK SWITCHER */}
        <div className="border-b border-[#d2ebe0] bg-white px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCountryCode('ALL')}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-1.5 text-xs font-bold transition-all',
                  selectedCountryCode === 'ALL'
                    ? 'bg-[#004D43] text-[#D0FF71] shadow-xs'
                    : 'bg-[#F4FAF6] text-[#183132] hover:bg-[#EBFFF5] border border-[#d2ebe0]',
                )}
              >
                <span>🌍 Vue Panafricaine (Consolidé 14 pays)</span>
              </button>

              {NATIONAL_DATA.slice(0, 7).map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setSelectedCountryCode(c.code)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-1.5 text-xs font-bold transition-all',
                    selectedCountryCode === c.code
                      ? 'bg-[#004D43] text-[#D0FF71] shadow-xs'
                      : 'bg-[#F4FAF6] text-[#183132] hover:bg-[#EBFFF5] border border-[#d2ebe0]',
                  )}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </button>
              ))}
            </div>

            <span className="text-xs font-bold text-[#004D43] shrink-0 hidden md:inline">
              Pôle actif : {activeCountry ? `${activeCountry.flag} ${activeCountry.name} (${activeCountry.capitalHub})` : 'Panafricain'}
            </span>
          </div>
        </div>

        {/* MAIN BODY */}
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-8">
          {/* ========================================================================= */}
          {/* 🌟 1. LE MOTEUR ÉDITORIAL : SANTÉ DE COUVERTURE DES 365 JOURS              */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d2ebe0] pb-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43]">
                  <Layers className="size-5" />
                </span>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    1. Santé Éditoriale &amp; Couverture Annuelle 365 Jours
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Sécurité absolue : veiller à ce que l&apos;application mobile ne tombe jamais à sec de méditations quotidiennes.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-3 py-1 text-xs font-black text-[#004D43]">
                <Check className="size-3.5 text-[#004D43]" />
                244 / 365 jours prêts (66.8% de l&apos;année)
              </span>
            </div>

            {/* 3 Quarters Status Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Août (Courant) */}
              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/40 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#004D43] uppercase tracking-wider">
                    Août 2026 (En cours)
                  </span>
                  <span className="rounded-full bg-[#004D43] px-2 py-0.5 text-[10px] font-black text-[#D0FF71]">
                    100% Publié
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#183132]">31 / 31</span>
                  <span className="text-xs text-[#4e6b66]">méditations en ligne</span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-[#d2ebe0]">
                  <div className="h-full bg-[#004D43] rounded-full" style={{ width: '100%' }} />
                </div>
                <p className="text-[11px] text-[#4e6b66]">
                  Zéro jour manquant · 100% enrichi avec audio et image 16:9
                </p>
              </div>

              {/* Septembre (En avance) */}
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#183132] uppercase tracking-wider">
                    Septembre 2026 (À venir)
                  </span>
                  <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2 py-0.5 text-[10px] font-bold text-[#004D43]">
                    80% Prêt
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#183132]">24 / 30</span>
                  <span className="text-xs text-[#4e6b66]">rédigés &amp; relus</span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-[#d2ebe0]">
                  <div className="h-full bg-[#27EAA6] rounded-full" style={{ width: '80%' }} />
                </div>
                <p className="text-[11px] text-[#4e6b66]">
                  Plus de 24 jours d&apos;avance éditoriale garantis
                </p>
              </div>

              {/* Octobre (Prochain chantier) */}
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#183132] uppercase tracking-wider">
                    Octobre 2026
                  </span>
                  <span className="rounded-full bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                    26% En cours
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-[#183132]">8 / 31</span>
                  <span className="text-xs text-[#4e6b66]">brouillons entamés</span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden border border-[#d2ebe0]">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '26%' }} />
                </div>
                <p className="text-[11px] text-[#4e6b66]">
                  Session de rédaction planifiée avec les auteurs de la Ligue
                </p>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 🌟 2. L'ENTONNOIR DE PERSÉVÉRANCE DES 4 ÉTAPES PÉDAGOGIQUES              */}
          {/* ========================================================================= */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* The 4 Steps Funnel */}
            <div className="lg:col-span-7 rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-[#183132]">
                    2. L&apos;Entonnoir des 4 Étapes Pédagogiques
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Où les jeunes s&apos;arrêtent-ils dans leur culte personnel quotidien ?
                  </p>
                </div>
                <span className="text-xs font-black text-[#004D43] bg-[#EBFFF5] px-3 py-1 rounded-full border border-[#27EAA6]/30">
                  Temps moyen : 8 min 45s
                </span>
              </div>

              {/* Step progression */}
              <div className="space-y-4 font-sans">
                {/* Step 1 */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#183132] flex items-center gap-2">
                      <span className="grid size-5 place-items-center rounded-md bg-[#8F93FF] text-white text-[10px]">1</span>
                      Étape 1 : Fais une pause (Silence &amp; Prière d&apos;ouverture)
                    </span>
                    <span className="font-black text-[#183132]">96.2% (14 280)</span>
                  </div>
                  <div className="h-3 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#8F93FF] rounded-full" style={{ width: '96.2%' }} />
                  </div>
                  <p className="text-[11px] text-[#4e6b66]">
                    Temps moyen : 1 min 20s · Le jeune prépare son cœur
                  </p>
                </div>

                {/* Step 2 */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#183132] flex items-center gap-2">
                      <span className="grid size-5 place-items-center rounded-md bg-[#004D43] text-white text-[10px]">2</span>
                      Étape 2 : Lis la Bible (Lecture du passage intégral)
                    </span>
                    <span className="font-black text-[#183132]">91.5% (13 590)</span>
                  </div>
                  <div className="h-3 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#004D43] rounded-full" style={{ width: '91.5%' }} />
                  </div>
                  <p className="text-[11px] text-[#4e6b66]">
                    Temps moyen : 3 min 10s · 13 590 jeunes lisent le chapitre en entier
                  </p>
                </div>

                {/* Step 3 */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#183132] flex items-center gap-2">
                      <span className="grid size-5 place-items-center rounded-md bg-[#27EAA6] text-[#004D43] text-[10px]">3</span>
                      Étape 3 : Médite (Journal personnel &amp; Écriture intime)
                    </span>
                    <span className="font-black text-[#183132]">78.4% (11 640)</span>
                  </div>
                  <div className="h-3 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#27EAA6] rounded-full" style={{ width: '78.4%' }} />
                  </div>
                  <p className="text-[11px] text-[#4e6b66]">
                    Temps moyen : 2 min 45s · Plus de 11 000 jeunes prennent des notes intimes
                  </p>
                </div>

                {/* Step 4 */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#183132] flex items-center gap-2">
                      <span className="grid size-5 place-items-center rounded-md bg-[#00705a] text-[#D0FF71] text-[10px]">4</span>
                      Étape 4 : Vis-le (Défi concret de la journée &amp; Prière finale)
                    </span>
                    <span className="font-black text-[#004D43]">72.1% (10 710)</span>
                  </div>
                  <div className="h-3 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#00705a] rounded-full" style={{ width: '72.1%' }} />
                  </div>
                  <p className="text-[11px] text-[#4e6b66]">
                    Temps moyen : 1 min 30s · 7 jeunes sur 10 appliquent leur foi dans le concret
                  </p>
                </div>
              </div>
            </div>

            {/* Daily Ritual & Reading Habits */}
            <div className="lg:col-span-5 rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
              <div>
                <h2 className="text-base font-black text-[#183132]">
                  3. Habitudes &amp; Rituels des Jeunes
                </h2>
                <p className="text-xs text-[#4e6b66]">
                  Comment et à quel moment les jeunes vivent-ils leur culte ?
                </p>
              </div>

              {/* Time of Day */}
              <div className="space-y-3">
                <p className="text-xs font-black text-[#183132] uppercase tracking-wider">
                  Moment de méditation
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] p-3.5 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#004D43]">
                      <Sunrise className="size-4" />
                      <span>Matin (5h30 - 7h30)</span>
                    </div>
                    <p className="text-xl font-black text-[#183132]">72.8%</p>
                    <p className="text-[10.5px] text-[#4e6b66]">Avant d&apos;aller en cours ou au travail</p>
                  </div>

                  <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#4e6b66]">
                      <Moon className="size-4" />
                      <span>Soir (19h00 - 22h00)</span>
                    </div>
                    <p className="text-xl font-black text-[#183132]">27.2%</p>
                    <p className="text-[10.5px] text-[#4e6b66]">Bilan de la journée avant de dormir</p>
                  </div>
                </div>
              </div>

              {/* Media Format: Text vs Audio */}
              <div className="space-y-3 pt-2 border-t border-[#d2ebe0]">
                <p className="text-xs font-black text-[#183132] uppercase tracking-wider">
                  Mode de dévotion
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#183132]">
                      <BookOpen className="size-4 text-[#004D43]" />
                      <span>Lecture Seule</span>
                    </div>
                    <p className="text-xl font-black text-[#183132]">58%</p>
                    <p className="text-[10.5px] text-[#4e6b66]">Lecture visuelle et prise de notes</p>
                  </div>

                  <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] p-3.5 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#004D43]">
                      <Headphones className="size-4 text-[#004D43]" />
                      <span>Audio / Podcast RDV</span>
                    </div>
                    <p className="text-xl font-black text-[#004D43]">42%</p>
                    <p className="text-[10.5px] text-[#4e6b66]">Écouté dans les transports ou en marche</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 🌟 3. ANCRAGE BIBLIQUE & VERSIONS LES PLUS CONSULTÉES                     */}
          {/* ========================================================================= */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Top Bibles Used */}
            <div className="lg:col-span-6 rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-[#183132]">
                    4. Ancrage Biblique : Versions Préférées des Jeunes
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Quelle traduction de la Parole de Dieu aide le plus la jeunesse à comprendre ?
                  </p>
                </div>
                <BookMarked className="size-5 text-[#004D43]" />
              </div>

              <div className="space-y-3 font-sans">
                {/* Segond 21 */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#EBFFF5] border border-[#27EAA6]/40">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-[#004D43]">Segond 21 (S21)</span>
                      <span className="rounded-full bg-[#004D43] px-2 py-0.2 text-[9px] font-black text-[#D0FF71]">
                        Version N°1
                      </span>
                    </div>
                    <p className="text-[11px] text-[#4e6b66]">Vocabulaire contemporain, fidèle aux originaux</p>
                  </div>
                  <span className="text-base font-black text-[#004D43]">54.2%</span>
                </div>

                {/* Français Courant */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0]">
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-[#183132]">Bible en Français Courant (BFC)</span>
                    <p className="text-[11px] text-[#4e6b66]">Idéale pour les collégiens et nouveaux lecteurs</p>
                  </div>
                  <span className="text-base font-black text-[#183132]">26.1%</span>
                </div>

                {/* Semeur */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0]">
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-[#183132]">Bible du Semeur (BDS)</span>
                    <p className="text-[11px] text-[#4e6b66]">Très prisée en Côte d&apos;Ivoire et lycées</p>
                  </div>
                  <span className="text-base font-black text-[#183132]">13.8%</span>
                </div>

                {/* Louis Segond */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0]">
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-[#183132]">Louis Segond 1910 (LSG)</span>
                    <p className="text-[11px] text-[#4e6b66]">Traditionnelle, utilisée pour l&apos;étude textuelle</p>
                  </div>
                  <span className="text-base font-black text-[#183132]">5.9%</span>
                </div>
              </div>
            </div>

            {/* Top Prayer Topics from the Youth */}
            <div className="lg:col-span-6 rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-[#183132]">
                    5. Besoins Spirituels Réels (Sujets de Prière Soumis)
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Quels sont les combats et requêtes que les jeunes confient à la prière ?
                  </p>
                </div>
                <Heart className="size-5 text-[#004D43]" />
              </div>

              <div className="space-y-3 font-sans">
                {/* 1. Études & Avenir */}
                <div className="p-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-[#183132]">
                      <GraduationCap className="size-4 text-[#004D43]" />
                      Études, Examens (BAC, Université) &amp; Emploi
                    </span>
                    <span className="font-black text-[#004D43]">42.5%</span>
                  </div>
                  <div className="h-2 w-full bg-white border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#004D43] rounded-full" style={{ width: '42.5%' }} />
                  </div>
                </div>

                {/* 2. Paix & Famille */}
                <div className="p-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-[#183132]">
                      <Users className="size-4 text-[#27EAA6]" />
                      Paix dans la famille, réconciliation &amp; santé des parents
                    </span>
                    <span className="font-black text-[#183132]">26.8%</span>
                  </div>
                  <div className="h-2 w-full bg-white border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#27EAA6] rounded-full" style={{ width: '26.8%' }} />
                  </div>
                </div>

                {/* 3. Pureté & Tentations */}
                <div className="p-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-[#183132]">
                      <Shield className="size-4 text-amber-600" />
                      Victoire face aux tentations, pureté &amp; addictions
                    </span>
                    <span className="font-black text-[#183132]">18.4%</span>
                  </div>
                  <div className="h-2 w-full bg-white border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '18.4%' }} />
                  </div>
                </div>

                {/* 4. Vocation & Vie d'Église */}
                <div className="p-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-[#183132]">
                      <Compass className="size-4 text-blue-600" />
                      Appel de Dieu, engagement jeunesse &amp; mission
                    </span>
                    <span className="font-black text-[#183132]">12.3%</span>
                  </div>
                  <div className="h-2 w-full bg-white border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '12.3%' }} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 🌟 4. IMPACT RÉALITÉ AFRIQUE : HORS-LIGNE & SYNERGIE LIVRE-PAPIER         */}
          {/* ========================================================================= */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Mode Hors-Ligne */}
            <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#4e6b66]">
                  Usage Hors-Ligne (Offline First)
                </span>
                <WifiOff className="size-5 text-[#004D43]" />
              </div>
              <p className="text-3xl font-black text-[#183132]">84.2%</p>
              <p className="text-xs font-bold text-[#004D43]">
                Téléchargent la semaine le dimanche au Wi-Fi
              </p>
              <p className="text-[11px] text-[#4e6b66] leading-relaxed">
                Les jeunes n&apos;ont pas tous de connexion internet permanente. La plateforme permet une méditation 100% autonome sans consommer de data la semaine.
              </p>
            </div>

            {/* Économie Bande Passante Data */}
            <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#4e6b66]">
                  Économie de Forfaits Mobiles
                </span>
                <Database className="size-5 text-[#004D43]" />
              </div>
              <p className="text-3xl font-black text-[#004D43]">8.4 Go</p>
              <p className="text-xs font-bold text-[#00705a]">
                Économisés ce mois via le format WebP 16:9
              </p>
              <p className="text-[11px] text-[#4e6b66] leading-relaxed">
                En compressant et servant des visuels légers, l&apos;application protège le portefeuille des élèves et étudiants africains.
              </p>
            </div>

            {/* Synergie Livre Papier LLB -> Application */}
            <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#4e6b66]">
                  Synergie Guide Papier → App
                </span>
                <BookOpen className="size-5 text-[#004D43]" />
              </div>
              <p className="text-3xl font-black text-[#183132]">34.6%</p>
              <p className="text-xs font-bold text-[#004D43]">
                24 200 sur ~70 000 acheteurs du guide LLB
              </p>
              <p className="text-[11px] text-[#4e6b66] leading-relaxed">
                Le livre papier et l&apos;application ne se cannibalisent pas : ils se complètent pour ancrer le jeune dans une habitude quotidienne durable.
              </p>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 🌟 5. TABLEAU COMPARATIF DÉTAILLÉ DES 14 PAYS                              */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d2ebe0] pb-4">
              <div>
                <h2 className="text-base sm:text-lg font-black text-[#183132]">
                  5. Cartographie Panafricaine des 14 Communautés Nationales
                </h2>
                <p className="text-xs text-[#4e6b66]">
                  Données consolidées d&apos;engagement, écoute audio, et ratio carnet secret vs partages communautaires.
                </p>
              </div>
              <span className="text-xs font-bold text-[#004D43] bg-[#EBFFF5] px-3.5 py-1 rounded-full border border-[#27EAA6]/30">
                14 / 14 Nations Opérationnelles
              </span>
            </div>

            {/* Detailed Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#d2ebe0] text-[#4e6b66] font-black uppercase tracking-wider text-[10px]">
                    <th className="pb-3 pr-4">Territoire National</th>
                    <th className="pb-3 px-3">Pôles Jeunesse</th>
                    <th className="pb-3 px-3">Jeunes Actifs</th>
                    <th className="pb-3 px-3">Auditeurs Audio</th>
                    <th className="pb-3 px-3">Carnet Secret</th>
                    <th className="pb-3 px-3">Partages Publics</th>
                    <th className="pb-3 px-3">Traduction Favorite</th>
                    <th className="pb-3 pl-4 text-right">Régularité</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d2ebe0]/60 font-sans">
                  {NATIONAL_DATA.map((c) => (
                    <tr
                      key={c.code}
                      onClick={() => {
                        setSelectedCountryCode(c.code)
                        showToast(`Sélection active : ${c.name} ${c.flag}`)
                      }}
                      className={cn(
                        'cursor-pointer transition-colors hover:bg-[#EBFFF5]/50',
                        selectedCountryCode === c.code && 'bg-[#EBFFF5]/80 font-bold',
                      )}
                    >
                      <td className="py-3.5 pr-4 font-black text-[#183132] flex items-center gap-2">
                        <span className="text-lg">{c.flag}</span>
                        <span>{c.name}</span>
                      </td>
                      <td className="py-3.5 px-3 text-[#4e6b66] font-medium">
                        {c.capitalHub}
                      </td>
                      <td className="py-3.5 px-3 font-black text-[#183132]">
                        {c.activeUsers.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-3.5 px-3 text-[#004D43] font-bold">
                        {c.audioListeners.toLocaleString('fr-FR')} écoutes
                      </td>
                      <td className="py-3.5 px-3 text-[#183132]">
                        {c.privateNotesTaken.toLocaleString('fr-FR')} notes
                      </td>
                      <td className="py-3.5 px-3 text-[#00705a] font-bold">
                        {c.publicShared} partages
                      </td>
                      <td className="py-3.5 px-3 text-[#4e6b66]">
                        {c.topBibleVersion}
                      </td>
                      <td className="py-3.5 pl-4 text-right font-black text-[#004D43]">
                        {c.completionRate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#27EAA6]/40 bg-white px-5 py-3.5 text-xs font-bold text-[#183132] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#004D43]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL EXPORT RAPPORT */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <FileText className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#183132]">Rapport d&apos;Impact Stratégique LLB 2026</h3>
                  <p className="text-[11px] text-[#4e6b66]">Synthèse certifiée pour les comités directeurs et partenaires</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs mb-6">
              <div className="rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] p-4 space-y-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-[#4e6b66]">Périmètre :</span>
                  <span className="font-bold text-[#183132]">14 pays de la Ligue Afrique francophone</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-[#4e6b66]">Couverture annuelle :</span>
                  <span className="font-black text-[#004D43]">244 / 365 méditations prêtes (66.8%)</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-[#4e6b66]">Lecteurs actifs réguliers :</span>
                  <span className="font-bold text-[#183132]">24 200 jeunes (34.6% des acheteurs guide)</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-[#4e6b66]">Usage Hors-Ligne (Afrique) :</span>
                  <span className="font-bold text-[#004D43]">84.2% en mode autonome</span>
                </div>
              </div>
              <p className="text-[11px] text-[#4e6b66] leading-relaxed">
                Ce document officiel compile les données de rétention des 4 étapes, l&apos;impact des partages communautaires et les statistiques techniques d&apos;économie de bande passante.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="rounded-2xl border border-[#d2ebe0] px-4 py-2 text-xs font-bold text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleExportReport}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#004D43] px-5 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
              >
                <Download className="size-3.5" />
                <span>Télécharger le bilan certifié (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
