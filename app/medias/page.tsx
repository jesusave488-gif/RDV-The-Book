'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Search,
  Plus,
  Link as LinkIcon,
  UploadCloud,
  Sparkles,
  Globe,
  Film,
  Music,
  ImageIcon,
  Crop,
  Trash2,
  ExternalLink,
  Eye,
  CheckCircle2,
  X,
  Play,
  Layers,
  FolderOpen,
  SlidersHorizontal,
  Tag,
  Check,
  Download,
  HardDrive,
  Info,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

export type MediaCategory =
  | 'Tout'
  | 'Images à la une'
  | 'Illustrations'
  | 'Fonds d\'ambiance'
  | 'Audio & Vidéo'

export type MediaType = 'image' | 'video' | 'audio'

export interface MediaItem {
  id: string
  title: string
  type: MediaType
  category: Exclude<MediaCategory, 'Tout'>
  thumb: string
  format: string
  tags: string[]
  usedIn: string
  url?: string
  platform?: string
}

const INITIAL_MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'm1',
    title: 'lever-de-soleil-calme.jpg',
    type: 'image',
    category: 'Images à la une',
    thumb: '/thumb-sunrise.png',
    format: '16:9 · 1.4 Mo',
    tags: ['prière', 'coucher de soleil'],
    usedIn: '31 août',
  },
  {
    id: 'm2',
    title: 'sentier-foret-paix.png',
    type: 'image',
    category: 'Images à la une',
    thumb: '/thumb-path.png',
    format: '16:9 · 2.1 Mo',
    tags: ['marche', 'foi'],
    usedIn: '30 août',
  },
  {
    id: 'm3',
    title: 'Chant de louange acoustique - RDV Jeunesse',
    type: 'video',
    category: 'Audio & Vidéo',
    thumb: '/thumb-sunrise.png',
    format: 'Vidéo · 3:42',
    tags: ['louange', 'adoration'],
    usedIn: '31 août (Étape 1)',
    platform: 'YouTube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
  {
    id: 'm4',
    title: 'feuillage-gouttes-lumiere.jpg',
    type: 'image',
    category: 'Illustrations',
    thumb: '/thumb-leaves.png',
    format: '16:9 · 980 Ko',
    tags: ['création', 'nature'],
    usedIn: '29 août',
  },
  {
    id: 'm5',
    title: 'cascade-eau-vive.jpg',
    type: 'image',
    category: 'Fonds d\'ambiance',
    thumb: '/thumb-water.png',
    format: '16:9 · 1.8 Mo',
    tags: ['source', 'rafraîchissement'],
    usedIn: '28 août',
  },
  {
    id: 'm6',
    title: 'Podcast : Pourquoi faire une pause aujourd\'hui ?',
    type: 'audio',
    category: 'Audio & Vidéo',
    thumb: '/thumb-path.png',
    format: 'Audio · 5:15',
    tags: ['podcast', 'méditation'],
    usedIn: '28 août (Étape 3)',
    platform: 'Audio',
  },
  {
    id: 'm7',
    title: 'horizon-doree-esperance.png',
    type: 'image',
    category: 'Images à la une',
    thumb: '/meditation-featured.png',
    format: '16:9 · 1.6 Mo',
    tags: ['espérance', 'matin'],
    usedIn: 'Non utilisé',
  },
  {
    id: 'm8',
    title: 'lumiere-dans-les-arbres.jpg',
    type: 'image',
    category: 'Illustrations',
    thumb: '/thumb-leaves.png',
    format: '16:9 · 1.1 Mo',
    tags: ['lumière', 'vérité'],
    usedIn: '27 août',
  },
  {
    id: 'm9',
    title: 'Témoignage : Suivre Jésus au quotidien en Afrique',
    type: 'video',
    category: 'Audio & Vidéo',
    thumb: '/meditation-featured.png',
    format: 'Vidéo · 4:10',
    tags: ['témoignage', 'jeunesse'],
    usedIn: 'Non utilisé',
    platform: 'YouTube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  },
]

export default function MediasPage() {
  const [items, setItems] = useState<MediaItem[]>(INITIAL_MEDIA_ITEMS)
  const [selectedCategory, setSelectedCategory] = useState<MediaCategory>('Tout')
  const [search, setSearch] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Modals
  const [showLinkModal, setShowLinkModal] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showAiModal, setShowAiModal] = useState(false)
  const [showStockModal, setShowStockModal] = useState(false)
  const [activePreviewItem, setActivePreviewItem] = useState<MediaItem | null>(null)

  // Link Modal States
  const [linkUrl, setLinkUrl] = useState('')
  const [linkName, setLinkName] = useState('')
  const [linkTags, setLinkTags] = useState('louange, vidéo')

  // Upload Modal States
  const [uploadProgress, setUploadProgress] = useState<number | null>(null)
  const [uploadedFileName, setUploadedFileName] = useState('')

  // AI Modal States
  const [aiPrompt, setAiPrompt] = useState(
    'Un chemin paisible au lever du soleil bordé de verdure et de lumière douce',
  )
  const [isAiGenerating, setIsAiGenerating] = useState(false)
  const [aiGeneratedList, setAiGeneratedList] = useState<string[]>([])

  // Stock Search States
  const [stockSearchQuery, setStockSearchQuery] = useState('nature lever de soleil')

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  // Categories with counts
  const categoryCounts = useMemo(() => {
    const counts: Record<MediaCategory, number> = {
      'Tout': items.length,
      'Images à la une': 0,
      'Illustrations': 0,
      'Fonds d\'ambiance': 0,
      'Audio & Vidéo': 0,
    }
    for (const item of items) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [items])

  // Filtered items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCategory =
        selectedCategory === 'Tout' || item.category === selectedCategory
      const q = search.toLowerCase().trim()
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.usedIn.toLowerCase().includes(q)
      return matchCategory && matchSearch
    })
  }, [items, selectedCategory, search])

  // Action Handlers
  function handleDeleteMedia(id: string, name: string) {
    setItems((prev) => prev.filter((item) => item.id !== id))
    showToast(`Média « ${name} » supprimé de la bibliothèque.`)
  }

  function handleAddByLink(e: React.FormEvent) {
    e.preventDefault()
    if (!linkUrl.trim()) return

    const newItem: MediaItem = {
      id: `link-${Date.now()}`,
      title: linkName.trim() || 'Vidéo multimédia importée',
      type: 'video',
      category: 'Audio & Vidéo',
      thumb: '/thumb-sunrise.png',
      format: 'Vidéo · Web',
      tags: linkTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      usedIn: 'Non utilisé',
      platform: 'YouTube',
      url: linkUrl,
    }

    setItems((prev) => [newItem, ...prev])
    setShowLinkModal(false)
    setLinkUrl('')
    setLinkName('')
    showToast('Lien multimédia ajouté avec succès !')
  }

  function handleSimulateUpload(fileName: string) {
    setUploadedFileName(fileName)
    setUploadProgress(10)
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return 100
        if (prev >= 90) {
          clearInterval(interval)
          setTimeout(() => {
            const newItem: MediaItem = {
              id: `upload-${Date.now()}`,
              title: fileName,
              type: fileName.endsWith('.mp3') ? 'audio' : 'image',
              category: fileName.endsWith('.mp3')
                ? 'Audio & Vidéo'
                : 'Images à la une',
              thumb: '/thumb-path.png',
              format: fileName.endsWith('.mp3') ? 'Audio · 3.2 Mo' : '16:9 · 1.9 Mo',
              tags: ['importé', 'récent'],
              usedIn: 'Non utilisé',
            }
            setItems((prevItems) => [newItem, ...prevItems])
            setUploadProgress(null)
            setShowUploadModal(false)
            showToast(`Fichier « ${fileName} » importé avec succès !`)
          }, 400)
          return 100
        }
        return prev + 25
      })
    }, 200)
  }

  function handleGenerateAi() {
    setIsAiGenerating(true)
    setAiGeneratedList([])
    setTimeout(() => {
      setIsAiGenerating(false)
      setAiGeneratedList([
        '/thumb-sunrise.png',
        '/thumb-path.png',
        '/thumb-water.png',
      ])
    }, 1200)
  }

  function handleAddAiImage(src: string) {
    const newItem: MediaItem = {
      id: `ai-${Date.now()}`,
      title: `illustration-ia-${Date.now().toString().slice(-4)}.png`,
      type: 'image',
      category: 'Illustrations',
      thumb: src,
      format: '16:9 · IA 2K',
      tags: ['généré-ia', 'paysage', 'spirituel'],
      usedIn: 'Non utilisé',
    }
    setItems((prev) => [newItem, ...prev])
    setShowAiModal(false)
    showToast('Illustration IA ajoutée à la médiathèque !')
  }

  function handleImportStock(name: string, src: string) {
    const newItem: MediaItem = {
      id: `stock-${Date.now()}`,
      title: `${name}.jpg`,
      type: 'image',
      category: 'Images à la une',
      thumb: src,
      format: '16:9 · Libre de droit',
      tags: ['stock', 'unsplash', 'nature'],
      usedIn: 'Non utilisé',
    }
    setItems((prev) => [newItem, ...prev])
    setShowStockModal(false)
    showToast(`Image « ${name} » importée depuis la banque libre !`)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4FAF6] text-[#183132] lg:flex-row selection:bg-[#D0FF71] selection:text-[#004D43]">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left: Heading */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                  Médiathèque
                </h1>
                <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#004D43]">
                  {items.length} ressources
                </span>
              </div>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Images à la une 16:9, illustrations des 4 étapes, enregistrements audio et vidéos
              </p>
            </div>

            {/* Center: Search */}
            <div className="relative w-full max-w-sm order-last sm:order-none">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]/60"
                aria-hidden
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher par titre, mot-clé ou date…"
                className="h-10 w-full rounded-2xl border border-[#d2ebe0] bg-white pl-10 pr-3.5 text-xs text-[#183132] outline-none transition-all placeholder:text-[#4e6b66]/50 focus:border-[#004D43] focus:ring-2 focus:ring-[#004D43]/15 shadow-2xs"
              />
            </div>

            {/* Right: Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <ThemeToggle />

              {/* Banques libres button */}
              <button
                type="button"
                onClick={() => setShowStockModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3 py-2 text-xs font-bold text-[#183132] transition-colors hover:border-[#004D43]/40 hover:bg-[#EBFFF5] shadow-2xs"
              >
                <Globe className="size-3.5 text-[#004D43]" />
                <span className="hidden sm:inline">Banques libres</span>
              </button>

              {/* Générer IA button */}
              <button
                type="button"
                onClick={() => setShowAiModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3 py-2 text-xs font-bold text-[#183132] transition-colors hover:border-[#27EAA6] hover:bg-[#E6FCF5] shadow-2xs"
              >
                <Sparkles className="size-3.5 text-[#00705a]" />
                <span className="hidden sm:inline">Générer IA</span>
              </button>

              {/* Ajouter par lien */}
              <button
                type="button"
                onClick={() => setShowLinkModal(true)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] px-3.5 py-2 text-xs font-bold text-[#004D43] transition-all hover:bg-[#EBFFF5]/80 shadow-2xs"
              >
                <LinkIcon className="size-3.5" />
                <span>Ajouter par lien</span>
              </button>

              {/* Importer un fichier */}
              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs transition-all hover:bg-[#183132] active:scale-[0.98]"
              >
                <UploadCloud className="size-4 text-[#D0FF71]" />
                <span>Importer un fichier</span>
              </button>
            </div>
          </div>
        </header>

        {/* BODY: Category Rail + Media Grid */}
        <div className="flex-1 flex flex-col md:flex-row">
          {/* LEFT: Category/Folder Rail */}
          <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-[#d2ebe0] bg-white p-4 sm:p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-[10.5px] font-black uppercase tracking-wider text-[#4e6b66] px-2">
                Dossiers & Catégories
              </p>

              <div className="flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
                {(
                  [
                    { label: 'Tout', icon: Layers },
                    { label: 'Images à la une', icon: ImageIcon },
                    { label: 'Illustrations', icon: Sparkles },
                    { label: 'Fonds d\'ambiance', icon: FolderOpen },
                    { label: 'Audio & Vidéo', icon: Film },
                  ] as const
                ).map(({ label, icon: Icon }) => {
                  const isSelected = selectedCategory === label
                  const count = categoryCounts[label]

                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setSelectedCategory(label)}
                      className={cn(
                        'flex shrink-0 items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-all text-left',
                        isSelected
                          ? 'bg-[#004D43] text-[#D0FF71] shadow-xs'
                          : 'text-[#183132]/80 hover:bg-[#F4FAF6] hover:text-[#004D43]',
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="size-4 shrink-0" />
                        <span>{label}</span>
                      </div>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-black',
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-[#F4FAF6] text-[#4e6b66] border border-[#d2ebe0]',
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Storage Quota & Guidelines */}
            <div className="mt-8 space-y-3 hidden md:block">
              {/* Storage Quota Widget */}
              <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#183132]">
                  <span className="flex items-center gap-1.5">
                    <HardDrive className="size-3.5 text-[#004D43]" />
                    Espace Stockage
                  </span>
                  <span className="text-[#004D43]">1.2 Go / 10 Go</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#d2ebe0]">
                  <div className="h-full bg-[#004D43] rounded-full" style={{ width: '12%' }} />
                </div>
                <p className="text-[10px] text-[#4e6b66]">
                  Optimisation WebP automatique activée
                </p>
              </div>

              {/* Format recommendation */}
              <div className="rounded-2xl border border-[#B8F5D8] bg-[#EBFFF5]/50 p-3.5 text-xs text-[#004D43]">
                <div className="flex items-center gap-2 font-bold mb-1">
                  <Crop className="size-3.5 text-[#004D43]" />
                  <span>Standard 16:9 Mobile</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#234b45]">
                  Les visuels au format <strong>16:9</strong> garantissent un rendu parfait sans coupure sur tous les smartphones des 14 pays.
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN AREA: Grid of Media Cards */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-base sm:text-lg font-black text-[#183132]">
                  {selectedCategory}
                </h2>
                <p className="text-xs text-[#4e6b66]">
                  {filteredItems.length} fichier{filteredItems.length > 1 ? 's' : ''} disponible{filteredItems.length > 1 ? 's' : ''}
                </p>
              </div>
              {search && (
                <span className="text-xs font-bold text-[#004D43] bg-[#EBFFF5] px-3 py-1 rounded-full border border-[#27EAA6]/30">
                  Filtre actif : « {search} »
                </span>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#d2ebe0] bg-white p-12 text-center">
                <p className="text-sm font-bold text-[#183132]">Aucun média trouvé</p>
                <p className="mt-1 text-xs text-[#4e6b66]">
                  Essayez d&apos;ajuster votre recherche ou importez un nouveau fichier multimédia.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory('Tout')
                  }}
                  className="mt-4 inline-flex items-center rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71]"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d2ebe0] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#004D43]/40 hover:shadow-md"
                  >
                    {/* Thumbnail & Overlays */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4FAF6]">
                      <Image
                        src={item.thumb}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      {/* Format Badge Top Left */}
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#183132] backdrop-blur-xs border border-[#d2ebe0] shadow-2xs">
                        {item.format}
                      </span>

                      {/* Video / YouTube Play overlay */}
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-opacity group-hover:bg-black/40">
                          <span className="grid size-11 place-items-center rounded-full bg-[#004D43] text-[#D0FF71] shadow-md transition-transform duration-200 group-hover:scale-110">
                            <Play className="size-5 fill-[#D0FF71] translate-x-0.5" />
                          </span>
                        </div>
                      )}

                      {/* Audio Icon overlay */}
                      {item.type === 'audio' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <span className="grid size-11 place-items-center rounded-full bg-[#004D43] text-[#D0FF71] shadow-md">
                            <Music className="size-5" />
                          </span>
                        </div>
                      )}

                      {/* Platform Badge */}
                      {item.platform && (
                        <span className="absolute right-3 bottom-3 rounded-lg bg-black/75 px-2 py-0.5 text-[10px] font-extrabold text-white backdrop-blur-xs">
                          {item.platform}
                        </span>
                      )}

                      {/* Hover Actions Top Right */}
                      <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                        {/* Preview / Play */}
                        <button
                          type="button"
                          onClick={() => setActivePreviewItem(item)}
                          title="Aperçu / Lecture"
                          aria-label="Aperçu"
                          className="grid size-8 place-items-center rounded-xl bg-white text-[#183132] shadow-xs backdrop-blur-xs transition-colors hover:bg-[#004D43] hover:text-[#D0FF71]"
                        >
                          <Eye className="size-3.5" />
                        </button>

                        {/* Recadrer (16:9) */}
                        {item.type === 'image' && (
                          <button
                            type="button"
                            onClick={() => {
                              setActivePreviewItem(item)
                            }}
                            title="Recadrer au format 16:9"
                            aria-label="Recadrer"
                            className="grid size-8 place-items-center rounded-xl bg-white text-[#183132] shadow-xs backdrop-blur-xs transition-colors hover:bg-[#004D43] hover:text-[#D0FF71]"
                          >
                            <Crop className="size-3.5" />
                          </button>
                        )}

                        {/* Delete */}
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia(item.id, item.title)}
                          title="Supprimer le média"
                          aria-label="Supprimer"
                          className="grid size-8 place-items-center rounded-xl bg-white text-[#183132] shadow-xs backdrop-blur-xs transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold leading-snug text-[#183132] line-clamp-1 group-hover:text-[#004D43] transition-colors">
                          {item.title}
                        </h3>

                        {/* Tags */}
                        <div className="mt-2 flex flex-wrap gap-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg bg-[#F4FAF6] border border-[#d2ebe0] px-2 py-0.5 text-[10px] font-semibold text-[#4e6b66]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Used in info */}
                      <div className="flex items-center justify-between border-t border-[#d2ebe0]/70 pt-2.5 text-xs">
                        <span className="text-[#4e6b66]">Utilisé dans :</span>
                        <span
                          className={cn(
                            'font-bold',
                            item.usedIn === 'Non utilisé'
                              ? 'text-[#4e6b66]/60'
                              : 'text-[#004D43] bg-[#EBFFF5] px-2 py-0.5 rounded-md border border-[#27EAA6]/30',
                          )}
                        >
                          {item.usedIn}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#27EAA6]/40 bg-white px-5 py-3.5 text-xs font-bold text-[#183132] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#004D43]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. MODAL: AJOUTER PAR LIEN */}
      {showLinkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <LinkIcon className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#183132]">Ajouter un lien multimédia</h3>
                  <p className="text-[11px] text-[#4e6b66]">YouTube, Vimeo, Podcast audio externe</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLinkModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleAddByLink} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#183132] mb-1">
                  Collez l&apos;URL de la ressource
                </label>
                <input
                  type="url"
                  required
                  value={linkUrl}
                  onChange={(e) => {
                    setLinkUrl(e.target.value)
                    if (!linkName && e.target.value.includes('youtube')) {
                      setLinkName('Vidéo YouTube inspirante')
                    }
                  }}
                  placeholder="https://youtu.be/..."
                  className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 px-3.5 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              {/* Live Preview affordance if link is present */}
              {linkUrl && (
                <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3 space-y-2">
                  <p className="text-[11px] font-bold text-[#004D43] flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-[#27EAA6]" />
                    Lien détecté · Aperçu du lecteur
                  </p>
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black/80 flex items-center justify-center text-white">
                    <Image
                      src="/thumb-sunrise.png"
                      alt="Aperçu vidéo"
                      fill
                      className="object-cover opacity-70"
                    />
                    <span className="relative z-10 grid size-12 place-items-center rounded-full bg-[#004D43] text-[#D0FF71] shadow-lg">
                      <Play className="size-6 fill-[#D0FF71] translate-x-0.5" />
                    </span>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#183132] mb-1">
                  Titre du média
                </label>
                <input
                  type="text"
                  value={linkName}
                  onChange={(e) => setLinkName(e.target.value)}
                  placeholder="Ex : Chant de louange – RDV Jeunesse"
                  className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 px-3.5 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#183132] mb-1">
                  Mots-clés / Tags (séparés par des virgules)
                </label>
                <input
                  type="text"
                  value={linkTags}
                  onChange={(e) => setLinkTags(e.target.value)}
                  placeholder="louange, foi, vidéo"
                  className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 px-3.5 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLinkModal(false)}
                  className="rounded-2xl border border-[#d2ebe0] px-4 py-2 text-xs font-bold text-[#4e6b66] hover:bg-[#F4FAF6]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#004D43] px-5 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
                >
                  Ajouter à la médiathèque
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. MODAL: IMPORTER UN FICHIER (DRAG & DROP) */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <UploadCloud className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#183132]">Importer un fichier</h3>
                  <p className="text-[11px] text-[#4e6b66]">Images (JPG, PNG, WEBP) ou Audio (MP3)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Drag and Drop Zone */}
            <div
              onClick={() => handleSimulateUpload('paysage-matinal-afrique.jpg')}
              className="cursor-pointer group flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#d2ebe0] hover:border-[#004D43] bg-[#F4FAF6]/50 hover:bg-[#EBFFF5]/40 p-8 text-center transition-all"
            >
              <span className="mb-3 grid size-14 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43] shadow-2xs group-hover:scale-105 transition-transform">
                <UploadCloud className="size-7" />
              </span>
              <p className="text-xs font-bold text-[#183132]">
                Glissez votre visuel ici ou <span className="text-[#004D43] underline">cliquez pour parcourir</span>
              </p>
              <p className="mt-1 text-[11px] text-[#4e6b66]">
                Format recommandé 16:9 · Poids maximal : 15 Mo
              </p>
            </div>

            {/* Upload Progress Simulation */}
            {uploadProgress !== null && (
              <div className="mt-4 space-y-1.5 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-3.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#183132]">
                  <span>Importation de {uploadedFileName}</span>
                  <span className="text-[#004D43]">{uploadProgress}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#d2ebe0]">
                  <div
                    className="h-full bg-gradient-to-r from-[#27EAA6] to-[#004D43] transition-all duration-200 rounded-full"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Quick sample files */}
            <div className="mt-4 border-t border-[#d2ebe0] pt-3">
              <p className="text-[11px] font-bold text-[#4e6b66] mb-2">Exemples de fichiers rapides :</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleSimulateUpload('aurore-esperance-2026.png')}
                  className="rounded-xl border border-[#d2ebe0] bg-white px-3 py-1 text-[11px] font-bold text-[#183132] hover:bg-[#EBFFF5]"
                >
                  + aurore-esperance-2026.png
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateUpload('meditation-audio-verset.mp3')}
                  className="rounded-xl border border-[#d2ebe0] bg-white px-3 py-1 text-[11px] font-bold text-[#183132] hover:bg-[#EBFFF5]"
                >
                  + meditation-audio-verset.mp3
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MODAL: GÉNÉRER UNE IMAGE (IA) */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#E6FCF5] text-[#00705a]">
                  <Sparkles className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#183132]">Générateur d&apos;illustrations bibliques (IA)</h3>
                  <p className="text-[11px] text-[#4e6b66]">Style contemplation, paysages paisibles et lumière pastorale</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#183132] mb-1">
                  Décrivez la scène contemplative à générer…
                </label>
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ex : Un berger marchant sur une colline verdoyante au coucher du soleil, style paisible et pur…"
                  className="w-full resize-none rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 p-3.5 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#004D43]">
                  <span className="size-2 rounded-full bg-[#27EAA6] animate-pulse" />
                  Format standardisé 16:9 haute résolution
                </div>
                <button
                  type="button"
                  disabled={isAiGenerating}
                  onClick={handleGenerateAi}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132] disabled:opacity-60"
                >
                  <Sparkles className="size-3.5" />
                  <span>{isAiGenerating ? 'Création en cours…' : 'Générer les options'}</span>
                </button>
              </div>

              {/* Generated Images Grid */}
              {aiGeneratedList.length > 0 && (
                <div className="border-t border-[#d2ebe0] pt-4 space-y-2">
                  <p className="text-xs font-bold text-[#183132]">Sélectionnez votre illustration :</p>
                  <div className="grid grid-cols-3 gap-3">
                    {aiGeneratedList.map((src, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleAddAiImage(src)}
                        className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d2ebe0] cursor-pointer hover:border-[#004D43] shadow-2xs"
                      >
                        <Image
                          src={src}
                          alt="Option IA"
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-bold">
                          Choisir
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL: BANQUES D'IMAGES LIBRES (UNSPLASH / PEXELS) */}
      {showStockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 max-h-[90vh] flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <Globe className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#183132]">Banques d&apos;images libres de droits</h3>
                  <p className="text-[11px] text-[#4e6b66]">Photos chrétiennes &amp; paysages naturels haute qualité</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowStockModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Search Stock */}
            <div className="relative mb-4">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]" />
              <input
                type="search"
                value={stockSearchQuery}
                onChange={(e) => setStockSearchQuery(e.target.value)}
                placeholder="Rechercher : prière, lumière, montagne, ciel, rivière…"
                className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] pl-10 pr-3 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
              />
            </div>

            {/* Curated Grid */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: 'Aurore paisible sur le lac', src: '/thumb-water.png' },
                  { name: 'Rayons de lumière en forêt', src: '/thumb-leaves.png' },
                  { name: 'Chemin bordé d\'arbres', src: '/thumb-path.png' },
                  { name: 'Lever de soleil doré', src: '/thumb-sunrise.png' },
                  { name: 'Horizon d\'espérance', src: '/meditation-featured.png' },
                  { name: 'Source d\'eau vive', src: '/thumb-water.png' },
                ].map((stock, i) => (
                  <div
                    key={i}
                    onClick={() => handleImportStock(stock.name, stock.src)}
                    className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] cursor-pointer hover:border-[#004D43] shadow-2xs"
                  >
                    <Image
                      src={stock.src}
                      alt={stock.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col justify-between p-3 transition-opacity text-white">
                      <span className="text-[11px] font-bold truncate">{stock.name}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#004D43] bg-white px-2.5 py-1 rounded-xl self-end shadow-xs">
                        <Download className="size-3" />
                        Importer
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. MODAL: APERÇU GRAND & RECADRAGE */}
      {activePreviewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#183132]">{activePreviewItem.title}</h3>
                <p className="text-xs text-[#4e6b66]">{activePreviewItem.format} · Utilisé dans : {activePreviewItem.usedIn}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePreviewItem(null)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Large Preview Media */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#d2ebe0] bg-black">
              <Image
                src={activePreviewItem.thumb}
                alt={activePreviewItem.title}
                fill
                className="object-contain"
              />

              {activePreviewItem.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <a
                    href={activePreviewItem.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-5 py-2.5 text-xs font-bold text-[#D0FF71] shadow-lg hover:bg-[#183132]"
                  >
                    <Play className="size-4 fill-[#D0FF71]" />
                    <span>Visionner sur {activePreviewItem.platform || 'YouTube'}</span>
                    <ExternalLink className="size-3.5 ml-1" />
                  </a>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#d2ebe0] pt-4 text-xs">
              <div className="flex items-center gap-1.5">
                <Tag className="size-3.5 text-[#4e6b66]" />
                <span className="text-[#4e6b66]">Tags :</span>
                {activePreviewItem.tags.map((t) => (
                  <span key={t} className="font-bold text-[#183132] bg-[#F4FAF6] border border-[#d2ebe0] px-2.5 py-0.5 rounded-lg">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    showToast('Visuel recadré au format 16:9 parfait.')
                    setActivePreviewItem(null)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3.5 py-2 font-bold text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43]"
                >
                  <Crop className="size-3.5 text-[#004D43]" />
                  <span>Recadrer (16:9)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActivePreviewItem(null)}
                  className="rounded-2xl bg-[#004D43] px-5 py-2 font-bold text-[#D0FF71]"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
