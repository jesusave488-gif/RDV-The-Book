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
      <div className="relative w-full max-w-4xl rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 my-8">
        {/* Modal Controls (Hidden when printing) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#d2ebe0] pb-4 print:hidden">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43]">
              <Printer className="size-4.5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#183132]">
                Fiche Imprimable A4 &amp; Export PDF
              </h3>
              <p className="text-xs text-[#4e6b66]">
                Format optimisé pour les animateurs de groupe, camps et cultes jeunesse
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-5 py-2.5 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132] transition-colors active:scale-95"
            >
              <Printer className="size-3.5 text-[#D0FF71]" />
              <span>Imprimer / Sauvegarder en PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid size-9 place-items-center rounded-2xl text-[#4e6b66] hover:bg-[#F4FAF6] transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* PRINTABLE A4 SHEET PREVIEW */}
        <div
          ref={printableRef}
          className="mx-auto bg-white border border-[#d2ebe0] p-8 sm:p-10 rounded-2xl shadow-xs text-[#183132] font-sans print:border-none print:p-0 print:shadow-none print:m-0"
          style={{ maxWidth: '210mm', minHeight: '297mm' }}
        >
          {/* Header of the Sheet */}
          <div className="flex items-start justify-between border-b-2 border-[#004D43] pb-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-lg bg-[#004D43] text-xs font-black text-[#D0FF71]">
                  R
                </span>
                <span className="text-xs font-black tracking-wider uppercase text-[#004D43]">
                  RDV The App · Ligue pour la Lecture de la Bible
                </span>
              </div>
              <h1 className="text-2xl font-black tracking-tight text-[#183132] mt-1.5">
                {title || 'Méditation Quotidienne'}
              </h1>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                {teaser || 'Un temps privilégié avec Dieu pour éclairer ta journée.'}
              </p>
            </div>

            <div className="text-right">
              <span className="inline-block rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-3 py-1 text-[11px] font-bold text-[#004D43]">
                {publishDate}
              </span>
              <p className="text-[10px] text-[#4e6b66] mt-1 font-semibold">
                Passage : {passageRef}
              </p>
            </div>
          </div>

          {/* 4 Steps Grid */}
          <div className="space-y-6 text-xs">
            {/* Étape 1 : Fais une pause */}
            <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 p-4 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#004D43] text-white text-[11px] font-black">
                  1
                </span>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#004D43]">
                  Étape 1 : Fais une pause (Calme &amp; Recueillement)
                </h4>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#4e6b66] pl-8">
                Avant de commencer, arrête toute activité. Respire profondément, fais le silence dans ton cœur pendant 1 minute et invite l&apos;Esprit de Dieu à t&apos;éclairer.
              </p>
            </div>

            {/* Étape 2 : Lis la Bible */}
            <div className="rounded-2xl border border-[#B8F5D8] bg-[#EBFFF5]/40 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="grid size-6 place-items-center rounded-lg bg-[#004D43] text-white text-[11px] font-black">
                    2
                  </span>
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#004D43]">
                    Étape 2 : Lis la Bible ({passageRef})
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-[#4e6b66]">Version Segond 21</span>
              </div>
              <div className="pl-8">
                <p className="text-xs leading-relaxed text-[#183132] font-medium bg-white p-3 rounded-xl border border-[#27EAA6]/30">
                  « {bibleText} »
                </p>
              </div>
            </div>

            {/* Étape 3 : Médite */}
            <div className="rounded-2xl border border-[#d2ebe0] p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#004D43] text-white text-[11px] font-black">
                  3
                </span>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#004D43]">
                  Étape 3 : Médite (Comprends &amp; Réfléchis)
                </h4>
              </div>
              <div className="pl-8 space-y-2">
                <p className="text-xs font-bold text-[#183132]">
                  💡 Question de réflexion pour ton carnet personnel :
                </p>
                <p className="text-xs text-[#4e6b66] italic">
                  {questionText}
                </p>
                {/* Lined Writing Area for Pen */}
                <div className="mt-2 space-y-3 pt-1">
                  <div className="border-b border-[#d2ebe0] h-5" />
                  <div className="border-b border-[#d2ebe0] h-5" />
                  <div className="border-b border-[#d2ebe0] h-5" />
                </div>
              </div>
            </div>

            {/* Étape 4 : Vis-le */}
            <div className="rounded-2xl border-2 border-[#004D43] bg-[#EBFFF5]/30 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#004D43] text-[#D0FF71] text-[11px] font-black">
                  4
                </span>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#004D43]">
                  Étape 4 : Vis-le (Défi pratique &amp; Prière)
                </h4>
              </div>
              <div className="pl-8 space-y-2">
                <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-[#27EAA6]/40">
                  <div className="size-4 border-2 border-[#004D43] rounded-md mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-[#004D43]">Défi du jour : </span>
                    <span className="text-xs text-[#183132] font-medium">{challengeText}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer of the Printable Sheet */}
          <div className="mt-8 pt-4 border-t border-[#d2ebe0] flex flex-wrap items-center justify-between gap-4 text-[10px] text-[#4e6b66]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-[#004D43]" />
              <span>
                Texte biblique : Segond 21 © Société Biblique de Genève. Diffusé par la Ligue pour la Lecture de la Bible dans 14 pays d&apos;Afrique.
              </span>
            </div>
            <div className="flex items-center gap-2 font-bold text-[#004D43]">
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
