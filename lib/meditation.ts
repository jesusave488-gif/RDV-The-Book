import {
  Hand,
  BookOpen,
  Compass,
  Send,
  Type,
  ImageIcon,
  BookText,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  Music,
  Bookmark,
  type LucideIcon,
} from 'lucide-react'

export type BlockKind =
  | 'text'
  | 'media'
  | 'bible'
  | 'question'
  | 'exercice'
  | 'book-bridge'
  | 'audio'

export interface Block {
  id: string
  kind: BlockKind
  value: string
  caption?: string
  reference?: string
  pageNumber?: string
  audioUrl?: string
}

export interface ThematicSeries {
  id: string
  title: string
  theme: string
  totalDays: number
  bookReference: string
  color: string
  badgeBg: string
}

export const THEMATIC_SERIES_LIST: ThematicSeries[] = [
  {
    id: 'jean-15',
    title: 'Demeurer en Christ',
    theme: 'Vie spirituelle & Portée de fruit',
    totalDays: 7,
    bookReference: 'Jean 15',
    color: 'text-[#004D43]',
    badgeBg: 'bg-[#EBFFF5] border-[#27EAA6]/40',
  },
  {
    id: 'ephesiens-6',
    title: 'L’Armure de Dieu',
    theme: 'Combat spirituel & Victoire quotidienne',
    totalDays: 7,
    bookReference: 'Éphésiens 6',
    color: 'text-emerald-800',
    badgeBg: 'bg-emerald-50 border-emerald-300',
  },
  {
    id: 'romains-8',
    title: 'Inébranlable dans la Foi',
    theme: 'Sécurité, Grâce & Amour souverain',
    totalDays: 14,
    bookReference: 'Romains 8',
    color: 'text-teal-900',
    badgeBg: 'bg-teal-50 border-teal-300',
  },
  {
    id: 'psaumes-23',
    title: 'Le Bon Berger',
    theme: 'Confiance, Paix intérieure & Repos',
    totalDays: 5,
    bookReference: 'Psaume 23',
    color: 'text-amber-900',
    badgeBg: 'bg-amber-50 border-amber-300',
  },
]

export interface StepPalette {
  icon: LucideIcon
  headerBg: string
  accentText: string
  accentBorder: string
  badgeBg: string
  stepNumberColor: string
}

export interface Step {
  id: string
  title: string
  subtitle?: string
  icon: LucideIcon
  headerBg: string
  accentText: string
  accentBorder: string
  badgeBg: string
  stepNumberColor: string
  blocks: Block[]
}

export const BLOCK_META: Record<
  BlockKind,
  { label: string; icon: LucideIcon; placeholder: string; helper: string; badgeColor: string }
> = {
  text: {
    label: 'Texte d’éclairage',
    icon: Type,
    placeholder: 'Rédigez le texte d’accompagnement ou la réflexion pour le lecteur…',
    helper: 'Paragraphe de réflexion',
    badgeColor: 'bg-[#F4FAF6] text-[#183132]',
  },
  'book-bridge': {
    label: 'Passerelle Livre RDV',
    icon: Bookmark,
    placeholder: '« Ouvre ton guide RDV pour découvrir ce que le vigneron fait concrètement… »',
    helper: 'Renvoi vers le commentaire papier',
    badgeColor: 'bg-[#FFF8E7] text-[#B45309] border-amber-200',
  },
  audio: {
    label: 'Silence & Prière',
    icon: Music,
    placeholder: 'Temps de silence guidé 1 minute ou instruction de prière...',
    helper: 'Prière ou recueillement intérieur',
    badgeColor: 'bg-[#F0F1FF] text-[#5c60d8] border-[#D3D6FF]',
  },
  bible: {
    label: 'Texte des Écritures',
    icon: BookText,
    placeholder: 'Jean 15.1-8 (Segond 21) — « Moi, je suis le vrai cep, et mon Père est le vigneron... »',
    helper: 'Passage biblique et référence',
    badgeColor: 'bg-[#EBFFF5] text-[#004D43] border-[#B8F5D8]',
  },
  question: {
    label: 'Question Journal',
    icon: HelpCircle,
    placeholder: 'Question de réflexion personnelle pour le carnet du jeune…',
    helper: 'Réflexion personnelle',
    badgeColor: 'bg-[#E6FCF5] text-[#00705a] border-[#A2F4D7]',
  },
  exercice: {
    label: 'Défi concret du jour',
    icon: CheckCircle2,
    placeholder: 'Décrivez l’action concrète à appliquer dans la journée (déclenche le rappel de 14h)…',
    helper: 'Défi pratique pour la vie quotidienne',
    badgeColor: 'bg-[#F5FFDF] text-[#183132] border-[#E0FFA6]',
  },
  media: {
    label: 'Image ou Illustration',
    icon: ImageIcon,
    placeholder: 'https://... ou légende du visuel',
    helper: 'Illustration d’étape',
    badgeColor: 'bg-[#F4FAF6] text-[#4e6b66] border-[#d2ebe0]',
  },
}

