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
} from 'lucide-react'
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
    name: 'Segond 21',
    short: 'S21',
    desc: 'Traduction moderne, fidèle et accessible',
    badge: 'Recommandé RDV',
  },
  {
    code: 'BFC',
    name: 'Français Courant (BFC)',
    short: 'BFC',
    desc: 'Langage simple, fluide et direct pour la jeunesse',
  },
  {
    code: 'PDV',
    name: 'Parole de Vie (PDV)',
    short: 'PDV',
    desc: 'Vocabulaire facile à comprendre pour adolescents',
  },
  {
    code: 'BDS',
    name: 'Bible du Semeur (BDS)',
    short: 'BDS',
    desc: 'Style littéraire et contemporain très expressif',
  },
  {
    code: 'LSG',
    name: 'Louis Segond 1910',
    short: 'LSG',
    desc: 'Traduction historique et mémorisée',
  },
]

// BOOKS OF THE BIBLE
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
  { name: 'Psaumes', chapters: 150 },
  { name: 'Proverbes', chapters: 31 },
  { name: 'Ésaïe', chapters: 66 },
  { name: 'Jérémie', chapters: 52 },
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
  { name: 'Jacques', chapters: 5 },
  { name: '1 Pierre', chapters: 5 },
  { name: '1 Jean', chapters: 5 },
  { name: 'Apocalypse', chapters: 22 },
]

// RICH PASSAGES CORPUS
interface PassageData {
  book: string
  chapter: number
  title: string
  subtitle: string
  verses: { [version: string]: { num: number; text: string }[] }
}

