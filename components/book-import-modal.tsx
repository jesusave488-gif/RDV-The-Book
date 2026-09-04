'use client'

import { useState } from 'react'
import {
  X,
  Sparkles,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Copy,
  FileText,
  Bookmark,
  Hand,
  Compass,
  Send,
  HelpCircle,
  Clock,
  Layers,
  Check,
} from 'lucide-react'
import {
  uid,
  type Step,
  STANDARD_STEP_PALETTES,
} from '@/lib/meditation'

interface ParsedMeditationData {
  title: string
  teaser: string
  reference: string
  bibleText: string
  pauseText: string
  meditateText: string
  questionText: string
  bookPage: string
  liveDefi: string
  livePrayer: string
}

const PRESET_EXAMPLES = [
  {
    label: 'Exemple 1 : Choix radical (Jean 15)',
    raw: `Titre : Choix radical
Accroche : Quel est le choix le plus radical que tu aies fait récemment ? Suivre Jésus, c'est parfois tout réorienter.
Passage : Jean 15.1-8 (Segond 21)
Texte biblique : Moi, je suis le vrai cep, et mon Père est le vigneron. Tout sarment qui est en moi et qui ne porte pas de fruit, il le retranche ; et tout sarment qui porte du fruit, il l'émonde afin qu'il porte encore plus de fruit.
Fais une pause : Respire calmement et fais silence pendant 1 minute. Présente ton cœur à Dieu avec sincérité et invite son Esprit Saint à éclairer tes pensées.
Médite : Qu'est-ce qui t'empêche parfois de rester attaché au Christ au milieu de ton quotidien et de tes distractions ?
Page du livre : Page 248 · Commentaire sur le cep et le sarment
Vis-le : Choisis aujourd'hui de renoncer à une habitude futile pour consacrer 15 minutes à écouter un proche ou à prier.
Prière : Seigneur Jésus, garde-moi solidement enraciné en toi aujourd'hui. Produis en moi des fruits d'amour et de paix. Amen.`,
  },
  {
    label: 'Exemple 2 : Marcher dans la lumière (1 Jean 1)',
    raw: `Titre : Marcher dans la lumière
Accroche : Cacher nos faiblesses nous épuise. Découvre la liberté d'une vie vécue dans la transparence avec Dieu.
Passage : 1 Jean 1.5-9 (Segond 21)
Texte biblique : Dieu est lumière et il n'y a point en lui de ténèbres. Si nous marchons dans la lumière, tout comme lui-même est dans la lumière, nous sommes en communion les uns avec les autres.
Fais une pause : Fais le calme intérieur. Dépose les fardeaux de ta semaine et souviens-toi que Dieu t'accueille tel que tu es.
Médite : Y a-t-il une zone d'ombre ou une culpabilité que tu as du mal à apporter à la lumière de Dieu ?
Page du livre : Page 112 · Commentaire sur la vraie liberté en Christ
Vis-le : Demande pardon en toute simplicité pour un écart récent et rétablis le dialogue avec quelqu'un que tu as blessé.
Prière : Père céleste, ta lumière dissipe mes craintes. Merci pour ta grâce qui purifie et renouvelle. Amen.`,
  },
]

