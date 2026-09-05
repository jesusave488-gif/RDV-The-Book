'use client'

import { useRef } from 'react'
import { Printer, X, ShieldCheck } from 'lucide-react'
import type { Step } from '@/lib/meditation'

interface PrintMeditationModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  teaser: string
  publishDate: string
  steps: Step[]
}

export function PrintMeditationModal({
  isOpen,
  onClose,
  title,
  teaser,
  publishDate,
  steps,
}: PrintMeditationModalProps) {
  const printableRef = useRef<HTMLDivElement>(null)

  if (!isOpen) return null

  function handlePrint() {
    window.print()
  }

  // Extract key passage from step 2 if available
  const bibleStep = steps[1]
  const bibleBlock = bibleStep?.blocks.find((b) => b.kind === 'bible')
  const passageRef = bibleBlock?.reference || 'Jean 15:1-8'
  const bibleText = bibleBlock?.value || 'Moi, je suis le vrai cep, et mon Père est le vigneron...'

  // Extract challenge from step 4 if available
  const actionStep = steps[3]
  const actionBlock = actionStep?.blocks.find((b) => b.kind === 'exercice') || actionStep?.blocks[0]
  const challengeText = actionBlock?.value || 'Prends 5 minutes pour encourager un ami aujourd’hui.'

  // Extract reflection question from step 3 if available
  const meditateStep = steps[2]
  const questionBlock = meditateStep?.blocks.find((b) => b.kind === 'question')
  const questionText = questionBlock?.value || 'Que signifie concrètement « demeurer attaché au cep » dans tes journées d’école ou de travail ?'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 my-8">
        {/* Modal Controls (Hidden when printing) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#CED3DD] pb-4 print:hidden">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1]">
              <Printer className="size-4.5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#082253]">
                Fiche Imprimable A4 &amp; Export PDF
              </h3>
              <p className="text-xs text-[#6B7A98]">
                Format optimisé pour les animateurs de groupe, camps et cultes jeunesse
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#3C76F1] px-5 py-2.5 text-xs font-bold text-[#ECF1FE] shadow-xs hover:bg-[#082253] transition-colors active:scale-95"
            >
              <Printer className="size-3.5 text-[#ECF1FE]" />
              <span>Imprimer / Sauvegarder en PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid size-9 place-items-center rounded-2xl text-[#6B7A98] hover:bg-[#ECF1FE] transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* PRINTABLE A4 SHEET PREVIEW */}
        <div
          ref={printableRef}
          className="mx-auto bg-white border border-[#CED3DD] p-8 sm:p-10 rounded-2xl shadow-xs text-[#082253] font-sans print:border-none print:p-0 print:shadow-none print:m-0"
          style={{ maxWidth: '210mm', minHeight: '297mm' }}
        >
          {/* Header of the Sheet */}
          <div className="flex items-start justify-between border-b-2 border-[#3C76F1] pb-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-lg bg-[#3C76F1] text-xs font-black text-[#ECF1FE]">
                  R
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#3C76F1]">
                  RDV The App · Ligue pour la Lecture de la Bible
                </span>
              </div>
              <h1 className="text-2xl font-black tracking-tight text-[#082253] mt-1.5">
                {title || 'Méditation Quotidienne'}
              </h1>
              <p className="text-xs text-[#6B7A98] font-medium mt-0.5">
                {teaser || 'Un temps privilégié avec Dieu pour éclairer ta journée.'}
              </p>
            </div>

            <div className="text-right">
              <span className="inline-block rounded-full bg-[#ECF1FE] border border-[#10CFC9]/40 px-3 py-1 text-[11px] font-bold text-[#3C76F1]">
                {publishDate}
              </span>
              <p className="text-[10px] text-[#6B7A98] mt-1 font-semibold">
                Passage : {passageRef}
              </p>
            </div>
          </div>

          {/* 4 Steps Grid */}
          <div className="space-y-6 text-xs">
            {/* Étape 1 : Fais une pause */}
            <div className="rounded-2xl border border-[#CED3DD] bg-[#ECF1FE]/60 p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#3C76F1] text-white text-[11px] font-black">
                  1
                </span>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                  Étape 1 : Fais une pause (Calme &amp; Recueillement)
                </h4>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#6B7A98] pl-8">
                Avant de commencer, arrête toute activité. Respire profondément, fais le silence dans ton cœur pendant 1 minute et invite l&apos;Esprit de Dieu à t&apos;éclairer.
              </p>
            </div>

            {/* Étape 2 : Lis la Bible */}
            <div className="rounded-2xl border border-[#B8F5D8] bg-[#ECF1FE]/40 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="grid size-6 place-items-center rounded-lg bg-[#3C76F1] text-white text-[11px] font-black">
                    2
                  </span>
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                    Étape 2 : Lis la Bible ({passageRef})
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-[#6B7A98]">Version Segond 21</span>
              </div>
              <div className="pl-8">
                <p className="text-xs leading-relaxed text-[#082253] font-medium bg-white p-3 rounded-xl border border-[#10CFC9]/30">
                  « {bibleText} »
                </p>
              </div>
            </div>

            {/* Étape 3 : Médite */}
            <div className="rounded-2xl border border-[#CED3DD] p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#3C76F1] text-white text-[11px] font-black">
                  3
                </span>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                  Étape 3 : Médite (Comprends &amp; Réfléchis)
                </h4>
              </div>
              <div className="pl-8 space-y-2">
                <p className="text-xs font-bold text-[#082253]">
                  💡 Question de réflexion pour ton carnet personnel :
                </p>
                <p className="text-xs text-[#6B7A98] italic">
                  {questionText}
                </p>
                {/* Lined Writing Area for Pen */}
                <div className="mt-2 space-y-3 pt-1">
                  <div className="border-b border-[#CED3DD] h-5" />
                  <div className="border-b border-[#CED3DD] h-5" />
                  <div className="border-b border-[#CED3DD] h-5" />
                </div>
              </div>
            </div>

            {/* Étape 4 : Vis-le */}
            <div className="rounded-2xl border-2 border-[#3C76F1] bg-[#ECF1FE]/30 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#3C76F1] text-[#ECF1FE] text-[11px] font-black">
                  4
                </span>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                  Étape 4 : Vis-le (Défi pratique &amp; Prière)
                </h4>
              </div>
              <div className="pl-8 space-y-2">
                <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-[#10CFC9]/40">
                  <div className="size-4 border-2 border-[#3C76F1] rounded-md mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-[#3C76F1]">Défi du jour : </span>
                    <span className="text-xs text-[#082253] font-medium">{challengeText}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer of the Printable Sheet */}
          <div className="mt-8 pt-4 border-t border-[#CED3DD] flex flex-wrap items-center justify-between gap-4 text-[10px] text-[#6B7A98]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-[#3C76F1]" />
              <span>
                Texte biblique : Segond 21 © Société Biblique de Genève. Diffusé par la Ligue pour la Lecture de la Bible dans 14 pays d&apos;Afrique.
              </span>
            </div>
            <div className="flex items-center gap-2 font-bold text-[#3C76F1]">
              <span>Application mobile : RDV The App</span>
              <span>·</span>
              <span>www.laligue.org</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
