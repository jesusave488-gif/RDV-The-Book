import {
  Hand,
  BookOpen,
  Lightbulb,
  ArrowRight,
  Type,
  ImageIcon,
  BookText,
  Sparkles,
  Heart,
  type LucideIcon,
} from 'lucide-react'

export type BlockKind = 'text' | 'media' | 'bible' | 'question' | 'exercice'

export interface Block {
  id: string
  kind: BlockKind
  value: string
}

export interface Step {
  id: string
  title: string
  icon: LucideIcon
  headerBg: string
  accentText: string
  blocks: Block[]
}

export const BLOCK_META: Record<BlockKind, { label: string; icon: LucideIcon }> = {
  text: { label: 'Texte', icon: Type },
  media: { label: 'Média', icon: ImageIcon },
  bible: { label: 'Texte biblique', icon: BookText },
  question: { label: 'Question', icon: Lightbulb },
  exercice: { label: 'Exercice', icon: ArrowRight },
}

// Accent palettes reused for both the default and any custom steps.
export const STEP_PALETTES: { icon: LucideIcon; headerBg: string; accentText: string }[] = [
  { icon: Hand, headerBg: 'bg-step-pause-soft', accentText: 'text-step-pause' },
  { icon: BookOpen, headerBg: 'bg-step-bible-soft', accentText: 'text-step-bible' },
  { icon: Lightbulb, headerBg: 'bg-step-meditate-soft', accentText: 'text-step-meditate' },
  { icon: ArrowRight, headerBg: 'bg-step-live-soft', accentText: 'text-step-live' },
  { icon: Sparkles, headerBg: 'bg-rdv-green-soft', accentText: 'text-rdv-green' },
  { icon: Heart, headerBg: 'bg-rdv-orange-soft', accentText: 'text-rdv-orange' },
]

let idCounter = 0
export function uid(prefix = 'id'): string {
  idCounter += 1
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`
}

export function createInitialSteps(): Step[] {
  return [
    {
      id: uid('step'),
      title: 'Fais une pause',
      ...STEP_PALETTES[0],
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
      id: uid('step'),
      title: 'Lis la Bible',
      ...STEP_PALETTES[1],
      blocks: [
        {
          id: uid('block'),
          kind: 'bible',
          value:
            'Le texte du jour est Luc 14.25-35. Lis-le lentement, une première fois pour découvrir, une seconde fois pour écouter.',
        },
        {
          id: uid('block'),
          kind: 'text',
          value:
            "« Si quelqu'un vient à moi et ne me préfère pas à son père, sa mère… il ne peut être mon disciple. »",
        },
      ],
    },
    {
      id: uid('step'),
      title: 'Médite',
      ...STEP_PALETTES[2],
      blocks: [
        {
          id: uid('block'),
          kind: 'question',
          value:
            "Qu'est-ce que Jésus me demande de « laisser » aujourd'hui pour le suivre vraiment ?",
        },
        {
          id: uid('block'),
          kind: 'question',
          value:
            "Y a-t-il un domaine de ma vie où je garde le contrôle au lieu de le confier à Dieu ?",
        },
      ],
    },
    {
      id: uid('step'),
      title: 'Vis-le',
      ...STEP_PALETTES[3],
      blocks: [
        {
          id: uid('block'),
          kind: 'exercice',
          value:
            'Aujourd’hui, choisis un geste concret qui montre que Jésus passe avant tout : un pardon, un service, un temps de prière.',
        },
      ],
    },
  ]
}
