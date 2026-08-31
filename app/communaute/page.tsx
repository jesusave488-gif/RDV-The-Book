'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  MessageSquareHeart,
  Search,
  CheckCircle2,
  X,
  Star,
  ShieldCheck,
  Heart,
  Send,
  Sparkles,
  Filter,
  Flame,
  Globe,
  Trash2,
  Check,
  MessageCircle,
  Clock,
  Pin,
  ChevronDown,
  UserCheck,
  Bell,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

export type CommunityTab = 'pending' | 'approved' | 'prayers' | 'pinned'

export interface ReflectionItem {
  id: string
  author: string
  age: number
  city: string
  country: string
  flag: string
  meditationTitle: string
  meditationDate: string
  step: 'Médite' | 'Vis-le'
  content: string
  status: 'pending' | 'approved' | 'rejected'
  isPinned?: boolean
  likes: number
  dateSubmitted: string
}

export interface PrayerItem {
  id: string
  author: string
  age: number
  city: string
  country: string
  flag: string
  subject: string
  prayerCount: number
  prayedByLeague: boolean
  dateSubmitted: string
}

const INITIAL_REFLECTIONS: ReflectionItem[] = [
  {
    id: 'r1',
    author: 'Samuel Agossou',
    age: 19,
    city: 'Cotonou',
    country: 'Bénin',
    flag: '🇧🇯',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    step: 'Médite',
    content:
      'Ce passage sur la vraie vigne et les sarments m’a profondément parlé. J’ai compris que je ne peux rien porter par moi-même. J’ai décidé de couper une fréquentation toxique dans mon quartier pour rester fermement attaché à Jésus.',
    status: 'pending',
    isPinned: false,
    likes: 18,
    dateSubmitted: 'Il y a 25 min',
  },
  {
    id: 'r2',
    author: 'Esther Kouamé',
    age: 21,
    city: 'Abidjan',
    country: 'Côte d’Ivoire',
    flag: '🇨🇮',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    step: 'Vis-le',
    content:
      'Vivre radicalement pour Christ dans ma promo à l’université, ce n’est pas facile tous les jours avec les moqueries, mais la paix qu’Il donne dépasse tout. Mon défi aujourd’hui : assumer ma foi en public.',
    status: 'approved',
    isPinned: true,
    likes: 42,
    dateSubmitted: 'Il y a 1h',
  },
  {
    id: 'r3',
    author: 'David Mulumba',
    age: 18,
    city: 'Kinshasa',
    country: 'RDC',
    flag: '🇨🇩',
    meditationTitle: 'Rien ne nous séparera',
    meditationDate: '30 août 2026',
    step: 'Médite',
    content:
      'Malgré les difficultés financières de ma famille et mes doutes sur l’avenir, ce verset de Romains 8 me donne l’assurance absolue que Dieu est avec nous.',
    status: 'approved',
    isPinned: false,
    likes: 29,
    dateSubmitted: 'Hier',
  },
  {
    id: 'r4',
    author: 'Sarah Tchakounté',
    age: 20,
    city: 'Yaoundé',
    country: 'Cameroun',
    flag: '🇨🇲',
    meditationTitle: 'L’Éternel est mon berger',
    meditationDate: '29 août 2026',
    step: 'Médite',
    content:
      'J’ai fait la pause de 1 minute en silence comme l’application le propose avant de lire : mon stress s’est apaisé avant mes examens. Merci pour cette étape !',
    status: 'pending',
    isPinned: false,
    likes: 14,
    dateSubmitted: 'Il y a 3h',
  },
  {
    id: 'r5',
    author: 'Paul Mensah',
    age: 22,
    city: 'Lomé',
    country: 'Togo',
    flag: '🇹🇬',
    meditationTitle: 'Vaincre l’inquiétude',
    meditationDate: '28 août 2026',
    step: 'Vis-le',
    content:
      'Le défi du jour m’a poussé à partager mon repas avec un jeune mendiant près de notre église. La joie ressentie était immense.',
    status: 'approved',
    isPinned: true,
    likes: 56,
    dateSubmitted: 'Il y a 2 jours',
  },
]