// 4 Chiron/Aeonik Palettes for the 4 core steps
export const STANDARD_STEP_PALETTES: StepPalette[] = [
  {
    icon: Hand,
    headerBg: 'bg-[#F0F1FF]/80',
    accentText: 'text-[#5c60d8]',
    accentBorder: 'border-[#D3D6FF]',
    badgeBg: 'bg-[#8F93FF]',
    stepNumberColor: 'text-[#8F93FF]',
  },
  {
    icon: BookOpen,
    headerBg: 'bg-[#EBFFF5]/90',
    accentText: 'text-[#004D43]',
    accentBorder: 'border-[#B8F5D8]',
    badgeBg: 'bg-[#004D43]',
    stepNumberColor: 'text-[#004D43]',
  },
  {
    icon: Compass,
    headerBg: 'bg-[#E6FCF5]/90',
    accentText: 'text-[#00705a]',
    accentBorder: 'border-[#A2F4D7]',
    badgeBg: 'bg-[#27EAA6]',
    stepNumberColor: 'text-[#00705a]',
  },
  {
    icon: Send,
    headerBg: 'bg-[#F5FFDF]/90',
    accentText: 'text-[#183132]',
    accentBorder: 'border-[#E0FFA6]',
    badgeBg: 'bg-[#183132]',
    stepNumberColor: 'text-[#183132]',
  },
]

let idCounter = 0
export function uid(prefix = 'id'): string {
  idCounter += 1
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`
}

/**
 * Creates 4 pristine, empty steps (for "Composer aujourd'hui" / New meditation).
 * No pre-filled blocks, totally blank canvas.
 */
export function createEmpty4Steps(): Step[] {
  return [
    {
      id: uid('step-pause'),
      title: 'Fais une pause',
      subtitle: 'Calme & Recueillement',
      ...STANDARD_STEP_PALETTES[0],
      blocks: [],
    },
    {
      id: uid('step-bible'),
      title: 'Lis la Bible',
      subtitle: 'Passage des Écritures',
      ...STANDARD_STEP_PALETTES[1],
      blocks: [],
    },
    {
      id: uid('step-meditate'),
      title: 'Médite',
      subtitle: 'Éclairage & Pont Livre',
      ...STANDARD_STEP_PALETTES[2],
      blocks: [],
    },
    {
      id: uid('step-live'),
      title: 'Vis-le',
      subtitle: 'Action concrète',
      ...STANDARD_STEP_PALETTES[3],
      blocks: [],
    },
  ]
}

/**
 * Creates filled steps for existing meditations (e.g. from the dashboard).
 */
export function createStandard4Steps(title = 'Choix radical', day = 31): Step[] {
  return [
    {
      id: uid('step-pause'),
      title: 'Fais une pause',
      subtitle: 'Calme & Recueillement',
      ...STANDARD_STEP_PALETTES[0],
      blocks: [
        {
          id: uid('block'),
          kind: 'text',
          value:
            "Avant tout, prends un instant pour te tenir devant Dieu, avec respect et reconnaissance. Respire, calme ton cœur et invite l'Esprit à te parler.",
        },
        {
          id: uid('block'),
          kind: 'audio',
          value: 'Temps de silence guidé (1 minute) · Douce musique d’ambiance',
        },
      ],
    },
    {
      id: uid('step-bible'),
      title: 'Lis la Bible',
      subtitle: 'Passage des Écritures',
      ...STANDARD_STEP_PALETTES[1],
      blocks: [
        {
          id: uid('block'),
          kind: 'bible',
          reference: 'Jean 15:1-8 (Segond 21)',
          audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
          value:
            'Jean 15.1-8 (S21) — « Moi, je suis le vrai cep, et mon Père est le vigneron. Tout sarment qui est en moi et qui ne porte pas de fruit, il le retranche ; et tout sarment qui porte du fruit, il l’émonde afin qu’il porte encore plus de fruit. »',
        },
        {
          id: uid('block'),
          kind: 'text',
          value:
            'Prends le temps de relire ce passage à ton rythme. Quel mot ou quelle phrase résonne dans ton cœur ?',
        },
      ],
    },
    {
      id: uid('step-meditate'),
      title: 'Médite',
      subtitle: 'Éclairage & Pont Livre',
      ...STANDARD_STEP_PALETTES[2],
      blocks: [
        {
          id: uid('block'),
          kind: 'question',
          value:
            'Qu’est-ce qui t’empêche parfois de rester attaché à Jésus au milieu de tes journées chargées ?',
        },
        {
          id: uid('block'),
          kind: 'book-bridge',
          pageNumber: `Page ${day * 8} · Méditation du ${day} août`,
          value:
            'Ouvre maintenant ton guide RDV The Book pour découvrir l’éclairage approfondi du commentaire du jour sur le travail du vigneron.',
        },
      ],
    },
    {
      id: uid('step-live'),
      title: 'Vis-le',
      subtitle: 'Action concrète',
      ...STANDARD_STEP_PALETTES[3],
      blocks: [
        {
          id: uid('block'),
          kind: 'exercice',
          value:
            'Aujourd’hui, identifie une habitude ou une distraction qui te coupe de Dieu, et décide de la remplacer par 15 minutes de prière ou de service.',
        },
        {
          id: uid('block'),
          kind: 'text',
          value:
            'Prière : « Seigneur, je choisis de rester attaché à toi comme le sarment au cep. Fais grandir en moi un fruit qui dure. Amen. »',
        },
      ],
    },
  ]
}

export function createInitialSteps(): Step[] {
  return createEmpty4Steps()
}
