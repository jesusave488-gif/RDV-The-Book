'use client'

import { useRef } from 'react'
import {
  Printer,
  X,
  ShieldCheck,
  Download,
  FileText,
  Users,
  Flame,
  Share2,
  BookOpen,
  CheckCircle2,
  Globe2,
  TrendingUp,
} from 'lucide-react'

interface CountryData {
  code: string
  name: string
  flag: string
  activeUsers: number
  shareWhatsApp: number
  completionRate: string
  trend: string
}

interface PrintStatisticsReportModalProps {
  isOpen: boolean
  onClose: () => void
  countries: CountryData[]
  periodLabel?: string
}

export function PrintStatisticsReportModal({
  isOpen,
  onClose,
  countries,
  periodLabel = 'Année 2026 (Consolidé 14 Pays)',
}: PrintStatisticsReportModalProps) {
  const printableRef = useRef<HTMLDivElement>(null)

  if (!isOpen) return null

  function handlePrint() {
    window.print()
  }

  const totalActive = countries.reduce((acc, c) => acc + c.activeUsers, 0)
  const totalShares = countries.reduce((acc, c) => acc + c.shareWhatsApp, 0)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 my-8">
        {/* Controls bar (Hidden during print) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#CED3DD] pb-4 print:hidden">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#3C76F1] text-[#ECF1FE]">
              <FileText className="size-5 text-[#10CFC9]" />
            </span>
            <div>
              <h3 className="text-base font-black text-[#082253]">
                Rapport d&apos;Impact Officiel pour la Direction LLB
              </h3>
              <p className="text-xs text-[#6B7A98]">
                Document synthétique au format officiel A4 prêt pour impression ou export PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#3C76F1] px-5 py-2.5 text-xs font-bold text-[#ECF1FE] shadow-xs hover:bg-[#082253] transition-colors active:scale-95"
            >
              <Printer className="size-4 text-[#10CFC9]" />
              <span>Imprimer / Exporter en PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid size-9 place-items-center rounded-2xl text-[#6B7A98] hover:bg-[#ECF1FE] transition-colors"
              aria-label="Fermer"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE A4 DOCUMENT */}
        <div
          ref={printableRef}
          className="mx-auto bg-white border border-[#CED3DD] p-8 sm:p-12 rounded-2xl shadow-xs text-[#082253] font-sans print:border-none print:p-0 print:shadow-none print:m-0 space-y-6"
          style={{ maxWidth: '210mm', minHeight: '297mm' }}
        >
          {/* Header of the Official Report */}
          <div className="border-b-2 border-[#3C76F1] pb-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-[#3C76F1]">
                  Ligue pour la Lecture de la Bible — Afrique Francophone
                </p>
                <h1 className="text-xl sm:text-2xl font-black text-[#082253] mt-0.5">
                  NOTE D&apos;IMPACT ET DE PILOTAGE STRATÉGIQUE
                </h1>
                <p className="text-xs text-[#6B7A98] font-semibold mt-1">
                  Projet RDV The App · Suivi de l&apos;usage, de la fidélité spirituelle et de la communauté
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block rounded-xl bg-[#ECF1FE] px-3 py-1 text-xs font-black text-[#3C76F1] border border-[#CED3DD]">
                  CONFIDENTIEL LLB
                </span>
                <p className="text-[11px] text-[#6B7A98] mt-1 font-medium">Édition : 4 Septembre 2026</p>
              </div>
            </div>

            {/* Meta Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 mt-3 border-t border-[#CED3DD]/60 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#6B7A98]">Émetteur :</span>
                <p className="font-bold text-[#082253]">Coordination Éditoriale</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#6B7A98]">Destinataires :</span>
                <p className="font-bold text-[#082253]">Direction LLB Bénin &amp; AF</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#6B7A98]">Période :</span>
                <p className="font-bold text-[#082253]">{periodLabel}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#6B7A98]">Objectif Lancement :</span>
                <p className="font-bold text-[#3C76F1]">1er Janvier 2027</p>
              </div>
            </div>
          </div>

          {/* Section 1: Executive Key Metrics (4 Core KPI) */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-[#3C76F1] mb-3">
              1. Les 4 Indicateurs Clés de Succès
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl border border-[#CED3DD] bg-[#ECF1FE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#6B7A98]">
                  <Users className="size-3.5 text-[#3C76F1]" />
                  <span>Méditants / Jour</span>
                </div>
                <p className="text-xl font-black text-[#082253]">
                  {totalActive.toLocaleString('fr-FR')}
                </p>
                <p className="text-[10px] text-[#3C76F1] font-semibold">Pic 6h-8h au culte matinal</p>
              </div>

              <div className="rounded-2xl border border-[#CED3DD] bg-[#ECF1FE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#6B7A98]">
                  <Flame className="size-3.5 text-[#3C76F1]" />
                  <span>Régularité</span>
                </div>
                <p className="text-xl font-black text-[#082253]">68.2 %</p>
                <p className="text-[10px] text-[#3C76F1] font-semibold">Moyenne : 8 jours consécutifs</p>
              </div>

              <div className="rounded-2xl border border-[#CED3DD] bg-[#ECF1FE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#6B7A98]">
                  <Share2 className="size-3.5 text-[#3C76F1]" />
                  <span>Partages WhatsApp</span>
                </div>
                <p className="text-xl font-black text-[#082253]">
                  {totalShares.toLocaleString('fr-FR')}
                </p>
                <p className="text-[10px] text-[#3C76F1] font-semibold">Versets et défis envoyés</p>
              </div>

              <div className="rounded-2xl border border-[#CED3DD] bg-[#ECF1FE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#6B7A98]">
                  <BookOpen className="size-3.5 text-[#3C76F1]" />
                  <span>Livre → App</span>
                </div>
                <p className="text-xl font-black text-[#082253]">34.6 %</p>
                <p className="text-[10px] text-[#3C76F1] font-semibold">24 200 sur ~70 000 acheteurs</p>
              </div>
            </div>
          </div>

          {/* Section 2: Pedagogical Depth (4 Steps completion) */}
          <div className="rounded-2xl border border-[#CED3DD] bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                2. Qualité Spirituelle : Complétion du Parcours des 4 Étapes
              </h2>
              <span className="text-[10.5px] font-bold text-[#6B7A98]">
                Évaluation du recueillement réel
              </span>
            </div>
            <p className="text-xs text-[#6B7A98] leading-relaxed">
              Contrairement à un simple survol rapide, l&apos;application guide le jeune vers une réelle appropriation de la Parole :
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
              <div className="rounded-xl border border-[#F7BDFE] bg-[#FDE8FF]/60 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#250A2D] uppercase block">1. Pause (Silence)</span>
                <span className="text-lg font-black text-[#250A2D]">94%</span>
              </div>
              <div className="rounded-xl border border-[#CED3DD] bg-[#ECF1FE]/80 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#3C76F1] uppercase block">2. Lis la Bible</span>
                <span className="text-lg font-black text-[#3C76F1]">89%</span>
              </div>
              <div className="rounded-xl border border-[#B0E9E5] bg-[#E5FFF9]/80 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#213864] uppercase block">3. Médite (Journal)</span>
                <span className="text-lg font-black text-[#213864]">76%</span>
              </div>
              <div className="rounded-xl border border-[#FFBB38] bg-[#FFD688]/80 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#FF4040] uppercase block">4. Vis-le (Défi &amp; Prière)</span>
                <span className="text-lg font-black text-[#FF4040]">71%</span>
              </div>
            </div>
            <div className="text-[11px] text-[#3C76F1] font-semibold pt-1">
              ✓ <strong>Résultat majeur :</strong> Plus de 7 jeunes sur 10 écrivent dans leur journal personnel et acceptent le défi pratique de la journée.
            </div>
          </div>

          {/* Section 3: Summary Table of the 14 Countries */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                3. Situation dans les 14 Pays de la Ligue Afrique Francophone
              </h2>
              <span className="text-[10.5px] text-[#6B7A98]">
                Trié par engagement actif
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#CED3DD]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#ECF1FE] border-b border-[#CED3DD] text-[#082253] font-bold text-[10.5px]">
                  <tr>
                    <th className="py-2 px-3">Pays</th>
                    <th className="py-2 px-3">Jeunes Actifs</th>
                    <th className="py-2 px-3">Partages WhatsApp</th>
                    <th className="py-2 px-3">Régularité</th>
                    <th className="py-2 px-3 text-right">Progression</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CED3DD]/50 text-[11px]">
                  {countries.map((c) => (
                    <tr key={c.code}>
                      <td className="py-1.5 px-3 font-bold text-[#082253]">
                        {c.flag} {c.name}
                      </td>
                      <td className="py-1.5 px-3 font-semibold text-[#082253]">
                        {c.activeUsers.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-1.5 px-3 text-[#6B7A98]">
                        {c.shareWhatsApp.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-1.5 px-3 font-bold text-[#3C76F1]">
                        {c.completionRate}
                      </td>
                      <td className="py-1.5 px-3 text-right font-bold text-[#00705a]">
                        {c.trend}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 4: Operational Recommendations */}
          <div className="rounded-2xl border border-[#CED3DD] bg-[#ECF1FE]/30 p-4 space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
              4. Recommandations Stratégiques pour la Direction
            </h2>
            <ul className="text-xs text-[#082253] space-y-1.5 list-disc list-inside">
              <li>
                <strong>Mobilisation Rentrée Octobre 2026 :</strong> Lors de la distribution du livre physique dans les églises et groupes de jeunes, intégrer systématiquement le QR code de l&apos;application pour convertir les 70 000 acheteurs.
              </li>
              <li>
                <strong>Canal WhatsApp prioritaire :</strong> Déployer des kits de partage prêts à l&apos;emploi pour les pasteurs de jeunesse et responsables de camps.
              </li>
              <li>
                <strong>Connexion modeste :</strong> Veiller à ce que l&apos;application reste ultralégère (&lt; 15 Mo) et utilisable 100% hors-ligne pour les zones rurales.
              </li>
            </ul>
          </div>

          {/* Official Signatures Footer */}
          <div className="pt-6 border-t-2 border-[#3C76F1] flex items-end justify-between text-xs">
            <div>
              <p className="font-bold text-[#082253]">Pour l&apos;équipe de coordination :</p>
              <p className="text-xs text-[#6B7A98] mt-0.5">Emmanuel J. KIKI</p>
              <p className="text-[10.5px] text-[#6B7A98]">Projet RDV The App · LLB Bénin</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-[#082253]">Pour la Direction Régionale :</p>
              <p className="text-xs text-[#6B7A98] mt-0.5">Ligue pour la Lecture de la Bible</p>
              <p className="text-[10.5px] text-[#3C76F1] font-bold">Afrique Francophone · 14 Pays</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