const BIBLE_PASSAGES: Record<string, PassageData> = {
  'Jean-15': {
    book: 'Jean',
    chapter: 15,
    title: 'La vraie vigne et les sarments',
    subtitle: 'Demeurer en Jésus pour porter du fruit',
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
        { num: 3, text: 'Vous avez déjà été purifiés grâce à la parole que je vous ai dite.' },
        { num: 4, text: 'Demeurez unis à moi, comme moi je le suis à vous. Une branche ne peut pas porter de fruit par elle-même, sans être attachée à la vigne ; de même, vous ne le pouvez pas si vous ne demeurez pas unis à moi.' },
        { num: 5, text: 'Je suis la vigne, vous êtes les branches. Celui qui demeure uni à moi, et à qui je suis uni, porte beaucoup de fruit, car vous ne pouvez rien faire sans moi.' },
        { num: 6, text: 'Celui qui ne demeure pas uni à moi est jeté dehors, comme une branche coupée, et il sèche.' },
        { num: 7, text: 'Si vous demeurez unis à moi et que mes paroles restent en vous, demandez tout ce que vous voulez et cela vous sera accordé.' },
        { num: 8, text: 'Mon Père est glorifié si vous produisez beaucoup de fruit et si vous devenez ainsi mes disciples.' },
      ],
      PDV: [
        { num: 1, text: 'Jésus dit : « La vraie vigne, c’est moi, et mon Père est le vigneron.' },
        { num: 2, text: 'Toutes mes branches qui ne donnent pas de fruit, il les coupe. Celles qui donnent du fruit, il les nettoie pour qu’elles en donnent encore plus.' },
        { num: 4, text: 'Restez attachés à moi, comme moi je reste attaché à vous. Une branche ne peut pas donner de fruit toute seule sans rester sur la vigne. De même, vous ne pouvez pas donner de fruit si vous ne restez pas attachés à moi.' },
        { num: 5, text: 'La vigne, c’est moi, et vous, vous êtes les branches. Si quelqu’un reste attaché à moi et si je reste attaché à lui, il donne beaucoup de fruit. En effet, sans moi, vous ne pouvez rien faire.' },
      ],
    },
  },
  'Romains-8': {
    book: 'Romains',
    chapter: 8,
    title: 'La certitude de l’amour de Dieu',
    subtitle: 'Rien ne pourra nous séparer de son amour',
    verses: {
      S21: [
        { num: 31, text: 'Que dirons-nous donc de plus ? Si Dieu est pour nous, qui sera contre nous ?' },
        { num: 32, text: 'Lui qui n’a pas épargné son propre Fils, mais qui l’a livré pour nous tous, comment ne nous donnera-t-il pas aussi tout avec lui ?' },
        { num: 35, text: 'Qui nous séparera de l’amour de Christ ? Sera-ce la détresse, ou l’angoisse, ou la persécution, ou la faim, ou le dénuement, ou le péril, ou l’épée ?' },
        { num: 37, text: 'Mais dans toutes ces choses nous sommes plus que vainqueurs par celui qui nous a aimés.' },
        { num: 38, text: 'Car j’ai l’assurance que ni la mort ni la vie, ni les anges ni les dominations, ni les choses présentes ni les choses à venir,' },
        { num: 39, text: 'ni la hauteur, ni la profondeur, ni aucune autre créature ne pourra nous séparer de l’amour de Dieu manifesté en Jésus-Christ notre Seigneur.' },
      ],
      BFC: [
        { num: 31, text: 'Que pouvons-nous dire de plus ? Si Dieu est pour nous, qui peut être contre nous ?' },
        { num: 37, text: 'Mais dans tout cela, nous remportons la plus éclatante victoire par celui qui nous a aimés.' },
        { num: 38, text: 'Oui, j’ai la certitude que rien ne peut nous séparer de son amour : ni la mort, ni la vie, ni les anges, ni d’autres autorités célestes...' },
        { num: 39, text: 'Rien dans toute la création ne pourra nous séparer de l’amour que Dieu nous a montré en Jésus-Christ notre Seigneur.' },
      ],
    },
  },
  'Psaumes-23': {
    book: 'Psaumes',
    chapter: 23,
    title: 'L’Éternel est mon berger',
    subtitle: 'Un chant de confiance et de repos absolu',
    verses: {
      S21: [
        { num: 1, text: 'Psaume de David. L’Éternel est mon berger : je ne manquerai de rien.' },
        { num: 2, text: 'Il me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.' },
        { num: 3, text: 'Il restaure mon âme, il me conduit dans les sentiers de la justice, à cause de son nom.' },
        { num: 4, text: 'Quand je marche dans la vallée de l’ombre de la mort, je ne crains aucun mal, car tu es avec moi : ta houlette et ton bâton me rassurent.' },
        { num: 5, text: 'Tu dresses devant moi une table, en face de mes adversaires ; tu oins d’huile ma tête, et ma coupe déborde.' },
        { num: 6, text: 'Oui, le bonheur et la grâce m’accompagneront tous les jours de ma vie, et j’habiterai dans la maison de l’Éternel jusqu’à la fin de mes jours.' },
      ],
      BFC: [
        { num: 1, text: 'Le Seigneur est mon berger, je ne manquerai de rien.' },
        { num: 2, text: 'Il me fait reposer dans des champs d’herbe verte, il me conduit au bord des eaux calmes.' },
        { num: 3, text: 'Il me redonne des forces neuves, il me guide sur la bonne voie, car il est fidèle à lui-même.' },
        { num: 4, text: 'Même si je marche dans un ravin sombre, je ne crains aucun mal, Seigneur, car tu es avec moi.' },
      ],
    },
  },
  'Matthieu-6': {
    book: 'Matthieu',
    chapter: 6,
    title: 'Ne vous inquiétez pas',
    subtitle: 'Faire confiance au Père pour chaque jour',
    verses: {
      S21: [
        { num: 25, text: 'C’est pourquoi je vous dis : Ne vous inquiétez pas pour votre vie de ce que vous mangerez, ni pour votre corps de quoi vous serez vêtus. La vie n’est-elle pas plus que la nourriture, et le corps plus que le vêtement ?' },
        { num: 26, text: 'Regardez les oiseaux du ciel : ils ne sèment ni ne moissonnent, et ils n’amassent rien dans des greniers ; et votre Père céleste les nourrit. Ne valez-vous pas beaucoup plus qu’eux ?' },
        { num: 33, text: 'Cherchez premièrement le royaume et la justice de Dieu ; et toutes ces choses vous seront données par-dessus.' },
        { num: 34, text: 'Ne vous inquiétez donc pas du lendemain ; car le lendemain aura soin de lui-même. À chaque jour suffit sa peine.' },
      ],
      BFC: [
        { num: 25, text: 'Voilà pourquoi je vous dis : Ne vous inquiétez pas pour votre vie de ce que vous mangerez, ni pour votre corps de quoi vous l’habillerez.' },
        { num: 33, text: 'Préoccupez-vous d’abord du Royaume de Dieu et de ce qui est juste à ses yeux, et Dieu vous donnera tout le reste en plus.' },
        { num: 34, text: 'Ne vous inquiétez donc pas pour le lendemain : le lendemain s’inquiétera de lui-même. À chaque jour suffit sa peine.' },
      ],
    },
  },
}

