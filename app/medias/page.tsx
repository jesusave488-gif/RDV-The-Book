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
  Eye,
  CheckCircle2,
  X,
  Play,
  Layers,
  FolderOpen,
  Check,
  Download,
  HardDrive,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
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
    tags: ['prière', 'matin'],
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
    tags: ['source', 'paix'],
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
    tags: ['espérance', 'lumière'],
    usedIn: 'Non utilisé',
  },
  {
    id: 'm8',
    title: 'lumiere-dans-les-arbres.jpg',
    type: 'image',
    category: 'Illustrations',
    thumb: '/thumb-leaves.png',
    format: '16:9 · 1.1 Mo',
    tags: ['vérité', 'parole'],
    usedIn: '27 août',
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

  function handleDeleteMedia(id: string, name: string) {
    setItems((prev) => prev.filter((item) => item.id !== id))
    showToast(`Média « ${name} » retiré.`)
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
    showToast('Lien multimédia ajouté à la bibliothèque.')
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
            showToast(`Fichier « ${fileName} » importé avec succès.`)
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
    showToast('Illustration IA ajoutée à la médiathèque.')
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
    showToast(`Image « ${name} » importée depuis la banque libre.`)
  }

  return (
    <div className="landing flex min-h-dvh flex-col bg-[#FBFBFD] text-[var(--ink)] lg:flex-row">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar Glassmorphism */}
        <header className="glass-nav sticky top-0 z-30 px-5 py-3">
          <div className="mx-auto flex flex-wrap items-center justify-between gap-3 max-w-[1560px]">
            {/* Left Header */}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="headline text-[22px] sm:text-[24px] tracking-tight">
                  Médiathèque
                </h1>
                <span className="rounded-full bg-[var(--paper)] border border-[var(--hairline)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-2)]">
                  {items.length} ressources
                </span>
              </div>
              <p className="text-[12px] text-[var(--ink-3)]">
                Visuels 16:9, illustrations et audios des 365 méditations
              </p>
            </div>

            {/* Search Pill */}
            <div className="relative order-last w-full min-w-0 flex-1 sm:order-none sm:w-auto max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-[var(--ink-3)]"
                aria-hidden
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher par titre, mot-clé ou jour…"
                className="h-9 w-full rounded-full border border-[var(--hairline)] bg-white/80 pl-9 pr-3.5 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-3)] outline-none transition-all focus:border-[#3C76F1] focus:bg-white focus:ring-4 focus:ring-[#3C76F1]/10"
              />
            </div>

            {/* Action Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowStockModal(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white px-3.5 text-[12px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)]/20 shadow-2xs"
              >
                <Globe className="size-3.5 text-[#3C76F1]" />
                <span className="hidden sm:inline">Banques libres</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAiModal(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white px-3.5 text-[12px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)]/20 shadow-2xs"
              >
                <Sparkles className="size-3.5 text-[#10CFC9]" />
                <span className="hidden sm:inline">Générer IA</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLinkModal(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white px-3.5 text-[12px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)]/20 shadow-2xs"
              >
                <LinkIcon className="size-3.5 text-[var(--ink-3)]" />
                <span>Lien web</span>
              </button>

              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#3C76F1] px-4 text-[13px] font-medium text-white shadow-[0_4px_12px_-2px_rgba(60,118,241,0.35)] transition-all hover:bg-[#2F66DB] active:scale-[0.98]"
              >
                <UploadCloud className="size-3.5 text-white" />
                <span>Importer</span>
              </button>
            </div>
          </div>
        </header>

        {/* Content Body: Folder Rail + Card Grid */}
        <div className="flex-1 flex flex-col md:flex-row">
          {/* Categories Sidebar */}
          <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-[var(--hairline)] bg-white/60 p-4 sm:p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">
                Catégories
              </p>

              <div className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1 md:pb-0 scrollbar-none">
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
                      className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all text-left ${
                        isSelected
                          ? 'bg-[var(--ink)] text-white shadow-xs'
                          : 'text-[var(--ink-2)] hover:bg-[var(--paper)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="size-4 shrink-0" />
                        <span>{label}</span>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.2 text-[10px] font-semibold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-[var(--paper)] text-[var(--ink-3)]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Storage Quota Widget */}
            <div className="mt-8 space-y-3 hidden md:block border-t border-[var(--hairline)] pt-4">
              <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--ink)]">
                  <span className="flex items-center gap-1.5">
                    <HardDrive className="size-3 text-[#3C76F1]" />
                    Stockage LLB
                  </span>
                  <span className="text-[#3C76F1]">1.2 / 10 Go</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E8EE]">
                  <div className="h-full bg-[#3C76F1] rounded-full" style={{ width: '12%' }} />
                </div>
                <p className="text-[10px] text-[var(--ink-3)]">
                  Format 16:9 optimisé automatiquement
                </p>
              </div>
            </div>
          </aside>

          {/* Main Grid Area */}
          <main className="flex-1 p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-[17px] font-semibold text-[var(--ink)]">
                  {selectedCategory}
                </h2>
                <p className="text-[12px] text-[var(--ink-3)]">
                  {filteredItems.length} fichier(s)
                </p>
              </div>
              {search && (
                <span className="text-[12px] font-medium text-[#3C76F1] bg-[#ECF1FE] px-3 py-1 rounded-full">
                  Filtre : « {search} »
                </span>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-[var(--hairline)] bg-white p-12 text-center">
                <p className="text-[14px] font-semibold text-[var(--ink)]">Aucun média trouvé</p>
                <p className="mt-1 text-[12px] text-[var(--ink-3)]">
                  Ajustez vos filtres ou importez une nouvelle ressource.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory('Tout')
                  }}
                  className="mt-4 inline-flex items-center rounded-full bg-[#3C76F1] px-4 py-1.5 text-[12px] font-medium text-white shadow-xs"
                >
                  Réinitialiser
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--hairline)] bg-white shadow-[0_4px_16px_-4px_rgba(11,22,48,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--ink)]/15 hover:shadow-[0_12px_32px_-8px_rgba(11,22,48,0.08)]"
                  >
                    {/* Media Thumbnail */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--paper)]">
                      <Image
                        src={item.thumb}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--ink)] backdrop-blur-md shadow-xs">
                        {item.format}
                      </span>

                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors">
                          <span className="grid size-10 place-items-center rounded-full bg-[#3C76F1] text-white shadow-md transition-transform group-hover:scale-110">
                            <Play className="size-4.5 fill-white translate-x-0.5" />
                          </span>
                        </div>
                      )}

                      {item.type === 'audio' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <span className="grid size-10 place-items-center rounded-full bg-[#3C76F1] text-white shadow-md">
                            <Music className="size-4.5" />
                          </span>
                        </div>
                      )}

                      {/* Hover Actions Apple style */}
                      <div className="absolute right-2.5 top-2.5 z-20 flex items-center gap-1.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => setActivePreviewItem(item)}
                          title="Aperçu"
                          className="grid size-7 place-items-center rounded-full bg-white/95 text-[var(--ink)] shadow-xs hover:scale-110 transition-transform"
                        >
                          <Eye className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia(item.id, item.title)}
                          title="Supprimer"
                          className="grid size-7 place-items-center rounded-full bg-white/95 text-[var(--ink-3)] shadow-xs hover:text-[#FF4040] hover:scale-110 transition-transform"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-3.5 flex flex-col justify-between flex-1 space-y-2">
                      <div>
                        <h3 className="truncate text-[13px] font-semibold text-[var(--ink)] group-hover:text-[#3C76F1] transition-colors">
                          {item.title}
                        </h3>

                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-[var(--paper)] px-1.5 py-0.2 text-[10px] text-[var(--ink-3)] border border-[var(--hairline)]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-2 text-[11px] text-[var(--ink-3)]">
                        <span>Utilisé :</span>
                        <span className={item.usedIn !== 'Non utilisé' ? 'font-semibold text-[#3C76F1]' : ''}>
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
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--ink)] px-5 py-2.5 text-[13px] font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <Check className="size-4 text-[#1DB954]" strokeWidth={2.5} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. MODAL: LIEN MULTIMÉDIA */}
      {showLinkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[28px] border border-[var(--hairline)] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-[var(--ink)]">Ajouter un lien multimédia</h3>
              <button
                type="button"
                onClick={() => setShowLinkModal(false)}
                className="grid size-7 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleAddByLink} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)] mb-1">
                  URL (YouTube, Vimeo, Podcast)
                </label>
                <input
                  type="url"
                  required
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://youtu.be/..."
                  className="h-11 w-full rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] px-3.5 text-[13px] text-[var(--ink)] outline-none focus:border-[#3C76F1] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)] mb-1">
                  Titre du média
                </label>
                <input
                  type="text"
                  value={linkName}
                  onChange={(e) => setLinkName(e.target.value)}
                  placeholder="Ex : Chant de louange acoustique"
                  className="h-11 w-full rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] px-3.5 text-[13px] text-[var(--ink)] outline-none focus:border-[#3C76F1] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)] mb-1">
                  Mots-clés (séparés par des virgules)
                </label>
                <input
                  type="text"
                  value={linkTags}
                  onChange={(e) => setLinkTags(e.target.value)}
                  placeholder="louange, foi, vidéo"
                  className="h-11 w-full rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] px-3.5 text-[13px] text-[var(--ink)] outline-none focus:border-[#3C76F1] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLinkModal(false)}
                  className="rounded-full px-4 py-2 text-[13px] font-medium text-[var(--ink-3)] hover:text-[var(--ink)]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#3C76F1] px-5 py-2 text-[13px] font-medium text-white shadow-xs hover:bg-[#2F66DB]"
                >
                  Ajouter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. MODAL: IMPORTER UN FICHIER */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[28px] border border-[var(--hairline)] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-[var(--ink)]">Importer un fichier</h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="grid size-7 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div
              onClick={() => handleSimulateUpload('paysage-matinal-afrique.jpg')}
              className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--hairline)] hover:border-[#3C76F1] bg-[var(--paper)] p-8 text-center transition-all"
            >
              <UploadCloud className="size-8 text-[#3C76F1] mb-2" />
              <p className="text-[13px] font-semibold text-[var(--ink)]">
                Glissez votre visuel ici ou <span className="text-[#3C76F1] underline">cliquez</span>
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-3)]">
                Format standard 16:9 recommandé · Max 15 Mo
              </p>
            </div>

            {uploadProgress !== null && (
              <div className="mt-4 space-y-1.5 rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] p-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-[var(--ink)]">
                  <span>Importation en cours…</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E8EE]">
                  <div className="h-full bg-[#3C76F1] rounded-full" style={{ width: `${uploadProgress}%` }} />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. MODAL: GÉNÉRATEUR IA */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-[28px] border border-[var(--hairline)] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-[#10CFC9]" />
                <h3 className="text-[16px] font-bold text-[var(--ink)]">Générateur d’illustrations IA</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="grid size-7 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)] mb-1">
                  Description de la scène biblique
                </label>
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="w-full resize-none rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] p-3 text-[13px] text-[var(--ink)] outline-none focus:border-[#3C76F1] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[var(--ink-3)]">Ratio 16:9 haute résolution</span>
                <button
                  type="button"
                  disabled={isAiGenerating}
                  onClick={handleGenerateAi}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3C76F1] px-4 py-2 text-[12px] font-medium text-white shadow-xs hover:bg-[#2F66DB] disabled:opacity-60"
                >
                  <Sparkles className="size-3.5" />
                  <span>{isAiGenerating ? 'Génération…' : 'Générer les options'}</span>
                </button>
              </div>

              {aiGeneratedList.length > 0 && (
                <div className="border-t border-[var(--hairline)] pt-3 space-y-2">
                  <p className="text-[11px] font-semibold text-[var(--ink-3)] uppercase tracking-wider">
                    Options générées :
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {aiGeneratedList.map((src, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleAddAiImage(src)}
                        className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--hairline)] cursor-pointer hover:border-[#3C76F1]"
                      >
                        <Image
                          src={src}
                          alt="Option IA"
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[11px] font-semibold transition-opacity">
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

      {/* 4. MODAL: BANQUES LIBRES */}
      {showStockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-[28px] border border-[var(--hairline)] bg-white p-6 shadow-2xl animate-in zoom-in-95 max-h-[85vh] flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="size-4 text-[#3C76F1]" />
                <h3 className="text-[16px] font-bold text-[var(--ink)]">Banques libres de droits</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowStockModal(false)}
                className="grid size-7 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative mb-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[var(--ink-3)]" />
              <input
                type="search"
                value={stockSearchQuery}
                onChange={(e) => setStockSearchQuery(e.target.value)}
                placeholder="Rechercher des photos naturelles…"
                className="h-10 w-full rounded-full border border-[var(--hairline)] bg-[var(--paper)] pl-8 pr-3 text-[12px] text-[var(--ink)] outline-none focus:border-[#3C76F1]"
              />
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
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
                    className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--hairline)] cursor-pointer hover:border-[#3C76F1]"
                  >
                    <Image
                      src={stock.src}
                      alt={stock.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col justify-between p-2.5 transition-opacity text-white">
                      <span className="text-[10px] font-semibold truncate">{stock.name}</span>
                      <span className="self-end rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#3C76F1]">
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

      {/* 5. MODAL: APERÇU / QUICKLOOK */}
      {activePreviewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-[32px] border border-white/20 bg-white/95 p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-[16px] font-bold text-[var(--ink)]">{activePreviewItem.title}</h3>
                <p className="text-[12px] text-[var(--ink-3)]">
                  {activePreviewItem.format} · {activePreviewItem.usedIn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePreviewItem(null)}
                className="grid size-7 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-black">
              <Image
                src={activePreviewItem.thumb}
                alt={activePreviewItem.title}
                fill
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-1.5">
                {activePreviewItem.tags.map((t) => (
                  <span key={t} className="rounded-md bg-[var(--paper)] px-2 py-0.5 text-[11px] text-[var(--ink-3)]">
                    #{t}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  showToast('Image sélectionnée pour vos prochaines méditations.')
                  setActivePreviewItem(null)
                }}
                className="rounded-full bg-[#3C76F1] px-5 py-2 text-[13px] font-medium text-white shadow-xs hover:bg-[#2F66DB]"
              >
                Utiliser ce visuel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
