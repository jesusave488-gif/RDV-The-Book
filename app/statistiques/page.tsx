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
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

type TimePeriod = 'today' | '7days' | '30days' | 'year'

interface CountryStat {
  code: string
  name: string
  flag: string
  activeUsers: number
  shareWhatsApp: number
  completionRate: string
  trend: string
}

const COUNTRIES_DATA: CountryStat[] = [
  { code: 'BJ', name: 'Bénin', flag: '🇧🇯', activeUsers: 4210, shareWhatsApp: 3840, completionRate: '78%', trend: '+14%' },
  { code: 'CI', name: 'Côte d’Ivoire', flag: '🇨🇮', activeUsers: 3890, shareWhatsApp: 3210, completionRate: '74%', trend: '+18%' },
  { code: 'CD', name: 'Rép. Dém. du Congo', flag: '🇨🇩', activeUsers: 3420, shareWhatsApp: 2950, completionRate: '72%', trend: '+22%' },
  { code: 'CM', name: 'Cameroun', flag: '🇨🇲', activeUsers: 2750, shareWhatsApp: 2190, completionRate: '76%', trend: '+11%' },
  { code: 'TG', name: 'Togo', flag: '🇹🇬', activeUsers: 1980, shareWhatsApp: 1820, completionRate: '79%', trend: '+16%' },
  { code: 'BF', name: 'Burkina Faso', flag: '🇧🇫', activeUsers: 1640, shareWhatsApp: 1410, completionRate: '71%', trend: '+9%' },
  { code: 'SN', name: 'Sénégal', flag: '🇸🇳', activeUsers: 1410, shareWhatsApp: 1280, completionRate: '68%', trend: '+13%' },
  { code: 'GA', name: 'Gabon', flag: '🇬🇦', activeUsers: 1120, shareWhatsApp: 990, completionRate: '75%', trend: '+8%' },
  { code: 'MG', name: 'Madagascar', flag: '🇲🇬', activeUsers: 980, shareWhatsApp: 810, completionRate: '70%', trend: '+12%' },
  { code: 'CG', name: 'Congo', flag: '🇨🇬', activeUsers: 860, shareWhatsApp: 740, completionRate: '69%', trend: '+7%' },
  { code: 'GN', name: 'Guinée', flag: 'GN', activeUsers: 720, shareWhatsApp: 610, completionRate: '65%', trend: '+15%' },
  { code: 'ML', name: 'Mali', flag: '🇲🇱', activeUsers: 590, shareWhatsApp: 490, completionRate: '64%', trend: '+6%' },
  { code: 'TD', name: 'Tchad', flag: '🇹🇩', activeUsers: 480, shareWhatsApp: 390, completionRate: '67%', trend: '+10%' },
  { code: 'NE', name: 'Niger', flag: '🇳🇪', activeUsers: 360, shareWhatsApp: 310, completionRate: '63%', trend: '+5%' },
]

const TOP_MEDITATIONS = [
  { title: 'Choix radical', date: '31 août', passage: 'Jean 15:1-17', readers: '9 840', shares: '2 140', rate: '88%' },
  { title: 'Rien ne nous séparera', date: '30 août', passage: 'Romains 8:31-39', readers: '8 920', shares: '1 890', rate: '85%' },
  { title: 'Vaincre l’inquiétude', date: '28 août', passage: 'Matthieu 6:25-34', readers: '8 110', shares: '1 620', rate: '82%' },
  { title: 'L’Éternel est mon berger', date: '29 août', passage: 'Psaumes 23:1-6', readers: '7 650', shares: '1 480', rate: '89%' },
  { title: 'La source cachée', date: '24 août', passage: 'Jean 4:10-14', readers: '7 230', shares: '1 250', rate: '81%' },
]

