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
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

// NATIONAL COMMUNITIES DEFINITION
export interface NationalCommunity {
  id: string
  name: string
  shortName: string
  flag: string
  activeYouthToday: number
  completionRate: number
  leadPastor: string
  cities: string[]
}

const NATIONAL_COMMUNITIES: NationalCommunity[] = [
  {
    id: 'global',
    name: 'Panafricain (Consolidé 14 Pays)',
    shortName: 'Tous les 14 pays',
    flag: '🌍',
    activeYouthToday: 1840,
    completionRate: 86,
    leadPastor: 'Coordination Régionale LLB Afrique',
    cities: ['Lomé', 'Cotonou', 'Abidjan', 'Kinshasa', 'Yaoundé', 'Dakar'],
  },
  {
    id: 'togo',
    name: 'Communauté RDV Togo',
    shortName: 'Togo',
    flag: '🇹🇬',
    activeYouthToday: 142,
    completionRate: 89,
    leadPastor: 'Équipe Jeunesse LLB Togo (Lomé)',
    cities: ['Lomé', 'Kara', 'Kpalimé', 'Atakpamé', 'Sokodé'],
  },
  {
    id: 'benin',
    name: 'Communauté RDV Bénin',
    shortName: 'Bénin',
    flag: '🇧🇯',
    activeYouthToday: 210,
    completionRate: 87,
    leadPastor: 'Ligue pour la Lecture de la Bible Bénin',
    cities: ['Cotonou', 'Porto-Novo', 'Parakou', 'Abomey-Calavi'],
  },
  {
    id: 'cote-ivoire',
    name: 'Communauté RDV Côte d’Ivoire',
    shortName: 'Côte d’Ivoire',
    flag: '🇨🇮',
    activeYouthToday: 320,
    completionRate: 91,
    leadPastor: 'Pastorale Jeunesse RDV Côte d’Ivoire',
    cities: ['Abidjan', 'Bouaké', 'Yamoussoukro', 'San Pedro'],
  },
  {
    id: 'rdc',
    name: 'Communauté RDV RD Congo',
    shortName: 'RDC',
    flag: '🇨🇩',
    activeYouthToday: 285,
    completionRate: 84,
    leadPastor: 'Ligue RDC (Kinshasa & Lubumbashi)',
    cities: ['Kinshasa', 'Lubumbashi', 'Goma', 'Kisangani'],
  },
  {
    id: 'cameroun',
    name: 'Communauté RDV Cameroun',
    shortName: 'Cameroun',
    flag: '🇨🇲',
    activeYouthToday: 195,
    completionRate: 85,
    leadPastor: 'Ligue Cameroun (Yaoundé & Douala)',
    cities: ['Yaoundé', 'Douala', 'Bafoussam', 'Garoua'],
  },
  {
    id: 'burkina',
    name: 'Communauté RDV Burkina Faso',
    shortName: 'Burkina Faso',
    flag: '🇧🇫',
    activeYouthToday: 130,
    completionRate: 88,
    leadPastor: 'LLB Burkina Faso (Ouagadougou)',
    cities: ['Ouagadougou', 'Bobo-Dioulasso', 'Koudougou'],
  },
  {
    id: 'senegal',
    name: 'Communauté RDV Sénégal',
    shortName: 'Sénégal',
    flag: '🇸🇳',
    activeYouthToday: 98,
    completionRate: 82,
    leadPastor: 'Mission Jeunesse Sénégal (Dakar)',
    cities: ['Dakar', 'Thiès', 'Saint-Louis', 'Mbour'],
  },
  {
    id: 'gabon',
    name: 'Communauté RDV Gabon',
    shortName: 'Gabon',
    flag: '🇬🇦',
    activeYouthToday: 85,
    completionRate: 84,
    leadPastor: 'Coordination Gabon (Libreville)',
    cities: ['Libreville', 'Port-Gentil', 'Franceville'],
  },
]

export type ContributionKind = 'all' | 'reflection' | 'testimony' | 'prayer' | 'moderation'

