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
  | 'prayer'
  | 'context-15s'
  | 'spiritual-mirror'

export interface Block {
  id: string
  kind: BlockKind
  value: string
  caption?: string
  reference?: string
  pageNumber?: string
  audioUrl?: string
  context15s?: string
  todayKey?: string
  authorQuote?: string
  mirrorAngle?: 'god' | 'me' | 'life'
  actionReminderTime?: string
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
    badgeColor: 'bg-[#F5F8FA] text-[#082253] border-[#CED3DD]',
  },
  'book-bridge': {
    label: 'Éclairage Auteur (Livre RDV)',
    icon: Bookmark,
    placeholder: '« Le secret d’une vie féconde n’est pas l’activisme fébrile, mais la fidélité de la communion. »',
    helper: 'Citation & Renvoi vers le guide papier',
    badgeColor: 'bg-[#EDF1F8] text-[#082253] border-[#C5D6FB]',
  },
  audio: {
    label: 'Silence & Ambiance d’Adoration',
    icon: Music,
    placeholder: 'Piano Doux, Guitare Acoustique · 5 univers musicaux d’adoration…',
    helper: 'Ambiance sonore apaisante pour la pause',
    badgeColor: 'bg-[#ECF1FE] text-[#3C76F1] border-[#C5D6FB]',
  },
  bible: {
    label: 'Texte des Écritures (Segond 21)',
    icon: BookText,
    placeholder: 'Jean 15.1-8 — « C’est moi qui suis le vrai cep, et mon Père est le vigneron... »',
    helper: 'Passage biblique découpé par versets',
    badgeColor: 'bg-[#ECF1FE] text-[#3C76F1] border-[#C5D6FB]',
  },
  'context-15s': {
    label: 'Le Contexte en 15 secondes',
    icon: Sparkles,
    placeholder: 'En 2 phrases accessibles, expliquez le contexte historique et spirituel avant la lecture…',
    helper: 'Accordéon pédagogique pour les jeunes',
    badgeColor: 'bg-[#E7FAFA] text-[#0B918D] border-[#58DDD9]/50',
  },
  'spiritual-mirror': {
    label: 'Miroir Spirituel (3 Regards)',
    icon: Compass,
    placeholder: 'Question directrice : « Qu’est-ce que ce texte me révèle sur Dieu ? »',
    helper: 'Question & Clé spirituelle pour aujourd’hui',
    badgeColor: 'bg-[#E7FAFA] text-[#0DA6A1] border-[#58DDD9]/50',
  },
  question: {
    label: 'Question Journal (Espace d’expression)',
    icon: HelpCircle,
    placeholder: 'Pense à une situation récente où tu as manqué de patience ou agi par tes propres forces…',
    helper: 'Journal personnel & note vocale',
    badgeColor: 'bg-[#ECF1FE] text-[#305EC1] border-[#C5D6FB]',
  },
  exercice: {
    label: 'Action pratique (Défi 14h)',
    icon: CheckCircle2,
    placeholder: 'Décrivez le défi concret du jour (déclenche le rappel push de 14h00 sur le smartphone)…',
    helper: 'Défi concret pour la journée',
    badgeColor: 'bg-[#FFD688]/20 text-[#E6A832] border-[#FFBB38]/40',
  },
  prayer: {
    label: 'Prière guidée (Départ / Clôture)',
    icon: Hand,
    placeholder: '« Seigneur, me voici devant toi ce matin. Calme mon esprit agité et... »',
    helper: 'Prière pour commencer ou prière finale',
    badgeColor: 'bg-[#66DDB3]/15 text-[#00C781] border-[#66DDB3]/40',
  },
  media: {
    label: 'Image ou Illustration',
    icon: ImageIcon,
    placeholder: 'https://... ou légende du visuel',
    helper: 'Illustration d’étape',
    badgeColor: 'bg-[#F5F8FA] text-[#394E75] border-[#CED3DD]',
  },
}