function parseRawBookText(text: string): ParsedMeditationData {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)

  let title = ''
  let teaser = ''
  let reference = 'Jean 15.1-8'
  let bibleText = ''
  let pauseText = ''
  let meditateText = ''
  let questionText = ''
  let bookPage = 'Page 120 · RDV The Book'
  let liveDefi = ''
  let livePrayer = ''

  let currentKey = ''
  const buffer: Record<string, string[]> = {}

  for (const line of lines) {
    const lower = line.toLowerCase()

    if (/^titre\s*[:—\-]/i.test(line)) {
      currentKey = 'title'
      buffer[currentKey] = [line.replace(/^titre\s*[:—\-]\s*/i, '')]
    } else if (/^(accroche|teaser)\s*[:—\-]/i.test(line)) {
      currentKey = 'teaser'
      buffer[currentKey] = [line.replace(/^(accroche|teaser)\s*[:—\-]\s*/i, '')]
    } else if (/^(passage|r[eé]f[eé]rence)\s*[:—\-]/i.test(line)) {
      currentKey = 'reference'
      buffer[currentKey] = [line.replace(/^(passage|r[eé]f[eé]rence)\s*[:—\-]\s*/i, '')]
    } else if (/^(texte biblique|bible|parole)\s*[:—\-]/i.test(line)) {
      currentKey = 'bibleText'
      buffer[currentKey] = [line.replace(/^(texte biblique|bible|parole)\s*[:—\-]\s*/i, '')]
    } else if (/^(fais une pause|pause|recueillement)\s*[:—\-]/i.test(line)) {
      currentKey = 'pause'
      buffer[currentKey] = [line.replace(/^(fais une pause|pause|recueillement)\s*[:—\-]\s*/i, '')]
    } else if (/^(m[eé]dite|m[eé]ditation)\s*[:—\-]/i.test(line)) {
      currentKey = 'meditate'
      buffer[currentKey] = [line.replace(/^(m[eé]dite|m[eé]ditation)\s*[:—\-]\s*/i, '')]
    } else if (/^(question|questions)\s*[:—\-]/i.test(line)) {
      currentKey = 'question'
      buffer[currentKey] = [line.replace(/^(question|questions)\s*[:—\-]\s*/i, '')]
    } else if (/^(page|livre|page du livre|commentaire)\s*[:—\-]/i.test(line)) {
      currentKey = 'bookPage'
      buffer[currentKey] = [line.replace(/^(page|livre|page du livre|commentaire)\s*[:—\-]\s*/i, '')]
    } else if (/^(vis[- ]le|action|d[eé]fi)\s*[:—\-]/i.test(line)) {
      currentKey = 'liveDefi'
      buffer[currentKey] = [line.replace(/^(vis[- ]le|action|d[eé]fi)\s*[:—\-]\s*/i, '')]
    } else if (/^pri[eè]re\s*[:—\-]/i.test(line)) {
      currentKey = 'livePrayer'
      buffer[currentKey] = [line.replace(/^pri[eè]re\s*[:—\-]\s*/i, '')]
    } else if (currentKey) {
      buffer[currentKey]?.push(line)
    } else {
      // First unkeyed non-empty line can be treated as title
      if (!title) {
        title = line
      }
    }
  }

  title = buffer.title?.join(' ') || title || 'Sans titre'
  teaser = buffer.teaser?.join(' ') || ''
  reference = buffer.reference?.join(' ') || 'Jean 15.1-8'
  bibleText = buffer.bibleText?.join(' ') || ''
  pauseText = buffer.pause?.join(' ') || 'Prends un moment de calme et de silence devant Dieu.'
  meditateText = buffer.meditate?.join(' ') || ''
  questionText = buffer.question?.join(' ') || meditateText || 'Que t’enseigne ce passage aujourd’hui ?'
  bookPage = buffer.bookPage?.join(' ') || 'Page 120 · RDV The Book'
  liveDefi = buffer.liveDefi?.join(' ') || ''
  livePrayer = buffer.livePrayer?.join(' ') || ''

  // Fallbacks if no explicit teaser
  if (!teaser && bibleText) {
    teaser = bibleText.slice(0, 130) + '…'
  }

  return {
    title,
    teaser,
    reference,
    bibleText,
    pauseText,
    meditateText,
    questionText,
    bookPage,
    liveDefi,
    livePrayer,
  }
}

interface BookImportModalProps {
  isOpen: boolean
  onClose: () => void
  onImport: (data: {
    title: string
    teaser: string
    steps: Step[]
  }) => void
}

