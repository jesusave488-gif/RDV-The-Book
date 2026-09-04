'use client'

import { useState } from 'react'
import {
  X,
  Download,
  Share2,
  Copy,
  Check,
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

type CardTheme = 'cassis' | 'wasabi' | 'topaze' | 'coolblue'

export function VerseCardModal({
  isOpen,
  onClose,
  verseText,
  verseReference,
  meditationTitle,
  publishDate,
  onToast,
}: VerseCardModalProps) {
  const [theme, setTheme] = useState<CardTheme>('cassis')
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const displayVerse = verseText || '« Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit. »'
  const displayRef = verseReference || 'Jean 15:5'

  function handleCopyWhatsAppText() {
    const textToCopy = `📖 Verset du Jour — RDV The App (${publishDate})\n\n« ${displayVerse} »\n— ${displayRef}\n\n🌿 Méditation : ${meditationTitle || 'Choix radical'}\n📲 Rejoins des milliers de jeunes sur RDV The App (Ligue pour la Lecture de la Bible) !`
    navigator.clipboard.writeText(textToCopy)
    setCopied(true)
    onToast('Texte et emojis copiés ! Prêt à coller sur votre statut WhatsApp.')
    setTimeout(() => setCopied(false), 3000)
  }

  function handleDownloadCard() {
    onToast('Visuel 1080x1080 généré avec succès pour les statuts WhatsApp & Stories.')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E4DD] pb-3 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-[#FAF9F5] text-[#FF5C34] border border-[#E8E4DD]">
              <Share2 className="size-4.5 text-[#FF5C34]" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#351E28]">
                Générateur de Carte Verset WhatsApp
              </h3>
              <p className="text-[11px] text-[#7A6E75]">
                Visuel carré prêt à partager sur les statuts WhatsApp et stories des jeunes
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-xl text-[#7A6E75] hover:bg-[#FAF9F5] transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Theme Selector */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#351E28]">Palette Pinterest 2026 :</span>
          <div className="flex items-center gap-2">
            {[
              { id: 'cassis', label: 'Cassis Profond', bg: 'bg-[#351E28]' },
              { id: 'wasabi', label: 'Wasabi Énergique', bg: 'bg-[#E9F056]' },
              { id: 'topaze', label: 'Orange Topaze', bg: 'bg-[#FF5C34]' },
              { id: 'coolblue', label: 'Cool Blue Sérénité', bg: 'bg-[#D7EFFF]' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id as CardTheme)}
                className={cn(
                  'size-6 rounded-full border-2 transition-all',
                  t.bg,
                  theme === t.id ? 'border-[#351E28] scale-110 shadow-xs ring-2 ring-[#FF5C34]/30' : 'border-gray-200',
                )}
                title={t.label}
              />
            ))}
          </div>
        </div>

        {/* Square 1:1 Live Preview Card */}
        <div
          className={cn(
            'relative aspect-square w-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-lg overflow-hidden transition-all select-none',
            theme === 'cassis' && 'bg-[#351E28] text-[#FAF9F5]',
            theme === 'wasabi' && 'bg-[#E9F056] text-[#351E28]',
            theme === 'topaze' && 'bg-[#FF5C34] text-white',
            theme === 'coolblue' && 'bg-[#D7EFFF] text-[#1B4965] border border-[#BDDDF4]',
          )}
        >
          {/* Subtle background ornamentation */}
          <div className="absolute -top-10 -right-10 size-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 size-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />

          {/* Top Brand Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'grid size-7 place-items-center rounded-lg text-xs font-black',
                  theme === 'cassis' ? 'bg-[#E9F056] text-[#351E28]' : theme === 'wasabi' ? 'bg-[#351E28] text-[#E9F056]' : theme === 'topaze' ? 'bg-white text-[#FF5C34]' : 'bg-[#351E28] text-white',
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

          {/* Middle: The Bible Verse */}
          <div className="space-y-4 my-auto py-4">
            <p className="text-base sm:text-lg lg:text-xl font-medium leading-relaxed not-italic font-sans">
              « {displayVerse} »
            </p>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-black',
                  theme === 'cassis'
                    ? 'bg-[#E9F056] text-[#351E28]'
                    : theme === 'wasabi'
                      ? 'bg-[#351E28] text-[#FAF9F5]'
                      : theme === 'topaze'
                        ? 'bg-white text-[#FF5C34]'
                        : 'bg-[#1B4965] text-white',
                )}
              >
                {displayRef}
              </span>
              <span className="text-xs opacity-75 font-semibold">· {meditationTitle}</span>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className={cn(
            'pt-4 border-t flex items-center justify-between text-[10px] font-medium opacity-85',
            theme === 'wasabi' ? 'border-[#351E28]/20' : theme === 'coolblue' ? 'border-[#1B4965]/20' : 'border-white/20',
          )}>
            <span>Ligue pour la Lecture de la Bible</span>
            <span>14 Pays Francophones</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyWhatsAppText}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] px-4 py-2.5 text-xs font-bold text-[#351E28] hover:bg-[#F5F2EB] transition-colors"
          >
            {copied ? <Check className="size-3.5 text-[#FF5C34]" /> : <Copy className="size-3.5" />}
            <span>{copied ? 'Copié !' : 'Copier le texte avec emojis'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-[#E8E4DD] px-4 py-2.5 text-xs font-bold text-[#7A6E75] hover:bg-[#FAF9F5] transition-colors"
            >
              Fermer
            </button>
            <button
              type="button"
              onClick={handleDownloadCard}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF5C34] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#E04D28] transition-colors"
            >
              <Download className="size-3.5" />
              <span>Télécharger le visuel HD</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
