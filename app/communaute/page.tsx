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
  BookOpen,
  Award,
  Users,
  Compass,
  Phone,
  Lock,
  Forward,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

import {
  NATIONAL_COMMUNITIES,
  NationalCommunity,
  PastoralPrayerRequest,
  PublicContribution,
  INITIAL_PASTORAL_REQUESTS,
  generateLigueMagicLink,
} from '@/lib/national-communities'

const INITIAL_PUBLIC_CONTRIBUTIONS: PublicContribution[] = [
  {
    id: 'c1',
    author: 'Paul Mawuto Mensah',
    age: 22,
    city: 'Lomé',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    kind: 'testimony',
    stepTitle: 'Étape 4 (Prie & Agis)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Dans mon quartier à Lomé, j’ai décidé après cette méditation d’abandonner un groupe de jeunes qui m’entraînait dans les jeux d’argent. Ce matin, j’ai partagé mon repas avec un apprenti mécanicien. La paix dans mon cœur n’a pas de prix.',
    status: 'approved',
    isSpotlight: true,
    dateSubmitted: 'Il y a 1h',
  },
  {
    id: 'c2',
    author: 'Ablavi Sedjro',
    age: 19,
    city: 'Kpalimé',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    kind: 'reflection',
    stepTitle: 'Étape 3 (Médite)',
    meditationTitle: 'La vraie vigne (Jean 15)',
    meditationDate: '31 août 2026',
    content:
      'Le verset 5 me touche profondément : séparée de Jésus, je ne peux rien faire. À l’université pendant les révisions, je m’appuie sur Lui chaque matin avant mes cours.',
    status: 'approved',
    isSpotlight: false,
    dateSubmitted: 'Il y a 2h',
  },
  {
    id: 'c3',
    author: 'Koffi Agbeve',
    age: 20,
    city: 'Kara',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    kind: 'prayer',
    stepTitle: 'Étape 4 (Prie & Agis)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Priez pour ma recherche de stage à Kara et pour que Dieu donne la santé à mon grand-père qui est souffrant au village.',
    status: 'approved',
    prayerCount: 42,
    dateSubmitted: 'Il y a 3h',
  },
  {
    id: 'c4',
    author: 'Esther Kouamé',
    age: 21,
    city: 'Abidjan',
    country: 'Côte d’Ivoire',
    countryId: 'cote-ivoire',
    flag: '🇨🇮',
    kind: 'testimony',
    stepTitle: 'Étape 4 (Prie & Agis)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Témoigner de ma foi sur le campus d’Abidjan est parfois intimidant. Aujourd’hui, j’ai prié avec ma colocataire qui traverse un deuil. Dieu était présent.',
    status: 'approved',
    isSpotlight: true,
    dateSubmitted: 'Il y a 4h',
  },
  {
    id: 'c5',
    author: 'Samuel Agossou',
    age: 19,
    city: 'Cotonou',
    country: 'Bénin',
    countryId: 'benin',
    flag: '🇧🇯',
    kind: 'reflection',
    stepTitle: 'Étape 3 (Médite)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'J’ai compris ce matin que porter du fruit demande d’être émondé par le Père. Les épreuves actuelles ne sont pas là pour me détruire, mais pour me purifier.',
    status: 'pending',
    isSpotlight: false,
    dateSubmitted: 'Il y a 25 min',
  },
]

