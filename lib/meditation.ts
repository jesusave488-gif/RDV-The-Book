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
    badgeColor: 'bg-[#ECF9EE] text-[#0D4029]',
  },
  'book-bridge': {
    label: 'Passerelle Livre RDV',
    icon: Bookmark,
    placeholder: '« Ouvre ton guide RDV pour découvrir ce que le vigneron fait concrètement… »',
    helper: 'Renvoi vers le commentaire papier',
    badgeColor: 'bg-[#FDF8CB] text-[#BA4627] border-[#FFD600]/40',
  },
  audio: {
    label: 'Silence & Prière',
    icon: Music,
    placeholder: 'Temps de silence guidé 1 minute ou instruction de prière...',
    helper: 'Prière ou recueillement intérieur',
    badgeColor: 'bg-[#FDE8FF] text-[#250A2D] border-[#F7BDFE]',
  },
  bible: {
    label: 'Texte des Écritures',
    icon: BookText,
    placeholder: 'Jean 15.1-8 (Segond 21) — « Moi, je suis le vrai cep, et mon Père est le vigneron... »',
    helper: 'Passage biblique et référence',
    badgeColor: 'bg-[#ECF9EE] text-[#008052] border-[#CCF2D2]',
  },
  question: {
    label: 'Question Journal',
    icon: HelpCircle,
    placeholder: 'Question de réflexion personnelle pour le carnet du jeune…',
    helper: 'Réflexion personnelle',
    badgeColor: 'bg-[#E5FFF9] text-[#00464F] border-[#B0E9E5]',
  },
  exercice: {
    label: 'Défi concret du jour',
    icon: CheckCircle2,
    placeholder: 'Décrivez l’action concrète à appliquer dans la journée (déclenche le rappel de 14h)…',
    helper: 'Défi pratique pour la vie quotidienne',
    badgeColor: 'bg-[#FDF8CB] text-[#BA4627] border-[#FFD600]',
  },
  media: {
    label: 'Image ou Illustration',
    icon: ImageIcon,
    placeholder: 'https://... ou légende du visuel',
    helper: 'Illustration d’étape',
    badgeColor: 'bg-[#ECF9EE] text-[#008052] border-[#CCF2D2]',
  },
}

// 4 Pedagogical Steps aligned with Chime Design System
// Step 1: Aspiration (Prière & Silence)
// Step 2: Chime Green (Bible & Parole)
// Step 3: Security (Méditation & Éclairage)
// Step 4: Freedom (Défi Concret & Action)
export const STANDARD_STEP_PALETTES: StepPalette[] = [
  {
    icon: Hand,
    headerBg: 'bg-[#FDE8FF]/90',
    accentText: 'text-[#250A2D]',
    accentBorder: 'border-[#F7BDFE]',
    badgeBg: 'bg-[#250A2D]',
    stepNumberColor: 'text-[#250A2D]',
  },
  {
    icon: BookOpen,
    headerBg: 'bg-[#ECF9EE]/95',
    accentText: 'text-[#008052]',
    accentBorder: 'border-[#CCF2D2]',
    badgeBg: 'bg-[#008052]',
    stepNumberColor: 'text-[#008052]',
  },
  {
    icon: Compass,
    headerBg: 'bg-[#E5FFF9]/95',
    accentText: 'text-[#00464F]',
    accentBorder: 'border-[#B0E9E5]',
    badgeBg: 'bg-[#00464F]',
    stepNumberColor: 'text-[#00464F]',
  },
  {
    icon: Send,
    headerBg: 'bg-[#FDF8CB]/95',
    accentText: 'text-[#BA4627]',
    accentBorder: 'border-[#FFD600]',
    badgeBg: 'bg-[#BA4627]',
    stepNumberColor: 'text-[#BA4627]',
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
      title: 'Prie & Agis',
      subtitle: 'Prière & Défi concret',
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
      title: 'Prie & Agis',
      subtitle: 'Prière & Défi concret',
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