export interface CommunityContribution {
  id: string
  author: string
  age: number
  city: string
  country: string
  countryId: string
  flag: string
  kind: 'reflection' | 'testimony' | 'prayer'
  stepTitle: string
  meditationTitle: string
  meditationDate: string
  content: string
  status: 'pending' | 'approved'
  isSpotlight?: boolean
  prayerCount?: number
  prayedByTeam?: boolean
  dateSubmitted: string
}

const INITIAL_CONTRIBUTIONS: CommunityContribution[] = [
  {
    id: 'c1',
    author: 'Paul Mawuto Mensah',
    age: 22,
    city: 'Lomé',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    kind: 'testimony',
    stepTitle: 'Étape 4 (Vis-le)',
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
    stepTitle: 'Étape 4 (Prière)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Priez pour ma recherche de stage à Kara et pour que Dieu donne la santé à mon grand-père qui est souffrant au village.',
    status: 'approved',
    prayerCount: 42,
    prayedByTeam: true,
    dateSubmitted: 'Il y a 3h',
  },
  {
    id: 'c4',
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
  {
    id: 'c5',
    author: 'Esther Kouamé',
    age: 21,
    city: 'Abidjan',
    country: 'Côte d’Ivoire',
    countryId: 'cote-ivoire',
    flag: '🇨🇮',
    kind: 'testimony',
    stepTitle: 'Étape 4 (Vis-le)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Témoigner de ma foi sur le campus d’Abidjan est parfois intimidant. Aujourd’hui, j’ai prié avec ma colocataire qui traverse un deuil. Dieu était présent.',
    status: 'approved',
    isSpotlight: true,
    dateSubmitted: 'Il y a 4h',
  },
  {
    id: 'c6',
    author: 'David Mulumba',
    age: 18,
    city: 'Kinshasa',
    country: 'RDC',
    countryId: 'rdc',
    flag: '🇨🇩',
    kind: 'reflection',
    stepTitle: 'Étape 3 (Médite)',
    meditationTitle: 'Rien ne nous séparera',
    meditationDate: '30 août 2026',
    content:
      'Même au milieu des embouteillages et des défis du quotidien à Kinshasa, la fidélité de Dieu demeure inébranlable.',
    status: 'approved',
    isSpotlight: false,
    dateSubmitted: 'Hier',
  },
  {
    id: 'c7',
    author: 'Sarah Tchakounté',
    age: 20,
    city: 'Yaoundé',
    country: 'Cameroun',
    countryId: 'cameroun',
    flag: '🇨🇲',
    kind: 'prayer',
    stepTitle: 'Étape 4 (Prière)',
    meditationTitle: 'L’Éternel est mon berger',
    meditationDate: '29 août 2026',
    content:
      'Portez ma famille dans la prière pour le paiement des frais de scolarité de mes jeunes frères à Yaoundé.',
    status: 'approved',
    prayerCount: 65,
    prayedByTeam: true,
    dateSubmitted: 'Il y a 6h',
  },
]

export default function CommunautePage() {
  const [selectedCommunityId, setSelectedCommunityId] = useState<string>('togo')
  const [activeFilter, setActiveFilter] = useState<ContributionKind>('all')
  const [contributions, setContributions] = useState<CommunityContribution[]>(INITIAL_CONTRIBUTIONS)
  const [selectedBatchIds, setSelectedBatchIds] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Modals
  const [replyTarget, setReplyTarget] = useState<CommunityContribution | null>(null)
  const [replyMessage, setReplyMessage] = useState('')
  const [showBroadcastModal, setShowBroadcastModal] = useState(false)
  const [broadcastMessage, setBroadcastMessage] = useState(
    '« Que la paix de Christ, à laquelle vous avez été appelés, règne dans vos cœurs. » (Colossiens 3:15) — Bonne journée à tous les jeunes RDV !',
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

  // Spotlight contribution for current community
  const spotlightContribution = useMemo(() => {
    return contributions.find((c) => {
      const matchCountry =
        selectedCommunityId === 'global' || c.countryId === selectedCommunityId
      return matchCountry && c.isSpotlight && c.status === 'approved'
    })
  }, [contributions, selectedCommunityId])

  // Filtered contributions
  const filteredContributions = useMemo(() => {
    return contributions.filter((c) => {
      // Community filter
      const matchCountry =
        selectedCommunityId === 'global' || c.countryId === selectedCommunityId
      if (!matchCountry) return false

      // Kind filter
      if (activeFilter === 'moderation') {
        if (c.status !== 'pending') return false
      } else if (activeFilter !== 'all') {
        if (c.status !== 'approved') return false
        if (c.kind !== activeFilter) return false
      } else {
        if (c.status !== 'approved') return false
      }

      // Search
      const q = searchQuery.toLowerCase().trim()
      if (!q) return true
      return (
        c.author.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.content.toLowerCase().includes(q) ||
        c.meditationTitle.toLowerCase().includes(q)
      )
    })
  }, [contributions, selectedCommunityId, activeFilter, searchQuery])

  // Pending count for active community
  const pendingCount = useMemo(() => {
    return contributions.filter((c) => {
      const matchCountry =
        selectedCommunityId === 'global' || c.countryId === selectedCommunityId
      return matchCountry && c.status === 'pending'
    }).length
  }, [contributions, selectedCommunityId])

  // Actions
  function handleToggleSpotlight(id: string, author: string) {
    setContributions((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const willSpotlight = !c.isSpotlight
          return { ...c, isSpotlight: willSpotlight, status: 'approved' }
        }
        // If enabling spotlight in current country, turn off others in same country to keep it light
        if (selectedCommunityId !== 'global' && c.countryId === selectedCommunityId) {
          return { ...c, isSpotlight: false }
        }
        return c
      }),
    )
    showToast(`Coup de projecteur mis à jour pour ${author} sur l'App au ${activeCommunity.shortName} !`)
  }

  function handleApprove(id: string, author: string) {
    setContributions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'approved' } : c)),
    )
    showToast(`Contribution de ${author} approuvée pour la communauté ${activeCommunity.shortName} !`)
  }

  function handleBatchApproveAll() {
    setContributions((prev) =>
      prev.map((c) => {
        const matchCountry = selectedCommunityId === 'global' || c.countryId === selectedCommunityId
        if (matchCountry && c.status === 'pending') {
          return { ...c, status: 'approved' }
        }
        return c
      }),
    )
    showToast(`Lot complet validé : toutes les contributions saines du ${activeCommunity.shortName} sont approuvées !`)
  }

  function handleReject(id: string, author: string) {
    setContributions((prev) => prev.filter((c) => c.id !== id))
    showToast(`Contribution de ${author} retirée.`)
  }

  function handlePrayFor(id: string, author: string) {
    setContributions((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, prayerCount: (c.prayerCount || 0) + 1, prayedByTeam: true }
          : c,
      ),
    )
    showToast(`🙏 Prière transmise ! Une notification a été envoyée au jeune (${author}).`)
  }

  function handleSendReply(e: React.FormEvent) {
    e.preventDefault()
    if (!replyMessage.trim()) return
    showToast(`Encouragement pastoral envoyé à ${replyTarget?.author} sur son smartphone !`)
    setReplyTarget(null)
    setReplyMessage('')
  }

  function handleBroadcast(e: React.FormEvent) {
    e.preventDefault()
    setShowBroadcastModal(false)
    showToast(`🚀 Pensée pastorale diffusée aux smartphones de la ${activeCommunity.name} !`)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF9F5] text-[#351E28] lg:flex-row selection:bg-[#E9F056] selection:text-[#351E28]">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* STICKY TOP CONTROL PANEL: FIGÉ EN HAUT POUR POUVOIR VOIR ET CHANGER DE PAYS À TOUT MOMENT */}
        <div className="sticky top-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E8E4DD] shadow-xs">
          {/* 1. TOP BAR */}
          <header className="px-4 py-3 sm:px-6 lg:px-8 border-b border-[#E8E4DD]/60">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#351E28]">
                    Communautés RDV Nationales
                  </h1>
                  <span className="rounded-full bg-[#E9F056] border border-[#E9F056] px-2.5 py-0.5 text-[11px] font-bold text-[#351E28]">
                    14 Nations Panafricaines
                  </span>
                </div>
                <p className="text-xs text-[#7A6E75] font-medium mt-0.5">
                  Chaque pays forme une communauté vivante avec ses lecteurs, ses réflexions et son coup de projecteur
                </p>
              </div>

              {/* Right Action: Message pastoral au pays sélectionné */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(true)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#FF5C34] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#E04D28] active:scale-[0.98] transition-all"
                >
                  <Radio className="size-3.5 text-[#E9F056]" />
                  <span>Message pastoral ({activeCommunity.shortName})</span>
                </button>
              </div>
            </div>
          </header>

          {/* 2. LE SÉLECTEUR DE COMMUNAUTÉS NATIONALES (HORIZONTAL & IMMÉDIAT) */}
          <div className="bg-white/95 px-4 py-2.5 sm:px-6 lg:px-8 border-b border-[#E8E4DD]/60">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#7A6E75] flex items-center gap-1.5">
                <Globe className="size-3.5 text-[#FF5C34]" />
                <span>Sélectionner la Communauté RDV Nationale :</span>
              </span>
              <span className="text-xs font-bold text-[#351E28]">
                {activeCommunity.name} {activeCommunity.flag}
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
                      showToast(`Communauté activée : ${c.name} ${c.flag}`)
                    }}
                    className={cn(
                      'inline-flex shrink-0 items-center gap-2 rounded-2xl px-3 py-1.5 text-xs font-bold transition-all',
                      isSelected
                        ? 'bg-[#351E28] text-white shadow-xs'
                        : 'bg-[#FAF9F5] text-[#351E28] hover:bg-[#F5F2EB] border border-[#E8E4DD]',
                    )}
                  >
                    <span className="text-sm">{c.flag}</span>
                    <span>{c.shortName}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.2 text-[10px] font-black',
                        isSelected ? 'bg-[#E9F056] text-[#351E28]' : 'bg-white text-[#7A6E75] border border-[#E8E4DD]',
                      )}
                    >
                      {c.activeYouthToday}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 3. BANDEAU D'ACTIVITÉ LOCALE & DES LECTEURS DU JOUR */}
          <div className="bg-[#FAF9F5]/90 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{activeCommunity.flag}</span>
                <div>
                  <p className="text-xs sm:text-sm font-black text-[#351E28]">
                    {activeCommunity.name} · {activeCommunity.activeYouthToday} jeunes ont médité aujourd&apos;hui
                  </p>
                  <p className="text-[11px] text-[#7A6E75]">
                    Taux de complétion des 4 étapes : <strong>{activeCommunity.completionRate}%</strong> · Référent : {activeCommunity.leadPastor}
                  </p>
                </div>
              </div>

              {/* Villes actives pill strip */}
              <div className="flex items-center gap-1.5 text-xs text-[#7A6E75]">
                <span className="font-bold text-[#FF5C34]">Villes connectées :</span>
                <div className="flex flex-wrap gap-1">
                  {activeCommunity.cities.map((city) => (
                    <span
                      key={city}
                      className="rounded-lg bg-white border border-[#E8E4DD] px-2 py-0.5 text-[10px] font-bold text-[#351E28]"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN BODY: Spotlight + Filter Tabs + Content */}
        <div className="flex-1 flex flex-col xl:flex-row items-start">
          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto w-full">
            {/* 🌟 1. LE COUP DE PROJECTEUR DU JOUR (HERO CARD LÉGÈRE DU PAYS) */}
            {spotlightContribution ? (
              <div className="rounded-3xl border border-[#FF5C34]/40 bg-gradient-to-br from-white to-[#FFF5F2] p-5 sm:p-6 shadow-xs relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3 border-b border-[#FF5C34]/20 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5C34] px-3 py-1 text-xs font-black text-white">
                      <Star className="size-3.5 fill-[#E9F056] text-[#E9F056]" />
                      Coup de Projecteur {activeCommunity.shortName} du Jour
                    </span>
                    <span className="text-xs font-semibold text-[#7A6E75]">
                      (En vedette en tête de l&apos;App mobile au {activeCommunity.shortName})
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleSpotlight(spotlightContribution.id, spotlightContribution.author)}
                    className="text-[11px] font-bold text-[#7A6E75] hover:text-[#FF5C34] underline"
                  >
                    Changer le coup de projecteur
                  </button>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#351E28] text-base font-black text-[#E9F056] shadow-2xs shrink-0">
                    {spotlightContribution.author[0]}
                  </span>
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-black text-[#351E28]">
                          {spotlightContribution.author}
                        </span>
                        <span className="text-xs text-[#7A6E75] ml-2">
                          ({spotlightContribution.age} ans · {spotlightContribution.city} {spotlightContribution.flag})
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-[#1B4965] bg-[#D7EFFF] px-2.5 py-0.5 rounded-lg border border-[#BDDDF4]">
                        {spotlightContribution.stepTitle} · {spotlightContribution.meditationTitle}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-[#351E28] font-medium not-italic">
                      « {spotlightContribution.content} »
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] text-[#7A6E75]">
                        Reçu {spotlightContribution.dateSubmitted}
                      </span>
                      <button
                        type="button"
                        onClick={() => setReplyTarget(spotlightContribution)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5C34] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#E04D28] transition-colors"
                      >
                        <MessageCircle className="size-3.5 text-[#E9F056]" />
                        <span>Encourager ce jeune</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-[#E8E4DD] bg-white p-5 text-center flex items-center justify-between gap-4">
                <div className="text-left">
                  <p className="text-xs sm:text-sm font-bold text-[#351E28]">
                    Aucun témoignage en coup de projecteur aujourd&apos;hui pour le {activeCommunity.shortName}
                  </p>
                  <p className="text-[11px] text-[#7A6E75]">
                    Choisissez une réflexion ci-dessous et cliquez sur « Mettre en avant » pour l&apos;épingler en tête de l&apos;App.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#351E28] bg-[#FAF9F5] border border-[#E8E4DD] px-3 py-1 rounded-xl">
                  {activeCommunity.flag} En attente
                </span>
              </div>
            )}

            {/* 💡 RAPPEL D'ARCHITECTURE : CARNET PRIVÉ vs PARTAGES COMMUNAUTAIRES */}
            <div className="rounded-2xl border border-[#E8E4DD] bg-white p-3.5 flex items-start gap-3 text-xs">
              <span className="grid size-8 place-items-center rounded-xl bg-[#FAF9F5] text-[#FF5C34] border border-[#E8E4DD] font-black shrink-0">
                📓
              </span>
              <div className="space-y-0.5">
                <p className="font-bold text-[#351E28]">
                  Carnet Personnel Privé vs Partages Publics
                </p>
                <p className="text-[11px] text-[#7A6E75] leading-relaxed">
                  Plus de <strong>85% des réflexions quotidiennes</strong> restent enregistrées confidentiellement dans les notes personnelles du smartphone du jeune. Seuls les témoignages volontairement soumis avec la mention <em>« Partager avec la communauté »</em> arrivent dans ce sas de validation.
                </p>
              </div>
            </div>

            {/* 🌟 2. SOUS-FILTRE DES 3 TYPES DE CONTENU + SAS MODÉRATION */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E4DD] pb-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: 'Toutes les contributions' },
                  { id: 'reflection', label: '💡 Réflexions Bibliques' },
                  { id: 'testimony', label: '✨ Témoignages Vécus' },
                  { id: 'prayer', label: '🙏 Sujets de Prière' },
                  { id: 'moderation', label: `🛡️ Sas à modérer (${pendingCount})`, highlight: pendingCount > 0 },
                ].map((f) => {
                  const isSelected = activeFilter === f.id
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveFilter(f.id as ContributionKind)}
                      className={cn(
                        'rounded-2xl px-3 py-1.5 text-xs font-bold transition-all',
                        isSelected
                          ? 'bg-[#351E28] text-white shadow-2xs'
                          : f.highlight
                          ? 'bg-[#FF5C34] text-white'
                          : 'bg-white text-[#351E28] hover:bg-[#FAF9F5] border border-[#E8E4DD]',
                      )}
                    >
                      {f.label}
                    </button>
                  )
                })}
              </div>

              {/* Search in this country */}
              <div className="relative w-full sm:w-60">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#7A6E75]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Rechercher au ${activeCommunity.shortName}…`}
                  className="h-8.5 w-full rounded-2xl border border-[#E8E4DD] bg-white pl-8 pr-3 text-xs text-[#351E28] outline-none focus:border-[#FF5C34]"
                />
              </div>
            </div>

            {/* ⚡ BARRE DE VALIDATION GROUPÉE EN LOT (POUR LES GRANDS VOLUMES) */}
            {activeFilter === 'moderation' && pendingCount > 0 && (
              <div className="rounded-2xl border border-[#FF5C34]/30 bg-[#FFF5F2] p-3.5 flex flex-wrap items-center justify-between gap-3 animate-in fade-in">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-xl bg-[#FF5C34] text-xs font-black text-white">
                    {pendingCount}
                  </span>
                  <div>
                    <p className="text-xs font-black text-[#FF5C34]">
                      Modération Rapide par Lot · {activeCommunity.shortName}
                    </p>
                    <p className="text-[11px] text-[#7A6E75]">
                      Filtre automatique : 100% des messages ci-dessous sont sans risque détecté.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleBatchApproveAll}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF5C34] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#E04D28]"
                  >
                    <Check className="size-3.5 text-white" />
                    <span>Tout approuver le lot sain ({pendingCount})</span>
                  </button>
                </div>
              </div>
            )}

            {/* 🌟 3. LISTE DES CARTES DU PAYS */}
            <div className="space-y-3.5">
              {filteredContributions.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[#E8E4DD] bg-white p-10 text-center">
                  <CheckCircle2 className="size-8 text-[#FF5C34] mx-auto mb-2" />
                  <p className="text-sm font-bold text-[#351E28]">
                    Aucune contribution dans cette sélection pour le {activeCommunity.shortName}.
                  </p>
                  <p className="text-xs text-[#7A6E75] mt-1">
                    Changez de filtre ou sélectionnez un autre pays pour voir ses activités.
                  </p>
                </div>
              ) : (
                filteredContributions.map((c) => (
                  <article
                    key={c.id}
                    className={cn(
                      'rounded-3xl border bg-white p-5 shadow-2xs transition-all space-y-3.5',
                      c.isSpotlight
                        ? 'border-[#FF5C34] bg-[#FFF5F2]/30'
                        : c.status === 'pending'
                        ? 'border-amber-200 bg-amber-50/20'
                        : 'border-[#E8E4DD]',
                    )}
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E8E4DD]/60 pb-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-9 place-items-center rounded-2xl bg-[#351E28] text-xs font-black text-[#E9F056] shadow-2xs">
                          {c.author[0]}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-black text-[#351E28]">
                              {c.author}
                            </span>
                            <span className="text-xs text-[#7A6E75]">
                              ({c.age} ans · {c.city} {c.flag})
                            </span>
                            {c.isSpotlight && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5C34] px-2 py-0.5 text-[9.5px] font-black text-white">
                                <Star className="size-3 fill-[#E9F056] text-[#E9F056]" />
                                Coup de Projecteur
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#7A6E75] mt-0.5">
                            Méditation : <strong>{c.meditationTitle}</strong> ({c.meditationDate}) · <span className="font-bold text-[#351E28]">{c.stepTitle}</span> · {c.dateSubmitted}
                          </p>
                        </div>
                      </div>

                      {/* Kind Badge + AI Safety status */}
                      <div className="flex items-center gap-2">
                        {c.status === 'pending' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF9F5] border border-[#E8E4DD] px-2.5 py-0.5 text-[10px] font-bold text-[#351E28]">
                            <ShieldCheck className="size-3 text-[#FF5C34]" />
                            Filtre IA : 99% Sain
                          </span>
                        )}
                        <span className="rounded-full bg-[#FAF9F5] border border-[#E8E4DD] px-2.5 py-0.5 text-[10.5px] font-bold text-[#351E28]">
                          {c.kind === 'testimony' ? '✨ Témoignage' : c.kind === 'reflection' ? '💡 Réflexion' : '🙏 Prière'}
                        </span>
                      </div>
                    </div>

                    {/* Content: Clean sans-serif typography */}
                    <p className="text-xs sm:text-sm leading-relaxed text-[#351E28] font-normal not-italic">
                      « {c.content} »
                    </p>

                    {/* Toolbar Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E8E4DD]/60 text-xs">
                      <div className="flex items-center gap-2">
                        {/* Approve button if pending */}
                        {c.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => handleApprove(c.id, c.author)}
                            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF5C34] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#E04D28] transition-colors"
                          >
                            <Check className="size-3.5 text-white" />
                            <span>Approuver pour le {c.country}</span>
                          </button>
                        )}

                        {/* Toggle Spotlight button */}
                        {c.status === 'approved' && (
                          <button
                            type="button"
                            onClick={() => handleToggleSpotlight(c.id, c.author)}
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-2xl border px-3 py-1.5 text-xs font-bold transition-colors',
                              c.isSpotlight
                                ? 'border-[#351E28] bg-[#351E28] text-[#E9F056]'
                                : 'border-[#E8E4DD] bg-white hover:bg-[#FAF9F5] text-[#351E28]',
                            )}
                          >
                            <Star className={cn('size-3.5', c.isSpotlight && 'fill-[#E9F056] text-[#E9F056]')} />
                            <span>{c.isSpotlight ? 'En Vedette' : 'Mettre en Coup de Projecteur'}</span>
                          </button>
                        )}

                        {/* Pray button for prayer items */}
                        {c.kind === 'prayer' && (
                          <button
                            type="button"
                            onClick={() => handlePrayFor(c.id, c.author)}
                            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#351E28] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#25151C] transition-colors"
                          >
                            <Heart className="size-3.5 fill-[#FF5C34] text-[#FF5C34]" />
                            <span>Prier ({c.prayerCount || 0})</span>
                          </button>
                        )}

                        {/* Reply / Encourage */}
                        <button
                          type="button"
                          onClick={() => setReplyTarget(c)}
                          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E8E4DD] bg-white px-3 py-1.5 text-xs font-bold text-[#351E28] hover:bg-[#FAF9F5] transition-colors"
                        >
                          <MessageCircle className="size-3.5 text-[#FF5C34]" />
                          <span>Encourager</span>
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => handleReject(c.id, c.author)}
                        className="text-[11px] font-bold text-[#7A6E75] hover:text-rose-600 transition-colors"
                      >
                        Retirer
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </main>

          {/* RIGHT SIDEBAR: Community Stats & Pastoral Network (Sticky on Scroll) */}
          <aside className="w-full xl:w-84 shrink-0 border-t xl:border-t-0 xl:border-l border-[#E8E4DD] bg-white p-5 sm:p-6 space-y-5 xl:sticky xl:top-[175px] xl:self-start xl:max-h-[calc(100vh-185px)] xl:overflow-y-auto scrollbar-none">
            {/* National Community Card */}
            <div className="rounded-3xl border border-[#E8E4DD] bg-[#FAF9F5] p-5 space-y-3.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-[#351E28] text-xs font-black text-[#E9F056] shadow-2xs">
                    {activeCommunity.id === 'global' ? '🌍' : activeCommunity.shortName.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h3 className="text-sm font-black tracking-wide text-[#351E28] uppercase">
                      {activeCommunity.shortName}
                    </h3>
                    <p className="text-[11px] text-[#7A6E75] font-medium">{activeCommunity.flag} Afrique</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#E9F056] border border-[#E9F056] px-2.5 py-0.5 text-[10.5px] font-bold text-[#351E28]">
                  En direct
                </span>
              </div>

              <div className="space-y-2 text-xs pt-1">
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-[#7A6E75]">Lecteurs ce matin :</span>
                  <span className="font-black text-[#FF5C34] text-sm">{activeCommunity.activeYouthToday} jeunes</span>
                </div>
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-[#7A6E75]">Méditations complétées :</span>
                  <span className="font-bold text-[#351E28]">{activeCommunity.completionRate}%</span>
                </div>
                <div className="pt-2 border-t border-[#E8E4DD]/60 space-y-0.5">
                  <span className="text-[#7A6E75] text-[11px] block">Référent pastoral :</span>
                  <span className="font-bold text-[#351E28] block leading-snug">{activeCommunity.leadPastor}</span>
                </div>
              </div>
            </div>

            {/* Quick Action: Broadcast to this country */}
            <div className="rounded-3xl border border-[#E8E4DD] bg-[#FAF9F5] p-5 space-y-3 text-xs text-[#351E28]">
              <p className="font-black flex items-center gap-2 text-sm text-[#351E28]">
                <Radio className="size-4 text-[#FF5C34]" />
                <span>Diffusion Ciblée</span>
              </p>
              <p className="text-[11px] leading-relaxed text-[#7A6E75]">
                Votre pensée pastorale sera envoyée exclusivement aux smartphones des jeunes connectés au <strong>{activeCommunity.name}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(true)}
                className="w-full mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF5C34] px-4 py-2.5 font-bold text-white shadow-xs hover:bg-[#E04D28] transition-all"
              >
                Diffuser au {activeCommunity.shortName}
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#E8E4DD] bg-white px-5 py-3.5 text-xs font-bold text-[#351E28] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#FF5C34]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL 1: ENCOURAGEMENT INDIVIDUEL */}
      {replyTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#E8E4DD] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#E8E4DD] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[#FAF9F5] text-[#FF5C34] border border-[#E8E4DD]">
                  <MessageCircle className="size-4" />
                </span>
                <h3 className="text-base font-bold text-[#351E28]">
                  Encourager {replyTarget.author} ({replyTarget.city}, {replyTarget.country})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="grid size-8 place-items-center rounded-xl text-[#7A6E75] hover:bg-[#FAF9F5] transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSendReply} className="space-y-4 text-xs">
              <div className="rounded-2xl bg-[#FAF9F5] border border-[#E8E4DD] p-3 text-[11px] text-[#7A6E75]">
                « {replyTarget.content.slice(0, 140)}… »
              </div>

              <div>
                <label className="block font-bold text-[#351E28] mb-1.5">
                  Votre mot pastoral / verset d&apos;encouragement
                </label>
                <textarea
                  rows={3}
                  required
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Ex : Sois fortifié, toute l'équipe prie pour toi. Que Philippiens 4:13 t'accompagne !"
                  className="w-full resize-none rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] p-3 text-xs text-[#351E28] outline-none focus:border-[#FF5C34] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReplyTarget(null)}
                  className="rounded-2xl border border-[#E8E4DD] px-4 py-2 font-bold text-[#7A6E75] hover:bg-[#FAF9F5] transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#FF5C34] px-4 py-2 font-bold text-white shadow-xs hover:bg-[#E04D28] transition-colors"
                >
                  Envoyer sur son smartphone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: MESSAGE PASTORAL CIBLÉ */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#E8E4DD] bg-white p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#E8E4DD] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-[#FAF9F5] text-[#FF5C34] border border-[#E8E4DD]">
                  <Radio className="size-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#351E28]">
                    Diffuser au {activeCommunity.name} {activeCommunity.flag}
                  </h3>
                  <p className="text-[11px] text-[#7A6E75]">
                    Notification envoyée aux {activeCommunity.activeYouthToday} jeunes connectés dans ce pays
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#7A6E75] hover:bg-[#FAF9F5] transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleBroadcast} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#351E28] mb-1.5">
                  Message ou verset d&apos;édification
                </label>
                <textarea
                  rows={4}
                  required
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full resize-none rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] p-3 text-xs text-[#351E28] outline-none focus:border-[#FF5C34] focus:bg-white"
                />
              </div>

              <div className="rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] p-3 text-[11px] text-[#351E28]">
                Ce message s&apos;affichera en tête de l&apos;application pour tous les utilisateurs du {activeCommunity.shortName}.
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="rounded-2xl border border-[#E8E4DD] px-4 py-2 font-bold text-[#7A6E75] hover:bg-[#FAF9F5] transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#FF5C34] px-5 py-2 font-bold text-white shadow-xs hover:bg-[#E04D28] transition-colors"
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
