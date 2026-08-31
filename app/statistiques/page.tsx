'use client'

import { useState } from 'react'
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
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

type TimePeriod = 'today' | '7days' | '30days' | 'year'

const COUNTRIES_DATA = [
  { code: 'BJ', name: 'Bénin', flag: '🇧🇯', activeUsers: 4210, shareWhatsApp: 3840, completionRate: '78%' },
  { code: 'CI', name: 'Côte d’Ivoire', flag: '🇨🇮', activeUsers: 3890, shareWhatsApp: 3210, completionRate: '74%' },
  { code: 'CD', name: 'Rép. Dém. du Congo', flag: '🇨🇩', activeUsers: 3420, shareWhatsApp: 2950, completionRate: '72%' },
  { code: 'CM', name: 'Cameroun', flag: '🇨🇲', activeUsers: 2750, shareWhatsApp: 2190, completionRate: '76%' },
  { code: 'TG', name: 'Togo', flag: '🇹🇬', activeUsers: 1980, shareWhatsApp: 1820, completionRate: '79%' },
  { code: 'BF', name: 'Burkina Faso', flag: '🇧🇫', activeUsers: 1640, shareWhatsApp: 1410, completionRate: '71%' },
  { code: 'SN', name: 'Sénégal', flag: '🇸🇳', activeUsers: 1410, shareWhatsApp: 1280, completionRate: '68%' },
  { code: 'GA', name: 'Gabon', flag: '🇬🇦', activeUsers: 1120, shareWhatsApp: 990, completionRate: '75%' },
  { code: 'MG', name: 'Madagascar', flag: '🇲🇬', activeUsers: 980, shareWhatsApp: 810, completionRate: '70%' },
  { code: 'CG', name: 'Congo', flag: '🇨🇬', activeUsers: 860, shareWhatsApp: 740, completionRate: '69%' },
  { code: 'GN', name: 'Guinée', flag: '🇬🇳', activeUsers: 720, shareWhatsApp: 610, completionRate: '65%' },
  { code: 'ML', name: 'Mali', flag: '🇲🇱', activeUsers: 590, shareWhatsApp: 490, completionRate: '64%' },
  { code: 'TD', name: 'Tchad', flag: '🇹🇩', activeUsers: 480, shareWhatsApp: 390, completionRate: '67%' },
  { code: 'NE', name: 'Niger', flag: '🇳🇪', activeUsers: 360, shareWhatsApp: 310, completionRate: '63%' },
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

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row text-foreground">
      {/* Sidebar with Statistiques highlighted */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Header */}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  Statistiques & Impact
                </h1>
                <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                  14 pays actifs
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-medium">
                Mesure de l&apos;impact spirituel et de la régularité des jeunes en Afrique francophone
              </p>
            </div>

            {/* Right Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Period Selector Tabs */}
              <div className="flex items-center rounded-xl border border-border bg-card p-1 shadow-2xs">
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
                      'rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
                      period === tab.key
                        ? 'bg-rdv-green text-white shadow-xs'
                        : 'text-muted-foreground hover:text-foreground',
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-rdv-green/40 bg-rdv-green-soft px-3.5 py-2 text-xs font-bold text-rdv-green hover:bg-rdv-green-soft/80 shadow-2xs"
              >
                <Download className="size-3.5" />
                <span>Exporter le rapport</span>
              </button>
            </div>
          </div>
        </header>

        {/* MAIN BODY */}
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-8">
          {/* TOP 4 KEY IMPACT CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Jeunes actifs quotidiens */}
            <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Jeunes Actifs / Jour
                </span>
                <span className="grid size-8 place-items-center rounded-xl bg-rdv-green-soft text-rdv-green">
                  <Users className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-black text-foreground sm:text-3xl">
                14 850
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-rdv-green font-semibold">
                <TrendingUp className="size-3.5" />
                <span>+18.4% ce mois-ci</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Méditent chaque matin sur mobile
              </p>
            </div>

            {/* Card 2: Régularité & Séries (Streaks) */}
            <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Régularité (Séries)
                </span>
                <span className="grid size-8 place-items-center rounded-xl bg-rdv-orange-soft text-rdv-orange">
                  <Flame className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-black text-foreground sm:text-3xl">
                68.2%
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-rdv-green font-semibold">
                <CheckCircle2 className="size-3.5" />
                <span>Moyenne : 8 jours d&apos;affilée</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Tiennent fidèlement leur rendez-vous
              </p>
            </div>

            {/* Card 3: Partages WhatsApp */}
            <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Partages WhatsApp
                </span>
                <span className="grid size-8 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Share2 className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-black text-foreground sm:text-3xl">
                23 490
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-rdv-green font-semibold">
                <TrendingUp className="size-3.5" />
                <span>+32% de diffusion</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Versets et pensées partagés à des amis
              </p>
            </div>

            {/* Card 4: Rapprochement Livre / Application */}
            <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Livre Papier → App
                </span>
                <span className="grid size-8 place-items-center rounded-xl bg-blue-50 text-[#2F74C0]">
                  <BookOpen className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-black text-foreground sm:text-3xl">
                34.6%
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-[#2F74C0] font-semibold">
                <Sparkles className="size-3.5" />
                <span>24 200 sur ~70 000 acheteurs</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Taux de conversion vers le compagnon
              </p>
            </div>
          </div>

          {/* SECTION 2: CHARTS ROW (Fréquentation & 4 Étapes Pédagogiques) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Chart 1: Fréquentation quotidienne (30 jours) */}
            <div className="lg:col-span-7 rounded-3xl border border-border/80 bg-card p-6 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-sm font-bold text-foreground">
                    Fréquentation quotidienne des méditations (30 jours)
                  </h2>
                  <span className="text-xs font-semibold text-rdv-green bg-rdv-green-soft px-2 py-0.5 rounded-full">
                    Pic le matin (6h - 8h)
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-6">
                  Nombre de jeunes connectés chaque jour pour vivre leur culte personnel.
                </p>

                {/* Visual Bars chart */}
                <div className="h-44 flex items-end justify-between gap-1.5 pt-4 pb-2 border-b border-border/60">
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
                        className="w-full bg-rdv-green/80 group-hover:bg-rdv-green rounded-t-md transition-all duration-200"
                        style={{ height: `${Math.min(100, bar.h)}%` }}
                        title={`Jour ${bar.day} : ${bar.h * 130} méditations`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2 text-[10px] text-muted-foreground font-semibold">
                  <span>1er août</span>
                  <span>15 août</span>
                  <span>31 août (Aujourd&apos;hui : 14 850)</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Moyenne quotidienne :</span>
                <span className="font-bold text-foreground">12 420 méditations / jour</span>
              </div>
            </div>

            {/* Chart 2: Taux de complétion des 4 Étapes */}
            <div className="lg:col-span-5 rounded-3xl border border-border/80 bg-card p-6 shadow-2xs flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold text-foreground mb-1">
                  Complétion du parcours des 4 Étapes
                </h2>
                <p className="text-xs text-muted-foreground mb-5">
                  Preuve de l&apos;engagement spirituel profond (pas seulement du survol).
                </p>

                <div className="space-y-4">
                  {/* Step 1 */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#D1477A]">1. Fais une pause (Silence & Prière)</span>
                      <span>94%</span>
                    </div>
                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-[#D1477A] rounded-full" style={{ width: '94%' }} />
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#3F8A2E]">2. Lis la Bible (Passage complet)</span>
                      <span>89%</span>
                    </div>
                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-[#3F8A2E] rounded-full" style={{ width: '89%' }} />
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#2F74C0]">3. Médite (Journal & Réflexion)</span>
                      <span>76%</span>
                    </div>
                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-[#2F74C0] rounded-full" style={{ width: '76%' }} />
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#E8631A]">4. Vis-le (Défi du jour & Prière)</span>
                      <span>71%</span>
                    </div>
                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-[#E8631A] rounded-full" style={{ width: '71%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-rdv-green-soft/70 border border-rdv-green/30 p-3 text-[11.5px] text-rdv-green">
                <strong>Constat clé :</strong> Plus de 7 jeunes sur 10 écrivent dans leur journal et relèvent le défi pratique jusqu&apos;à la fin !
              </div>
            </div>
          </div>

          {/* SECTION 3: LES 14 PAYS DE LA LIGUE AFRIQUE FRANCOPHONE */}
          <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-base font-bold text-foreground">
                  Présence dans les 14 pays de la Ligue Afrique francophone
                </h2>
                <p className="text-xs text-muted-foreground">
                  Données consolidées d&apos;utilisation et d&apos;impact par territoire national.
                </p>
              </div>
              <span className="text-xs font-bold text-rdv-green bg-rdv-green-soft px-3 py-1 rounded-full">
                Couverture 100% opérationnelle
              </span>
            </div>

            {/* Table of Countries */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/80 text-muted-foreground font-bold uppercase tracking-wider text-[10px]">
                    <th className="pb-3 pr-4">Pays</th>
                    <th className="pb-3 px-4">Jeunes Actifs</th>
                    <th className="pb-3 px-4">Partages WhatsApp</th>
                    <th className="pb-3 px-4">Taux de Régularité</th>
                    <th className="pb-3 pl-4 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {COUNTRIES_DATA.map((c, i) => (
                    <tr key={c.code} className="hover:bg-muted/40 transition-colors">
                      <td className="py-3 pr-4 font-bold text-foreground flex items-center gap-2.5">
                        <span className="text-base">{c.flag}</span>
                        <span>{c.name}</span>
                      </td>
                      <td className="py-3 px-4 font-extrabold text-foreground">
                        {c.activeUsers.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {c.shareWhatsApp.toLocaleString('fr-FR')} partages
                      </td>
                      <td className="py-3 px-4 font-semibold text-rdv-green">
                        {c.completionRate}
                      </td>
                      <td className="py-3 pl-4 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                          <span className="size-1.5 rounded-full bg-rdv-green" />
                          En croissance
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
            <div className="lg:col-span-7 rounded-3xl border border-border/80 bg-card p-6 shadow-2xs">
              <h2 className="text-base font-bold text-foreground mb-1">
                Méditations les plus lues et partagées
              </h2>
              <p className="text-xs text-muted-foreground mb-4">
                Les thèmes qui résonnent le plus fortement auprès des jeunes ce mois-ci.
              </p>

              <div className="space-y-3">
                {TOP_MEDITATIONS.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-background/70 p-3.5 hover:border-rdv-green/40 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="grid size-5.5 place-items-center rounded-md bg-rdv-green text-white text-[10px] font-black">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold text-foreground">{m.title}</span>
                        <span className="text-[10px] text-muted-foreground">({m.date})</span>
                      </div>
                      <p className="text-[11px] text-rdv-green font-medium mt-0.5 ml-7.5">
                        {m.passage}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <div>
                        <span className="text-muted-foreground text-[10.5px]">Lectures : </span>
                        <span className="font-extrabold text-foreground">{m.readers}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-[10.5px]">WhatsApp : </span>
                        <span className="font-extrabold text-rdv-orange">{m.shares}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spiritual Impact Quotes (Section 10.2 of Vision Document) */}
            <div className="lg:col-span-5 rounded-3xl border border-border/80 bg-card p-6 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="size-4 text-rdv-orange" />
                  <h2 className="text-base font-bold text-foreground">
                    Témoignages & Impact Réel
                  </h2>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  Extrait anonymisé des réflexions des jeunes lecteurs dans leur journal.
                </p>

                <div className="space-y-3">
                  <div className="rounded-2xl bg-background border border-border/80 p-3.5 text-xs italic text-foreground leading-relaxed shadow-2xs">
                    « L&apos;étape Fais une pause m&apos;aide à calmer mes pensées avant d&apos;aller en cours à Cotonou. Je ne lis plus la Bible à la va-vite. »
                    <p className="not-italic font-bold text-rdv-green text-[10.5px] mt-1.5">
                      — Jeune lectrice (19 ans, Bénin 🇧🇯)
                    </p>
                  </div>

                  <div className="rounded-2xl bg-background border border-border/80 p-3.5 text-xs italic text-foreground leading-relaxed shadow-2xs">
                    « J&apos;ai partagé le défi du jour sur WhatsApp avec mon groupe de jeunes à Abidjan. On s&apos;est encouragés à pardonner. »
                    <p className="not-italic font-bold text-rdv-orange text-[10.5px] mt-1.5">
                      — Marc (22 ans, Côte d’Ivoire 🇨🇮)
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border/60 text-center">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  « La communauté vivante est la vraie mission. »
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-rdv-green/40 bg-card px-5 py-3.5 text-xs font-semibold text-foreground shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-rdv-green" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL EXPORT RAPPORT */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-rdv-green-soft text-rdv-green">
                  <FileText className="size-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-foreground">Rapport d&apos;Impact Officiel 2026</h3>
                  <p className="text-[11px] text-muted-foreground">Pour la Direction LLB Bénin & Ligue Afrique francophone</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs mb-6">
              <div className="rounded-2xl bg-muted/40 p-3.5 space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span className="text-muted-foreground">Période :</span>
                  <span className="font-bold text-foreground">Année 2026 (Consolidé 14 pays)</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-muted-foreground">Total Jeunes Actifs :</span>
                  <span className="font-bold text-rdv-green">24 200 méditants</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-muted-foreground">Taux de complétion 4 étapes :</span>
                  <span className="font-bold text-foreground">78.2%</span>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Ce rapport contient l&apos;analyse complète des usages, la cartographie détaillée des 14 pays et les indicateurs de fidélisation pour les partenaires et la hiérarchie.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleExportReport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-green px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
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