// 4 Pedagogical Steps aligned with Colors & Styles Design System
// Step 1: Tertiary / Cyan (Fais une pause - Calme & Recueillement)
// Step 2: Primary Cobalt (Lis la Bible - Passage des Écritures)
// Step 3: Deep Navy / Bleu foncé (Médite & Comprends - Éclairage & Méditation)
// Step 4: Success Emerald (Prie & Agis / Vis-le & Agis - Prière & Défi concret)
export const STANDARD_STEP_PALETTES: StepPalette[] = [
  {
    icon: Hand,
    headerBg: 'bg-gradient-to-br from-[#10CFC9] to-[#0DA6A1] text-white shadow-xs',
    accentText: 'text-white',
    accentBorder: 'border-[#0DA6A1]',
    badgeBg: 'bg-[#10CFC9]',
    stepNumberColor: 'text-[#0DA6A1]',
  },
  {
    icon: BookOpen,
    headerBg: 'bg-gradient-to-br from-[#3C76F1] to-[#305EC1] text-white shadow-xs',
    accentText: 'text-white',
    accentBorder: 'border-[#305EC1]',
    badgeBg: 'bg-[#3C76F1]',
    stepNumberColor: 'text-[#3C76F1]',
  },
  {
    icon: Compass,
    headerBg: 'bg-gradient-to-br from-[#082253] to-[#213864] text-white shadow-xs',
    accentText: 'text-white',
    accentBorder: 'border-[#082253]',
    badgeBg: 'bg-[#082253]',
    stepNumberColor: 'text-[#082253]',
  },
  {
    icon: Send,
    headerBg: 'bg-gradient-to-br from-[#00C781] to-[#00B374] text-white shadow-xs',
    accentText: 'text-white',
    accentBorder: 'border-[#00B374]',
    badgeBg: 'bg-[#00C781]',
    stepNumberColor: 'text-[#00C781]',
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
      title: 'Médite & Comprends',
      subtitle: 'Éclairage & Pont Livre',
      ...STANDARD_STEP_PALETTES[2],
      blocks: [],
    },
    {
      id: uid('step-live'),
      title: 'Vis-le & Agis',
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
            'Prends une inspiration profonde. Éloigne les notifications et le bruit ambiant. Ce rendez-vous est entre toi et le Créateur de l’univers.',
        },
        {
          id: uid('block'),
          kind: 'prayer',
          caption: 'Prière pour commencer',
          value:
            '« Seigneur, me voici devant toi ce matin. Calme mon esprit agité et dépose ta paix en moi. Que ton Esprit dispose mon cœur à écouter ta Parole. Amen. »',
        },
        {
          id: uid('block'),
          kind: 'audio',
          value: 'Piano Doux (Mélodie apaisante pour calmer l’esprit) · Guitare Acoustique',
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
          kind: 'context-15s',
          caption: 'Le contexte en 15 secondes',
          value:
            'Jésus partage ses dernières recommandations à ses disciples avant la croix. Il utilise la métaphore familière du cep et des sarments pour leur révéler que la fécondité spirituelle ne dépend pas de l’agitation humaine, mais de leur attachement intime à Lui.',
        },
        {
          id: uid('block'),
          kind: 'bible',
          reference: 'Jean 15.1-8',
          audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
          value:
            '1 « C’est moi qui suis le vrai cep, et mon Père est le vigneron.\n2 Tout sarment qui est en moi et qui ne porte pas de fruit, il l’enlève; et tout sarment qui porte du fruit, il l’émonde afin qu’il porte encore plus de fruit.\n3 Déjà vous êtes purs, à cause de la parole que je vous ai annoncée.\n4 Demeurez en moi et je demeurerai en vous. Tout comme le sarment ne peut pas porter de fruit par lui-même, sans demeurer attaché au cep, vous non plus vous ne le pouvez pas, si vous ne demeurez pas en moi.\n5 Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.\n6 Si quelqu’un ne demeure pas en moi, il est jeté dehors comme le sarment et il sèche; puis on ramasse les sarments, on les jette au feu et ils brûlent.\n7 Si vous demeurez en moi et que mes paroles demeurent en vous, demandez ce que vous voudrez et cela vous sera accordé.\n8 Ce qui manifeste la gloire de mon Père, c’est que vous portiez beaucoup de fruit et que vous soyez mes disciples. »',
        },
      ],
    },
    {
      id: uid('step-meditate'),
      title: 'Médite & Comprends',
      subtitle: 'Miroir Spirituel & Éclairage',
      ...STANDARD_STEP_PALETTES[2],
      blocks: [
        {
          id: uid('block'),
          kind: 'spiritual-mirror',
          mirrorAngle: 'god',
          value:
            '« Qu’est-ce que ce texte me révèle sur l’amour, la fidélité ou la grandeur de Dieu ? »',
          todayKey:
            'Dieu n’est pas un juge distant : Il est le bon Vigneron et Jésus est le cep fidèle. Il ne t’attend pas au tournant, Il t’invite à demeurer branché à Sa source de vie.',
        },
        {
          id: uid('block'),
          kind: 'question',
          value:
            'Pense à une situation récente où tu as manqué de patience ou agi par tes propres forces…',
        },
        {
          id: uid('block'),
          kind: 'book-bridge',
          authorQuote:
            '« Le secret d’une vie féconde n’est pas l’activisme fébrile, mais la fidélité de la communion. »',
          pageNumber: 'Page 42',
          value:
            'Envie d’aller plus loin ? Ouvre ton guide papier RDV à la page 42 pour le commentaire théologique intégral de l’auteur.',
        },
      ],
    },
    {
      id: uid('step-live'),
      title: 'Vis-le & Agis',
      subtitle: 'Défi concret & Prière',
      ...STANDARD_STEP_PALETTES[3],
      blocks: [
        {
          id: uid('block'),
          kind: 'exercice',
          caption: 'Ton action pratique pour aujourd’hui',
          actionReminderTime: '14h00',
          value:
            'Aujourd’hui, identifie une activité ou une conversation où tu as l’habitude d’agir en pilote automatique. Avant de t’y engager, murmure une courte prière de 5 secondes : « Jésus, je reste branché à toi dans cette situation. »',
        },
        {
          id: uid('block'),
          kind: 'prayer',
          caption: 'Prions ensemble',
          value:
            '« Père céleste, merci d’être le sage Vigneron de ma vie. Même quand la taille est inconfortable, je choisis de te faire confiance. Jésus, je veux demeurer en toi aujourd’hui : à l’école, à l’université, au bureau et dans ma famille. Que ma vie porte un fruit d’amour et de paix. Amen. »',
        },
      ],
    },
  ]
}

export function createInitialSteps(): Step[] {
  return createEmpty4Steps()
}
