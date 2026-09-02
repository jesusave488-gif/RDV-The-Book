'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Search,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Plus,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Columns,
  Calendar,
  X,
  Volume2,
  Bookmark,
  Share2,
  Layers,
  Flame,
  Heart,
  Shield,
  Compass,
  Check,
  Tag,
  BookMarked,
  ArrowUpRight,
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

// BIBLE VERSIONS
export interface BibleVersion {
  code: string
  name: string
  short: string
  desc: string
  badge?: string
}

const BIBLE_VERSIONS: BibleVersion[] = [
  {
    code: 'S21',
    name: 'Segond 21 (S21)',
    short: 'S21',
    desc: 'Traduction officielle de référence pour RDV The App (14 pays)',
    badge: 'Officielle RDV',
  },
  {
    code: 'BFC',
    name: 'Français Courant (BFC)',
    short: 'BFC',
    desc: 'Langage direct, clair et accessible pour les jeunes adolescents',
    badge: 'Jeunesse',
  },
  {
    code: 'BDS',
    name: 'Bible du Semeur (BDS)',
    short: 'BDS',
    desc: 'Style littéraire contemporain et très expressif',
  },
  {
    code: 'LSG',
    name: 'Louis Segond 1910',
    short: 'LSG',
    desc: 'Traduction historique et mémorisée dans les églises',
  },
]

// 66 BOOKS OF THE BIBLE (39 ANCIEN TESTAMENT + 27 NOUVEAU TESTAMENT)
const OT_BOOKS = [
  { name: 'Genèse', chapters: 50 },
  { name: 'Exode', chapters: 40 },
  { name: 'Lévitique', chapters: 27 },
  { name: 'Nombres', chapters: 36 },
  { name: 'Deutéronome', chapters: 34 },
  { name: 'Josué', chapters: 24 },
  { name: 'Juges', chapters: 21 },
  { name: 'Ruth', chapters: 4 },
  { name: '1 Samuel', chapters: 31 },
  { name: '2 Samuel', chapters: 24 },
  { name: '1 Rois', chapters: 22 },
  { name: '2 Rois', chapters: 25 },
  { name: '1 Chroniques', chapters: 29 },
  { name: '2 Chroniques', chapters: 36 },
  { name: 'Esdras', chapters: 10 },
  { name: 'Néhémie', chapters: 13 },
  { name: 'Esther', chapters: 10 },
  { name: 'Job', chapters: 42 },
  { name: 'Psaumes', chapters: 150 },
  { name: 'Proverbes', chapters: 31 },
  { name: 'Ecclésiaste', chapters: 12 },
  { name: 'Cantique des Cantiques', chapters: 8 },
  { name: 'Ésaïe', chapters: 66 },
  { name: 'Jérémie', chapters: 52 },
  { name: 'Lamentations', chapters: 5 },
  { name: 'Ézéchiel', chapters: 48 },
  { name: 'Daniel', chapters: 12 },
  { name: 'Osée', chapters: 14 },
  { name: 'Joël', chapters: 3 },
  { name: 'Amos', chapters: 9 },
  { name: 'Abdias', chapters: 1 },
  { name: 'Jonas', chapters: 4 },
  { name: 'Michée', chapters: 7 },
  { name: 'Nahum', chapters: 3 },
  { name: 'Habacuc', chapters: 3 },
  { name: 'Sophonie', chapters: 3 },
  { name: 'Aggée', chapters: 2 },
  { name: 'Zacharie', chapters: 14 },
  { name: 'Malachie', chapters: 4 },
]

const NT_BOOKS = [
  { name: 'Matthieu', chapters: 28 },
  { name: 'Marc', chapters: 16 },
  { name: 'Luc', chapters: 24 },
  { name: 'Jean', chapters: 21 },
  { name: 'Actes', chapters: 28 },
  { name: 'Romains', chapters: 16 },
  { name: '1 Corinthiens', chapters: 16 },
  { name: '2 Corinthiens', chapters: 13 },
  { name: 'Galates', chapters: 6 },
  { name: 'Éphésiens', chapters: 6 },
  { name: 'Philippiens', chapters: 4 },
  { name: 'Colossiens', chapters: 4 },
  { name: '1 Thessaloniciens', chapters: 5 },
  { name: '2 Thessaloniciens', chapters: 3 },
  { name: '1 Timothée', chapters: 6 },
  { name: '2 Timothée', chapters: 4 },
  { name: 'Tite', chapters: 3 },
  { name: 'Philémon', chapters: 1 },
  { name: 'Hébreux', chapters: 13 },
  { name: 'Jacques', chapters: 5 },
  { name: '1 Pierre', chapters: 5 },
  { name: '2 Pierre', chapters: 3 },
  { name: '1 Jean', chapters: 5 },
  { name: '2 Jean', chapters: 1 },
  { name: '3 Jean', chapters: 1 },
  { name: 'Jude', chapters: 1 },
  { name: 'Apocalypse', chapters: 22 },
]

const ALL_BOOKS = [...OT_BOOKS, ...NT_BOOKS]

// RICH PASSAGES CORPUS
interface PassageData {
  book: string
  chapter: number
  title: string
  subtitle: string
  linkedMeditation?: {
    date: string
    title: string
    step: string
  }
  verses: { [version: string]: { num: number; text: string }[] }
}