export function BookImportModal({ isOpen, onClose, onImport }: BookImportModalProps) {
  const [rawText, setRawText] = useState(PRESET_EXAMPLES[0].raw)
  const [parsed, setParsed] = useState<ParsedMeditationData>(() =>
    parseRawBookText(PRESET_EXAMPLES[0].raw)
  )

  if (!isOpen) return null

  function handleRawChange(newText: string) {
    setRawText(newText)
    const result = parseRawBookText(newText)
    setParsed(result)
  }

  function handleSelectPreset(presetText: string) {
    setRawText(presetText)
    const result = parseRawBookText(presetText)
    setParsed(result)
  }

  function handleApply() {
    // Construct the 4 Steps
    const stepPause: Step = {
      id: uid('step-pause'),
      title: 'Fais une pause',
      subtitle: 'Calme & Recueillement',
      ...STANDARD_STEP_PALETTES[0],
      blocks: [
        {
          id: uid('block'),
          kind: 'text',
          value:
            parsed.pauseText ||
            'Avant de lire, prends un instant de calme devant Dieu. Respire et invite son Esprit à éclairer tes pensées.',
        },
        {
          id: uid('block'),
          kind: 'audio',
          value: 'Temps de silence guidé (1 minute) · Douce musique de recueillement',
        },
      ],
    }

    const stepBible: Step = {
      id: uid('step-bible'),
      title: 'Lis la Bible',
      subtitle: 'Passage des Écritures',
      ...STANDARD_STEP_PALETTES[1],
      blocks: [
        {
          id: uid('block'),
          kind: 'bible',
          reference: parsed.reference || 'Jean 15:1-8',
          audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
          value: `${parsed.reference} — « ${
            parsed.bibleText ||
            'Moi, je suis le vrai cep, et mon Père est le vigneron. Tout sarment qui est en moi et qui ne porte pas de fruit, il le retranche.'
          } »`,
        },
      ],
    }

    const stepMeditate: Step = {
      id: uid('step-meditate'),
      title: 'Médite',
      subtitle: 'Éclairage & Pont Livre',
      ...STANDARD_STEP_PALETTES[2],
      blocks: [
        {
          id: uid('block'),
          kind: 'question',
          value:
            parsed.questionText ||
            'Qu’est-ce qui retient ton attention dans ce passage ? Comment cela résonne-t-il dans ta vie ?',
        },
        {
          id: uid('block'),
          kind: 'book-bridge',
          pageNumber: parsed.bookPage.startsWith('Page')
            ? parsed.bookPage
            : `Page ${parsed.bookPage} · RDV The Book`,
          value:
            'Ouvre maintenant ton guide RDV The Book pour découvrir le commentaire complet rédigé pour aujourd’hui.',
        },
      ],
    }

    const stepLive: Step = {
      id: uid('step-live'),
      title: 'Vis-le',
      subtitle: 'Action concrète',
      ...STANDARD_STEP_PALETTES[3],
      blocks: [
        {
          id: uid('block'),
          kind: 'exercice',
          value:
            parsed.liveDefi ||
            'Mets en pratique cette Parole aujourd’hui : pose un acte d’amour ou d’encouragement envers quelqu’un.',
        },
        {
          id: uid('block'),
          kind: 'text',
          value: parsed.livePrayer
            ? `Prière : « ${parsed.livePrayer} »`
            : 'Prière : « Seigneur, transforme mon cœur par ta Parole et donne-moi la force de la vivre aujourd’hui. Amen. »',
        },
      ],
    }

    onImport({
      title: parsed.title || 'Sans titre',
      teaser: parsed.teaser || parsed.bibleText.slice(0, 120),
      steps: [stepPause, stepBible, stepMeditate, stepLive],
    })

    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#CCF2D2] bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#CCF2D2] bg-[#ECF9EE]/80 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#008052] text-[#ECF9EE] shadow-xs">
              <Sparkles className="size-5 text-[#1EC677]" />
            </span>
            <div>
              <h2 id="import-modal-title" className="text-base sm:text-lg font-black text-[#0D4029]">
                Import Rapide depuis le Livre RDV
              </h2>
              <p className="text-xs text-[#4e6b66]">
                Collez le texte d’un jour du guide papier : il sera découpé automatiquement dans les 4 étapes.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-xl text-[#4e6b66] transition-colors hover:bg-white hover:text-[#0D4029]"
            aria-label="Fermer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto p-6 lg:grid-cols-12 gap-6">
          {/* LEFT: Raw Text Area & Presets (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Presets buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#4e6b66]">Exemples prêts :</span>
              {PRESET_EXAMPLES.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(preset.raw)}
                  className="rounded-xl border border-[#CCF2D2] bg-[#ECF9EE] px-3 py-1 text-xs font-semibold text-[#008052] transition-colors hover:bg-[#CCF2D2]"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Textarea */}
            <div className="flex-1 flex flex-col">
              <div className="flex items-center justify-between pb-1.5">
                <label htmlFor="raw-book-text" className="text-xs font-bold text-[#0D4029]">
                  Texte brut à analyser (balises Titre:, Passage:, Pause:, etc.)
                </label>
                <span className="text-[11px] text-[#4e6b66]">
                  {rawText.length} caractères
                </span>
              </div>
              <textarea
                id="raw-book-text"
                value={rawText}
                onChange={(e) => handleRawChange(e.target.value)}
                placeholder="Collez ici le texte copié du document du livre..."
                className="h-80 w-full resize-none rounded-2xl border border-[#CCF2D2] bg-[#FAFDF9] p-4 text-xs font-mono leading-relaxed text-[#0D4029] outline-none transition-all placeholder:text-[#4e6b66]/40 focus:border-[#008052] focus:bg-white focus:ring-2 focus:ring-[#008052]/15"
              />
            </div>

            {/* Helper Hint */}
            <div className="rounded-2xl border border-[#CCF2D2]/80 bg-[#ECF9EE]/50 p-3.5 text-xs text-[#4e6b66] leading-relaxed">
              <p className="font-bold text-[#008052] mb-1">💡 Astuce de saisie rapide :</p>
              Le parseur détecte automatiquement les lignes commençant par <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#CCF2D2]">Titre :</code>, <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#CCF2D2]">Passage :</code>, <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#CCF2D2]">Pause :</code>, <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#CCF2D2]">Médite :</code>, <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#CCF2D2]">Page :</code> et <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#CCF2D2]">Vis-le :</code>.
            </div>
          </div>

          {/* RIGHT: Live Parsed 4-Step Preview (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 border-t lg:border-t-0 lg:border-l border-[#CCF2D2] pt-4 lg:pt-0 lg:pl-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-[#008052]">
                Découpage en direct
              </span>
              <span className="rounded-full bg-[#1EC677]/20 text-[#008052] px-2.5 py-0.5 text-[10px] font-bold">
                4 étapes reconnues
              </span>
            </div>

            {/* Parsed Title & Teaser */}
            <div className="rounded-2xl border border-[#CCF2D2] bg-white p-3.5 space-y-1 shadow-2xs">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#4e6b66]">
                <FileText className="size-3 text-[#008052]" />
                <span>Titre & Accroche</span>
              </div>
              <p className="text-sm font-black text-[#0D4029]">{parsed.title || '—'}</p>
              <p className="text-xs text-[#4e6b66] line-clamp-2">{parsed.teaser || '—'}</p>
            </div>

            {/* Step 1 Preview */}
            <div className="rounded-2xl border border-[#F7BDFE] bg-[#FDE8FF]/60 p-3 space-y-1">
              <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#250A2D]">
                <Hand className="size-3.5" />
                <span>1. Fais une pause</span>
              </div>
              <p className="text-xs text-[#250A2D]/80 line-clamp-2">{parsed.pauseText || '—'}</p>
            </div>

            {/* Step 2 Preview */}
            <div className="rounded-2xl border border-[#CCF2D2] bg-[#ECF9EE]/70 p-3 space-y-1">
              <div className="flex items-center justify-between text-[10.5px] font-bold text-[#008052]">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="size-3.5" />
                  <span>2. Lis la Bible</span>
                </span>
                <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-[#CCF2D2]">
                  {parsed.reference}
                </span>
              </div>
              <p className="text-xs text-[#0D4029]/80 line-clamp-2 italic">
                « {parsed.bibleText || 'Texte du passage...'} »
              </p>
            </div>

            {/* Step 3 Preview */}
            <div className="rounded-2xl border border-[#B0E9E5] bg-[#E5FFF9]/70 p-3 space-y-1">
              <div className="flex items-center justify-between text-[10.5px] font-bold text-[#00464F]">
                <span className="flex items-center gap-1.5">
                  <Compass className="size-3.5" />
                  <span>3. Médite</span>
                </span>
                <span className="text-[10px] font-bold text-[#00464F] bg-white px-2 py-0.5 rounded border border-[#B0E9E5]">
                  {parsed.bookPage}
                </span>
              </div>
              <p className="text-xs text-[#00464F]/80 line-clamp-2">{parsed.questionText || '—'}</p>
            </div>

            {/* Step 4 Preview */}
            <div className="rounded-2xl border border-[#FFD600]/80 bg-[#FDF8CB]/70 p-3 space-y-1">
              <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#BA4627]">
                <Send className="size-3.5" />
                <span>4. Vis-le (Prière & Défi)</span>
              </div>
              <p className="text-xs text-[#BA4627]/80 line-clamp-2">{parsed.liveDefi || '—'}</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#CCF2D2] bg-white px-6 py-4">
          <div className="text-xs text-[#4e6b66]">
            Cette opération remplacera les blocs existants de la méditation en cours.
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none rounded-2xl border border-[#CCF2D2] bg-white px-5 py-2.5 text-xs font-bold text-[#4e6b66] transition-colors hover:bg-[#ECF9EE] hover:text-[#0D4029]"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-2xl bg-[#008052] px-6 py-2.5 text-xs font-bold text-[#ECF9EE] shadow-md shadow-[#008052]/20 transition-all hover:bg-[#0D4029] active:scale-[0.98]"
            >
              <Check className="size-4 text-[#1EC677]" />
              <span>Appliquer à la méditation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