const INITIAL_PRAYERS: PrayerItem[] = [
  {
    id: 'p1',
    author: 'Grace Nikiema',
    age: 17,
    city: 'Ouagadougou',
    country: 'Burkina Faso',
    flag: '🇧🇫',
    subject:
      'Priez pour mes épreuves du baccalauréat la semaine prochaine et la paix dans ma famille.',
    prayerCount: 48,
    prayedByLeague: true,
    dateSubmitted: 'Il y a 40 min',
  },
  {
    id: 'p2',
    author: 'Jonathan Diop',
    age: 23,
    city: 'Dakar',
    country: 'Sénégal',
    flag: '🇸🇳',
    subject:
      'Sujet de prière pour trouver un stage professionnel et rester ferme dans ma foi face aux tentations au travail.',
    prayerCount: 31,
    prayedByLeague: false,
    dateSubmitted: 'Il y a 2h',
  },
  {
    id: 'p3',
    author: 'Ruth Mengue',
    age: 19,
    city: 'Libreville',
    country: 'Gabon',
    flag: '🇬🇦',
    subject:
      'Ma maman est hospitalisée depuis 3 jours. S’il vous plaît, portez-la en prière pour sa guérison rapide et complète.',
    prayerCount: 74,
    prayedByLeague: true,
    dateSubmitted: 'Il y a 5h',
  },
]