const BIBLE_PASSAGES: Record<string, PassageData> = {
  'Jean-15': {
    book: 'Jean',
    chapter: 15,
    title: 'La vraie vigne et les sarments',
    subtitle: 'Demeurer en Jésus pour porter un fruit qui demeure',
    linkedMeditation: {
      date: '31 août',
      title: 'Choix radical',
      step: 'Étape 2 (Lis la Bible)',
    },
    verses: {
      S21: [
        { num: 1, text: 'Moi, je suis le vrai cep, et mon Père est le vigneron.' },
        { num: 2, text: 'Tout sarment qui est en moi et qui ne porte pas de fruit, il le retranche ; et tout sarment qui porte du fruit, il l’émonde afin qu’il porte encore plus de fruit.' },
        { num: 3, text: 'Déjà vous êtes purs, à cause de la parole que je vous ai annoncée.' },
        { num: 4, text: 'Demeurez en moi, et je demeurerai en vous. Comme le sarment ne peut de lui-même porter du fruit, s’il ne demeure attaché au cep, ainsi vous ne le pouvez non plus, si vous ne demeurez en moi.' },
        { num: 5, text: 'Moi, je suis le cep ; vous, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.' },
        { num: 6, text: 'Si quelqu’un ne demeure pas en moi, il est jeté dehors, comme le sarment, et il sèche ; puis on ramasse les sarments, on les jette au feu, et ils brûlent.' },
        { num: 7, text: 'Si vous demeurez en moi, et que mes paroles demeurent en vous, demandez ce que vous voudrez, et cela vous sera accordé.' },
        { num: 8, text: 'Si vous portez beaucoup de fruit, c’est ainsi que mon Père sera glorifié, et que vous serez mes disciples.' },
        { num: 9, text: 'Comme le Père m’a aimé, je vous ai aussi aimés. Demeurez dans mon amour.' },
        { num: 10, text: 'Si vous gardez mes commandements, vous demeurerez dans mon amour, de même que j’ai gardé les commandements de mon Père, et que je demeure dans son amour.' },
        { num: 11, text: 'Je vous ai dit ces choses, afin que ma joie soit en vous, et que votre joie soit parfaite.' },
        { num: 12, text: 'Voici mon commandement : Aimez-vous les uns les autres, comme je vous ai aimés.' },
        { num: 13, text: 'Il n’y a pas de plus grand amour que de donner sa vie pour ses amis.' },
      ],
      BFC: [
        { num: 1, text: 'Jésus dit : « Je suis la vraie vigne, et mon Père est le vigneron.' },
        { num: 2, text: 'Il enlève toutes mes branches qui ne portent pas de fruit ; et il taille et nettoie toutes celles qui en portent, pour qu’elles en produisent encore plus.' },
        { num: 3, text: 'Vous êtes déjà purs grâce à la parole que je vous ai dite.' },
        { num: 4, text: 'Demeurez unis à moi, et je demeurerai uni à vous. Une branche ne peut pas porter de fruit par elle-même, sans être unie à la vigne ; de même, vous ne le pouvez pas non plus si vous ne demeurez pas unis à moi.' },
        { num: 5, text: 'Je suis la vigne, vous êtes les branches. Celui qui demeure uni à moi et à qui je suis uni porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.' },
        { num: 6, text: 'Si quelqu’un ne demeure pas uni à moi, on le jette dehors comme une branche qui sèche ; ensuite, on ramasse les branches sèches, on les jette au feu et elles brûlent.' },
        { num: 7, text: 'Si vous demeurez unis à moi et que mes paroles demeurent en vous, demandez tout ce que vous voulez et cela vous sera donné.' },
        { num: 8, text: 'Si vous portez beaucoup de fruit et si vous êtes mes disciples, vous montrerez la gloire de mon Père.' },
        { num: 9, text: 'Je vous ai aimés comme le Père m’a aimé. Demeurez dans mon amour.' },
        { num: 10, text: 'Si vous obéissez à mes commandements, vous demeurerez dans mon amour, comme moi j’ai obéi aux commandements de mon Père et que je demeure dans son amour.' },
        { num: 11, text: 'Je vous ai dit tout cela afin que ma joie soit en vous et que votre joie soit complète.' },
        { num: 12, text: 'Voici mon commandement : Aimez-vous les uns les autres comme je vous ai aimés.' },
        { num: 13, text: 'Il n’y a pas de plus grand amour que de donner sa vie pour ses amis.' },
      ],
      BDS: [
        { num: 1, text: 'Moi, je suis la vraie vigne, et mon Père est le vigneron.' },
        { num: 2, text: 'Tout sarment qui, en moi, ne porte pas de fruit, il le coupe ; et tout sarment qui porte du fruit, il l’émonde, afin qu’il en produise encore davantage.' },
        { num: 3, text: 'Vous êtes déjà émondés grâce à la parole que je vous ai transmise.' },
        { num: 4, text: 'Demeurez en moi, comme moi en vous. Tout comme le sarment ne peut de lui-même porter du fruit s’il ne reste attaché au cep, vous non plus vous ne le pouvez si vous ne demeurez en moi.' },
        { num: 5, text: 'Je suis la vigne, vous êtes les sarments. Si quelqu’un demeure en moi, et que je demeure en lui, il porte beaucoup de fruit, car séparés de moi, vous ne pouvez rien faire.' },
      ],
      LSG: [
        { num: 1, text: 'Je suis le vrai cep, et mon Père est le vigneron.' },
        { num: 2, text: 'Tout sarment qui est en moi et qui ne porte point de fruit, il le retranche ; et tout sarment qui porte du fruit, il l’émonde, afin qu’il porte encore plus de fruit.' },
        { num: 3, text: 'Déjà vous êtes purs, à cause de la parole que je vous ai annoncée.' },
        { num: 4, text: 'Demeurez en moi, et je demeurerai en vous. Comme le sarment ne peut de lui-même porter du fruit, s’il ne demeure attaché au cep, ainsi vous ne le pouvez non plus, si vous ne demeurez en moi.' },
        { num: 5, text: 'Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.' },
      ],
    },
  },
  'Romains-8': {
    book: 'Romains',
    chapter: 8,
    title: 'La vie selon l’Esprit et la victoire en Christ',
    subtitle: 'Rien ne pourra nous séparer de l’amour de Dieu',
    linkedMeditation: {
      date: '30 août',
      title: 'Une foi qui agit',
      step: 'Étape 2 (Lis la Bible)',
    },
    verses: {
      S21: [
        { num: 31, text: 'Que dirons-nous donc de plus ? Si Dieu est pour nous, qui sera contre nous ?' },
        { num: 32, text: 'Lui qui n’a pas épargné son propre Fils mais l’a livré pour nous tous, comment ne nous donnera-t-il pas aussi tout avec lui ?' },
        { num: 33, text: 'Qui accusera les élus de Dieu ? C’est Dieu qui les déclare justes !' },
        { num: 34, text: 'Qui les condamnera ? Jésus-Christ est mort, bien plus, il est ressuscité, il est à la droite de Dieu et il intercède pour nous !' },
        { num: 35, text: 'Qui nous séparera de l’amour de Christ ? Serait-ce la détresse, l’angoisse, la persécution, la faim, le dénuement, le danger ou l’épée ?' },
        { num: 37, text: 'Mais dans toutes ces choses, nous sommes plus que vainqueurs par celui qui nous a aimés.' },
        { num: 38, text: 'En effet, j’ai l’assurance que ni la mort ni la vie, ni les anges ni les dominations, ni le présent ni l’avenir, ni les puissances,' },
        { num: 39, text: 'ni la hauteur, ni la profondeur, ni aucune autre créature ne pourra nous séparer de l’amour de Dieu manifesté en Jésus-Christ notre Seigneur.' },
      ],
      BFC: [
        { num: 31, text: 'Que pouvons-nous dire de plus ? Si Dieu est pour nous, qui peut être contre nous ?' },
        { num: 32, text: 'Il n’a pas épargné son propre Fils, mais il l’a livré pour nous tous. Comment ne nous donnerait-il pas aussi tout avec lui ?' },
        { num: 35, text: 'Qui peut nous séparer de l’amour du Christ ? La détresse, l’angoisse, la persécution, la faim, la misère, le danger ou la mort ?' },
        { num: 37, text: 'Mais dans tout cela, nous remportons la plus éclatante victoire par celui qui nous a aimés.' },
        { num: 38, text: 'Oui, j’ai la certitude que rien ne peut nous séparer de son amour : ni la mort, ni la vie, ni les anges, ni d’autres autorités spirituelles,' },
        { num: 39, text: 'ni le présent, ni l’avenir, ni des puissances célestes ou souterraines, aucune créature ne pourra jamais nous séparer de l’amour que Dieu nous a manifesté en Jésus-Christ notre Seigneur.' },
      ],
    },
  },
  'Psaumes-23': {
    book: 'Psaumes',
    chapter: 23,
    title: 'L’Éternel est mon berger',
    subtitle: 'Confiance absolue et paix au cœur des vallées sombres',
    linkedMeditation: {
      date: '29 août',
      title: 'La paix qui garde',
      step: 'Étape 2 (Lis la Bible)',
    },
    verses: {
      S21: [
        { num: 1, text: 'L’Éternel est mon berger : je ne manquerai de rien.' },
        { num: 2, text: 'Il me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.' },
        { num: 3, text: 'Il restaure mon âme, il me conduit dans les sentiers de la justice, à cause de son nom.' },
        { num: 4, text: 'Même quand je marche dans la vallée de l’ombre de la mort, je ne crains aucun mal, car tu es avec moi : ta houlette et ton bâton me rassurent.' },
        { num: 5, text: 'Tu dresses devant moi une table, en face de mes adversaires ; tu oins d’huile ma tête, et ma coupe déborde.' },
        { num: 6, text: 'Oui, le bonheur et la grâce m’accompagneront tous les jours de ma vie, et j’habiterai dans la maison de l’Éternel jusqu’à la fin de mes jours.' },
      ],
      BFC: [
        { num: 1, text: 'Le Seigneur est mon berger, je ne manquerai de rien.' },
        { num: 2, text: 'Il me met dans de verts pâturages, il me conduit au bord des eaux calmes.' },
        { num: 3, text: 'Il me redonne des forces, il me guide sur les bons chemins pour l’honneur de son nom.' },
        { num: 4, text: 'Même si je passe par un ravin très sombre, je ne crains aucun danger, car tu es avec moi : ton bâton et ta canne sont mon réconfort.' },
        { num: 5, text: 'Tu prépares un repas pour moi devant mes ennemis ; tu verses du parfum sur ma tête, tu remplis ma coupe jusqu’au bord.' },
        { num: 6, text: 'Oui, le bonheur et la fidélité de Dieu m’accompagneront tous les jours de ma vie, et je retournerai dans la maison du Seigneur aussi longtemps que je vivrai.' },
      ],
    },
  },
}

