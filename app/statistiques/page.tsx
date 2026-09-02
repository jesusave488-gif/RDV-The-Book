'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  BookOpen,
  PhoneCall,
  Download,
  Calendar,
  Sparkles,
  HelpCircle,
  X,
  FileText,
  Users,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

export default function StatistiquesPage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [contactModalTarget, setContactModalTarget] = useState<string | null>(null)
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

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                  Tableau de Pilotage &amp; Décisions
                </h1>
                <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#004D43]">
                  3 priorités d&apos;action
                </span>
              </div>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Chaque donnée ci-dessous sert à prendre une décision concrète pour la Ligue et les jeunes
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowExportModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3.5 py-2 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5] shadow-2xs transition-all"
              >
                <Download className="size-3.5 text-[#004D43]" />
                <span>Rapport Direction (PDF)</span>
              </button>
            </div>
          </div>
        </header>

        {/* MAIN BODY: 3 ACTIONABLE DECISION BLOCKS */}
        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-7">
          {/* ========================================================================= */}
          {/* BLOC 1 : URGENCE ÉDITORIALE (Suis-je en avance ou en retard ?)             */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d2ebe0] pb-3.5">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#004D43]">
                  DÉCISION 1 · GESTION DU CALENDRIER
                </span>
                <h2 className="text-lg font-black text-[#183132] mt-0.5">
                  Est-ce que l&apos;application risque d&apos;être vide bientôt ?
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-3 py-1 text-xs font-black text-[#004D43]">
                <CheckCircle2 className="size-3.5 text-[#004D43]" />
                24 jours d&apos;avance (Sérénité assurée)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-1">
              {/* Août */}
              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/40 p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#004D43]">Août 2026 (Mois en cours)</span>
                  <span className="font-black text-[#004D43]">31/31 prêts (100%)</span>
                </div>
                <p className="text-xs text-[#183132] font-semibold">
                  Toutes les méditations sont en ligne sans exception.
                </p>
                <p className="text-[11px] text-[#4e6b66]">
                  Action : Aucune intervention requise.
                </p>
              </div>

              {/* Septembre */}
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#183132]">Septembre 2026</span>
                  <span className="font-black text-[#004D43]">24/30 rédigés (80%)</span>
                </div>
                <p className="text-xs text-[#183132] font-semibold">
                  Il reste seulement 6 jours à finaliser pour le mois prochain.
                </p>
                <p className="text-[11px] text-[#4e6b66]">
                  Action : Relecture des 6 derniers jours programmée ce vendredi.
                </p>
              </div>

              {/* Octobre (Alerte Action) */}
              <div className="rounded-2xl border border-amber-300 bg-amber-50/50 p-4 space-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-900">Octobre 2026 (Chantier)</span>
                    <span className="font-black text-amber-900">8/31 écrits (26%)</span>
                  </div>
                  <p className="text-xs text-amber-950 font-semibold mt-1">
                    Attention : 23 méditations manquent pour Octobre.
                  </p>
                </div>
                <Link
                  href="/dashboard"
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#004D43] px-3 py-1.5 text-xs font-bold text-[#D0FF71] hover:bg-[#183132] transition-colors"
                >
                  <span>Planifier la rédaction d&apos;Octobre</span>
                  <ArrowRight className="size-3 text-[#D0FF71]" />
                </Link>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* BLOC 2 : QUALITÉ SPIRITUELLE (Où les jeunes décrochent-ils ?)              */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d2ebe0] pb-3.5">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#004D43]">
                  DÉCISION 2 · IMPACT PÉDAGOGIQUE
                </span>
                <h2 className="text-lg font-black text-[#183132] mt-0.5">
                  Les jeunes vont-ils jusqu&apos;au bout ou abandonnent-ils en cours de route ?
                </h2>
              </div>
              <span className="text-xs text-[#4e6b66] font-bold">
                Moyenne : 8 min 45s par méditation
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-center pt-1">
              {/* Entonnoir des étapes */}
              <div className="lg:col-span-7 space-y-3 font-sans">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>1. Pause (Silence &amp; Prière)</span>
                    <span className="text-[#004D43] font-black">96% (14 280 jeunes)</span>
                  </div>
                  <div className="h-2 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#8F93FF] rounded-full" style={{ width: '96%' }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>2. Lis la Bible (Texte biblique complet)</span>
                    <span className="text-[#004D43] font-black">91% (13 590 jeunes)</span>
                  </div>
                  <div className="h-2 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#004D43] rounded-full" style={{ width: '91%' }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>3. Médite (Journal intime dans le téléphone)</span>
                    <span className="text-[#004D43] font-black">78% (11 640 jeunes)</span>
                  </div>
                  <div className="h-2 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-[#27EAA6] rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>4. Vis-le (Défi pratique &amp; Prière finale)</span>
                    <span className="text-amber-800 font-black">72% (10 710 jeunes)</span>
                  </div>
                  <div className="h-2 w-full bg-[#F4FAF6] border border-[#d2ebe0] rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '72%' }} />
                  </div>
                </div>
              </div>

              {/* Ce que cette statistique nous fait faire */}
              <div className="lg:col-span-5 rounded-2xl bg-[#EBFFF5] border border-[#27EAA6]/40 p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-[#004D43]" />
                  <span className="text-xs font-black text-[#004D43] uppercase tracking-wider">
                    Action concrète pour les rédacteurs
                  </span>
                </div>
                <p className="text-xs text-[#183132] leading-relaxed font-medium">
                  <strong>Constat :</strong> 19% des jeunes décrochent entre l&apos;Étape 2 et l&apos;Étape 4.
                </p>
                <p className="text-xs text-[#204944] leading-relaxed">
                  👉 <strong>Consigne de rédaction :</strong> Rendre les défis pratiques plus simples, réalistes et faciles à vivre pour un adolescent au lycée ou à la maison (éviter les exercices trop théoriques).
                </p>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* BLOC 3 : SANTÉ DES 14 PAYS (Quel pays a besoin de soutien cette semaine ?) */}
          {/* ========================================================================= */}
          <section className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d2ebe0] pb-3.5">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#004D43]">
                  DÉCISION 3 · SOUTIEN PASTORAL DES 14 PAYS
                </span>
                <h2 className="text-lg font-black text-[#183132] mt-0.5">
                  Dans quel pays la flamme faiblit-elle et nécessite une aide de la Ligue ?
                </h2>
              </div>
              <span className="text-xs text-[#4e6b66] font-bold">
                14 équipes nationales réparties
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 pt-1">
              {/* Colonne A : Les pays qui rayonnent */}
              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/30 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#004D43] uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="size-3.5 text-[#004D43]" />
                    Pôles très dynamiques (Autonomes)
                  </span>
                  <span className="text-[10.5px] font-bold text-[#004D43]">Fidélité &gt; 75%</span>
                </div>

                <div className="space-y-2 text-xs">
                  {[
                    { flag: '🇹🇬', name: 'Togo', hub: 'Lomé & Kara', readers: '2 480', rate: '79% réguliers' },
                    { flag: '🇧🇯', name: 'Bénin', hub: 'Cotonou & Parakou', readers: '4 210', rate: '78% réguliers' },
                    { flag: '🇨🇮', name: 'Côte d’Ivoire', hub: 'Abidjan & Bouaké', readers: '3 890', rate: '74% réguliers' },
                    { flag: '🇨🇲', name: 'Cameroun', hub: 'Yaoundé & Douala', readers: '2 750', rate: '76% réguliers' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-xl bg-white p-2.5 border border-[#d2ebe0]"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{item.flag}</span>
                        <span className="font-bold text-[#183132]">{item.name}</span>
                        <span className="text-[11px] text-[#4e6b66]">({item.hub})</span>
                      </div>
                      <span className="font-black text-[#004D43]">{item.readers} jeunes</span>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-[#4e6b66]">
                  Action : Laisser ces comités nationaux tourner en toute autonomie.
                </p>
              </div>

              {/* Colonne B : Les pays nécessitant un coup de pouce */}
              <div className="rounded-2xl border border-amber-300 bg-amber-50/40 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="size-3.5 text-amber-700" />
                    2 Pays à contacter cette semaine
                  </span>
                  <span className="text-[10.5px] font-bold text-amber-900">Ralentissement</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {/* Tchad */}
                  <div className="rounded-xl bg-white p-3 border border-amber-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">🇹🇩</span>
                        <span className="font-bold text-[#183132]">Tchad (N’Djaména)</span>
                      </div>
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                        -8% ce mois
                      </span>
                    </div>
                    <p className="text-[11px] text-[#4e6b66]">
                      Diagnostic : Coupures réseau internet fréquentes signalées par les jeunes.
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-amber-100">
                      <span className="text-[10.5px] text-[#004D43] font-bold">
                        Solution : Promouvoir le mode hors-ligne du dimanche.
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setContactModalTarget('Pasteur Samuel (LLB Tchad)')
                          showToast('Coordonnées du référent Tchad affichées.')
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#004D43] px-2.5 py-1 text-[11px] font-bold text-[#D0FF71]"
                      >
                        <PhoneCall className="size-3" />
                        <span>Contacter référent</span>
                      </button>
                    </div>
                  </div>

                  {/* Niger */}
                  <div className="rounded-xl bg-white p-3 border border-amber-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">🇳🇪</span>
                        <span className="font-bold text-[#183132]">Niger (Niamey)</span>
                      </div>
                      <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                        Faible volume (360)
                      </span>
                    </div>
                    <p className="text-[11px] text-[#4e6b66]">
                      Diagnostic : Manque de relais dans les groupes de jeunes d&apos;églises locales.
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-amber-100">
                      <span className="text-[10.5px] text-[#004D43] font-bold">
                        Solution : Envoyer 50 guides papier promotionnels.
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setContactModalTarget('Équipe Jeunesse Niamey (LLB Niger)')
                          showToast('Coordonnées du référent Niger affichées.')
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#004D43] px-2.5 py-1 text-[11px] font-bold text-[#D0FF71]"
                      >
                        <PhoneCall className="size-3" />
                        <span>Contacter référent</span>
                      </button>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[#4e6b66]">
                  Action : Un appel téléphonique ou un message WhatsApp suffit à relancer l&apos;élan.
                </p>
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

      {/* MODAL CONTACT RÉFÉRENT */}
      {contactModalTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xl animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <PhoneCall className="size-4" />
                </span>
                <h3 className="text-sm font-bold text-[#183132]">{contactModalTarget}</h3>
              </div>
              <button
                type="button"
                onClick={() => setContactModalTarget(null)}
                className="grid size-7 place-items-center rounded-lg text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="text-xs space-y-2 text-[#4e6b66]">
              <p>
                <strong>Coordination nationale :</strong> Ligue pour la Lecture de la Bible
              </p>
              <p>
                <strong>Ligne WhatsApp directe :</strong> +235 99 12 34 56 / +227 90 23 45 67
              </p>
              <p className="rounded-xl bg-[#F4FAF6] p-3 border border-[#d2ebe0] text-[#183132] mt-2">
                💬 <em>Message suggéré :</em> « Bonjour cher frère, nous voyons que les jeunes ont du mal avec la connexion cette semaine. N&apos;hésitez pas à leur rappeler qu&apos;ils peuvent télécharger les méditations le dimanche au culte ! »
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setContactModalTarget(null)}
                className="rounded-xl border border-[#d2ebe0] px-4 py-1.5 text-xs font-bold text-[#4e6b66]"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => {
                  setContactModalTarget(null)
                  showToast('Lien WhatsApp ouvert avec le message pré-rempli !')
                }}
                className="rounded-xl bg-[#004D43] px-4 py-1.5 text-xs font-bold text-[#D0FF71]"
              >
                Ouvrir sur WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL RAPPORT DIRECTION */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xl animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <FileText className="size-4" />
                </span>
                <h3 className="text-base font-bold text-[#183132]">Rapport Synthétique de Décision</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="grid size-7 place-items-center rounded-lg text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-[#183132]">
              <p>Ce document d&apos;une seule page résume pour le comité directeur :</p>
              <ul className="list-disc pl-5 space-y-1 text-[#4e6b66]">
                <li>L&apos;état d&apos;avance de la rédaction (24 jours d&apos;avance)</li>
                <li>Le taux de complétion des 4 étapes (72% vont jusqu&apos;au défi)</li>
                <li>Le suivi des 14 pays dont les 2 pays sous vigilance (Tchad et Niger)</li>
              </ul>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="rounded-xl border border-[#d2ebe0] px-4 py-1.5 text-xs font-bold text-[#4e6b66]"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExportModal(false)
                  showToast('Rapport synthétique officiel généré en PDF.')
                }}
                className="rounded-xl bg-[#004D43] px-4 py-1.5 text-xs font-bold text-[#D0FF71]"
              >
                Télécharger le PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