export default function CommunautePage() {
  const [tab, setTab] = useState<CommunityTab>('pending')
  const [reflections, setReflections] = useState<ReflectionItem[]>(INITIAL_REFLECTIONS)
  const [prayers, setPrayers] = useState<PrayerItem[]>(INITIAL_PRAYERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('Tous les pays')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Modals
  const [replyTarget, setReplyTarget] = useState<ReflectionItem | PrayerItem | null>(null)
  const [replyMessage, setReplyMessage] = useState('')
  const [showBroadcastModal, setShowBroadcastModal] = useState(false)
  const [broadcastMessage, setBroadcastMessage] = useState(
    '« Que la paix de Christ, à laquelle vous avez été appelés, règne dans vos cœurs. » (Colossiens 3:15) — Bonne méditation à tous les jeunes d’Afrique francophone !',
  )

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  // Counts
  const pendingCount = reflections.filter((r) => r.status === 'pending').length
  const approvedCount = reflections.filter((r) => r.status === 'approved').length
  const pinnedCount = reflections.filter((r) => r.isPinned).length

  // Filtered Reflections
  const filteredReflections = useMemo(() => {
    return reflections.filter((r) => {
      // Tab filter
      if (tab === 'pending' && r.status !== 'pending') return false
      if (tab === 'approved' && r.status !== 'approved') return false
      if (tab === 'pinned' && !r.isPinned) return false

      // Country filter
      if (selectedCountry !== 'Tous les pays' && r.country !== selectedCountry) {
        return false
      }

      // Search filter
      const q = searchQuery.toLowerCase().trim()
      if (!q) return true
      return (
        r.author.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.content.toLowerCase().includes(q) ||
        r.meditationTitle.toLowerCase().includes(q)
      )
    })
  }, [reflections, tab, selectedCountry, searchQuery])

  // Filtered Prayers
  const filteredPrayers = useMemo(() => {
    return prayers.filter((p) => {
      if (selectedCountry !== 'Tous les pays' && p.country !== selectedCountry) {
        return false
      }
      const q = searchQuery.toLowerCase().trim()
      if (!q) return true
      return (
        p.author.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.subject.toLowerCase().includes(q)
      )
    })
  }, [prayers, selectedCountry, searchQuery])

  // Actions
  function handleApprove(id: string, author: string) {
    setReflections((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'approved' } : r)),
    )
    showToast(`Réflexion de ${author} approuvée pour la communauté !`)
  }

  function handleTogglePin(id: string, author: string) {
    setReflections((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, isPinned: !r.isPinned, status: 'approved' } : r,
      ),
    )
    showToast(`Témoignage de ${author} mis en avant sur l’accueil !`)
  }

  function handleReject(id: string, author: string) {
    setReflections((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r)),
    )
    showToast(`Réflexion de ${author} rejetée.`)
  }

  function handlePrayFor(id: string) {
    setPrayers((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, prayerCount: p.prayerCount + 1, prayedByLeague: true }
          : p,
      ),
    )
    showToast('🙏 Prière enregistrée et transmise au jeune !')
  }

  function handleSendReply(e: React.FormEvent) {
    e.preventDefault()
    if (!replyMessage.trim()) return
    showToast(`Message d’encouragement envoyé à ${replyTarget?.author} !`)
    setReplyTarget(null)
    setReplyMessage('')
  }

  function handleBroadcast(e: React.FormEvent) {
    e.preventDefault()
    setShowBroadcastModal(false)
    showToast('🚀 Message pastoral diffusé à l’ensemble des jeunes connectés !')
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row text-foreground">
      {/* Sidebar with Communauté highlighted */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Title */}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  Communauté & Prière
                </h1>
                <span className="rounded-full bg-rdv-orange-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-orange">
                  {pendingCount} en attente
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-medium">
                Modération des réflexions, intercession et partage spirituel des jeunes
              </p>
            </div>

            {/* Center Search */}
            <div className="relative w-full max-w-sm order-last sm:order-none">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un jeune, ville, mot-clé…"
                className="h-10 w-full rounded-xl border border-border bg-card pl-10 pr-3.5 text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
              />
            </div>

            {/* Right Action: Message Pastoral */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowBroadcastModal(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-rdv-orange px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-rdv-orange/90 active:scale-[0.98]"
              >
                <Send className="size-3.5" />
                <span>Message Pastoral</span>
              </button>
            </div>
          </div>
        </header>

        {/* SUB-HEADER: Tabs & Country Filter */}
        <div className="border-b border-border/80 bg-card/70 px-4 py-2.5 sm:px-6 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'pending', label: 'À modérer', count: pendingCount, highlight: true },
                { id: 'approved', label: 'Réflexions approuvées', count: approvedCount },
                { id: 'prayers', label: 'Mur de Prière', count: prayers.length },
                { id: 'pinned', label: 'Témoignages Épinglés', count: pinnedCount },
              ].map((t) => {
                const isSelected = tab === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id as CommunityTab)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                      isSelected
                        ? 'bg-rdv-green text-white shadow-xs'
                        : 'bg-background/80 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/70',
                    )}
                  >
                    <span>{t.label}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.2 text-[10px] font-bold',
                        isSelected
                          ? 'bg-white/20 text-white'
                          : t.highlight && t.count > 0
                          ? 'bg-rdv-orange-soft text-rdv-orange'
                          : 'bg-muted text-muted-foreground',
                      )}
                    >
                      {t.count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Country Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                <Globe className="size-3.5 text-rdv-green" />
                <span>Pays :</span>
              </span>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="h-8.5 rounded-xl border border-border bg-card px-2.5 text-xs font-semibold text-foreground outline-none focus:border-rdv-green shadow-2xs"
              >
                <option value="Tous les pays">Tous les 14 pays (Consolidé)</option>
                <option value="Bénin">Bénin 🇧🇯</option>
                <option value="Côte d’Ivoire">Côte d’Ivoire 🇨🇮</option>
                <option value="RDC">RDC 🇨🇩</option>
                <option value="Cameroun">Cameroun 🇨🇲</option>
                <option value="Togo">Togo 🇹🇬</option>
                <option value="Burkina Faso">Burkina Faso 🇧🇫</option>
                <option value="Sénégal">Sénégal 🇸🇳</option>
                <option value="Gabon">Gabon 🇬🇦</option>
              </select>
            </div>
          </div>
        </div>

        {/* MAIN BODY: Content Grid + Right Live Sidebar */}
        <div className="flex-1 flex flex-col xl:flex-row">
          {/* LEFT: Feed of cards */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-4 max-w-4xl mx-auto w-full">
            {/* VIEW 1, 2, 4: REFLECTIONS */}
            {tab !== 'prayers' && (
              <>
                {filteredReflections.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-border p-12 text-center">
                    <CheckCircle2 className="size-8 text-rdv-green mx-auto mb-2" />
                    <p className="text-sm font-bold text-foreground">
                      Toutes les réflexions sont à jour !
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Aucune nouvelle réflexion en attente de modération pour le moment.
                    </p>
                  </div>
                ) : (
                  filteredReflections.map((r) => (
                    <article
                      key={r.id}
                      className={cn(
                        'rounded-3xl border bg-card p-5 shadow-2xs transition-all space-y-3.5',
                        r.isPinned
                          ? 'border-amber-300/80 bg-amber-50/20 shadow-xs'
                          : r.status === 'pending'
                          ? 'border-rdv-orange/30'
                          : 'border-border/80',
                      )}
                    >
                      {/* Header of card */}
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/50 pb-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 place-items-center rounded-2xl bg-rdv-green-soft text-sm font-black text-rdv-green shadow-2xs">
                            {r.author[0]}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-foreground">
                                {r.author}
                              </span>
                              <span className="text-[11px] text-muted-foreground">
                                ({r.age} ans, {r.city} {r.flag})
                              </span>
                              {r.isPinned && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[9.5px] font-bold text-amber-800">
                                  <Star className="size-3 fill-amber-500 text-amber-500" />
                                  Épinglé
                                </span>
                              )}
                            </div>
                            <p className="text-[10.5px] text-muted-foreground">
                              Méditation : <strong>{r.meditationTitle}</strong> ({r.meditationDate}) · Étape{' '}
                              <span className="font-semibold text-rdv-green">{r.step}</span> · {r.dateSubmitted}
                            </p>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={cn(
                            'rounded-full px-2.5 py-0.5 text-[10px] font-bold',
                            r.status === 'pending'
                              ? 'bg-rdv-orange-soft text-rdv-orange'
                              : 'bg-rdv-green-soft text-rdv-green',
                          )}
                        >
                          {r.status === 'pending' ? 'En attente' : 'Approuvé ✓'}
                        </span>
                      </div>

                      {/* Content */}
                      <p className="text-xs sm:text-sm leading-relaxed text-foreground/90 font-medium">
                        « {r.content} »
                      </p>

                      {/* Actions Toolbar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/40 text-xs">
                        <div className="flex items-center gap-2">
                          {/* Approve Button */}
                          {r.status === 'pending' && (
                            <button
                              type="button"
                              onClick={() => handleApprove(r.id, r.author)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-green px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
                            >
                              <Check className="size-3.5" />
                              <span>Approuver pour l&apos;App</span>
                            </button>
                          )}

                          {/* Pin / Unpin Button */}
                          <button
                            type="button"
                            onClick={() => handleTogglePin(r.id, r.author)}
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors',
                              r.isPinned
                                ? 'border-amber-400 bg-amber-100/80 text-amber-800'
                                : 'border-border bg-background hover:bg-muted text-foreground',
                            )}
                          >
                            <Star className={cn('size-3.5', r.isPinned && 'fill-amber-500 text-amber-500')} />
                            <span>{r.isPinned ? 'Épinglé' : 'Épingler en vedette'}</span>
                          </button>

                          {/* Reply privately */}
                          <button
                            type="button"
                            onClick={() => setReplyTarget(r)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                          >
                            <MessageCircle className="size-3.5 text-rdv-green" />
                            <span>Encourager</span>
                          </button>
                        </div>

                        {/* Reject */}
                        <button
                          type="button"
                          onClick={() => handleReject(r.id, r.author)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <X className="size-3" />
                          <span>Rejeter / Supprimer</span>
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </>
            )}

            {/* VIEW 3: PRAYER WALL */}
            {tab === 'prayers' && (
              <>
                {filteredPrayers.map((p) => (
                  <article
                    key={p.id}
                    className="rounded-3xl border border-border/80 bg-card p-5 shadow-2xs space-y-3.5"
                  >
                    <div className="flex items-center justify-between border-b border-border/50 pb-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-2xl bg-amber-50 text-amber-700 font-bold text-sm shadow-2xs">
                          🙏
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-foreground">
                              {p.author}
                            </span>
                            <span className="text-[11px] text-muted-foreground">
                              ({p.age} ans, {p.city} {p.flag})
                            </span>
                          </div>
                          <p className="text-[10.5px] text-muted-foreground">{p.dateSubmitted}</p>
                        </div>
                      </div>

                      {p.prayedByLeague && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                          <CheckCircle2 className="size-3" />
                          Porté par la Ligue
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-foreground font-medium">
                      « {p.subject} »
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-border/40 text-xs">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handlePrayFor(p.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-green px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
                        >
                          <Heart className="size-3.5 fill-white" />
                          <span>Prier ({p.prayerCount})</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setReplyTarget(p)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                        >
                          <MessageCircle className="size-3.5 text-rdv-green" />
                          <span>Envoyer un verset</span>
                        </button>
                      </div>

                      <span className="text-[11px] text-muted-foreground font-semibold">
                        {p.prayerCount} jeunes prient pour ce sujet
                      </span>
                    </div>
                  </article>
                ))}
              </>
            )}
          </main>

          {/* RIGHT LIVE SIDEBAR */}
          <aside className="w-full xl:w-80 shrink-0 border-t xl:border-t-0 xl:border-l border-border/80 bg-card/60 p-5 space-y-6">
            {/* Live Moderation Stats */}
            <div className="rounded-2xl border border-border/80 bg-background/80 p-4 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-rdv-green" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Modération & Sécurité
                </h3>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Filtre automatique de mots inappropriés : <strong className="text-rdv-green">Actif</strong>
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-border/50">
                <div className="rounded-xl bg-muted/40 p-2.5 text-center">
                  <p className="text-[10px] text-muted-foreground">Validées ce mois</p>
                  <p className="text-sm font-black text-rdv-green">1 420</p>
                </div>
                <div className="rounded-xl bg-muted/40 p-2.5 text-center">
                  <p className="text-[10px] text-muted-foreground">Prières portées</p>
                  <p className="text-sm font-black text-rdv-orange">3 890</p>
                </div>
              </div>
            </div>

            {/* Quick Country Highlight */}
            <div className="rounded-2xl border border-border/80 bg-background/80 p-4 space-y-2.5 text-xs shadow-2xs">
              <div className="flex items-center gap-2 font-bold text-foreground">
                <Flame className="size-4 text-rdv-orange" />
                <span>Pays les plus actifs ce matin</span>
              </div>
              <ul className="space-y-1.5 text-[11px]">
                <li className="flex justify-between font-semibold">
                  <span>🇧🇯 Bénin</span>
                  <span className="font-bold text-rdv-green">42 réflexions</span>
                </li>
                <li className="flex justify-between font-semibold">
                  <span>🇨🇮 Côte d’Ivoire</span>
                  <span className="font-bold text-rdv-green">38 réflexions</span>
                </li>
                <li className="flex justify-between font-semibold">
                  <span>🇨🇩 RDC</span>
                  <span className="font-bold text-rdv-green">31 réflexions</span>
                </li>
                <li className="flex justify-between font-semibold">
                  <span>🇨🇲 Cameroun</span>
                  <span className="font-bold text-rdv-green">24 réflexions</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-rdv-green/40 bg-card px-5 py-3.5 text-xs font-semibold text-foreground shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-rdv-green" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL 1: ENCOURAGEMENT INDIVIDUEL */}
      {replyTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-rdv-green-soft text-rdv-green">
                  <MessageCircle className="size-4" />
                </span>
                <h3 className="text-base font-bold text-foreground">
                  Encourager {replyTarget.author}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSendReply} className="space-y-4 text-xs">
              <div className="rounded-xl bg-muted/40 p-3 text-[11px] text-muted-foreground italic">
                « {('content' in replyTarget ? replyTarget.content : replyTarget.subject).slice(0, 120)}… »
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1.5">
                  Votre mot pastoral / verset d&apos;encouragement
                </label>
                <textarea
                  rows={3}
                  required
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Ex : Sois fortifiée, toute l'équipe prie pour toi. Que Philippiens 4:13 t'accompagne !"
                  className="w-full resize-none rounded-xl border border-border bg-background p-3 text-xs text-foreground outline-none focus:border-rdv-green"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReplyTarget(null)}
                  className="rounded-xl border border-border px-4 py-2 font-semibold text-muted-foreground hover:bg-muted"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-rdv-green px-4 py-2 font-bold text-white shadow-xs hover:bg-rdv-green/90"
                >
                  Envoyer l&apos;encouragement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: DIFFUSION MESSAGE PASTORAL GLOBAL */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-rdv-orange-soft text-rdv-orange">
                  <Send className="size-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-foreground">Message Pastoral Global</h3>
                  <p className="text-[11px] text-muted-foreground">Affiché sur l&apos;accueil de l&apos;app pour tous les jeunes</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleBroadcast} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1.5">
                  Texte du message pour la jeunesse (14 pays)
                </label>
                <textarea
                  rows={4}
                  required
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border border-border bg-background p-3 text-xs text-foreground outline-none focus:border-rdv-green"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="rounded-xl border border-border px-4 py-2 font-semibold text-muted-foreground hover:bg-muted"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-rdv-orange px-4 py-2 font-bold text-white shadow-xs hover:bg-rdv-orange/90"
                >
                  Diffuser dans l&apos;application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