// YOUTH THEMES
interface YouthTheme {
  id: string
  name: string
  icon: any
  count: string
  passageKey: string
  desc: string
}

const YOUTH_THEMES: YouthTheme[] = [
  {
    id: 't1',
    name: 'Identité & Valeur en Christ',
    icon: Sparkles,
    count: 'Romains 8:31-39',
    passageKey: 'Romains-8',
    desc: 'Comprendre qui nous sommes aux yeux de Dieu face aux pressions.',
  },
  {
    id: 't2',
    name: 'Relations & Amitié véritable',
    icon: Heart,
    count: 'Jean 15:1-13',
    passageKey: 'Jean-15',
    desc: 'L’amour fraternel et l’amitié sacrificielle.',
  },
  {
    id: 't3',
    name: 'Stress, Anxiété & Doutes',
    icon: Compass,
    count: 'Matthieu 6:25-34',
    passageKey: 'Matthieu-6',
    desc: 'Vaincre l’inquiétude pour l’avenir et trouver la paix.',
  },
  {
    id: 't4',
    name: 'Confiance & Repos dans l’épreuve',
    icon: Shield,
    count: 'Psaumes 23:1-6',
    passageKey: 'Psaumes-23',
    desc: 'Dieu est notre guide même dans les moments sombres.',
  },
]

