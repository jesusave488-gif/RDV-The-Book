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
  Radio,
  Share2,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

export type CommunityTab = 'pending' | 'pinned' | 'approved' | 'prayers'

export interface ReflectionItem {
  id: string
  author: string
  age: number
  city: string
  country: string
  flag: string
  meditationTitle: string
  meditationDate: string
  step: 'Étape 3 (Médite)' | 'Étape 4 (Vis-le)'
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
    step: 'Étape 3 (Médite)',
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
    step: 'Étape 4 (Vis-le)',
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
    step: 'Étape 3 (Médite)',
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
    step: 'Étape 3 (Médite)',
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
    step: 'Étape 4 (Vis-le)',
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
    showToast(`Réflexion de ${author} approuvée pour l'application mobile !`)
  }

  function handleTogglePin(id: string, author: string) {
    setReflections((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, isPinned: !r.isPinned, status: 'approved' } : r,
      ),
    )
    showToast(`Témoignage de ${author} mis en avant sur l’accueil de l'App !`)
  }

  function handleReject(id: string, author: string) {
    setReflections((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r)),
    )
    showToast(`Réflexion de ${author} retirée du flux.`)
  }

  function handlePrayFor(id: string, author: string) {
    setPrayers((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, prayerCount: p.prayerCount + 1, prayedByLeague: true }
          : p,
      ),
    )
    showToast(`🙏 Prière envoyée ! Une notification a été transmise au jeune (${author}).`)
  }

  function handleSendReply(e: React.FormEvent) {
    e.preventDefault()
    if (!replyMessage.trim()) return
    showToast(`Message pastoral & verset transmis à ${replyTarget?.author} sur son smartphone !`)
    setReplyTarget(null)
    setReplyMessage('')
  }

  function handleBroadcast(e: React.FormEvent) {
    e.preventDefault()
    setShowBroadcastModal(false)
    showToast('🚀 Pensée pastorale diffusée aux smartphones des 14 pays !')
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4FAF6] text-[#183132] lg:flex-row selection:bg-[#D0FF71] selection:text-[#004D43]">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Title */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                  Communauté &amp; Intercession
                </h1>
                {pendingCount > 0 && (
                  <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#004D43]">
                    {pendingCount} à modérer
                  </span>
                )}
              </div>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Supervision éditoriale des partages mobiles, requêtes de prière et diffusion pastorale
              </p>
            </div>

            {/* Center Search */}
            <div className="relative w-full max-w-sm order-last sm:order-none">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#4e6b66]/60"
                aria-hidden
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par jeune, ville, mot-clé…"
                className="h-10 w-full rounded-2xl border border-[#d2ebe0] bg-white pl-10 pr-3.5 text-xs text-[#183132] outline-none transition-all placeholder:text-[#4e6b66]/50 focus:border-[#004D43] focus:ring-2 focus:ring-[#004D43]/15 shadow-2xs"
              />
            </div>

            {/* Right Action: Message Pastoral */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowBroadcastModal(true)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132] active:scale-[0.98] transition-all"
              >
                <Radio className="size-3.5 text-[#D0FF71]" />
                <span>Diffuser une Pensée Pastorale</span>
              </button>
            </div>
          </div>
        </header>

        {/* 🌟 LE BANDEAU DE PROCÉDÉ VISUEL : POUR QUE CHACUN COMPRENNE LE FLUX */}
        <section className="border-b border-[#d2ebe0] bg-white px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#004D43]">
            <HelpCircle className="size-3.5 text-[#004D43]" />
            <span>Procédé du Flux Communautaire (De l&apos;App Mobile au Back-Office)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {/* Step 1 */}
            <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-2.5 flex items-start gap-2.5">
              <span className="grid size-6 place-items-center rounded-xl bg-[#004D43] text-[11px] font-black text-[#D0FF71] shrink-0 mt-0.5">
                1
              </span>
              <div className="text-[11px]">
                <p className="font-bold text-[#183132]">Réception Mobile</p>
                <p className="text-[#4e6b66] leading-snug">Envoyés depuis l&apos;Étape 3 (Médite) et 4 (Vis-le) des 14 pays.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/60 p-2.5 flex items-start gap-2.5">
              <span className="grid size-6 place-items-center rounded-xl bg-[#004D43] text-[11px] font-black text-[#D0FF71] shrink-0 mt-0.5">
                2
              </span>
              <div className="text-[11px]">
                <p className="font-bold text-[#004D43]">Sas de Modération</p>
                <p className="text-[#234b45] leading-snug">Filtrage bienveillant &amp; sécurisé par l&apos;équipe pastorale.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-2.5 flex items-start gap-2.5">
              <span className="grid size-6 place-items-center rounded-xl bg-[#004D43] text-[11px] font-black text-[#D0FF71] shrink-0 mt-0.5">
                3
              </span>
              <div className="text-[11px]">
                <p className="font-bold text-[#183132]">Publication dans l&apos;App</p>
                <p className="text-[#4e6b66] leading-snug">Visible par tous les jeunes connectés pour édifier la foi.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-2.5 flex items-start gap-2.5">
              <span className="grid size-6 place-items-center rounded-xl bg-[#004D43] text-[11px] font-black text-[#D0FF71] shrink-0 mt-0.5">
                4
              </span>
              <div className="text-[11px]">
                <p className="font-bold text-[#183132]">Intercession Panafricaine</p>
                <p className="text-[#4e6b66] leading-snug">Prière &amp; envoi de versets réconfortants directement au jeune.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SUB-HEADER: Tabs & Country Filter */}
        <div className="border-b border-[#d2ebe0] bg-white px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'pending', label: 'À modérer (Sas prioritaire)', count: pendingCount, highlight: true },
                { id: 'pinned', label: 'Témoignages en vedette', count: pinnedCount },
                { id: 'approved', label: 'Réflexions publiées', count: approvedCount },
                { id: 'prayers', label: 'Mur d’Intercession', count: prayers.length },
              ].map((t) => {
                const isSelected = tab === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id as CommunityTab)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-bold transition-all',
                      isSelected
                        ? 'bg-[#004D43] text-[#D0FF71] shadow-xs'
                        : 'bg-[#F4FAF6] text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43] border border-[#d2ebe0]',
                    )}
                  >
                    <span>{t.label}</span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-black',
                        isSelected
                          ? 'bg-white/20 text-white'
                          : t.highlight && t.count > 0
                          ? 'bg-[#EBFFF5] text-[#004D43] border border-[#27EAA6]/40'
                          : 'bg-white text-[#4e6b66] border border-[#d2ebe0]',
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
              <span className="text-xs text-[#4e6b66] font-bold flex items-center gap-1">
                <Globe className="size-3.5 text-[#004D43]" />
                <span>Filtrer par pays :</span>
              </span>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="h-9 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] shadow-2xs"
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

        {/* MAIN BODY: Content Feed + Right Live Sidebar */}
        <div className="flex-1 flex flex-col xl:flex-row">
          {/* LEFT: Feed of cards */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-4 max-w-4xl mx-auto w-full">
            {/* VIEW 1, 2, 3: REFLECTIONS */}
            {tab !== 'prayers' && (
              <>
                {filteredReflections.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-[#d2ebe0] bg-white p-12 text-center">
                    <CheckCircle2 className="size-10 text-[#004D43] mx-auto mb-2.5" />
                    <p className="text-base font-bold text-[#183132]">
                      Toutes les contributions sont à jour !
                    </p>
                    <p className="mt-1 text-xs text-[#4e6b66]">
                      Aucun message dans cette catégorie pour le moment.
                    </p>
                  </div>
                ) : (
                  filteredReflections.map((r) => (
                    <article
                      key={r.id}
                      className={cn(
                        'rounded-3xl border bg-white p-5 sm:p-6 shadow-2xs transition-all space-y-4',
                        r.isPinned
                          ? 'border-[#27EAA6] bg-[#EBFFF5]/30 shadow-xs'
                          : r.status === 'pending'
                          ? 'border-amber-200 bg-amber-50/15'
                          : 'border-[#d2ebe0]',
                      )}
                    >
                      {/* Header of card */}
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#d2ebe0]/60 pb-3.5">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 place-items-center rounded-2xl bg-[#004D43] text-sm font-black text-[#D0FF71] shadow-2xs">
                            {r.author[0]}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-black text-[#183132]">
                                {r.author}
                              </span>
                              <span className="text-xs text-[#4e6b66] font-medium">
                                ({r.age} ans · {r.city} {r.flag})
                              </span>
                              {r.isPinned && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#004D43] px-2.5 py-0.5 text-[10px] font-black text-[#D0FF71]">
                                  <Star className="size-3 fill-[#D0FF71] text-[#D0FF71]" />
                                  En Vedette
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#4e6b66] mt-0.5">
                              Méditation : <strong>{r.meditationTitle}</strong> ({r.meditationDate}) · <span className="font-bold text-[#004D43]">{r.step}</span> · {r.dateSubmitted}
                            </p>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={cn(
                            'rounded-full px-3 py-1 text-[11px] font-bold',
                            r.status === 'pending'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : 'bg-[#EBFFF5] text-[#004D43] border border-[#27EAA6]/30',
                          )}
                        >
                          {r.status === 'pending' ? 'À modérer' : 'Approuvé dans l’App ✓'}
                        </span>
                      </div>

                      {/* Content: Clean, non-script, readable typography */}
                      <p className="text-sm sm:text-base leading-relaxed text-[#183132] font-normal not-italic">
                        « {r.content} »
                      </p>

                      {/* Actions Toolbar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#d2ebe0]/60 text-xs">
                        <div className="flex items-center gap-2">
                          {/* Approve Button */}
                          {r.status === 'pending' && (
                            <button
                              type="button"
                              onClick={() => handleApprove(r.id, r.author)}
                              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
                            >
                              <Check className="size-3.5 text-[#D0FF71]" />
                              <span>Approuver pour l&apos;App mobile</span>
                            </button>
                          )}

                          {/* Pin / Unpin Button */}
                          <button
                            type="button"
                            onClick={() => handleTogglePin(r.id, r.author)}
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-2 text-xs font-bold transition-colors',
                              r.isPinned
                                ? 'border-[#004D43] bg-[#004D43] text-[#D0FF71]'
                                : 'border-[#d2ebe0] bg-white hover:bg-[#EBFFF5] text-[#183132]',
                            )}
                          >
                            <Star className={cn('size-3.5', r.isPinned && 'fill-[#D0FF71] text-[#D0FF71]')} />
                            <span>{r.isPinned ? 'En Vedette' : 'Mettre en vedette'}</span>
                          </button>

                          {/* Reply privately */}
                          <button
                            type="button"
                            onClick={() => setReplyTarget(r)}
                            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3.5 py-2 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5]"
                          >
                            <MessageCircle className="size-3.5 text-[#004D43]" />
                            <span>Envoyer un mot au jeune</span>
                          </button>
                        </div>

                        {/* Reject */}
                        <button
                          type="button"
                          onClick={() => handleReject(r.id, r.author)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#4e6b66] hover:text-rose-600 transition-colors"
                        >
                          <X className="size-3" />
                          <span>Retirer</span>
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </>
            )}

            {/* VIEW 4: PRAYER WALL */}
            {tab === 'prayers' && (
              <>
                {filteredPrayers.map((p) => (
                  <article
                    key={p.id}
                    className="rounded-3xl border border-[#d2ebe0] bg-white p-5 sm:p-6 shadow-2xs space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-[#d2ebe0]/60 pb-3.5">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43] font-bold text-sm shadow-2xs">
                          🙏
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-black text-[#183132]">
                              {p.author}
                            </span>
                            <span className="text-xs text-[#4e6b66]">
                              ({p.age} ans · {p.city} {p.flag})
                            </span>
                          </div>
                          <p className="text-xs text-[#4e6b66] mt-0.5">{p.dateSubmitted}</p>
                        </div>
                      </div>

                      {p.prayedByLeague && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EBFFF5] border border-[#27EAA6]/30 px-3 py-1 text-[11px] font-bold text-[#004D43]">
                          <CheckCircle2 className="size-3.5 text-[#004D43]" />
                          Porté par l&apos;équipe
                        </span>
                      )}
                    </div>

                    {/* Prayer text: clean, readable, not-italic */}
                    <p className="text-sm sm:text-base leading-relaxed text-[#183132] font-normal not-italic">
                      « {p.subject} »
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#d2ebe0]/60 text-xs">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handlePrayFor(p.id, p.author)}
                          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
                        >
                          <Heart className="size-3.5 fill-[#D0FF71]" />
                          <span>Prier pour ce jeune ({p.prayerCount})</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setReplyTarget(p)}
                          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#d2ebe0] bg-white px-3.5 py-2 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5]"
                        >
                          <MessageCircle className="size-3.5 text-[#004D43]" />
                          <span>Envoyer un verset de réconfort</span>
                        </button>
                      </div>

                      <span className="text-xs text-[#4e6b66] font-bold">
                        {p.prayerCount} jeunes prient pour ce sujet
                      </span>
                    </div>
                  </article>
                ))}
              </>
            )}
          </main>

          {/* RIGHT LIVE SIDEBAR */}
          <aside className="w-full xl:w-84 shrink-0 border-t xl:border-t-0 xl:border-l border-[#d2ebe0] bg-white p-5 sm:p-6 space-y-6">
            {/* Live Moderation Stats */}
            <div className="rounded-3xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 sm:p-5 space-y-3.5 shadow-2xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-[#004D43]" />
                <h3 className="text-xs font-black uppercase tracking-wider text-[#183132]">
                  Modération &amp; Sécurité Jeunesse
                </h3>
              </div>
              <p className="text-xs text-[#4e6b66]">
                Filtre automatique de protection des mineurs : <strong className="text-[#004D43]">Actif</strong>
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1.5 border-t border-[#d2ebe0]">
                <div className="rounded-2xl bg-white p-3 text-center border border-[#d2ebe0]">
                  <p className="text-[10.5px] text-[#4e6b66] font-medium">Validées ce mois</p>
                  <p className="text-lg font-black text-[#004D43]">1 420</p>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center border border-[#d2ebe0]">
                  <p className="text-[10.5px] text-[#4e6b66] font-medium">Prières portées</p>
                  <p className="text-lg font-black text-[#004D43]">3 890</p>
                </div>
              </div>
            </div>

            {/* Quick Country Highlight */}
            <div className="rounded-3xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 sm:p-5 space-y-3 text-xs shadow-2xs">
              <div className="flex items-center gap-2 font-black text-[#183132]">
                <Flame className="size-4 text-[#004D43]" />
                <span>Pays les plus actifs ce matin</span>
              </div>
              <ul className="space-y-2 text-xs">
                <li className="flex justify-between items-center font-bold">
                  <span>🇧🇯 Bénin</span>
                  <span className="text-[#004D43] bg-[#EBFFF5] px-2.5 py-0.5 rounded-lg border border-[#27EAA6]/30">42 réflexions</span>
                </li>
                <li className="flex justify-between items-center font-bold">
                  <span>🇨🇮 Côte d’Ivoire</span>
                  <span className="text-[#004D43] bg-[#EBFFF5] px-2.5 py-0.5 rounded-lg border border-[#27EAA6]/30">38 réflexions</span>
                </li>
                <li className="flex justify-between items-center font-bold">
                  <span>🇨🇩 RDC</span>
                  <span className="text-[#004D43] bg-[#EBFFF5] px-2.5 py-0.5 rounded-lg border border-[#27EAA6]/30">31 réflexions</span>
                </li>
                <li className="flex justify-between items-center font-bold">
                  <span>🇨🇲 Cameroun</span>
                  <span className="text-[#004D43] bg-[#EBFFF5] px-2.5 py-0.5 rounded-lg border border-[#27EAA6]/30">24 réflexions</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#27EAA6]/40 bg-white px-5 py-3.5 text-xs font-bold text-[#183132] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#004D43]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL 1: ENCOURAGEMENT INDIVIDUEL */}
      {replyTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <MessageCircle className="size-4" />
                </span>
                <h3 className="text-base font-bold text-[#183132]">
                  Encourager {replyTarget.author}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSendReply} className="space-y-4 text-xs">
              <div className="rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] p-3 text-[11px] text-[#4e6b66]">
                « {('content' in replyTarget ? replyTarget.content : replyTarget.subject).slice(0, 140)}… »
              </div>

              <div>
                <label className="block font-bold text-[#183132] mb-1.5">
                  Votre mot pastoral / verset d&apos;encouragement
                </label>
                <textarea
                  rows={3}
                  required
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Ex : Sois fortifié, toute l'équipe prie pour toi. Que Philippiens 4:13 t'accompagne !"
                  className="w-full resize-none rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 p-3 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReplyTarget(null)}
                  className="rounded-2xl border border-[#d2ebe0] px-4 py-2 font-bold text-[#4e6b66] hover:bg-[#F4FAF6]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#004D43] px-4 py-2 font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
                >
                  Envoyer sur son mobile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: DIFFUSION MESSAGE PASTORAL GLOBALE */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#d2ebe0] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[#EBFFF5] text-[#004D43]">
                  <Radio className="size-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#183132]">
                    Diffuser une Pensée Pastorale Panafricaine
                  </h3>
                  <p className="text-[11px] text-[#4e6b66]">
                    Notification push envoyée aux smartphones des 14 pays
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleBroadcast} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#183132] mb-1.5">
                  Message ou verset du jour
                </label>
                <textarea
                  rows={4}
                  required
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full resize-none rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6]/60 p-3 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5] p-3 text-[11px] text-[#004D43]">
                Ce message s&apos;affichera en bannière supérieure sur l&apos;application mobile de tous les jeunes connectés.
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="rounded-2xl border border-[#d2ebe0] px-4 py-2 font-bold text-[#4e6b66] hover:bg-[#F4FAF6]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#004D43] px-5 py-2 font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
                >
                  Diffuser maintenant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