export default function StatistiquesPage() {
  const [period, setPeriod] = useState<TimePeriod>('30days')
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
    showToast('📊 Rapport d’impact officiel 2026 généré et téléchargé avec succès.')
  }

  // Active country stats
  const activeCountry = useMemo(() => {
    if (selectedCountryCode === 'ALL') return null
    return COUNTRIES_DATA.find((c) => c.code === selectedCountryCode) || null
  }, [selectedCountryCode])

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF9F5] text-[#351E28] lg:flex-row selection:bg-[#E9F056] selection:text-[#351E28]">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#E8E4DD] bg-[#FAF9F5]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Header */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#351E28]">
                  Statistiques &amp; Impact Panafricain
                </h1>
                <span className="rounded-full bg-[#E9F056] border border-[#351E28]/15 px-2.5 py-0.5 text-[11px] font-black text-[#351E28]">
                  14 pays actifs
                </span>
              </div>
              <p className="text-xs text-[#7A6E75] font-medium mt-0.5">
                Mesure de l&apos;impact spirituel, de la régularité et de la diffusion auprès de la jeunesse
              </p>
            </div>

            {/* Right Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Period Selector Tabs */}
              <div className="flex items-center rounded-2xl border border-[#E8E4DD] bg-white p-1 shadow-2xs">
                {[
                  { key: 'today', label: 'Aujourd’hui' },
                  { key: '7days', label: '7 jours' },
                  { key: '30days', label: '30 jours' },
                  { key: 'year', label: 'Année 2026' },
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
                        ? 'bg-[#351E28] text-white shadow-2xs'
                        : 'text-[#7A6E75] hover:text-[#351E28]',
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Export Report Button */}
              <button
                type="button"
                onClick={() => setShowExportModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E8E4DD] bg-white px-4 py-2 text-xs font-bold text-[#351E28] hover:bg-[#FAF9F5] shadow-2xs transition-all hover:border-[#351E28]/30"
              >
                <Download className="size-3.5 text-[#FF5C34]" />
                <span>Exporter le rapport officiel</span>
              </button>
            </div>
          </div>
        </header>

        {/* SUB-HEADER: COUNTRY FILTER BAR */}
        <div className="border-b border-[#E8E4DD] bg-white px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCountryCode('ALL')}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-1.5 text-xs font-bold transition-all',
                  selectedCountryCode === 'ALL'
                    ? 'bg-[#351E28] text-white shadow-xs'
                    : 'bg-[#FAF9F5] text-[#351E28] hover:bg-[#E8E4DD]/60 border border-[#E8E4DD]',
                )}
              >
                <span>🌍 Tous les 14 pays (Consolidé)</span>
              </button>

              {COUNTRIES_DATA.slice(0, 8).map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setSelectedCountryCode(c.code)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3 py-1.5 text-xs font-bold transition-all',
                    selectedCountryCode === c.code
                      ? 'bg-[#351E28] text-white shadow-xs'
                      : 'bg-[#FAF9F5] text-[#351E28] hover:bg-[#E8E4DD]/60 border border-[#E8E4DD]',
                  )}
                >
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </button>
              ))}
            </div>

            <span className="text-xs font-bold text-[#FF5C34] shrink-0 hidden md:inline flex items-center gap-1">
              <span className="size-2 rounded-full bg-[#FF5C34] animate-pulse" />
              Données mises à jour en direct
            </span>
          </div>
        </div>

        {/* MAIN BODY */}
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-8">
          {/* TOP 4 KEY IMPACT CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Jeunes actifs quotidiens */}
            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-5 sm:p-6 shadow-2xs space-y-2 hover:border-[#351E28]/30 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#7A6E75]">
                  {activeCountry ? `Jeunes Actifs (${activeCountry.name})` : 'Jeunes Actifs / Jour'}
                </span>
                <span className="grid size-9 place-items-center rounded-2xl bg-[#FAF9F5] text-[#351E28] border border-[#E8E4DD]">
                  <Users className="size-4.5" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-[#351E28]">
                {activeCountry ? activeCountry.activeUsers.toLocaleString('fr-FR') : '14 850'}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#FF5C34] font-bold">
                <TrendingUp className="size-3.5" />
                <span>+18.4% de croissance ce mois</span>
              </div>
              <p className="text-[11px] text-[#7A6E75]">
                Méditent chaque matin sur mobile (pic entre 6h et 8h)
              </p>
            </div>

            {/* Card 2: Régularité & Séries (Streaks) */}
            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-5 sm:p-6 shadow-2xs space-y-2 hover:border-[#351E28]/30 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#7A6E75]">
                  Régularité Spirituelle
                </span>
                <span className="grid size-9 place-items-center rounded-2xl bg-[#FAF9F5] text-[#FF5C34] border border-[#E8E4DD]">
                  <Flame className="size-4.5" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-[#351E28]">
                {activeCountry ? activeCountry.completionRate : '68.2%'}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#47533B] font-bold">
                <CheckCircle2 className="size-3.5 text-[#AEB8A0]" />
                <span>Moyenne : 8 jours d&apos;affilée</span>
              </div>
              <p className="text-[11px] text-[#7A6E75]">
                Fidélité au rendez-vous quotidien avec la Parole
              </p>
            </div>

            {/* Card 3: Partages WhatsApp */}
            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-5 sm:p-6 shadow-2xs space-y-2 hover:border-[#351E28]/30 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#7A6E75]">
                  Diffusion WhatsApp
                </span>
                <span className="grid size-9 place-items-center rounded-2xl bg-[#E9F056]/30 text-[#351E28] border border-[#E9F056]">
                  <Share2 className="size-4.5" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-[#351E28]">
                {activeCountry ? activeCountry.shareWhatsApp.toLocaleString('fr-FR') : '23 490'}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#FF5C34] font-bold">
                <TrendingUp className="size-3.5" />
                <span>+32% de partages viraux</span>
              </div>
              <p className="text-[11px] text-[#7A6E75]">
                Versets et pensées transmis à des groupes de jeunes
              </p>
            </div>

            {/* Card 4: Passerelle Livre Papier / Application */}
            <div className="rounded-3xl border border-[#E8E4DD] bg-white p-5 sm:p-6 shadow-2xs space-y-2 hover:border-[#351E28]/30 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#7A6E75]">
                  Livre Papier → App
                </span>
                <span className="grid size-9 place-items-center rounded-2xl bg-[#D7EFFF] text-[#1B4965] border border-[#BCE1F8]">
                  <BookOpen className="size-4.5" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-[#351E28]">
                34.6%
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#1B4965] font-bold">
                <Sparkles className="size-3.5 text-[#FF5C34]" />
                <span>24 200 sur ~70 000 acheteurs</span>
              </div>
              <p className="text-[11px] text-[#7A6E75]">
                Taux de conversion vers le compagnon digital
              </p>
            </div>
          </div>

          {/* SECTION 2: CHARTS ROW (Fréquentation & 4 Étapes Pédagogiques) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Chart 1: Fréquentation quotidienne (30 jours) */}
            <div className="lg:col-span-7 rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-7 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h2 className="text-base font-black text-[#351E28]">
                    Fréquentation quotidienne des méditations (Août 2026)
                  </h2>
                  <span className="text-xs font-bold text-[#351E28] bg-[#E9F056] px-3 py-1 rounded-full border border-[#351E28]/15">
                    Pic matinal (6h00 - 8h00)
                  </span>
                </div>
                <p className="text-xs text-[#7A6E75] mb-6">
                  Nombre de jeunes connectés chaque matin pour vivre leur culte personnel.
                </p>

                {/* Visual Bars chart */}
                <div className="h-44 flex items-end justify-between gap-1 pt-4 pb-2 border-b border-[#E8E4DD]">
                  {[
                    { day: '1', h: 65 },
                    { day: '2', h: 70 },
                    { day: '3', h: 68 },
                    { day: '4', h: 74 },
                    { day: '5', h: 80 },
                    { day: '6', h: 85 },
                    { day: '7', h: 92 },
                    { day: '8', h: 78 },
                    { day: '9', h: 82 },
                    { day: '10', h: 86 },
                    { day: '11', h: 89 },
                    { day: '12', h: 91 },
                    { day: '13', h: 94 },
                    { day: '14', h: 98 },
                    { day: '15', h: 88 },
                    { day: '16', h: 90 },
                    { day: '17', h: 95 },
                    { day: '18', h: 92 },
                    { day: '19', h: 96 },
                    { day: '20', h: 100 },
                    { day: '21', h: 93 },
                    { day: '22', h: 95 },
                    { day: '23', h: 97 },
                    { day: '24', h: 99 },
                    { day: '25', h: 96 },
                    { day: '26', h: 98 },
                    { day: '27', h: 102 },
                    { day: '28', h: 105 },
                    { day: '29', h: 108 },
                    { day: '30', h: 114 },
                  ].map((bar, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                      <div
                        className="w-full bg-[#351E28] group-hover:bg-[#FF5C34] rounded-t-md transition-all duration-200"
                        style={{ height: `${Math.min(100, bar.h)}%` }}
                        title={`Jour ${bar.day} : ${bar.h * 130} méditations`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2.5 text-[11px] text-[#7A6E75] font-bold">
                  <span>1er août</span>
                  <span>15 août</span>
                  <span className="text-[#FF5C34]">31 août (Aujourd&apos;hui : 14 850)</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#E8E4DD] flex items-center justify-between text-xs">
                <span className="text-[#7A6E75]">Moyenne quotidienne :</span>
                <span className="font-black text-[#351E28]">12 420 méditations / jour</span>
              </div>
            </div>

            {/* Chart 2: Taux de complétion des 4 Étapes Pédagogiques */}
            <div className="lg:col-span-5 rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-7 shadow-2xs flex flex-col justify-between">
              <div>
                <h2 className="text-base font-black text-[#351E28] mb-1">
                  Complétion du parcours des 4 Étapes
                </h2>
                <p className="text-xs text-[#7A6E75] mb-5">
                  Preuve de l&apos;engagement spirituel profond (pas seulement un survol rapide).
                </p>

                <div className="space-y-4">
                  {/* Step 1: Pause */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#351E28]">1. Fais une pause (Silence &amp; Prière)</span>
                      <span className="text-[#351E28] font-black">94%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#FAF9F5] border border-[#E8E4DD] rounded-full overflow-hidden">
                      <div className="h-full bg-[#351E28] rounded-full" style={{ width: '94%' }} />
                    </div>
                  </div>

                  {/* Step 2: Lis la Bible */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#351E28]">2. Lis la Bible (Passage complet)</span>
                      <span className="text-[#47533B] font-black">89%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#FAF9F5] border border-[#E8E4DD] rounded-full overflow-hidden">
                      <div className="h-full bg-[#AEB8A0] rounded-full" style={{ width: '89%' }} />
                    </div>
                  </div>

                  {/* Step 3: Médite */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#351E28]">3. Médite (Journal personnel &amp; Réflexion)</span>
                      <span className="text-[#1B4965] font-black">76%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#FAF9F5] border border-[#E8E4DD] rounded-full overflow-hidden">
                      <div className="h-full bg-[#7DB9DE] rounded-full" style={{ width: '76%' }} />
                    </div>
                  </div>

                  {/* Step 4: Vis-le */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#351E28]">4. Vis-le (Défi pratique &amp; Intercession)</span>
                      <span className="text-[#FF5C34] font-black">71%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#FAF9F5] border border-[#E8E4DD] rounded-full overflow-hidden">
                      <div className="h-full bg-[#FF5C34] rounded-full" style={{ width: '71%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-[#FAF9F5] border border-[#E8E4DD] p-3.5 text-xs text-[#351E28]">
                <strong className="text-[#FF5C34]">Constat clé :</strong> Plus de 7 jeunes sur 10 écrivent dans leur journal et relèvent le défi pratique jusqu&apos;à la fin !
              </div>
            </div>
          </div>

          {/* SECTION 3: LES 14 PAYS DE LA LIGUE AFRIQUE FRANCOPHONE */}
          <div className="rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E4DD] pb-4">
              <div>
                <h2 className="text-base sm:text-lg font-black text-[#351E28]">
                  Présence dans les 14 pays de la Ligue Afrique francophone
                </h2>
                <p className="text-xs text-[#7A6E75]">
                  Données consolidées d&apos;utilisation, de régularité et d&apos;impact par territoire national.
                </p>
              </div>
              <span className="text-xs font-bold text-[#351E28] bg-[#E9F056] px-3.5 py-1 rounded-full border border-[#351E28]/15">
                Couverture 100% opérationnelle
              </span>
            </div>

            {/* Table of Countries */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E8E4DD] text-[#7A6E75] font-black uppercase tracking-wider text-[10.5px]">
                    <th className="pb-3 pr-4">Pays</th>
                    <th className="pb-3 px-4">Jeunes Actifs</th>
                    <th className="pb-3 px-4">Partages WhatsApp</th>
                    <th className="pb-3 px-4">Taux de Régularité</th>
                    <th className="pb-3 px-4">Croissance</th>
                    <th className="pb-3 pl-4 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4DD]/60 font-sans">
                  {COUNTRIES_DATA.map((c) => (
                    <tr
                      key={c.code}
                      onClick={() => {
                        setSelectedCountryCode(c.code)
                        showToast(`Filtre activé : ${c.name} ${c.flag}`)
                      }}
                      className={cn(
                        'cursor-pointer transition-colors hover:bg-[#FAF9F5]',
                        selectedCountryCode === c.code && 'bg-[#FAF9F5] font-bold',
                      )}
                    >
                      <td className="py-3.5 pr-4 font-black text-[#351E28] flex items-center gap-2.5">
                        <span className="text-lg">{c.flag}</span>
                        <span>{c.name}</span>
                      </td>
                      <td className="py-3.5 px-4 font-black text-[#351E28]">
                        {c.activeUsers.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-3.5 px-4 text-[#7A6E75]">
                        {c.shareWhatsApp.toLocaleString('fr-FR')} partages
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#FF5C34]">
                        {c.completionRate}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#47533B]">
                        {c.trend}
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F5] border border-[#E8E4DD] px-2.5 py-0.5 text-[10.5px] font-bold text-[#351E28]">
                          <span className="size-1.5 rounded-full bg-[#E9F056]" />
                          Actif
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 4: TOP MÉDITATIONS & TÉMOIGNAGES */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Top Meditations */}
            <div className="lg:col-span-7 rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
              <div>
                <h2 className="text-base font-black text-[#351E28] mb-1">
                  Méditations les plus lues et partagées
                </h2>
                <p className="text-xs text-[#7A6E75]">
                  Les thèmes qui résonnent le plus fortement auprès des jeunes ce mois-ci.
                </p>
              </div>

              <div className="space-y-2.5">
                {TOP_MEDITATIONS.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] p-3.5 hover:border-[#351E28] transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="grid size-6 place-items-center rounded-xl bg-[#351E28] text-white text-[11px] font-black">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-black text-[#351E28]">{m.title}</span>
                        <span className="text-[11px] text-[#7A6E75]">({m.date})</span>
                      </div>
                      <p className="text-[11px] text-[#FF5C34] font-bold mt-0.5 ml-8">
                        {m.passage}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <div>
                        <span className="text-[#7A6E75] text-[11px]">Lectures : </span>
                        <span className="font-black text-[#351E28]">{m.readers}</span>
                      </div>
                      <div>
                        <span className="text-[#7A6E75] text-[11px]">WhatsApp : </span>
                        <span className="font-black text-[#FF5C34]">{m.shares}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spiritual Impact Quotes */}
            <div className="lg:col-span-5 rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-7 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="size-4 text-[#FF5C34]" />
                  <h2 className="text-base font-black text-[#351E28]">
                    Échos &amp; Retours Spirituels
                  </h2>
                </div>
                <p className="text-xs text-[#7A6E75] mb-4">
                  Extraits anonymisés issus du journal personnel des jeunes lecteurs.
                </p>

                <div className="space-y-3">
                  <div className="rounded-2xl bg-[#FAF9F5] border border-[#E8E4DD] p-4 text-xs text-[#351E28] leading-relaxed shadow-2xs">
                    « L&apos;étape Fais une pause m&apos;aide à calmer mes pensées avant d&apos;aller en cours à Cotonou. Je ne lis plus la Bible à la va-vite. »
                    <p className="font-bold text-[#FF5C34] text-[11px] mt-2">
                      — Jeune lectrice (19 ans, Bénin 🇧🇯)
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF9F5] border border-[#E8E4DD] p-4 text-xs text-[#351E28] leading-relaxed shadow-2xs">
                    « J&apos;ai partagé le défi du jour sur WhatsApp avec mon groupe de jeunes à Abidjan. On s&apos;est encouragés à pardonner. »
                    <p className="font-bold text-[#FF5C34] text-[11px] mt-2">
                      — Marc (22 ans, Côte d’Ivoire 🇨🇮)
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E8E4DD] text-center">
                <span className="text-[11px] font-bold text-[#7A6E75]">
                  « La communauté vivante est la vraie mission. »
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#E8E4DD] bg-white px-5 py-3.5 text-xs font-bold text-[#351E28] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#FF5C34]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL EXPORT RAPPORT */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#E8E4DD] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#FAF9F5] text-[#351E28] border border-[#E8E4DD]">
                  <FileText className="size-4.5 text-[#FF5C34]" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#351E28]">Rapport d&apos;Impact Officiel 2026</h3>
                  <p className="text-[11px] text-[#7A6E75]">Pour la Direction LLB &amp; Ligue Afrique francophone</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#7A6E75] hover:bg-[#FAF9F5]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs mb-6">
              <div className="rounded-2xl bg-[#FAF9F5] border border-[#E8E4DD] p-4 space-y-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-[#7A6E75]">Période :</span>
                  <span className="font-bold text-[#351E28]">Année 2026 (Consolidé 14 pays)</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-[#7A6E75]">Total Jeunes Actifs :</span>
                  <span className="font-black text-[#FF5C34]">24 200 méditants</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-[#7A6E75]">Taux de complétion 4 étapes :</span>
                  <span className="font-bold text-[#351E28]">78.2%</span>
                </div>
              </div>
              <p className="text-[11px] text-[#7A6E75] leading-relaxed">
                Ce rapport contient l&apos;analyse complète des usages, la cartographie détaillée des 14 pays et les indicateurs de fidélisation pour les partenaires et la hiérarchie.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="rounded-2xl border border-[#E8E4DD] px-4 py-2 text-xs font-bold text-[#7A6E75] hover:bg-[#FAF9F5]"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleExportReport}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF5C34] px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#e04820] transition-colors"
              >
                <Download className="size-3.5" />
                <span>Télécharger le rapport (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
