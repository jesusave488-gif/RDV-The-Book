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
      <div className="relative w-full max-w-5xl rounded-3xl border border-[#CCF2D2] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 my-8">
        {/* Controls bar (Hidden during print) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#CCF2D2] pb-4 print:hidden">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#008052] text-[#ECF9EE]">
              <FileText className="size-5 text-[#1EC677]" />
            </span>
            <div>
              <h3 className="text-base font-black text-[#0D4029]">
                Rapport d&apos;Impact Officiel pour la Direction LLB
              </h3>
              <p className="text-xs text-[#4e6b66]">
                Document synthétique au format officiel A4 prêt pour impression ou export PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#008052] px-5 py-2.5 text-xs font-bold text-[#ECF9EE] shadow-xs hover:bg-[#0D4029] transition-colors active:scale-95"
            >
              <Printer className="size-4 text-[#1EC677]" />
              <span>Imprimer / Exporter en PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid size-9 place-items-center rounded-2xl text-[#4e6b66] hover:bg-[#ECF9EE] transition-colors"
              aria-label="Fermer"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE A4 DOCUMENT */}
        <div
          ref={printableRef}
          className="mx-auto bg-white border border-[#CCF2D2] p-8 sm:p-12 rounded-2xl shadow-xs text-[#0D4029] font-sans print:border-none print:p-0 print:shadow-none print:m-0 space-y-6"
          style={{ maxWidth: '210mm', minHeight: '297mm' }}
        >
          {/* Header of the Official Report */}
          <div className="border-b-2 border-[#008052] pb-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-[#008052]">
                  Ligue pour la Lecture de la Bible — Afrique Francophone
                </p>
                <h1 className="text-xl sm:text-2xl font-black text-[#0D4029] mt-0.5">
                  NOTE D&apos;IMPACT ET DE PILOTAGE STRATÉGIQUE
                </h1>
                <p className="text-xs text-[#4e6b66] font-semibold mt-1">
                  Projet RDV The App · Suivi de l&apos;usage, de la fidélité spirituelle et de la communauté
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block rounded-xl bg-[#ECF9EE] px-3 py-1 text-xs font-black text-[#008052] border border-[#CCF2D2]">
                  CONFIDENTIEL LLB
                </span>
                <p className="text-[11px] text-[#4e6b66] mt-1 font-medium">Édition : 4 Septembre 2026</p>
              </div>
            </div>

            {/* Meta Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 mt-3 border-t border-[#CCF2D2]/60 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4e6b66]">Émetteur :</span>
                <p className="font-bold text-[#0D4029]">Coordination Éditoriale</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4e6b66]">Destinataires :</span>
                <p className="font-bold text-[#0D4029]">Direction LLB Bénin &amp; AF</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4e6b66]">Période :</span>
                <p className="font-bold text-[#0D4029]">{periodLabel}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#4e6b66]">Objectif Lancement :</span>
                <p className="font-bold text-[#008052]">1er Janvier 2027</p>
              </div>
            </div>
          </div>

          {/* Section 1: Executive Key Metrics (4 Core KPI) */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-[#008052] mb-3">
              1. Les 4 Indicateurs Clés de Succès
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#4e6b66]">
                  <Users className="size-3.5 text-[#008052]" />
                  <span>Méditants / Jour</span>
                </div>
                <p className="text-xl font-black text-[#0D4029]">
                  {totalActive.toLocaleString('fr-FR')}
                </p>
                <p className="text-[10px] text-[#008052] font-semibold">Pic 6h-8h au culte matinal</p>
              </div>

              <div className="rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#4e6b66]">
                  <Flame className="size-3.5 text-[#008052]" />
                  <span>Régularité</span>
                </div>
                <p className="text-xl font-black text-[#0D4029]">68.2 %</p>
                <p className="text-[10px] text-[#008052] font-semibold">Moyenne : 8 jours consécutifs</p>
              </div>

              <div className="rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#4e6b66]">
                  <Share2 className="size-3.5 text-[#008052]" />
                  <span>Partages WhatsApp</span>
                </div>
                <p className="text-xl font-black text-[#0D4029]">
                  {totalShares.toLocaleString('fr-FR')}
                </p>
                <p className="text-[10px] text-[#008052] font-semibold">Versets et défis envoyés</p>
              </div>

              <div className="rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/50 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#4e6b66]">
                  <BookOpen className="size-3.5 text-[#008052]" />
                  <span>Livre → App</span>
                </div>
                <p className="text-xl font-black text-[#0D4029]">34.6 %</p>
                <p className="text-[10px] text-[#008052] font-semibold">24 200 sur ~70 000 acheteurs</p>
              </div>
            </div>
          </div>

          {/* Section 2: Pedagogical Depth (4 Steps completion) */}
          <div className="rounded-2xl border border-[#CCF2D2] bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black uppercase tracking-wider text-[#008052]">
                2. Qualité Spirituelle : Complétion du Parcours des 4 Étapes
              </h2>
              <span className="text-[10.5px] font-bold text-[#4e6b66]">
                Évaluation du recueillement réel
              </span>
            </div>
            <p className="text-xs text-[#4e6b66] leading-relaxed">
              Contrairement à un simple survol rapide, l&apos;application guide le jeune vers une réelle appropriation de la Parole :
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
              <div className="rounded-xl border border-[#F7BDFE] bg-[#FDE8FF]/60 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#250A2D] uppercase block">1. Pause (Silence)</span>
                <span className="text-lg font-black text-[#250A2D]">94%</span>
              </div>
              <div className="rounded-xl border border-[#CCF2D2] bg-[#ECF9EE]/80 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#008052] uppercase block">2. Lis la Bible</span>
                <span className="text-lg font-black text-[#008052]">89%</span>
              </div>
              <div className="rounded-xl border border-[#B0E9E5] bg-[#E5FFF9]/80 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#00464F] uppercase block">3. Médite (Journal)</span>
                <span className="text-lg font-black text-[#00464F]">76%</span>
              </div>
              <div className="rounded-xl border border-[#FFD600] bg-[#FDF8CB]/80 p-2.5 text-center">
                <span className="text-[10px] font-bold text-[#BA4627] uppercase block">4. Vis-le (Défi &amp; Prière)</span>
                <span className="text-lg font-black text-[#BA4627]">71%</span>
              </div>
            </div>
            <div className="text-[11px] text-[#008052] font-semibold pt-1">
              ✓ <strong>Résultat majeur :</strong> Plus de 7 jeunes sur 10 écrivent dans leur journal personnel et acceptent le défi pratique de la journée.
            </div>
          </div>

          {/* Section 3: Summary Table of the 14 Countries */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-black uppercase tracking-wider text-[#008052]">
                3. Situation dans les 14 Pays de la Ligue Afrique Francophone
              </h2>
              <span className="text-[10.5px] text-[#4e6b66]">
                Trié par engagement actif
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#CCF2D2]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#ECF9EE] border-b border-[#CCF2D2] text-[#0D4029] font-bold text-[10.5px]">
                  <tr>
                    <th className="py-2 px-3">Pays</th>
                    <th className="py-2 px-3">Jeunes Actifs</th>
                    <th className="py-2 px-3">Partages WhatsApp</th>
                    <th className="py-2 px-3">Régularité</th>
                    <th className="py-2 px-3 text-right">Progression</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CCF2D2]/50 text-[11px]">
                  {countries.map((c) => (
                    <tr key={c.code}>
                      <td className="py-1.5 px-3 font-bold text-[#0D4029]">
                        {c.flag} {c.name}
                      </td>
                      <td className="py-1.5 px-3 font-semibold text-[#0D4029]">
                        {c.activeUsers.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-1.5 px-3 text-[#4e6b66]">
                        {c.shareWhatsApp.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-1.5 px-3 font-bold text-[#008052]">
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
          <div className="rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/30 p-4 space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#008052]">
              4. Recommandations Stratégiques pour la Direction
            </h2>
            <ul className="text-xs text-[#0D4029] space-y-1.5 list-disc list-inside">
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
          <div className="pt-6 border-t-2 border-[#008052] flex items-end justify-between text-xs">
            <div>
              <p className="font-bold text-[#0D4029]">Pour l&apos;équipe de coordination :</p>
              <p className="text-xs text-[#4e6b66] mt-0.5">Emmanuel J. KIKI</p>
              <p className="text-[10.5px] text-[#4e6b66]">Projet RDV The App · LLB Bénin</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-[#0D4029]">Pour la Direction Régionale :</p>
              <p className="text-xs text-[#4e6b66] mt-0.5">Ligue pour la Lecture de la Bible</p>
              <p className="text-[10.5px] text-[#008052] font-bold">Afrique Francophone · 14 Pays</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
