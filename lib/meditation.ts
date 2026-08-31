import {
  Hand,
  BookOpen,
  Lightbulb,
  ArrowRight,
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
}

export interface StepPalette {
  icon: LucideIcon
  headerBg: string
  accentText: string
  accentBorder: string
  badgeBg: string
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
  blocks: Block[]
}

export const BLOCK_META: Record<
  BlockKind,
  { label: string; icon: LucideIcon; placeholder: string; helper: string; badgeColor: string }
> = {
  text: {
    label: 'Texte',
    icon: Type,
    placeholder: 'Rédigez le texte d’accompagnement ou d’introduction…',
    helper: 'Paragraphe standard',
    badgeColor: 'bg-muted text-foreground',
  },
  'book-bridge': {
    label: 'Passerelle Livre RDV',
    icon: Bookmark,
    placeholder: '« Ouvre ton guide RDV pour découvrir ce que le vigneron fait concrètement… »',
    helper: 'Renvoi vers le commentaire du livre papier',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  audio: {
    label: 'Audio / Silence guidé',
    icon: Music,
    placeholder: 'Temps de silence guidé 1 minute ou URL audio...',
    helper: 'Musique douce ou silence de recueillement',
    badgeColor: 'bg-rose-50 text-[#D1477A] border-rose-200',
  },
  bible: {
    label: 'Texte biblique',
    icon: BookText,
    placeholder: 'Jean 15.1-8 (Segond 21) — « Moi, je suis le vrai cep, et mon Père est le vigneron... »',
    helper: 'Passage biblique et référence',
    badgeColor: 'bg-[#E8F2E2] text-[#3F8A2E] border-emerald-200',
  },
  question: {
    label: 'Question Journal',
    icon: HelpCircle,
    placeholder: 'Question de réflexion pour le journal spirituel personnel du jeune…',
    helper: 'Le jeune pourra y répondre dans son application',
    badgeColor: 'bg-[#E4EEFB] text-[#2F74C0] border-blue-200',
  },
  exercice: {
    label: 'Défi concret du jour',
    icon: CheckCircle2,
    placeholder: 'Décrivez l’action concrète à appliquer dans la journée (déclenche le rappel de 14h)…',
    helper: 'Défi pratique du jour',
    badgeColor: 'bg-[#FDEADD] text-[#E8631A] border-orange-200',
  },
  media: {
    label: 'Média 16:9',
    icon: ImageIcon,
    placeholder: 'https://... ou légende du visuel',
    helper: 'Illustration d’étape',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
}

// 4 standard palettes for the 4 core columns of RDV The App
export const STANDARD_STEP_PALETTES: StepPalette[] = [
  {
    icon: Hand,
    headerBg: 'bg-[#FCE7EF]',
    accentText: 'text-[#D1477A]',
    accentBorder: 'border-[#F7D3E1]',
    badgeBg: 'bg-[#D1477A]',
  },
  {
    icon: BookOpen,
    headerBg: 'bg-[#E8F2E2]',
    accentText: 'text-[#3F8A2E]',
    accentBorder: 'border-[#D3E5CA]',
    badgeBg: 'bg-[#3F8A2E]',
  },
  {
    icon: Lightbulb,
    headerBg: 'bg-[#E4EEFB]',
    accentText: 'text-[#2F74C0]',
    accentBorder: 'border-[#CDE0F7]',
    badgeBg: 'bg-[#2F74C0]',
  },
  {
    icon: ArrowRight,
    headerBg: 'bg-[#FDEADD]',
    accentText: 'text-[#E8631A]',
    accentBorder: 'border-[#F9D7C2]',
    badgeBg: 'bg-[#E8631A]',
  },
]

let idCounter = 0
export function uid(prefix = 'id'): string {
  idCounter += 1
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`
}

export function createStandard4Steps(): Step[] {
  return [
    {
      id: uid('step-pause'),
      title: 'Fais une pause',
      subtitle: 'Calme et recueillement',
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
      subtitle: 'Parole de Dieu',
      ...STANDARD_STEP_PALETTES[1],
      blocks: [
        {
          id: uid('block'),
          kind: 'bible',
          reference: 'Jean 15:1-8 (Segond 21)',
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
      subtitle: 'Réflexion & Pont Livre',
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
          pageNumber: 'Page 248 · Méditation du 31 août',
          value:
            'Ouvre maintenant ton guide RDV The Book pour découvrir l’éclairage approfondi du commentaire du jour sur le travail du vigneron.',
        },
      ],
    },
    {
      id: uid('step-live'),
      title: 'Vis-le',
      subtitle: 'Mise en pratique',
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
  return createStandard4Steps()
}
