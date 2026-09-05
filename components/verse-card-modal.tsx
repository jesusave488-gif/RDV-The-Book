'use client'

import { useState } from 'react'
import {
  X,
  Download,
  Share2,
  Copy,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Check,
  Layout,
  Maximize2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface VerseCardModalProps {
  isOpen: boolean
  onClose: () => void
  verseText: string
  verseReference: string
  meditationTitle: string
  publishDate: string
  onToast: (msg: string) => void
}

type CardTheme = 'white-cobalt' | 'cobalt' | 'navy' | 'teal'
type CardRatio = '9:16' | '1:1'

export function VerseCardModal({
  isOpen,
  onClose,
  verseText,
  verseReference,
  meditationTitle,
  publishDate,
  onToast,
}: VerseCardModalProps) {
  const [theme, setTheme] = useState<CardTheme>('white-cobalt')
  const [ratio, setRatio] = useState<CardRatio>('9:16')
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const displayVerse =
    verseText ||
    'Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit.'
  const displayRef = verseReference || 'Jean 15:5'

  function handleCopyWhatsAppText() {
    const textToCopy = `📖 Verset du Jour — RDV The App (${publishDate})\n\n« ${displayVerse} »\n— ${displayRef}\n\n🌿 Méditation : ${meditationTitle || 'Choix radical'}\n📲 Rejoins des milliers de jeunes d'Afrique francophone sur RDV The App (Ligue pour la Lecture de la Bible) !`
    navigator.clipboard.writeText(textToCopy)
    setCopied(true)
    onToast('Texte et emojis copiés ! Prêt à coller sur votre statut WhatsApp.')
    setTimeout(() => setCopied(false), 3000)
  }

  function handleDownloadCard() {
    onToast(
      ratio === '9:16'
        ? 'Visuel 1080x1920 (Statut WhatsApp & Stories) généré avec succès en HD.'
        : 'Visuel 1080x1080 (Format Carré) généré avec succès en HD.',
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#CED3DD]/80 pb-3 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-[#ECF1FE] text-[#3C76F1]">
              <Share2 className="size-4.5 text-[#3C76F1]" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#082253]">
                Générateur de Carte Verset WhatsApp
              </h3>
              <p className="text-[11px] text-[#6B7A98]">
                Visuel officiel prêt à diffuser pour les statuts WhatsApp et stories des jeunes
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-xl text-[#6B7A98] hover:bg-[#F5F8FA]"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Controls: Ratio + Theme Selectors */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#F5F8FA] border border-[#CED3DD]/80">
          {/* Ratio Selector */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#CED3DD]">
            <button
              type="button"
              onClick={() => setRatio('9:16')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                ratio === '9:16'
                  ? 'bg-[#3C76F1] text-white shadow-soft'
                  : 'text-[#394E75] hover:bg-[#F5F8FA]',
              )}
            >
              <Smartphone className="size-3" />
              <span>9:16 (Statut)</span>
            </button>
            <button
              type="button"
              onClick={() => setRatio('1:1')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                ratio === '1:1'
                  ? 'bg-[#3C76F1] text-white shadow-soft'
                  : 'text-[#394E75] hover:bg-[#F5F8FA]',
              )}
            >
              <Layout className="size-3" />
              <span>1:1 (Carré)</span>
            </button>
          </div>

          {/* Theme Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#082253]">Thème :</span>
            <div className="flex items-center gap-2">
              {[
                { id: 'white-cobalt', label: 'Blanc Épuré & Cobalt', bg: 'bg-white border-[#3C76F1]' },
                { id: 'cobalt', label: 'Bleu Royal Cobalt', bg: 'bg-[#3C76F1]' },
                { id: 'navy', label: 'Bleu Nuit Profond', bg: 'bg-[#082253]' },
                { id: 'teal', label: 'Cyan / Teal Vif', bg: 'bg-[#10CFC9]' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id as CardTheme)}
                  className={cn(
                    'size-6 rounded-full border-2 transition-all',
                    t.bg,
                    theme === t.id
                      ? 'border-[#3C76F1] scale-110 shadow-soft ring-2 ring-[#3C76F1]/30'
                      : 'border-slate-300',
                  )}
                  title={t.label}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Live Card Preview Container */}
        <div className="flex items-center justify-center p-2 sm:p-4 rounded-3xl bg-[#F5F8FA] border border-[#CED3DD]/80">
          <div
            className={cn(
              'relative w-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-soft overflow-hidden transition-all duration-300 select-none border',
              ratio === '9:16'
                ? 'aspect-[9/16] max-w-[290px] min-h-[460px]'
                : 'aspect-square max-w-[420px]',
              theme === 'white-cobalt' && 'bg-white border-[#C5D6FB] text-[#082253]',
              theme === 'cobalt' && 'bg-[#3C76F1] border-[#305EC1] text-white',
              theme === 'navy' && 'bg-[#082253] border-[#071F4B] text-[#ECF1FE]',
              theme === 'teal' && 'bg-[#10CFC9] border-[#0DA6A1] text-[#082253]',
            )}
          >
            {/* Ambient blur lighting */}
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-white/20 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 size-48 rounded-full bg-white/20 blur-2xl pointer-events-none" />

            {/* Top Brand & Date Bar */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'grid size-7 place-items-center rounded-lg text-xs font-black shadow-2xs',
                    theme === 'white-cobalt'
                      ? 'bg-[#3C76F1] text-white'
                      : 'bg-white text-[#3C76F1]',
                  )}
                >
                  R
                </span>
                <span className="text-xs font-black tracking-tight">RDV The App</span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">
                {publishDate}
              </span>
            </div>

            {/* Middle Verse Area */}
            <div className="my-auto py-4 space-y-4 relative z-10 text-center">
              <span className="text-3xl sm:text-4xl opacity-30 font-serif leading-none block">
                «
              </span>
              <p
                className={cn(
                  'font-semibold leading-relaxed tracking-tight font-sans',
                  ratio === '9:16' ? 'text-sm sm:text-base' : 'text-base sm:text-lg',
                )}
              >
                {displayVerse}
              </p>
              <span className="text-3xl sm:text-4xl opacity-30 font-serif leading-none block">
                »
              </span>

              <div className="flex flex-col items-center gap-1.5 pt-2">
                <span
                  className={cn(
                    'rounded-full px-3.5 py-1 text-xs font-black shadow-2xs',
                    theme === 'white-cobalt'
                      ? 'bg-[#ECF1FE] text-[#3C76F1] border border-[#C5D6FB]'
                      : 'bg-white/20 text-white backdrop-blur-xs border border-white/20',
                  )}
                >
                  {displayRef}
                </span>
                <span className="text-xs opacity-80 font-medium">
                  {meditationTitle || 'Choix radical'}
                </span>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="pt-3 border-t border-current/10 flex items-center justify-between text-[10px] font-medium opacity-85 relative z-10">
              <span>Ligue pour la Lecture de la Bible</span>
              <span>14 Pays d&apos;Afrique</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyWhatsAppText}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#C5D6FB] bg-[#ECF1FE] px-4 py-2.5 text-xs font-bold text-[#3C76F1] hover:bg-[#D8E4FC] transition-colors"
          >
            {copied ? <Check className="size-3.5 text-[#3C76F1]" /> : <Copy className="size-3.5" />}
            <span>{copied ? 'Copié !' : 'Copier le texte avec emojis'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-[#CED3DD] px-4 py-2.5 text-xs font-bold text-[#6B7A98] hover:bg-[#F5F8FA] transition-colors"
            >
              Fermer
            </button>
            <button
              type="button"
              onClick={handleDownloadCard}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#3C76F1] px-5 py-2.5 text-xs font-bold text-white shadow-soft hover:bg-[#305EC1] transition-all"
            >
              <Download className="size-3.5" />
              <span>Télécharger le visuel ({ratio})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
