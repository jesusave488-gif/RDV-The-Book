'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  Sparkles,
  Heart,
  Download,
  X,
  FileText,
  Clock,
  Compass,
  Check,
  Send,
  HelpCircle,
  Flame,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

export default function StatistiquesPage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [showExportModal, setShowExportModal] = useState(false)

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4FAF6] text-[#183132] lg:flex-row selection:bg-[#D0FF71] selection:text-[#004D43]">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                  Tableau de Pilotage &amp; Décisions RDV
                </h1>
                <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#004D43]">
                  3 Décisions Clés
                </span>
              </div>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Les 3 indicateurs indispensables pour agir : Sécurité éditoriale, Engagement des jeunes, et Soutien aux pays.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowExportModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] px-4 py-2 text-xs font-bold text-[#004D43] hover:bg-[#EBFFF5]/80 shadow-2xs transition-all"
              >
                <Download className="size-3.5" />
                <span>Exporter le bilan officiel</span>
              </button>
            </div>
          </div>
        </header>

        {/* MAIN BODY: THE 3 DECISION BLOCKS */}
        <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-8">
          {/* ========================================================================= */}
          {/* DÉCISION 1 : URGENCE ÉDITORIALE (Est-ce qu'on risque d'être à sec ?)     */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#d2ebe0] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-xl bg-[#004D43] text-[#D0FF71] text-xs font-black">
                    1
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Sécurité Éditoriale : Avons-nous de l&apos;avance sur les 365 jours ?
                  </h2>
                </div>
                <p className="text-xs text-[#4e6b66]">
                  <strong>Objectif :</strong> S&apos;assurer que l&apos;application a toujours au moins 15 jours de méditations prêtes à l&apos;avance.
                </p>
              </div>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 rounded-2xl bg-[#EBFFF5] border border-[#27EAA6]/40 px-3.5 py-1.5 text-xs font-black text-[#004D43]">
                <CheckCircle2 className="size-4 text-[#004D43]" />
                <span>SITUATION SÉCURISÉE : 24 JOURS D&apos;AVANCE</span>
              </div>
            </div>

            {/* Visual 3 Months Timeline */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Août 2026 */}
              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/40 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#004D43] uppercase tracking-wider">
                    Août (Mois en cours)
                  </span>
                  <span className="rounded-full bg-[#004D43] px-2 py-0.5 text-[10px] font-black text-[#D0FF71]">
                    31 / 31 (100%)
                  </span>
                </div>
                <div className="h-2.5 w-full bg-white rounded-full overflow-hidden border border-[#d2ebe0]">
                  <div className="h-full bg-[#004D43] rounded-full" style={{ width: '100%' }} />
                </div>
                <p className="text-[11px] text-[#004D43] font-bold">
                  ✓ Entièrement publié et distribué sur mobile
                </p>
              </div>

              {/* Septembre 2026 */}
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#183132] uppercase tracking-wider">
                    Septembre (Mois prochain)
                  </span>
                  <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2 py-0.5 text-[10px] font-bold text-[#004D43]">
                    24 / 30 (80%)
                  </span>
                </div>
                <div className="h-2.5 w-full bg-white rounded-full overflow-hidden border border-[#d2ebe0]">
                  <div className="h-full bg-[#27EAA6] rounded-full" style={{ width: '80%' }} />
                </div>
                <p className="text-[11px] text-[#4e6b66]">
                  Reste 6 jours à relire avant le 15 septembre
                </p>
              </div>

              {/* Octobre 2026 */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-900 uppercase tracking-wider">
                    Octobre (À anticiper)
                  </span>
                  <span className="rounded-full bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                    8 / 31 (26%)
                  </span>
                </div>
                <div className="h-2.5 w-full bg-white rounded-full overflow-hidden border border-amber-200">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '26%' }} />
                </div>
                <p className="text-[11px] text-amber-900 font-medium">
                  ⚠️ Action requise : 23 méditations à rédiger
                </p>
              </div>
            </div>

            {/* Decision Action Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] p-4 text-xs">
              <div className="flex items-center gap-2.5">
                <Calendar className="size-4.5 text-[#004D43] shrink-0" />
                <span className="text-[#183132] leading-relaxed">
                  <strong>Votre décision aujourd&apos;hui :</strong> Vous n&apos;avez aucune urgence pour août ou début septembre. Vous pouvez planifier sereinement l&apos;atelier de rédaction pour le mois d&apos;octobre.
                </span>
              </div>
              <Link
                href="/editeur"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] hover:bg-[#183132] transition-colors shrink-0"
              >
                <span>Ouvrir l&apos;Éditeur de Méditation</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* DÉCISION 2 : ENGAGEMENT (Où les jeunes décrochent-ils dans le culte ?)   */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#d2ebe0] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-xl bg-[#004D43] text-[#D0FF71] text-xs font-black">
                    2
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Qualité Pédagogique : Les jeunes vont-ils jusqu&apos;au bout des 4 étapes ?
                  </h2>
                </div>
                <p className="text-xs text-[#4e6b66]">
                  <strong>Objectif :</strong> Savoir si les méditations sont trop longues, trop dures, ou si elles transforment réellement le quotidien.
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs font-black text-[#004D43] bg-[#EBFFF5] px-3 py-1 rounded-full border border-[#27EAA6]/30">
                  72.1% mènent le culte complet à terme
                </span>
              </div>
            </div>

            {/* Retention Bar Breakdown */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 font-sans text-xs">
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5 space-y-1">
                <div className="flex items-center justify-between font-black">
                  <span className="text-[#8F93FF]">1. Pause</span>
                  <span className="text-[#183132]">96%</span>
                </div>
                <p className="text-[11px] text-[#4e6b66]">Silence et ouverture</p>
                <div className="h-1.5 w-full bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-[#8F93FF]" style={{ width: '96%' }} />
                </div>
              </div>

              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5 space-y-1">
                <div className="flex items-center justify-between font-black">
                  <span className="text-[#004D43]">2. Lis la Bible</span>
                  <span className="text-[#183132]">91%</span>
                </div>
                <p className="text-[11px] text-[#4e6b66]">Lecture du texte</p>
                <div className="h-1.5 w-full bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-[#004D43]" style={{ width: '91%' }} />
                </div>
              </div>

              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5 space-y-1">
                <div className="flex items-center justify-between font-black">
                  <span className="text-[#27EAA6]">3. Médite</span>
                  <span className="text-[#183132]">78%</span>
                </div>
                <p className="text-[11px] text-[#4e6b66]">Réflexion &amp; notes</p>
                <div className="h-1.5 w-full bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-[#27EAA6]" style={{ width: '78%' }} />
                </div>
              </div>

              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] p-3.5 space-y-1">
                <div className="flex items-center justify-between font-black">
                  <span className="text-[#004D43]">4. Vis-le</span>
                  <span className="text-[#004D43]">72%</span>
                </div>
                <p className="text-[11px] text-[#4e6b66]">Défi &amp; prière finale</p>
                <div className="h-1.5 w-full bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-[#004D43]" style={{ width: '72%' }} />
                </div>
              </div>
            </div>

            {/* Concrete Actionable Pedagogical Insight */}
            <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#004D43] font-black">
                <Sparkles className="size-4" />
                <span>Ce que cela nous enseigne pour les prochaines méditations :</span>
              </div>
              <p className="text-[#183132] leading-relaxed">
                Les jeunes lisent la Bible avec fidélité (91%), mais <strong>1 jeune sur 4 s&apos;arrête à l&apos;étape de réflexion</strong>.
                <br />
                👉 <strong>Recommandation pour les auteurs :</strong> Éviter les questions théologiques abstraites ou trop longues. Privilégier des défis pratiques immédiats (ex: <em>« Envoie un message de pardon à un ami aujourd&apos;hui »</em> plutôt qu&apos;une dissertation).
              </p>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* DÉCISION 3 : SOUTIEN PASTORAL DES 14 PAYS (Où intervenir cette semaine ?) */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#d2ebe0] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-xl bg-[#004D43] text-[#D0FF71] text-xs font-black">
                    3
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Terrain Panafricain : Quel pays a besoin de soutien pastoral ?
                  </h2>
                </div>
                <p className="text-xs text-[#4e6b66]">
                  <strong>Objectif :</strong> Identifier immédiatement les territoires où la flamme faiblit pour encourager l&apos;équipe locale de la Ligue.
                </p>
              </div>

              <span className="text-xs font-bold text-[#4e6b66]">
                Actualisé aujourd&apos;hui
              </span>
            </div>

            {/* 3 Categories: Autonomes, Stables, À soutenir */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Category 1: 🟢 8 Pays en forte croissance */}
              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/40 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#d2ebe0] pb-2">
                  <span className="text-xs font-black text-[#004D43] flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#27EAA6]" />
                    8 Pôles Très Actifs
                  </span>
                  <span className="text-[11px] font-bold text-[#004D43]">&gt; 74% de régularité</span>
                </div>
                <p className="text-[11px] text-[#4e6b66]">
                  Aucune intervention requise. Les animateurs locaux mènent la mission avec dynamisme.
                </p>
                <div className="space-y-1.5 text-xs font-bold">
                  <div className="flex justify-between">
                    <span>🇹🇬 Togo (Lomé, Kara)</span>
                    <span className="text-[#004D43]">79% fidélité</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🇧🇯 Bénin (Cotonou, Parakou)</span>
                    <span className="text-[#004D43]">78% fidélité</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🇨🇲 Cameroun (Yaoundé, Douala)</span>
                    <span className="text-[#004D43]">76% fidélité</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🇨🇮 Côte d’Ivoire (Abidjan)</span>
                    <span className="text-[#004D43]">74% fidélité</span>
                  </div>
                  <div className="flex justify-between text-[#4e6b66] text-[11px] pt-1">
                    <span>+ RDC 🇨🇩, Gabon 🇬🇦, Burkina 🇧🇫, Sénégal 🇸🇳</span>
                  </div>
                </div>
              </div>

              {/* Category 2: 🟡 4 Pays Stables */}
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#d2ebe0] pb-2">
                  <span className="text-xs font-black text-[#183132] flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-amber-400" />
                    4 Pays Stables
                  </span>
                  <span className="text-[11px] font-bold text-[#4e6b66]">68% - 70%</span>
                </div>
                <p className="text-[11px] text-[#4e6b66]">
                  Activité régulière, bon usage de la version audio dans les transports.
                </p>
                <div className="space-y-1.5 text-xs font-medium">
                  <div className="flex justify-between">
                    <span>🇲🇬 Madagascar (Antananarivo)</span>
                    <span className="font-bold text-[#183132]">70%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🇨🇬 Congo (Brazzaville)</span>
                    <span className="font-bold text-[#183132]">69%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🇬🇳 Guinée (Conakry)</span>
                    <span className="font-bold text-[#183132]">65%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>🇲🇱 Mali (Bamako)</span>
                    <span className="font-bold text-[#183132]">64%</span>
                  </div>
                </div>
              </div>

              {/* Category 3: 🔴 2 Pays prioritaires à soutenir */}
              <div className="rounded-2xl border border-amber-300 bg-amber-50/60 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-amber-200 pb-2">
                  <span className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                    <AlertTriangle className="size-3.5 text-amber-600" />
                    2 Pays à Soutenir
                  </span>
                  <span className="text-[11px] font-bold text-amber-800">&lt; 65% (Baisse)</span>
                </div>
                <p className="text-[11px] text-amber-900 leading-relaxed">
                  <strong>Constat :</strong> Des difficultés de connexion signalées. Les jeunes ont besoin de relances dans les groupes de jeunesse.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold">
                    <span>🇹🇩 Tchad (N’Djaména)</span>
                    <button
                      type="button"
                      onClick={() => showToast('Message d’encouragement envoyé au référent LLB Tchad !')}
                      className="rounded-lg bg-amber-200 px-2 py-1 text-[10.5px] font-black text-amber-900 hover:bg-amber-300"
                    >
                      Encourager l&apos;équipe
                    </button>
                  </div>
                  <div className="flex items-center justify-between font-bold">
                    <span>🇳🇪 Niger (Niamey)</span>
                    <button
                      type="button"
                      onClick={() => showToast('Message d’encouragement envoyé au référent LLB Niger !')}
                      className="rounded-lg bg-amber-200 px-2 py-1 text-[10.5px] font-black text-amber-900 hover:bg-amber-300"
                    >
                      Encourager l&apos;équipe
                    </button>
                  </div>
                </div>
              </div>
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
          <div className="w-full max-w-md rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2">
                <FileText className="size-4.5 text-[#004D43]" />
                <h3 className="text-base font-bold text-[#183132]">Bilan Synthétique Officiel</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-[#4e6b66] mb-5">
              <p>
                Ce document PDF de 2 pages résume les 3 décisions stratégiques pour le Comité Directeur de la Ligue :
              </p>
              <ul className="list-disc list-inside space-y-1 font-medium text-[#183132]">
                <li>Avance éditoriale (24 jours d&apos;avance)</li>
                <li>Rétention des 4 étapes (72.1% de complétion)</li>
                <li>Cartographie d&apos;activité des 14 pays</li>
              </ul>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="rounded-xl border border-[#d2ebe0] px-4 py-2 text-xs font-bold text-[#4e6b66]"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExportModal(false)
                  showToast('📊 Bilan officiel 2026 téléchargé avec succès.')
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71]"
              >
                <Download className="size-3.5" />
                <span>Télécharger le PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
