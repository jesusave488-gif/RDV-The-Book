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
  Heart,
  Compass,
  type LucideIcon,
} from 'lucide-react'

export type BlockKind = 'text' | 'media' | 'bible' | 'question' | 'exercice'

export interface Block {
  id: string
  kind: BlockKind
  value: string
  caption?: string
  reference?: string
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
    placeholder: 'Rédigez le texte de réflexion ou d’introduction…',
    helper: 'Paragraphe standard',
    badgeColor: 'bg-muted text-foreground',
  },
  media: {
    label: 'Média',
    icon: ImageIcon,
    placeholder: 'https://images.unsplash.com/... ou légende de l’image',
    helper: 'Photo, illustration ou infographie',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  bible: {
    label: 'Texte biblique',
    icon: BookText,
    placeholder: '« Car Dieu a tant aimé le monde... » (Jean 3.16)',
    helper: 'Passage biblique et référence',
    badgeColor: 'bg-step-bible-soft text-step-bible border-emerald-200',
  },
  question: {
    label: 'Question',
    icon: HelpCircle,
    placeholder: 'Posez une question d’auto-évaluation pour le lecteur…',
    helper: 'Question pour stimuler la méditation',
    badgeColor: 'bg-step-meditate-soft text-step-meditate border-blue-200',
  },
  exercice: {
    label: 'Exercice',
    icon: CheckCircle2,
    placeholder: 'Décrivez une action concrète à appliquer dans la journée…',
    helper: 'Défi ou action pratique du jour',
    badgeColor: 'bg-step-live-soft text-step-live border-orange-200',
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
          value:
            'Luc 14.25-33 — « Si quelqu’un vient à moi et ne me préfère pas à son père, sa mère, sa femme, ses enfants, ses frères et ses sœurs, et même à sa propre vie, il ne peut être mon disciple. »',
        },
        {
          id: uid('block'),
          kind: 'text',
          value:
            'Jésus ne cherche pas la quantité de disciples superficiels, mais la qualité de l’engagement de cœur.',
        },
      ],
    },
    {
      id: uid('step-meditate'),
      title: 'Médite',
      subtitle: 'Réflexion personnelle',
      ...STANDARD_STEP_PALETTES[2],
      blocks: [
        {
          id: uid('block'),
          kind: 'question',
          value:
            'Qu’est-ce que Jésus me demande de « laisser » aujourd’hui pour le suivre avec un cœur entier ?',
        },
        {
          id: uid('block'),
          kind: 'question',
          value:
            'Y a-t-il une situation où j’ai peur de renoncer à mon confort pour lui obéir ?',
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
            'Aujourd’hui, pose un acte concret : renonce à une heure de divertissement pour prier ou sers une personne sans rien attendre en retour.',
        },
      ],
    },
  ]
}

export function createInitialSteps(): Step[] {
  return createStandard4Steps()
}