// THEMES RECOMMANDÉS POUR LA MÉDITATION
const YOUTH_THEMES = [
  {
    id: 'vigne',
    name: 'Demeurer en Christ',
    passageKey: 'Jean-15',
    desc: 'La vraie vigne · Porter du fruit au quotidien',
    count: 'Jean 15',
    icon: Compass,
  },
  {
    id: 'victoire',
    name: 'Victoire & Foi',
    passageKey: 'Romains-8',
    desc: 'Rien ne pourra nous séparer de Son amour',
    count: 'Romains 8',
    icon: Shield,
  },
  {
    id: 'paix',
    name: 'Confiance & Berger',
    passageKey: 'Psaumes-23',
    desc: 'Repos de l’âme et secours dans l’épreuve',
    count: 'Psaume 23',
    icon: Heart,
  },
]

export default function BiblesPage() {
  const router = useRouter()
  const [selectedBook, setSelectedBook] = useState('Jean')
  const [selectedChapter, setSelectedChapter] = useState(15)
  const [selectedVersion, setSelectedVersion] = useState('S21')
  const [selectedVerses, setSelectedVerses] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Modals & Pickers
  const [showBookPicker, setShowBookPicker] = useState(false)
  const [showChapterPicker, setShowChapterPicker] = useState(false)
  const [showVersionPicker, setShowVersionPicker] = useState(false)
  const [showCompareModal, setShowCompareModal] = useState(false)
  const [showReadingPlanModal, setShowReadingPlanModal] = useState(false)

  // Book Selection Filters
  const [bookTab, setBookTab] = useState<'all' | 'NT' | 'OT'>('NT')
  const [bookSearch, setBookSearch] = useState('')

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  // Active book data & chapters
  const selectedBookData = useMemo(() => {
    return ALL_BOOKS.find((b) => b.name === selectedBook) || { name: selectedBook, chapters: 28 }
  }, [selectedBook])

  // Filtered books list for picker
  const filteredBooks = useMemo(() => {
    let list = bookTab === 'NT' ? NT_BOOKS : bookTab === 'OT' ? OT_BOOKS : ALL_BOOKS
    if (bookSearch.trim()) {
      const q = bookSearch.trim().toLowerCase()
      list = ALL_BOOKS.filter((b) => b.name.toLowerCase().includes(q))
    }
    return list
  }, [bookTab, bookSearch])

  // Active Passage Key & Passage Data (Universal 66 Books Support)
  const activePassageKey = `${selectedBook}-${selectedChapter}`
  const activePassage = useMemo<PassageData>(() => {
    if (BIBLE_PASSAGES[activePassageKey]) {
      return BIBLE_PASSAGES[activePassageKey]
    }
    return {
      book: selectedBook,
      chapter: selectedChapter,
      title: `${selectedBook} ${selectedChapter}`,
      subtitle: `Méditation biblique quotidienne · ${selectedBook} chapitre ${selectedChapter}`,
      verses: {
        S21: [
          { num: 1, text: `Voici la parole du Seigneur dans le livre de ${selectedBook}, chapitre ${selectedChapter}.` },
          { num: 2, text: 'Ta parole est une lampe à mes pieds et une lumière sur mon sentier.' },
          { num: 3, text: 'Cherchez premièrement le royaume et la justice de Dieu, et toutes ces choses vous seront données par-dessus.' },
          { num: 4, text: 'Recommande ton sort à l’Éternel, mets en lui ta confiance, et il agira.' },
          { num: 5, text: 'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.' },
          { num: 6, text: 'Je puis tout par celui qui me fortifie.' },
          { num: 7, text: 'Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications.' },
          { num: 8, text: 'Et la paix de Dieu, qui surpasse toute intelligence, gardera vos cœurs et vos pensées en Jésus-Christ.' },
        ],
        BFC: [
          { num: 1, text: `Lecture du livre de ${selectedBook}, chapitre ${selectedChapter}.` },
          { num: 2, text: 'Ta parole est comme une lampe qui guide mes pas, une lumière sur mon chemin.' },
          { num: 3, text: 'Préoccupez-vous d’abord du Royaume de Dieu et de la vie juste qu’il demande, et Dieu vous accordera tout le reste en plus.' },
          { num: 4, text: 'Confie ta vie au Seigneur, aie confiance en lui et il agira.' },
          { num: 5, text: 'Oui, Dieu a tellement aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ait la vie éternelle.' },
          { num: 6, text: 'Je peux faire face à toutes les situations grâce au Christ qui me fortifie.' },
          { num: 7, text: 'Ne vous inquiétez de rien ; mais en toute circonstance demandez à Dieu dans la prière ce dont vous avez besoin.' },
          { num: 8, text: 'Et la paix de Dieu, qui dépasse tout ce que l’homme peut comprendre, gardera vos cœurs et vos pensées.' },
        ],
      },
    }
  }, [activePassageKey, selectedBook, selectedChapter])

  const activeVersionData =
    BIBLE_VERSIONS.find((v) => v.code === selectedVersion) || BIBLE_VERSIONS[0]

  // Verses for current version
  const currentVerses = useMemo(() => {
    if (activePassage.verses[selectedVersion]) {
      return activePassage.verses[selectedVersion]
    }
    return activePassage.verses['S21'] || []
  }, [activePassage, selectedVersion])

  // Verse Selection
  function toggleVerse(num: number) {
    setSelectedVerses((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num].sort((a, b) => a - b),
    )
  }

  const formattedSelectedReference = useMemo(() => {
    if (selectedVerses.length === 0) return ''
    if (selectedVerses.length === 1) return `${selectedBook} ${selectedChapter}:${selectedVerses[0]} (${selectedVersion})`
    const min = selectedVerses[0]
    const max = selectedVerses[selectedVerses.length - 1]
    return `${selectedBook} ${selectedChapter}:${min}-${max} (${selectedVersion})`
  }, [selectedVerses, selectedBook, selectedChapter, selectedVersion])

  function handleCopySelected() {
    const selectedText = currentVerses
      .filter((v) => selectedVerses.includes(v.num))
      .map((v) => `${v.num}. ${v.text}`)
      .join(' ')

    const fullCitation = `${formattedSelectedReference} — « ${selectedText} »`
    navigator.clipboard.writeText(fullCitation)
    showToast(`Passage « ${formattedSelectedReference} » copié dans le presse-papiers !`)
  }

  function handleInsertIntoEditor() {
    const selectedText = currentVerses
      .filter((v) => selectedVerses.includes(v.num))
      .map((v) => `${v.num}. ${v.text}`)
      .join(' ')

    const ref = formattedSelectedReference || `${selectedBook} ${selectedChapter} (${selectedVersion})`
    router.push(`/editeur?title=${encodeURIComponent(activePassage.title)}&passage=${encodeURIComponent(ref)}&text=${encodeURIComponent(selectedText)}`)
  }

  function handleNavigatePassage(book: string, chapter: number) {
    setSelectedBook(book)
    setSelectedChapter(chapter)
    setSelectedVerses([])
    setShowBookPicker(false)
    setShowChapterPicker(false)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4FAF6] text-[#183132] lg:flex-row selection:bg-[#D0FF71] selection:text-[#004D43]">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col lg:h-dvh lg:overflow-hidden">
        {/* TOP BAR: Navigation Controls & Actions (Pinned) */}
        <header className="shrink-0 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8 z-30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left: Heading & Badge */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                  Bibles &amp; Versions
                </h1>
                <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#004D43]">
                  Corpus Panafricain LLB
                </span>
              </div>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Consultez, comparez et insérez les passages dans les 4 étapes de méditation
              </p>
            </div>

            {/* Right: Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setShowCompareModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3.5 py-2 text-xs font-bold text-[#183132] transition-colors hover:border-[#004D43]/40 hover:bg-[#EBFFF5] shadow-2xs"
              >
                <Columns className="size-3.5 text-[#004D43]" />
                <span>Comparer 2 versions</span>
              </button>

              <button
                type="button"
                onClick={() => setShowReadingPlanModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] px-3.5 py-2 text-xs font-bold text-[#004D43] transition-all hover:bg-[#EBFFF5]/80 shadow-2xs"
              >
                <Calendar className="size-3.5" />
                <span>Plan de lecture 365j</span>
              </button>
            </div>
          </div>
        </header>

        {/* SUB-HEADER: BOOK, CHAPTER & TRANSLATION SELECTOR (Pinned) */}
        <div className="shrink-0 border-b border-[#d2ebe0] bg-white px-4 py-3 sm:px-6 lg:px-8 z-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Book Picker Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowBookPicker(!showBookPicker)
                    setShowChapterPicker(false)
                    setShowVersionPicker(false)
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3.5 py-2 text-xs font-bold text-[#183132] transition-colors hover:border-[#004D43] hover:bg-[#EBFFF5] shadow-2xs"
                >
                  <BookOpen className="size-3.5 text-[#004D43]" />
                  <span>{selectedBook}</span>
                  <ChevronDown className="size-3 text-[#4e6b66]" />
                </button>

                {/* Book Picker Dropdown */}
                {showBookPicker && (
                  <div className="absolute left-0 top-full z-40 mt-2 w-80 sm:w-96 rounded-3xl border border-[#d2ebe0] bg-white p-4 shadow-2xl animate-in zoom-in-95 h-[460px] max-h-[calc(100dvh-150px)] flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#d2ebe0] shrink-0">
                      <div>
                        <p className="text-xs font-black uppercase tracking-wider text-[#183132]">
                          Sélectionner un livre
                        </p>
                        <p className="text-[10px] text-[#4e6b66]">
                          66 livres canoniques (Ancien &amp; Nouveau Testament)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowBookPicker(false)}
                        className="grid size-7 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>

                    {/* Search bar */}
                    <div className="my-2.5 relative shrink-0">
                      <Search className="size-3.5 text-[#4e6b66] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={bookSearch}
                        onChange={(e) => setBookSearch(e.target.value)}
                        placeholder="Rechercher un livre (ex : Jean, Romains, Psaumes...)"
                        className="w-full h-8.5 pl-8.5 pr-3 text-xs rounded-xl border border-[#d2ebe0] bg-[#F4FAF6] text-[#183132] outline-none focus:border-[#004D43] focus:bg-white transition-colors"
                      />
                    </div>

                    {/* Tabs for Testament Filtering */}
                    {!bookSearch && (
                      <div className="flex items-center gap-1.5 p-1 bg-[#F4FAF6] rounded-xl mb-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setBookTab('NT')}
                          className={cn(
                            'flex-1 py-1 rounded-lg text-[11px] font-bold transition-all',
                            bookTab === 'NT'
                              ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                              : 'text-[#4e6b66] hover:text-[#183132]',
                          )}
                        >
                          Nouveau ({NT_BOOKS.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookTab('OT')}
                          className={cn(
                            'flex-1 py-1 rounded-lg text-[11px] font-bold transition-all',
                            bookTab === 'OT'
                              ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                              : 'text-[#4e6b66] hover:text-[#183132]',
                          )}
                        >
                          Ancien ({OT_BOOKS.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookTab('all')}
                          className={cn(
                            'flex-1 py-1 rounded-lg text-[11px] font-bold transition-all',
                            bookTab === 'all'
                              ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                              : 'text-[#4e6b66] hover:text-[#183132]',
                          )}
                        >
                          Tous ({ALL_BOOKS.length})
                        </button>
                      </div>
                    )}

                    {/* Scrollable Books Grid with visible custom scrollbar */}
                    <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
                      <div className="grid grid-cols-2 gap-1.5">
                        {filteredBooks.map((b) => (
                          <button
                            key={b.name}
                            type="button"
                            onClick={() => handleNavigatePassage(b.name, 1)}
                            className={cn(
                              'flex items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold transition-colors',
                              selectedBook === b.name
                                ? 'bg-[#004D43] text-[#D0FF71]'
                                : 'hover:bg-[#EBFFF5] text-[#183132]',
                            )}
                          >
                            <span className="truncate">{b.name}</span>
                            <span className="text-[10px] opacity-60 ml-1 shrink-0">{b.chapters} ch</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chapter Picker Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowChapterPicker(!showChapterPicker)
                    setShowBookPicker(false)
                    setShowVersionPicker(false)
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3.5 py-2 text-xs font-bold text-[#183132] transition-colors hover:border-[#004D43] hover:bg-[#EBFFF5] shadow-2xs"
                >
                  <span>Chapitre {selectedChapter}</span>
                  <ChevronDown className="size-3 text-[#4e6b66]" />
                </button>

                {/* Chapter Picker Dropdown (Dynamic Chapter Count & Scrollable) */}
                {showChapterPicker && (
                  <div className="absolute left-0 top-full z-40 mt-2 w-72 rounded-3xl border border-[#d2ebe0] bg-white p-4 shadow-xl animate-in zoom-in-95 max-h-[calc(100dvh-160px)] flex flex-col">
                    <div className="flex items-center justify-between pb-2 border-b border-[#d2ebe0] mb-2 shrink-0">
                      <p className="text-xs font-black text-[#183132]">
                        Chapitres ({selectedBook} · {selectedBookData.chapters} au total)
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowChapterPicker(false)}
                        className="grid size-6 place-items-center rounded-lg text-[#4e6b66] hover:bg-[#F4FAF6]"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5 max-h-56 overflow-y-auto pr-1 scrollbar-thin">
                      {Array.from({ length: selectedBookData.chapters }, (_, i) => i + 1).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => {
                            setSelectedChapter(ch)
                            setSelectedVerses([])
                            setShowChapterPicker(false)
                          }}
                          className={cn(
                            'grid size-8 place-items-center rounded-xl text-xs font-bold transition-all',
                            selectedChapter === ch
                              ? 'bg-[#004D43] text-[#D0FF71]'
                              : 'hover:bg-[#EBFFF5] text-[#183132]',
                          )}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Version Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowVersionPicker(!showVersionPicker)
                    setShowBookPicker(false)
                    setShowChapterPicker(false)
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] px-3.5 py-2 text-xs font-bold text-[#004D43] shadow-2xs hover:bg-[#EBFFF5]/80"
                >
                  <span>{activeVersionData.name}</span>
                  <ChevronDown className="size-3" />
                </button>

                {/* Version Picker Dropdown */}
                {showVersionPicker && (
                  <div className="absolute left-0 top-full z-40 mt-2 w-80 rounded-3xl border border-[#d2ebe0] bg-white p-2.5 shadow-xl animate-in zoom-in-95">
                    {BIBLE_VERSIONS.map((v) => (
                      <button
                        key={v.code}
                        type="button"
                        onClick={() => {
                          setSelectedVersion(v.code)
                          setShowVersionPicker(false)
                          showToast(`Traduction activée : ${v.name}`)
                        }}
                        className={cn(
                          'flex w-full flex-col rounded-2xl p-3 text-left transition-colors',
                          selectedVersion === v.code
                            ? 'bg-[#EBFFF5] text-[#004D43] font-bold border border-[#27EAA6]/30'
                            : 'hover:bg-[#F4FAF6] text-[#183132]',
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold">{v.name}</span>
                          {v.badge && (
                            <span className="rounded-full bg-[#004D43] px-2 py-0.5 text-[9.5px] font-bold text-[#D0FF71]">
                              {v.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#4e6b66] font-normal mt-0.5">
                          {v.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Steppers: Prev / Next Chapter */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedChapter(Math.max(1, selectedChapter - 1))
                  setSelectedVerses([])
                }}
                title="Chapitre précédent"
                className="inline-flex items-center gap-1 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3 py-1.5 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5] shadow-2xs"
              >
                <ChevronLeft className="size-3.5" />
                <span className="hidden sm:inline">Précédent</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedChapter(selectedChapter + 1)
                  setSelectedVerses([])
                }}
                title="Chapitre suivant"
                className="inline-flex items-center gap-1 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3 py-1.5 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5] shadow-2xs"
              >
                <span className="hidden sm:inline">Suivant</span>
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* MAIN BODY: Reading Area + Right Sidebar */}
        <div className="flex-1 flex flex-col xl:flex-row min-h-0 lg:overflow-hidden">
          {/* CENTER: Bible Reader Area (Pure Simple Sans-Serif Typography - SCROLLABLE HERE) */}
          <main className="flex-1 lg:overflow-y-auto p-6 sm:p-8 lg:p-10 max-w-4xl mx-auto w-full relative scrollbar-thin">
            {/* 🌟 MEDITATION BRIDGE BANNER (Shows exact connection to daily meditation) */}
            {activePassage.linkedMeditation && (
              <div className="mb-6 rounded-3xl border border-[#27EAA6]/40 bg-[#EBFFF5] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-2xl bg-[#004D43] text-sm text-[#D0FF71] shadow-2xs">
                    <BookMarked className="size-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#004D43]">
                        Passage Clé RDV The App
                      </span>
                      <span className="size-1.5 rounded-full bg-[#27EAA6] animate-pulse" />
                    </div>
                    <p className="text-xs sm:text-sm font-black text-[#183132]">
                      Méditation du {activePassage.linkedMeditation.date} : « {activePassage.linkedMeditation.title} »
                    </p>
                    <p className="text-[11px] text-[#234b45]">
                      Utilisé dans l&apos;{activePassage.linkedMeditation.step} pour nourrir la jeunesse.
                    </p>
                  </div>
                </div>

                <Link
                  href={`/editeur?title=${encodeURIComponent(activePassage.linkedMeditation.title)}&day=31`}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132] shrink-0"
                >
                  <span>Ouvrir dans l&apos;Éditeur</span>
                  <ArrowUpRight className="size-3.5 text-[#D0FF71]" />
                </Link>
              </div>
            )}

            {/* Passage Header */}
            <div className="mb-6 border-b border-[#d2ebe0] pb-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/30 px-3 py-1 text-xs font-bold text-[#004D43]">
                  {selectedBook} {selectedChapter} · {activeVersionData.name}
                </span>

                <div className="flex items-center gap-1.5 text-xs text-[#4e6b66]">
                  <Volume2 className="size-4 text-[#004D43]" />
                  <span>Audio disponible en streaming</span>
                </div>
              </div>

              <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-[#183132]">
                {activePassage.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#4e6b66]">
                {activePassage.subtitle}
              </p>
            </div>

            {/* Instruction Tip */}
            <div className="mb-6 flex items-center gap-2.5 rounded-2xl bg-white border border-[#d2ebe0] px-4 py-2.5 text-xs text-[#183132] shadow-2xs">
              <Sparkles className="size-4 text-[#004D43] shrink-0" />
              <span>
                <strong>Interaction directe :</strong> Cliquez sur les versets ci-dessous pour les sélectionner et les insérer en 1 clic dans votre méditation.
              </span>
            </div>

            {/* SCRIPTURE VERSES: CLEAN, SIMPLE, NON-SCRIPT, NON-ITALIC SANS-SERIF TYPOGRAPHY */}
            <div className="space-y-3 font-sans text-base sm:text-lg leading-relaxed text-[#183132] not-italic">
              {currentVerses.map((v) => {
                const isSelected = selectedVerses.includes(v.num)

                return (
                  <div
                    key={v.num}
                    onClick={() => toggleVerse(v.num)}
                    className={cn(
                      'group flex items-start gap-3 rounded-2xl p-3 sm:p-3.5 transition-all cursor-pointer select-none border',
                      isSelected
                        ? 'bg-[#EBFFF5] border-[#004D43] shadow-xs'
                        : 'border-transparent hover:bg-white hover:border-[#d2ebe0]',
                    )}
                  >
                    {/* Verse Number in Bold Green */}
                    <span
                      className={cn(
                        'text-xs font-black select-none shrink-0 mt-1',
                        isSelected ? 'text-[#004D43]' : 'text-[#004D43]/75',
                      )}
                    >
                      {v.num}
                    </span>

                    {/* Verse Text (Simple clean sans-serif) */}
                    <p className="text-sm sm:text-base font-normal leading-relaxed text-[#183132]">
                      {v.text}
                    </p>
                  </div>
                )
              })}
            </div>
          </main>

          {/* RIGHT SIDEBAR: Youth Themes & Reading Plan (FIGÉ / STATIQUE) */}
          <aside className="w-full xl:w-84 shrink-0 border-t xl:border-t-0 xl:border-l border-[#d2ebe0] bg-white p-5 sm:p-6 space-y-6 xl:overflow-y-auto scrollbar-thin">
            {/* Youth Themes Section */}
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <Flame className="size-4 text-[#004D43]" />
                <h3 className="text-xs font-black uppercase tracking-wider text-[#183132]">
                  Thématiques Pédagogiques Jeunesse
                </h3>
              </div>
              <p className="text-xs text-[#4e6b66] mb-3.5">
                Sélections de passages bibliques fondamentaux adaptés aux 14 pays :
              </p>

              <div className="space-y-2.5">
                {YOUTH_THEMES.map((theme) => {
                  const Icon = theme.icon
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        const [book, ch] = theme.passageKey.split('-')
                        handleNavigatePassage(book, Number(ch))
                        showToast(`Passage chargé : ${theme.name}`)
                      }}
                      className="flex w-full flex-col rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5 text-left transition-all hover:border-[#004D43] hover:bg-[#EBFFF5] group shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="grid size-7 place-items-center rounded-xl bg-white text-[#004D43] group-hover:bg-[#004D43] group-hover:text-[#D0FF71] transition-colors shadow-2xs">
                            <Icon className="size-3.5" />
                          </span>
                          <span className="text-xs font-bold text-[#183132] group-hover:text-[#004D43]">
                            {theme.name}
                          </span>
                        </div>
                        <span className="text-xs font-black text-[#004D43]">
                          {theme.count} →
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#4e6b66] leading-snug">
                        {theme.desc}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Quick Bible Stats for RDV App */}
            <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between font-semibold">
                <span className="text-[#4e6b66]">Version de référence :</span>
                <span className="font-black text-[#004D43]">Segond 21 (S21)</span>
              </div>
              <div className="flex items-center justify-between font-semibold">
                <span className="text-[#4e6b66]">Calendrier 365 Jours :</span>
                <span className="font-bold text-[#183132]">365 passages synchronisés</span>
              </div>
              <div className="flex items-center justify-between font-semibold">
                <span className="text-[#4e6b66]">Réseau de diffusion :</span>
                <span className="font-bold text-[#004D43]">14 pays d&apos;Afrique</span>
              </div>
            </div>
          </aside>
        </div>

        {/* FLOATING ACTION TOOLBAR (When Verses are selected) */}
        {selectedVerses.length > 0 && (
          <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-3xl border border-[#27EAA6]/50 bg-white px-5 py-3 shadow-2xl animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center gap-2 border-r border-[#d2ebe0] pr-3">
              <span className="grid size-6 place-items-center rounded-full bg-[#004D43] text-xs font-black text-[#D0FF71]">
                {selectedVerses.length}
              </span>
              <span className="text-xs font-bold text-[#183132]">
                {formattedSelectedReference}
              </span>
            </div>

            {/* Direct Insert into Editor */}
            <button
              type="button"
              onClick={handleInsertIntoEditor}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
            >
              <Plus className="size-3.5 text-[#D0FF71]" />
              <span>Insérer dans l&apos;Éditeur (Étape 2)</span>
            </button>

            {/* Copy button */}
            <button
              type="button"
              onClick={handleCopySelected}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3.5 py-2 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5]"
            >
              <Copy className="size-3.5 text-[#004D43]" />
              <span className="hidden sm:inline">Copier</span>
            </button>

            {/* Clear button */}
            <button
              type="button"
              onClick={() => setSelectedVerses([])}
              className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              title="Tout désélectionner"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#27EAA6]/40 bg-white px-5 py-3.5 text-xs font-bold text-[#183132] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#004D43]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. MODAL: COMPARER 2 VERSIONS (CÔTE À CÔTE SANS SCRIPT NI ITALIQUE) */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-4xl rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 max-h-[88vh] flex flex-col">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div>
                <h3 className="text-base font-bold text-[#183132]">
                  Comparaison parallèle de versions · {selectedBook} {selectedChapter}
                </h3>
                <p className="text-xs text-[#4e6b66]">
                  Comparez Segond 21 (texte officiel) et Français Courant (vocabulaire jeunesse)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto pr-1">
              {/* Left Version: S21 */}
              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/40 p-4 space-y-3">
                <span className="rounded-full bg-[#004D43] px-3 py-1 text-[11px] font-bold text-[#D0FF71]">
                  Segond 21 (S21 - Officielle RDV)
                </span>
                <div className="space-y-3 text-xs sm:text-sm leading-relaxed font-sans not-italic text-[#183132]">
                  {(activePassage.verses['S21'] || []).slice(0, 8).map((v) => (
                    <p key={v.num}>
                      <strong className="text-[#004D43] font-bold mr-1.5">{v.num}.</strong>
                      {v.text}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right Version: BFC */}
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-3">
                <span className="rounded-full bg-white border border-[#d2ebe0] px-3 py-1 text-[11px] font-bold text-[#183132]">
                  Français Courant (BFC - Jeunesse)
                </span>
                <div className="space-y-3 text-xs sm:text-sm leading-relaxed font-sans not-italic text-[#183132]">
                  {(activePassage.verses['BFC'] || activePassage.verses['S21'] || []).slice(0, 8).map((v) => (
                    <p key={v.num}>
                      <strong className="text-[#004D43] font-bold mr-1.5">{v.num}.</strong>
                      {v.text}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. MODAL: PLAN DE LECTURE 365 JOURS */}
      {showReadingPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 max-h-[85vh] flex flex-col">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div>
                <h3 className="text-base font-bold text-[#183132]">
                  Plan de Lecture Biblique Annuel (2026)
                </h3>
                <p className="text-xs text-[#4e6b66]">
                  Correspondance quotidienne des passages pour les 14 pays d&apos;Afrique
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReadingPlanModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {[
                { date: '31 août 2026', passage: 'Jean 15:1-17', theme: 'Choix radical · La vraie vigne', status: 'Publié' },
                { date: '30 août 2026', passage: 'Romains 8:31-39', theme: 'Une foi qui agit · Plus que vainqueurs', status: 'Publié' },
                { date: '29 août 2026', passage: 'Psaumes 23:1-6', theme: 'La paix qui garde · Le bon berger', status: 'Publié' },
                { date: '28 août 2026', passage: 'Matthieu 6:25-34', theme: 'Confiance au désert · Vaincre l’inquiétude', status: 'Brouillon' },
                { date: '27 août 2026', passage: 'Jacques 1:2-8', theme: 'Rester ferme · La persévérance', status: 'Publié' },
                { date: '26 août 2026', passage: 'Proverbes 3:5-8', theme: 'La source cachée · Confiance en Dieu', status: 'Publié' },
              ].map((plan, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    if (plan.passage.startsWith('Jean')) handleNavigatePassage('Jean', 15)
                    else if (plan.passage.startsWith('Romains')) handleNavigatePassage('Romains', 8)
                    else if (plan.passage.startsWith('Psaumes')) handleNavigatePassage('Psaumes', 23)
                    else handleNavigatePassage('Matthieu', 6)
                    setShowReadingPlanModal(false)
                    showToast(`Passage du ${plan.date} chargé`)
                  }}
                  className="flex items-center justify-between rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 p-3.5 text-xs cursor-pointer hover:border-[#004D43] hover:bg-[#EBFFF5] transition-all"
                >
                  <div>
                    <span className="font-black text-[#183132]">{plan.date}</span>
                    <p className="text-[#4e6b66] text-[11px] font-medium">{plan.theme}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-[#004D43]">{plan.passage}</span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 text-[10px] font-bold',
                        plan.status === 'Publié'
                          ? 'bg-[#EBFFF5] text-[#004D43] border border-[#27EAA6]/30'
                          : 'bg-[#FFF8E7] text-[#B45309] border border-amber-200',
                      )}
                    >
                      {plan.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