export default function BiblesPage() {
  const router = useRouter()

  // Navigation states
  const [selectedBook, setSelectedBook] = useState('Jean')
  const [selectedChapter, setSelectedChapter] = useState(15)
  const [selectedVersion, setSelectedVersion] = useState('S21')
  const [selectedVerses, setSelectedVerses] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Pickers Modals / Dropdowns
  const [showBookPicker, setShowBookPicker] = useState(false)
  const [showChapterPicker, setShowChapterPicker] = useState(false)
  const [showVersionPicker, setShowVersionPicker] = useState(false)
  const [showCompareModal, setShowCompareModal] = useState(false)
  const [showReadingPlanModal, setShowReadingPlanModal] = useState(false)

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  // Active Passage Key
  const activeKey = `${selectedBook}-${selectedChapter}`
  const activePassage = BIBLE_PASSAGES[activeKey] || BIBLE_PASSAGES['Jean-15']
  const activeVersionData =
    BIBLE_VERSIONS.find((v) => v.code === selectedVersion) || BIBLE_VERSIONS[0]

  const currentVerses =
    activePassage.verses[selectedVersion] ||
    activePassage.verses['S21'] ||
    []

  // Verse Selection Toggle
  function toggleVerse(num: number) {
    setSelectedVerses((prev) =>
      prev.includes(num) ? prev.filter((v) => v !== num) : [...prev, num].sort((a, b) => a - b),
    )
  }

  // Format reference text for copying
  const formattedSelectedReference = useMemo(() => {
    if (selectedVerses.length === 0) return `${selectedBook} ${selectedChapter}`
    if (selectedVerses.length === 1) {
      return `${selectedBook} ${selectedChapter}:${selectedVerses[0]}`
    }
    const isConsecutive = selectedVerses.every(
      (val, i, arr) => i === 0 || val === arr[i - 1] + 1,
    )
    if (isConsecutive) {
      return `${selectedBook} ${selectedChapter}:${selectedVerses[0]}-${selectedVerses[selectedVerses.length - 1]}`
    }
    return `${selectedBook} ${selectedChapter}:${selectedVerses.join(', ')}`
  }, [selectedBook, selectedChapter, selectedVerses])

  function handleCopySelected() {
    const selectedTexts = currentVerses
      .filter((v) => selectedVerses.includes(v.num))
      .map((v) => `[${v.num}] ${v.text}`)
      .join('\n')

    const clipText = `« ${selectedTexts} »\n— ${formattedSelectedReference} (${selectedVersion})`
    navigator.clipboard?.writeText(clipText)
    showToast(`Passage « ${formattedSelectedReference} » copié dans le presse-papier !`)
  }

  function handleCreateMeditationWithPassage() {
    const title = `${selectedBook} ${selectedChapter}`
    router.push(`/editeur?title=${encodeURIComponent(title)}`)
  }

  function handleNavigatePassage(book: string, chapter: number) {
    setSelectedBook(book)
    setSelectedChapter(chapter)
    setSelectedVerses([])
    setShowBookPicker(false)
    setShowChapterPicker(false)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row text-foreground">
      {/* Sidebar with Bibles highlighted */}
      <DashboardSidebar />

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Title */}
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                Bibles
              </h1>
              <p className="text-xs text-muted-foreground font-medium">
                Explorateur biblique & Textes pour les méditations
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full max-w-sm order-last sm:order-none">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher : Jean 3:16, Romains 8, pardon, amour…"
                className="h-10 w-full rounded-xl border border-border bg-card pl-10 pr-3.5 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
              />
            </div>

            {/* Right Quick Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCompareModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:text-rdv-green shadow-2xs"
              >
                <Columns className="size-3.5 text-rdv-green" />
                <span className="hidden sm:inline">Comparer 2 versions</span>
              </button>

              <button
                type="button"
                onClick={() => setShowReadingPlanModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-green px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98]"
              >
                <Calendar className="size-3.5" />
                <span>Plan 365j</span>
              </button>
            </div>
          </div>
        </header>

        {/* NAVIGATION BAR: Book / Chapter / Version selector (YouVersion Style) */}
        <div className="border-b border-border/80 bg-card/80 px-4 py-3 sm:px-6 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left selectors group */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Book button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowBookPicker(!showBookPicker)
                    setShowChapterPicker(false)
                    setShowVersionPicker(false)
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-foreground hover:border-rdv-green hover:text-rdv-green shadow-2xs"
                >
                  <BookOpen className="size-3.5 text-rdv-green" />
                  <span>{selectedBook}</span>
                  <ChevronDown className="size-3 text-muted-foreground" />
                </button>

                {/* Book Picker Dropdown */}
                {showBookPicker && (
                  <div className="absolute left-0 top-full z-40 mt-2 w-80 rounded-2xl border border-border bg-card p-4 shadow-xl animate-in zoom-in-95">
                    <p className="mb-2 text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">
                      Nouveau Testament
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 mb-3">
                      {NT_BOOKS.map((b) => (
                        <button
                          key={b.name}
                          type="button"
                          onClick={() => handleNavigatePassage(b.name, 1)}
                          className={cn(
                            'rounded-lg px-2.5 py-1 text-left text-xs font-semibold transition-colors',
                            selectedBook === b.name
                              ? 'bg-rdv-green text-white'
                              : 'text-foreground hover:bg-rdv-green-soft hover:text-rdv-green',
                          )}
                        >
                          {b.name}
                        </button>
                      ))}
                    </div>

                    <p className="mb-2 text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground border-t border-border/60 pt-2">
                      Ancien Testament (Sélection)
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {OT_BOOKS.map((b) => (
                        <button
                          key={b.name}
                          type="button"
                          onClick={() => handleNavigatePassage(b.name, 1)}
                          className={cn(
                            'rounded-lg px-2.5 py-1 text-left text-xs font-semibold transition-colors',
                            selectedBook === b.name
                              ? 'bg-rdv-green text-white'
                              : 'text-foreground hover:bg-rdv-green-soft hover:text-rdv-green',
                          )}
                        >
                          {b.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Chapter button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowChapterPicker(!showChapterPicker)
                    setShowBookPicker(false)
                    setShowVersionPicker(false)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground hover:border-rdv-green hover:text-rdv-green shadow-2xs"
                >
                  <span>Chapitre {selectedChapter}</span>
                  <ChevronDown className="size-3 text-muted-foreground" />
                </button>

                {/* Chapter Picker Dropdown */}
                {showChapterPicker && (
                  <div className="absolute left-0 top-full z-40 mt-2 w-64 rounded-2xl border border-border bg-card p-3 shadow-xl animate-in zoom-in-95">
                    <p className="mb-2 text-[10.5px] font-bold text-muted-foreground">
                      Choisir un chapitre ({selectedBook})
                    </p>
                    <div className="grid grid-cols-5 gap-1.5 max-h-48 overflow-y-auto pr-1">
                      {Array.from({ length: 21 }, (_, i) => i + 1).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => {
                            setSelectedChapter(ch)
                            setSelectedVerses([])
                            setShowChapterPicker(false)
                          }}
                          className={cn(
                            'grid size-8 place-items-center rounded-lg text-xs font-bold transition-all',
                            selectedChapter === ch
                              ? 'bg-rdv-green text-white'
                              : 'hover:bg-rdv-green-soft hover:text-rdv-green text-foreground',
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rdv-green/40 bg-rdv-green-soft px-3 py-1.5 text-xs font-bold text-rdv-green shadow-2xs"
                >
                  <span>{activeVersionData.name}</span>
                  <ChevronDown className="size-3" />
                </button>

                {/* Version Picker Dropdown */}
                {showVersionPicker && (
                  <div className="absolute left-0 top-full z-40 mt-2 w-72 rounded-2xl border border-border bg-card p-2 shadow-xl animate-in zoom-in-95">
                    {BIBLE_VERSIONS.map((v) => (
                      <button
                        key={v.code}
                        type="button"
                        onClick={() => {
                          setSelectedVersion(v.code)
                          setShowVersionPicker(false)
                          showToast(`Traduction changée : ${v.name}`)
                        }}
                        className={cn(
                          'flex w-full flex-col rounded-xl p-2.5 text-left transition-colors',
                          selectedVersion === v.code
                            ? 'bg-rdv-green-soft text-rdv-green font-bold'
                            : 'hover:bg-muted text-foreground',
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold">{v.name}</span>
                          {v.badge && (
                            <span className="rounded-full bg-rdv-green px-2 py-0.5 text-[9.5px] font-bold text-white">
                              {v.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-[10.5px] text-muted-foreground font-normal mt-0.5">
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
                className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground shadow-2xs"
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
                className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground shadow-2xs"
              >
                <span className="hidden sm:inline">Suivant</span>
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* MAIN BODY: Reading Area + Right Sidebar */}
        <div className="flex-1 flex flex-col xl:flex-row">
          {/* CENTER: Bible Reader Area */}
          <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-4xl mx-auto w-full relative">
            {/* Passage Header */}
            <div className="mb-6 border-b border-border/80 pb-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-rdv-green-soft px-3 py-1 text-xs font-bold text-rdv-green">
                  {selectedBook} {selectedChapter} · {activeVersionData.short}
                </span>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Volume2 className="size-4 text-rdv-green" />
                  <span>Audio disponible</span>
                </div>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {activePassage.title}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                {activePassage.subtitle}
              </p>
            </div>

            {/* Instruction Tip */}
            <div className="mb-6 flex items-center gap-2 rounded-xl bg-rdv-green-soft/50 border border-rdv-green/20 px-3.5 py-2 text-xs text-rdv-green">
              <Sparkles className="size-3.5 shrink-0" />
              <span>
                <strong>Astuce YouVersion :</strong> Cliquez sur un ou plusieurs versets pour les surligner, les copier ou créer une méditation directement.
              </span>
            </div>

            {/* Scripture Verses Typography */}
            <div className="space-y-4 text-base leading-relaxed text-foreground font-serif">
              {currentVerses.map((v) => {
                const isSelected = selectedVerses.includes(v.num)

                return (
                  <div
                    key={v.num}
                    onClick={() => toggleVerse(v.num)}
                    className={cn(
                      'group flex items-start gap-2.5 rounded-xl p-2.5 transition-all cursor-pointer select-none',
                      isSelected
                        ? 'bg-rdv-green-soft border-l-4 border-rdv-green font-medium text-foreground shadow-2xs'
                        : 'hover:bg-muted/50 border-l-4 border-transparent',
                    )}
                  >
                    {/* Verse Number in green superscript */}
                    <span
                      className={cn(
                        'text-xs font-bold font-sans select-none shrink-0 mt-1',
                        isSelected ? 'text-rdv-green font-black' : 'text-rdv-green/70',
                      )}
                    >
                      {v.num}
                    </span>

                    {/* Verse Text */}
                    <p className="text-base sm:text-lg leading-relaxed">{v.text}</p>
                  </div>
                )
              })}
            </div>
          </main>

          {/* RIGHT SIDEBAR: Youth Themes & Reading Plans */}
          <aside className="w-full xl:w-80 shrink-0 border-t xl:border-t-0 xl:border-l border-border/80 bg-card/60 p-5 space-y-6">
            {/* Youth Themes Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Flame className="size-4 text-rdv-orange" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Thématiques Jeunesse
                </h3>
              </div>
              <p className="text-[11px] text-muted-foreground mb-3">
                Passages bibliques clés recommandés pour les jeunes chrétiens :
              </p>

              <div className="space-y-2">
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
                      className="flex w-full flex-col rounded-2xl border border-border/80 bg-background/80 p-3 text-left transition-all hover:border-rdv-green/40 hover:bg-rdv-green-soft hover:shadow-2xs group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="grid size-6 place-items-center rounded-md bg-rdv-green-soft text-rdv-green group-hover:bg-rdv-green group-hover:text-white transition-colors">
                            <Icon className="size-3.5" />
                          </span>
                          <span className="text-xs font-bold text-foreground group-hover:text-rdv-green">
                            {theme.name}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1 text-[10.5px] text-muted-foreground leading-snug">
                        {theme.desc}
                      </p>
                      <span className="mt-2 text-[10.5px] font-bold text-rdv-green self-end">
                        {theme.count} →
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Quick Bible Stats for RDV App */}
            <div className="rounded-2xl border border-border/80 bg-background/80 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between font-semibold">
                <span className="text-muted-foreground">Version active pour l&apos;app :</span>
                <span className="font-bold text-rdv-green">Segond 21</span>
              </div>
              <div className="flex items-center justify-between font-semibold">
                <span className="text-muted-foreground">Lectures 2026 :</span>
                <span className="font-bold text-foreground">365 passages</span>
              </div>
            </div>
          </aside>
        </div>

        {/* FLOATING ACTION TOOLBAR (When Verses are selected) */}
        {selectedVerses.length > 0 && (
          <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-2xl border border-rdv-green/40 bg-card px-5 py-3 shadow-2xl animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center gap-2 border-r border-border pr-3">
              <span className="grid size-6 place-items-center rounded-full bg-rdv-green text-xs font-black text-white">
                {selectedVerses.length}
              </span>
              <span className="text-xs font-bold text-foreground">
                {formattedSelectedReference}
              </span>
            </div>

            {/* Copy button */}
            <button
              type="button"
              onClick={handleCopySelected}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-green px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
            >
              <Copy className="size-3.5" />
              <span>Copier pour l&apos;Éditeur</span>
            </button>

            {/* Create Meditation with this passage */}
            <button
              type="button"
              onClick={handleCreateMeditationWithPassage}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-orange px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rdv-orange/90"
            >
              <Plus className="size-3.5" />
              <span>Créer une méditation</span>
            </button>

            {/* Clear button */}
            <button
              type="button"
              onClick={() => setSelectedVerses([])}
              className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
              title="Tout désélectionner"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-rdv-green/40 bg-card px-5 py-3.5 text-xs font-semibold text-foreground shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-rdv-green" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. MODAL: COMPARER 2 VERSIONS (CÔTE À CÔTE) */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-4xl rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 max-h-[88vh] flex flex-col">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Comparaison parallèle de versions · {selectedBook} {selectedChapter}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Comparez Segond 21 (fidèle) et Français Courant (adapté jeunesse)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto pr-1">
              {/* Left Version: S21 */}
              <div className="rounded-2xl border border-border bg-background p-4 space-y-3">
                <span className="rounded-full bg-rdv-green px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                  Segond 21 (S21)
                </span>
                <div className="space-y-3 text-xs leading-relaxed font-serif">
                  {(activePassage.verses['S21'] || []).slice(0, 8).map((v) => (
                    <p key={v.num}>
                      <strong className="text-rdv-green font-sans mr-1">{v.num}</strong>
                      {v.text}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right Version: BFC */}
              <div className="rounded-2xl border border-border bg-background p-4 space-y-3">
                <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                  Français Courant (BFC)
                </span>
                <div className="space-y-3 text-xs leading-relaxed font-serif">
                  {(activePassage.verses['BFC'] || activePassage.verses['S21'] || []).slice(0, 8).map((v) => (
                    <p key={v.num}>
                      <strong className="text-blue-600 font-sans mr-1">{v.num}</strong>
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
          <div className="w-full max-w-2xl rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 max-h-[85vh] flex flex-col">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Plan de Lecture Biblique Annuel (2026)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Correspondance des passages quotidiens pour l&apos;équipe éditoriale
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReadingPlanModal(false)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {[
                { date: '31 août 2026', passage: 'Jean 15:1-17', theme: 'Choix radical · La vraie vigne', status: 'Publié' },
                { date: '30 août 2026', passage: 'Romains 8:31-39', theme: 'L’amour indéfectible', status: 'Publié' },
                { date: '29 août 2026', passage: 'Psaumes 23:1-6', theme: 'Le bon berger', status: 'Publié' },
                { date: '28 août 2026', passage: 'Matthieu 6:25-34', theme: 'Vaincre l’inquiétude', status: 'Brouillon' },
                { date: '27 août 2026', passage: 'Jacques 1:2-8', theme: 'La persévérance dans la foi', status: 'Publié' },
                { date: '26 août 2026', passage: 'Proverbes 3:5-8', theme: 'Confiance totale en Dieu', status: 'Publié' },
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
                  className="flex items-center justify-between rounded-xl border border-border bg-background p-3 text-xs cursor-pointer hover:border-rdv-green hover:bg-rdv-green-soft transition-colors"
                >
                  <div>
                    <span className="font-bold text-foreground">{plan.date}</span>
                    <p className="text-muted-foreground text-[11px]">{plan.theme}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-rdv-green">{plan.passage}</span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-bold',
                        plan.status === 'Publié'
                          ? 'bg-rdv-green-soft text-rdv-green'
                          : 'bg-rdv-orange-soft text-rdv-orange',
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