export default function CommunautePage() {
  const [selectedCommunityId, setSelectedCommunityId] = useState<string>('global')
  const [mainView, setMainView] = useState<'pastoral' | 'public'>('pastoral')
  const [searchQuery, setSearchQuery] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Data States
  const [pastoralRequests, setPastoralRequests] = useState<PastoralPrayerRequest[]>(
    INITIAL_PASTORAL_REQUESTS,
  )
  const [publicContributions, setPublicContributions] = useState<PublicContribution[]>(
    INITIAL_PUBLIC_CONTRIBUTIONS,
  )

  // Broadcast Modal
  const [showBroadcastModal, setShowBroadcastModal] = useState(false)
  const [broadcastMessage, setBroadcastMessage] = useState(
    '« Que la paix de Christ règne dans vos cœurs. » (Colossiens 3:15) — Bonne méditation à toute la jeunesse RDV !',
  )

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  // Active Community
  const activeCommunity = useMemo(() => {
    return (
      NATIONAL_COMMUNITIES.find((c) => c.id === selectedCommunityId) ||
      NATIONAL_COMMUNITIES[0]
    )
  }, [selectedCommunityId])

  // Filtered Pastoral Requests
  const filteredPastoralRequests = useMemo(() => {
    return pastoralRequests.filter((r) => {
      const matchCountry =
        selectedCommunityId === 'global' || r.countryId === selectedCommunityId
      if (!matchCountry) return false
      const q = searchQuery.toLowerCase().trim()
      if (!q) return true
      return (
        r.author.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.phone.includes(q)
      )
    })
  }, [pastoralRequests, selectedCommunityId, searchQuery])

  // Filtered Public Contributions
  const filteredPublicContributions = useMemo(() => {
    return publicContributions.filter((c) => {
      const matchCountry =
        selectedCommunityId === 'global' || c.countryId === selectedCommunityId
      if (!matchCountry) return false
      const q = searchQuery.toLowerCase().trim()
      if (!q) return true
      return (
        c.author.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.content.toLowerCase().includes(q) ||
        c.meditationTitle.toLowerCase().includes(q)
      )
    })
  }, [publicContributions, selectedCommunityId, searchQuery])

  // Pending counts
  const pendingPastoralCount = useMemo(() => {
    return pastoralRequests.filter((r) => {
      const matchCountry =
        selectedCommunityId === 'global' || r.countryId === selectedCommunityId
      return matchCountry && !r.isHandled
    }).length
  }, [pastoralRequests, selectedCommunityId])

  const pendingTransmissionCount = useMemo(() => {
    return pastoralRequests.filter((r) => {
      const matchCountry =
        selectedCommunityId === 'global' || r.countryId === selectedCommunityId
      return matchCountry && !r.transmittedToNationalLigue
    }).length
  }, [pastoralRequests, selectedCommunityId])

  const pendingPublicCount = useMemo(() => {
    return publicContributions.filter((c) => {
      const matchCountry =
        selectedCommunityId === 'global' || c.countryId === selectedCommunityId
      return matchCountry && c.status === 'pending'
    }).length
  }, [publicContributions, selectedCommunityId])

  // Pastoral Handlers
  function handlePrayForPastoral(id: string, author: string) {
    setPastoralRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, prayedByTeam: true } : r)),
    )
    showToast(`🙏 Prière enregistrée ! L'équipe a intercédé pour ${author}.`)
  }

  function handleToggleHandledPastoral(id: string) {
    setPastoralRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isHandled: !r.isHandled } : r)),
    )
    showToast(`Statut d'accompagnement mis à jour.`)
  }

  function handleMarkTransmitted(id: string, country: string) {
    setPastoralRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, transmittedToNationalLigue: true } : r)),
    )
    showToast(`📨 Requête transmise au Secrétariat National de la LLB ${country} !`)
  }

  function handleBatchTransmitAll() {
    setPastoralRequests((prev) =>
      prev.map((r) => {
        const match =
          selectedCommunityId === 'global' || r.countryId === selectedCommunityId
        return match ? { ...r, transmittedToNationalLigue: true } : r
      }),
    )
    showToast(
      `📨 Toutes les requêtes en attente ont été transmises aux Ligues Nationales concernées !`,
    )
  }

  // Public Handlers
  function handleApprove(id: string, author: string) {
    setPublicContributions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'approved' } : c)),
    )
    showToast(`Contribution de ${author} approuvée pour l'application !`)
  }

  function handleToggleSpotlight(id: string, author: string) {
    setPublicContributions((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const willSpotlight = !c.isSpotlight
          return { ...c, isSpotlight: willSpotlight, status: 'approved' }
        }
        if (selectedCommunityId !== 'global' && c.countryId === selectedCommunityId) {
          return { ...c, isSpotlight: false }
        }
        return c
      }),
    )
    showToast(`Coup de projecteur mis à jour pour ${author} !`)
  }

  function handleReject(id: string, author: string) {
    setPublicContributions((prev) => prev.filter((c) => c.id !== id))
    showToast(`Contribution de ${author} retirée.`)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F5F8FA] text-[#082253] lg:flex-row selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* STICKY TOP CONTROL PANEL */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#CED3DD]/80 shadow-2xs">
          {/* Top Bar */}
          <header className="px-4 py-3.5 sm:px-6 lg:px-8 border-b border-[#CED3DD]/60">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#082253]">
                    Pastorale &amp; Communautés des 14 Pays
                  </h1>
                  <span className="rounded-full bg-[#ECF1FE] px-2.5 py-0.5 text-[11px] font-bold text-[#3C76F1] border border-[#C5D6FB]">
                    Ligue Panafricaine
                  </span>
                </div>
                <p className="text-xs text-[#6B7A98] font-medium mt-0.5">
                  Centralisation des requêtes de prière des jeunes et transmission aux 14 Ligues Nationales
                </p>
              </div>

              {/* Right Action: Message pastoral + Portail Mobile + Lien WhatsApp */}
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/ligue?pays=${activeCommunity.id !== 'global' ? activeCommunity.id : 'cote-ivoire'}&pin=${activeCommunity.pinCode}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-[#3C76F1] bg-[#ECF1FE] px-3.5 py-2 text-xs font-bold text-[#3C76F1] hover:bg-[#D8E4FC] transition-all shadow-soft hover-lift"
                  title="Ouvrir le portail smartphone de cette Ligue"
                >
                  <Globe className="size-3.5 text-[#3C76F1]" />
                  <span>Portail Mobile ({activeCommunity.shortName})</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    const countryId = activeCommunity.id !== 'global' ? activeCommunity.id : 'cote-ivoire'
                    const pin = activeCommunity.pinCode || '2026'
                    const link = `${window.location.origin}/ligue?pays=${countryId}&pin=${pin}`
                    navigator.clipboard.writeText(link)
                    showToast(`🔗 Lien Magique WhatsApp copié pour la LLB ${activeCommunity.shortName} !`)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-[#CED3DD] bg-white px-3.5 py-2 text-xs font-bold text-[#082253] hover:bg-[#F5F8FA] hover:border-[#3C76F1] transition-all shadow-soft hover-lift"
                  title="Copier le lien direct pour le groupe WhatsApp de la Ligue"
                >
                  <Share2 className="size-3.5 text-[#3C76F1]" />
                  <span>Copier Lien WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(true)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#3C76F1] px-4 py-2 text-xs font-bold text-white shadow-soft hover:bg-[#305EC1] active:scale-[0.98] transition-all hover-lift"
                >
                  <Radio className="size-3.5 text-[#10CFC9]" />
                  <span>Message ({activeCommunity.shortName})</span>
                </button>
              </div>
            </div>
          </header>

          {/* 14 PAYS LLB SELECTOR (HORIZONTAL PILLS) */}
          <div className="bg-white px-4 py-2.5 sm:px-6 lg:px-8 border-b border-[#CED3DD]/60">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#6B7A98] flex items-center gap-1.5">
                <Globe className="size-3.5 text-[#3C76F1]" />
                <span>Territoire actif :</span>
              </span>
              <span className="text-xs font-bold text-[#3C76F1]">
                {activeCommunity.name} {activeCommunity.flag} · {activeCommunity.activeYouthToday} jeunes connectés · Secrétariat : {activeCommunity.nationalTeamName}
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {NATIONAL_COMMUNITIES.map((c) => {
                const isSelected = selectedCommunityId === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedCommunityId(c.id)
                      showToast(`Territoire activé : ${c.name} ${c.flag}`)
                    }}
                    className={cn(
                      'inline-flex shrink-0 items-center gap-2 rounded-2xl px-3 py-1.5 text-xs font-bold transition-all hover-lift',
                      isSelected
                        ? 'bg-[#3C76F1] text-white shadow-soft'
                        : 'bg-[#F5F8FA] text-[#082253] hover:bg-[#ECF1FE] border border-[#CED3DD]',
                    )}
                  >
                    <span className="text-sm">{c.flag}</span>
                    <span>{c.shortName}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.2 text-[10px] font-black',
                        isSelected
                          ? 'bg-white/25 text-white'
                          : 'bg-white text-[#6B7A98] border border-[#CED3DD]',
                      )}
                    >
                      {c.activeYouthToday}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* TWO CLEAR MAIN TABS: PASTORALE CONFIDENTIELLE VS MUR PUBLIC */}
          <div className="bg-[#F5F8FA] px-4 py-2.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-[#CED3DD]">
              <button
                type="button"
                onClick={() => setMainView('pastoral')}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all',
                  mainView === 'pastoral'
                    ? 'bg-[#3C76F1] text-white shadow-soft'
                    : 'text-[#6B7A98] hover:text-[#082253]',
                )}
              >
                <Lock className="size-3.5" />
                <span>🕊️ Boîte Pastorale des Ligues Nationales</span>
                {pendingPastoralCount > 0 && (
                  <span className="rounded-full bg-[#FF4040] text-white px-2 py-0.2 text-[10px] font-extrabold">
                    {pendingPastoralCount} prières
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMainView('public')}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all',
                  mainView === 'public'
                    ? 'bg-[#3C76F1] text-white shadow-soft'
                    : 'text-[#6B7A98] hover:text-[#082253]',
                )}
              >
                <Users className="size-3.5" />
                <span>📢 Mur Public &amp; Témoignages</span>
                {pendingPublicCount > 0 && (
                  <span className="rounded-full bg-amber-500 text-white px-2 py-0.2 text-[10px] font-extrabold">
                    {pendingPublicCount} en attente
                  </span>
                )}
              </button>
            </div>

            {/* Quick Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7A98]" />
              <input
                type="text"
                placeholder={
                  mainView === 'pastoral'
                    ? 'Rechercher prénom, ville, WhatsApp…'
                    : 'Rechercher un partage ou auteur…'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-full rounded-xl border border-[#CED3DD] bg-white pl-9 pr-3 text-xs outline-none focus:border-[#3C76F1]"
              />
            </div>
          </div>
        </div>

        {/* MAIN BODY CONTENT */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full space-y-6">
          {/* ============================================================ */}
          {/* VUE 1 : ÉCOUTE & DOLÉANCES PASTORALES DES LIGUES NATIONALES */}
          {/* ============================================================ */}
          {mainView === 'pastoral' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Contextual Transmission Helper Banner */}
              <div className="rounded-2xl bg-white border border-[#CED3DD] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B7A98] shadow-soft">
                <div className="flex items-center gap-2.5 font-bold text-[#082253]">
                  <Lock className="size-4 text-[#3C76F1]" />
                  <span>
                    Tour de contrôle : Requêtes des jeunes adressées aux 14 Ligues Nationales
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {pendingTransmissionCount > 0 && (
                    <button
                      type="button"
                      onClick={handleBatchTransmitAll}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#3C76F1] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-soft hover:bg-[#305EC1] transition-all hover-lift"
                    >
                      <Forward className="size-3" />
                      <span>Transmettre les {pendingTransmissionCount} prières en attente</span>
                    </button>
                  )}
                </div>
              </div>

              {filteredPastoralRequests.length === 0 ? (
                <div className="rounded-3xl border border-[#CED3DD] bg-white p-12 text-center space-y-2 shadow-soft">
                  <CheckCircle2 className="size-8 text-[#00C781] mx-auto" />
                  <p className="text-sm font-bold text-[#082253]">
                    Aucune doléance pastorale en attente au {activeCommunity.shortName} !
                  </p>
                  <p className="text-xs text-[#6B7A98]">
                    Toutes les demandes de prière privées ont été prises en charge.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredPastoralRequests.map((req) => (
                    <div
                      key={req.id}
                      className={cn(
                        'rounded-3xl border p-5 sm:p-6 bg-white shadow-soft space-y-4 transition-all hover-lift',
                        req.isHandled
                          ? 'border-[#CED3DD] opacity-85'
                          : 'border-[#C5D6FB] ring-2 ring-[#3C76F1]/10',
                      )}
                    >
                      {/* Top Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CED3DD]/60 pb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{req.flag}</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-black text-[#082253]">{req.author}</p>
                              <span className="text-xs text-[#6B7A98]">
                                · {req.age} ans · {req.city} ({req.country})
                              </span>
                            </div>
                            <span className="text-[11px] font-mono font-bold text-[#3C76F1]">
                              WhatsApp jeune : {req.phone}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#ECF1FE] border border-[#C5D6FB] px-2.5 py-0.5 text-[10px] font-bold text-[#3C76F1]">
                            🏛️ Confié à la LLB {req.country}
                          </span>

                          <span
                            className={cn(
                              'rounded-full px-2.5 py-0.5 text-[10px] font-bold border',
                              req.transmittedToNationalLigue
                                ? 'bg-[#66DDB3]/15 text-[#3C76F1] border-[#66DDB3]/40'
                                : 'bg-[#FFD688]/20 text-[#E6A832] border-[#FFBB38]/40',
                            )}
                          >
                            {req.transmittedToNationalLigue
                              ? '📨 Transmis à la Ligue'
                              : '⏳ En attente d’envoi'}
                          </span>

                          <span className="text-[11px] text-[#6B7A98]">{req.dateSubmitted}</span>
                        </div>
                      </div>

                      {/* Request Subject */}
                      <p className="text-xs sm:text-sm leading-relaxed text-[#082253] bg-[#F5F8FA] p-4 rounded-2xl border border-[#CED3DD]/50 italic">
                        « {req.subject} »
                      </p>

                      {/* Actions Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {/* 1. Transmettre au WhatsApp officiel du Secrétariat */}
                          <a
                            href={`https://wa.me/${req.nationalLigueWhatsApp.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `🕊️ [RDV The App] Nouvelle requête pastorale transmise à la Ligue pour la Lecture de la Bible (${req.country}) :\n\n• Jeune : ${req.author} (${req.age} ans, ${req.city})\n• Sujet : « ${req.subject} »\n• Contact WhatsApp du jeune : ${req.phone}\n\nMerci de porter ce jeune dans vos temps d'intercession et d'accompagnement.`,
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => handleMarkTransmitted(req.id, req.country)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#3C76F1] px-3.5 py-2 text-xs font-bold text-white shadow-soft hover:bg-[#305EC1] transition-all hover-lift"
                          >
                            <Forward className="size-3.5 text-white" />
                            <span>Transmettre au Secrétariat LLB {req.country}</span>
                          </a>

                          {/* 2. Direct WhatsApp to youth */}
                          <a
                            href={`https://wa.me/${req.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                              `Bonjour ${req.author}, nous sommes l'équipe de la Ligue pour la Lecture de la Bible (${req.country}). Nous avons bien reçu ta demande de prière sur RDV The App et nous prions pour toi.`,
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CED3DD] bg-white px-3.5 py-2 text-xs font-bold text-[#082253] hover:bg-[#F5F8FA] hover:border-[#3C76F1] transition-all"
                          >
                            <Phone className="size-3.5 text-[#3C76F1]" />
                            <span>Écrire directement au jeune</span>
                          </a>

                          {/* 3. Prayed by Team toggle */}
                          <button
                            type="button"
                            onClick={() => handlePrayForPastoral(req.id, req.author)}
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all border',
                              req.prayedByTeam
                                ? 'bg-[#ECF1FE] text-[#3C76F1] border-[#C5D6FB]'
                                : 'bg-white text-[#6B7A98] border-[#CED3DD] hover:border-[#3C76F1] hover:text-[#3C76F1]',
                            )}
                          >
                            <Heart
                              className={cn(
                                'size-3.5',
                                req.prayedByTeam ? 'fill-[#3C76F1] text-[#3C76F1]' : '',
                              )}
                            />
                            <span>
                              {req.prayedByTeam
                                ? 'Prière portée par la Ligue 🙏'
                                : 'Marquer comme prié'}
                            </span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleHandledPastoral(req.id)}
                          className="text-xs font-bold text-[#6B7A98] hover:text-[#082253] underline"
                        >
                          {req.isHandled
                            ? 'Marquer à nouveau en attente'
                            : 'Classer comme pris en charge'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ============================================================ */}
          {/* VUE 2 : MUR PUBLIC & TÉMOIGNAGES (MODÉRATION DES JEUNES) */}
          {/* ============================================================ */}
          {mainView === 'public' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="rounded-2xl bg-white border border-[#CED3DD] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B7A98] shadow-soft">
                <div className="flex items-center gap-2 font-bold text-[#082253]">
                  <Users className="size-4 text-[#3C76F1]" />
                  <span>
                    Mur Public Panafricain · Partages et Défis relevés
                  </span>
                </div>
                <p className="text-[11px]">
                  Les réflexions approuvées sont visibles sur le fil communautaire de l&apos;application mobile.
                </p>
              </div>

              {filteredPublicContributions.length === 0 ? (
                <div className="rounded-3xl border border-[#CED3DD] bg-white p-12 text-center space-y-2 shadow-soft">
                  <p className="text-sm font-bold text-[#082253]">
                    Aucun partage public trouvé au {activeCommunity.shortName}.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredPublicContributions.map((c) => (
                    <div
                      key={c.id}
                      className={cn(
                        'rounded-3xl border p-5 sm:p-6 bg-white shadow-soft space-y-3.5 transition-all hover-lift',
                        c.isSpotlight ? 'border-[#3C76F1] ring-2 ring-[#3C76F1]/10' : 'border-[#CED3DD]',
                      )}
                    >
                      {/* Top Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CED3DD]/60 pb-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-9 place-items-center rounded-xl bg-[#ECF1FE] text-xs font-black text-[#3C76F1]">
                            {c.author[0]}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-xs sm:text-sm font-black text-[#082253]">{c.author}</p>
                              <span className="text-[11px] text-[#6B7A98]">
                                · {c.age} ans · {c.city} {c.flag}
                              </span>
                            </div>
                            <span className="text-[11px] font-bold text-[#3C76F1]">
                              {c.stepTitle} · {c.meditationTitle}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-[#6B7A98]">{c.dateSubmitted}</span>
                          {c.isSpotlight && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#3C76F1] px-2.5 py-0.5 text-[10px] font-black text-white shadow-2xs">
                              <Star className="size-3 fill-white text-white" />
                              Coup de projecteur
                            </span>
                          )}
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 text-[10px] font-bold',
                              c.status === 'approved'
                                ? 'bg-[#66DDB3]/20 text-[#3C76F1]'
                                : 'bg-[#FFD688]/25 text-[#E6A832]',
                            )}
                          >
                            {c.status === 'approved' ? 'Visible sur l\'App' : 'En attente'}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-xs sm:text-sm leading-relaxed text-[#082253]">
                        {c.content}
                      </p>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#CED3DD]/40">
                        <div className="flex items-center gap-2">
                          {c.status === 'pending' && (
                            <button
                              type="button"
                              onClick={() => handleApprove(c.id, c.author)}
                              className="inline-flex items-center gap-1 rounded-xl bg-[#3C76F1] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#305EC1] shadow-2xs hover-lift"
                            >
                              <Check className="size-3" />
                              <span>Approuver pour l&apos;App</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleToggleSpotlight(c.id, c.author)}
                            className={cn(
                              'inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition-all border',
                              c.isSpotlight
                                ? 'bg-[#3C76F1] text-white border-[#3C76F1]'
                                : 'bg-white text-[#6B7A98] border-[#CED3DD] hover:border-[#3C76F1] hover:text-[#3C76F1]',
                            )}
                          >
                            <Star className={cn('size-3', c.isSpotlight ? 'fill-current' : '')} />
                            <span>{c.isSpotlight ? 'En vedette' : 'Mettre en vedette'}</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleReject(c.id, c.author)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#FF4040] hover:underline"
                        >
                          <Trash2 className="size-3" />
                          <span>Supprimer</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#66DDB3] bg-white px-5 py-3.5 text-xs font-bold text-[#082253] shadow-soft animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#00C781]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* BROADCAST MODAL */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#CED3DD] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1]">
                  <Radio className="size-4.5 text-[#3C76F1]" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#082253]">
                    Message d&apos;encouragement pastoral
                  </h3>
                  <p className="text-xs text-[#6B7A98]">
                    Diffusé sur l&apos;App des jeunes de {activeCommunity.name} {activeCommunity.flag}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#6B7A98] hover:bg-[#F5F8FA]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="space-y-4">
              <textarea
                rows={4}
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full resize-none rounded-2xl border border-[#CED3DD] bg-[#F5F8FA] p-4 text-xs sm:text-sm text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="rounded-2xl border border-[#CED3DD] px-4 py-2 text-xs font-bold text-[#6B7A98] hover:bg-[#F5F8FA]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  onClick={() => {
                    setShowBroadcastModal(false)
                    showToast(`Message diffusé aux jeunes de ${activeCommunity.shortName} !`)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#3C76F1] px-5 py-2 text-xs font-bold text-white shadow-soft hover:bg-[#305EC1] hover-lift"
                >
                  <Send className="size-3.5" />
                  <span>Diffuser sur l&apos;App</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
