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

  const [pastoralRequests, setPastoralRequests] = useState<PastoralPrayerRequest[]>(
    INITIAL_PASTORAL_REQUESTS,
  )
  const [publicContributions, setPublicContributions] = useState<PublicContribution[]>(
    INITIAL_PUBLIC_CONTRIBUTIONS,
  )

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

  const activeCommunity = useMemo(() => {
    return (
      NATIONAL_COMMUNITIES.find((c) => c.id === selectedCommunityId) ||
      NATIONAL_COMMUNITIES[0]
    )
  }, [selectedCommunityId])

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

  function handlePrayForPastoral(id: string, author: string) {
    setPastoralRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, prayedByTeam: true } : r)),
    )
    showToast(`Prière enregistrée pour ${author}.`)
  }

  function handleToggleHandledPastoral(id: string) {
    setPastoralRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isHandled: !r.isHandled } : r)),
    )
    showToast(`Statut d’accompagnement mis à jour.`)
  }

  function handleMarkTransmitted(id: string, country: string) {
    setPastoralRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, transmittedToNationalLigue: true } : r)),
    )
    showToast(`Transmis à la Ligue Nationale ${country}.`)
  }

  function handleBatchTransmitAll() {
    setPastoralRequests((prev) =>
      prev.map((r) => {
        const match =
          selectedCommunityId === 'global' || r.countryId === selectedCommunityId
        return match ? { ...r, transmittedToNationalLigue: true } : r
      }),
    )
    showToast(`Toutes les requêtes en attente ont été transmises aux Ligues Nationales.`)
  }

  function handleApprove(id: string, author: string) {
    setPublicContributions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'approved' } : c)),
    )
    showToast(`Contribution de ${author} validée pour l’application.`)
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
    showToast(`Mise en avant ajustée pour ${author}.`)
  }

  function handleReject(id: string, author: string) {
    setPublicContributions((prev) => prev.filter((c) => c.id !== id))
    showToast(`Contribution de ${author} retirée.`)
  }

  return (
    <div className="landing flex min-h-dvh flex-col bg-[#FBFBFD] text-[var(--ink)] lg:flex-row">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Control Topbar */}
        <div className="glass-nav sticky top-0 z-30">
          <header className="px-5 py-3 border-b border-[var(--hairline)]">
            <div className="mx-auto flex max-w-[1560px] flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="headline text-[22px] sm:text-[24px] tracking-tight">
                    Pastorale &amp; Communautés
                  </h1>
                  <span className="rounded-full bg-[var(--paper)] border border-[var(--hairline)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-2)]">
                    14 pays partenaires
                  </span>
                </div>
                <p className="text-[12px] text-[var(--ink-3)]">
                  Suivi des requêtes de prière des jeunes et relais vers les secrétariats nationaux
                </p>
              </div>

              {/* Right Action Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/ligue?pays=${activeCommunity.id !== 'global' ? activeCommunity.id : 'cote-ivoire'}&pin=${activeCommunity.pinCode}`}
                  target="_blank"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-white px-3.5 text-[12px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--ink)]/20 shadow-2xs"
                >
                  <Globe className="size-3.5 text-[#3C76F1]" />
                  <span>Portail Pays ({activeCommunity.shortName})</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#3C76F1] px-4 text-[13px] font-medium text-white shadow-[0_4px_12px_-2px_rgba(60,118,241,0.35)] hover:bg-[#2F66DB] active:scale-[0.98]"
                >
                  <Radio className="size-3.5 text-white" />
                  <span>Diffuser un message</span>
                </button>
              </div>
            </div>
          </header>

          {/* 14 Pays Horizontal Selector */}
          <div className="px-5 py-2.5 border-b border-[var(--hairline)] bg-white/70">
            <div className="mx-auto max-w-[1560px] flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {NATIONAL_COMMUNITIES.map((c) => {
                const isSelected = selectedCommunityId === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCommunityId(c.id)}
                    className={`shrink-0 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                      isSelected
                        ? 'bg-[var(--ink)] text-white shadow-xs'
                        : 'bg-[var(--paper)] text-[var(--ink-2)] hover:bg-[#F0F2F6] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{c.flag}</span>
                    <span>{c.shortName}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white text-[var(--ink-3)]'
                      }`}
                    >
                      {c.activeYouthToday}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* View Mode Segmented Bar */}
          <div className="px-5 py-2.5 border-b border-[var(--hairline)] bg-[var(--paper)]">
            <div className="mx-auto max-w-[1560px] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center rounded-full bg-[#E5E8EE]/70 p-1 text-[12px] font-semibold">
                <button
                  type="button"
                  onClick={() => setMainView('pastoral')}
                  className={`flex items-center gap-2 rounded-full px-4 py-1.5 transition-all ${
                    mainView === 'pastoral'
                      ? 'bg-white text-[var(--ink)] shadow-xs'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Lock className="size-3.5" />
                  <span>Requêtes Pastorales Confidentielles</span>
                  {pendingPastoralCount > 0 && (
                    <span className="rounded-full bg-[#FF4040] text-white px-2 py-0.2 text-[10px] font-bold">
                      {pendingPastoralCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMainView('public')}
                  className={`flex items-center gap-2 rounded-full px-4 py-1.5 transition-all ${
                    mainView === 'public'
                      ? 'bg-white text-[var(--ink)] shadow-xs'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Users className="size-3.5" />
                  <span>Témoignages &amp; Mur Public</span>
                  {pendingPublicCount > 0 && (
                    <span className="rounded-full bg-[#FF9F0A] text-white px-2 py-0.2 text-[10px] font-bold">
                      {pendingPublicCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Search input */}
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[var(--ink-3)]" />
                <input
                  type="search"
                  placeholder="Rechercher par prénom, ville…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-full rounded-full border border-[var(--hairline)] bg-white pl-8 pr-3 text-[12px] text-[var(--ink)] outline-none focus:border-[#3C76F1]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content List */}
        <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-7 sm:px-8 space-y-5">
          {/* VIEW 1: PASTORAL PRIVATE REQUESTS */}
          {mainView === 'pastoral' && (
            <div className="space-y-4">
              {/* Batch action banner */}
              {pendingTransmissionCount > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[var(--hairline)] bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-2 text-[13px] text-[var(--ink)]">
                    <Lock className="size-4 text-[#3C76F1]" />
                    <span>
                      {pendingTransmissionCount} requête(s) en attente de relais vers les Ligues Nationales.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleBatchTransmitAll}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3C76F1] px-4 py-1.5 text-[12px] font-medium text-white shadow-xs hover:bg-[#2F66DB]"
                  >
                    <Forward className="size-3.5" />
                    <span>Tout transmettre</span>
                  </button>
                </div>
              )}

              {filteredPastoralRequests.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-[var(--hairline)] bg-white p-12 text-center">
                  <CheckCircle2 className="size-8 text-[#1DB954] mx-auto mb-2" />
                  <p className="text-[15px] font-semibold text-[var(--ink)]">
                    Toutes les requêtes de {activeCommunity.shortName} sont prises en charge
                  </p>
                </div>
              ) : (
                filteredPastoralRequests.map((req) => (
                  <article
                    key={req.id}
                    className={`rounded-[24px] border border-[var(--hairline)] bg-white p-5 sm:p-6 shadow-[0_4px_20px_-4px_rgba(11,22,48,0.03)] space-y-4 transition-all hover:border-[var(--ink)]/15 ${
                      req.isHandled ? 'opacity-85' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{req.flag}</span>
                        <div>
                          <p className="text-[14px] font-semibold text-[var(--ink)]">
                            {req.author} · {req.age} ans
                          </p>
                          <p className="text-[12px] text-[var(--ink-3)]">
                            {req.city} ({req.country}) · WhatsApp : {req.phone}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {req.prayedByTeam && (
                          <span className="rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E824C]">
                            ✓ Prié par l’équipe
                          </span>
                        )}
                        {req.transmittedToNationalLigue ? (
                          <span className="rounded-full bg-[#ECF1FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#3C76F1]">
                            Relayé LLB {req.country}
                          </span>
                        ) : (
                          <span className="rounded-full bg-[#FFF4E5] px-2.5 py-0.5 text-[11px] font-semibold text-[#C76A00]">
                            En attente de relais
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[14px] leading-relaxed text-[var(--ink)]">{req.subject}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] pt-3 text-[12px]">
                      <span className="text-[var(--ink-3)]">Reçu {req.dateSubmitted}</span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handlePrayForPastoral(req.id, req.author)}
                          className="rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 py-1 font-medium text-[var(--ink-2)] hover:bg-white"
                        >
                          🙏 Intercéder
                        </button>
                        {!req.transmittedToNationalLigue && (
                          <button
                            type="button"
                            onClick={() => handleMarkTransmitted(req.id, req.country)}
                            className="rounded-full border border-[#C5D6FB] bg-[#ECF1FE] px-3 py-1 font-medium text-[#3C76F1] hover:bg-white"
                          >
                            Transmettre LLB pays
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleToggleHandledPastoral(req.id)}
                          className={`rounded-full px-3 py-1 font-medium transition-colors ${
                            req.isHandled
                              ? 'bg-[var(--paper)] text-[var(--ink-3)]'
                              : 'bg-[#082253] text-white'
                          }`}
                        >
                          {req.isHandled ? 'Marquer non traité' : 'Classer traité'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          {/* VIEW 2: PUBLIC TESTIMONIES & REFLECTIONS */}
          {mainView === 'public' && (
            <div className="space-y-4">
              {filteredPublicContributions.length === 0 ? (
                <div className="rounded-[28px] border border-dashed border-[var(--hairline)] bg-white p-12 text-center">
                  <p className="text-[14px] font-semibold text-[var(--ink)]">
                    Aucune contribution publique pour ce filtre
                  </p>
                </div>
              ) : (
                filteredPublicContributions.map((c) => (
                  <article
                    key={c.id}
                    className="rounded-[24px] border border-[var(--hairline)] bg-white p-5 sm:p-6 shadow-[0_4px_20px_-4px_rgba(11,22,48,0.03)] space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3">
                      <div className="flex items-center gap-2">
                        <span>{c.flag}</span>
                        <p className="text-[14px] font-semibold text-[var(--ink)]">
                          {c.author} ({c.city}, {c.country})
                        </p>
                        <span className="text-[11px] text-[var(--ink-3)]">· {c.stepTitle}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {c.isSpotlight && (
                          <span className="rounded-full bg-[#FFF4E5] px-2.5 py-0.5 text-[10px] font-semibold text-[#C76A00]">
                            ★ Coup de cœur
                          </span>
                        )}
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            c.status === 'approved'
                              ? 'bg-[#E9F7EF] text-[#1E824C]'
                              : 'bg-[#FFF4E5] text-[#C76A00]'
                          }`}
                        >
                          {c.status === 'approved' ? 'Validé' : 'En modération'}
                        </span>
                      </div>
                    </div>

                    <p className="text-[13px] leading-relaxed text-[var(--ink-2)]">« {c.content} »</p>

                    <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3 text-[12px]">
                      <span className="text-[var(--ink-3)]">
                        Méditation : {c.meditationTitle} · {c.dateSubmitted}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleSpotlight(c.id, c.author)}
                          className="rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-3 py-1 font-medium text-[var(--ink-2)] hover:bg-white"
                        >
                          {c.isSpotlight ? 'Retirer coup de cœur' : '★ Mettre en avant'}
                        </button>
                        {c.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => handleApprove(c.id, c.author)}
                            className="rounded-full bg-[#3C76F1] px-3.5 py-1 font-medium text-white shadow-xs"
                          >
                            Approuver
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleReject(c.id, c.author)}
                          className="rounded-full border border-[var(--hairline)] px-2.5 py-1 text-[var(--ink-3)] hover:text-[#FF4040]"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}
        </main>
      </div>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--ink)] px-5 py-2.5 text-[13px] font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <Check className="size-4 text-[#1DB954]" strokeWidth={2.5} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Broadcast Modal */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[28px] border border-[var(--hairline)] bg-white p-6 shadow-2xl animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-[var(--ink)]">
                Diffuser un encouragement pastoral
              </h3>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="grid size-7 place-items-center rounded-full text-[var(--ink-3)] hover:bg-[var(--paper)]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-3)] mb-1.5">
                Message envoyé aux jeunes ({activeCommunity.name})
              </label>
              <textarea
                rows={3}
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full resize-none rounded-2xl border border-[var(--hairline)] bg-[var(--paper)] p-3 text-[13px] text-[var(--ink)] outline-none focus:border-[#3C76F1]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="rounded-full px-4 py-1.5 text-[13px] font-medium text-[var(--ink-3)] hover:text-[var(--ink)]"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowBroadcastModal(false)
                  showToast(`Message diffusé aux jeunes de la LLB ${activeCommunity.shortName}.`)
                }}
                className="rounded-full bg-[#3C76F1] px-5 py-2 text-[13px] font-medium text-white shadow-xs hover:bg-[#2F66DB]"
              >
                Diffuser maintenant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
