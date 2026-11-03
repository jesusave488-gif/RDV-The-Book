'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Settings,
  User,
  Users,
  Bell,
  BookOpen,
  Globe,
  Database,
  ShieldCheck,
  Save,
  CheckCircle2,
  Plus,
  Trash2,
  Mail,
  Lock,
  Smartphone,
  Share2,
  Download,
  UploadCloud,
  Check,
  X,
  AlertCircle,
  HelpCircle,
  ExternalLink,
  Shield,
  Key,
  MapPin,
  CreditCard,
  Phone,
  ShoppingBag,
  Search,
  Sparkles,
  Edit3,
} from 'lucide-react'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { PushNotificationModal } from '@/components/push-notification-modal'
import { cn } from '@/lib/utils'

type SettingsTab =
  | 'general'
  | 'offices'
  | 'team'
  | 'publication'
  | 'mobile'
  | 'social'
  | 'backup'

interface TeamMember {
  id: string
  name: string
  email: string
  role: 'Administrateur' | 'Rédacteur' | 'Relecteur'
  country: string
  avatar: string
}

interface NationalOffice {
  id: string
  country: string
  flag: string
  code: string
  city: string
  address: string
  whatsapp: string
  contactPerson: string
  bookPrice: string
  currency: string
  mobileMoneyProvider: string
  mobileMoneyNumber: string
  active: boolean
}

export default function ParametresPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('offices')
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [showPushModal, setShowPushModal] = useState(false)

  // General Settings State
  const [adminName, setAdminName] = useState('Emmanuel J. KIKI')
  const [adminEmail, setAdminEmail] = useState('emmanuel.kiki@llb-benin.org')
  const [adminOrganization, setAdminOrganization] = useState(
    'Ligue pour la Lecture de la Bible — Bénin & Afrique francophone',
  )

  // RDV The Book - Guide Papier Annuel
  const [bookTitle, setBookTitle] = useState('RDV The Book 2026 — 365 Méditations')
  const [bookSubtitle, setBookSubtitle] = useState(
    'Le compagnon quotidien officiel de la jeunesse d\'Afrique francophone',
  )
  const [bookCoverImage, setBookCoverImage] = useState('/hero-warm-dawn.jpg')
  const [bookYear, setBookYear] = useState('2026')
  const [bookPages, setBookPages] = useState('384 pages')
  const [bookIsAvailable, setBookIsAvailable] = useState(true)

  // 14 National Offices of LLB
  const [officesSearch, setOfficesSearch] = useState('')
  const [selectedOfficeId, setSelectedOfficeId] = useState<string>('benin')
  const [offices, setOffices] = useState<NationalOffice[]>([
    {
      id: 'benin',
      country: 'Bénin',
      flag: '🇧🇯',
      code: '+229',
      city: 'Cotonou',
      address: 'Siège LLB Bénin, Rue du Gouverneur Bayol, Quartier Haie Vive',
      whatsapp: '+229 97 00 12 34',
      contactPerson: 'Pasteur Éric D. (Coordination Jeunesse)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'MTN MoMo & Moov Money',
      mobileMoneyNumber: '+229 97 00 12 34',
      active: true,
    },
    {
      id: 'cote-ivoire',
      country: 'Côte d’Ivoire',
      flag: '🇨🇮',
      code: '+225',
      city: 'Abidjan',
      address: 'Bureau National LLB, Cocody Angré 8e Tranche',
      whatsapp: '+225 07 48 00 00',
      contactPerson: 'Pasteur Kouamé B. (Ligue Jeunesse CI)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'Wave & Orange Money',
      mobileMoneyNumber: '+225 07 48 00 00',
      active: true,
    },
    {
      id: 'cameroun',
      country: 'Cameroun',
      flag: '🇨🇲',
      code: '+237',
      city: 'Yaoundé / Douala',
      address: 'Librairie LLB Bastos (Yaoundé) & Akwa (Douala)',
      whatsapp: '+237 6 77 00 00 00',
      contactPerson: 'Solange M. (Secrétariat Édition Cameroun)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'MTN MoMo & Orange Money',
      mobileMoneyNumber: '+237 6 77 00 00 00',
      active: true,
    },
    {
      id: 'rdc',
      country: 'RDC',
      flag: '🇨🇩',
      code: '+243',
      city: 'Kinshasa',
      address: 'Centre LLB Kinshasa, Commune de la Gombe',
      whatsapp: '+243 81 50 00 00',
      contactPerson: 'Frère Christian M. (Aumônerie Scolaire RDC)',
      bookPrice: '10 000',
      currency: 'FC',
      mobileMoneyProvider: 'M-Pesa & Airtel Money',
      mobileMoneyNumber: '+243 81 50 00 00',
      active: true,
    },
    {
      id: 'togo',
      country: 'Togo',
      flag: '🇹🇬',
      code: '+228',
      city: 'Lomé',
      address: 'Siège LLB Togo, Boulevard Circulaire, Tokoin',
      whatsapp: '+228 90 20 00 00',
      contactPerson: 'Pasteur Messan A. (Secrétaire Général Togo)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'T-Money & Moov Money',
      mobileMoneyNumber: '+228 90 20 00 00',
      active: true,
    },
    {
      id: 'senegal',
      country: 'Sénégal',
      flag: '🇸🇳',
      code: '+221',
      city: 'Dakar',
      address: 'Bureau LLB Sénégal, Point E / Fann',
      whatsapp: '+221 77 10 00 00',
      contactPerson: 'David S. (Ligue Étudiante Dakar)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'Wave & Orange Money',
      mobileMoneyNumber: '+221 77 10 00 00',
      active: true,
    },
    {
      id: 'burkina',
      country: 'Burkina Faso',
      flag: '🇧🇫',
      code: '+226',
      city: 'Ouagadougou',
      address: 'Librairie de la Ligue, Secteur 28, Dassasgho',
      whatsapp: '+226 70 30 00 00',
      contactPerson: 'Clarisse O. (Coordination Jeunesse Ouaga)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'Orange Money & Moov Money',
      mobileMoneyNumber: '+226 70 30 00 00',
      active: true,
    },
    {
      id: 'guinee',
      country: 'Guinée',
      flag: '🇬🇳',
      code: '+224',
      city: 'Conakry',
      address: 'Bureau LLB Guinée, Dixinn Gare',
      whatsapp: '+224 62 20 00 00',
      contactPerson: 'Pasteur Paul C. (Coordination Conakry)',
      bookPrice: '35 000',
      currency: 'GNF',
      mobileMoneyProvider: 'Orange Money Guinée',
      mobileMoneyNumber: '+224 62 20 00 00',
      active: true,
    },
    {
      id: 'gabon',
      country: 'Gabon',
      flag: '🇬🇦',
      code: '+241',
      city: 'Libreville',
      address: 'Ligue pour la Lecture de la Bible, Quartier Glass',
      whatsapp: '+241 77 40 00 00',
      contactPerson: 'Marc N. (Équipe Pastorale Libreville)',
      bookPrice: '3 000',
      currency: 'FCFA',
      mobileMoneyProvider: 'Airtel Money Gabon',
      mobileMoneyNumber: '+241 77 40 00 00',
      active: true,
    },
    {
      id: 'congo',
      country: 'Congo-Brazzaville',
      flag: '🇨🇬',
      code: '+242',
      city: 'Brazzaville',
      address: 'Siège LLB Congo, Bacongo / Centre-ville',
      whatsapp: '+242 06 60 00 00',
      contactPerson: 'Pasteur Rodrigue M. (Brazzaville)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'MTN MoMo & Airtel Money',
      mobileMoneyNumber: '+242 06 60 00 00',
      active: true,
    },
    {
      id: 'mali',
      country: 'Mali',
      flag: '🇲🇱',
      code: '+223',
      city: 'Bamako',
      address: 'Bureau LLB Mali, Badalabougou',
      whatsapp: '+223 76 50 00 00',
      contactPerson: 'Seydou K. (Liaison Jeunesse Bamako)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'Orange Money Mali',
      mobileMoneyNumber: '+223 76 50 00 00',
      active: true,
    },
    {
      id: 'tchad',
      country: 'Tchad',
      flag: '🇹🇩',
      code: '+235',
      city: 'N’Djamena',
      address: 'Siège LLB Tchad, Quartier Moursal',
      whatsapp: '+235 66 70 00 00',
      contactPerson: 'Djimet T. (Coordination Tchad)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'Airtel Money & Moov Tchad',
      mobileMoneyNumber: '+235 66 70 00 00',
      active: true,
    },
    {
      id: 'madagascar',
      country: 'Madagascar',
      flag: '🇲🇬',
      code: '+261',
      city: 'Antananarivo',
      address: 'Centre LLB Antananarivo, Analakely',
      whatsapp: '+261 34 00 00 00',
      contactPerson: 'Hery R. (Secrétaire LLB Madagascar)',
      bookPrice: '15 000',
      currency: 'Ariary',
      mobileMoneyProvider: 'MVola & Orange Money',
      mobileMoneyNumber: '+261 34 00 00 00',
      active: true,
    },
    {
      id: 'niger',
      country: 'Niger',
      flag: '🇳🇪',
      code: '+227',
      city: 'Niamey',
      address: 'Ligue pour la Lecture de la Bible, Quartier Plateau',
      whatsapp: '+227 96 90 00 00',
      contactPerson: 'Ibrahim M. (Coordination Niamey)',
      bookPrice: '2 500',
      currency: 'FCFA',
      mobileMoneyProvider: 'Airtel Money Niger',
      mobileMoneyNumber: '+227 96 90 00 00',
      active: true,
    },
  ])

  // Publication Settings State
  const [activeYear, setActiveYear] = useState('2026')
  const [publishHour, setPublishHour] = useState('04:00')
  const [defaultBibleVersion, setDefaultBibleVersion] = useState('S21')
  const [autoModerate, setAutoModerate] = useState(true)

  // Mobile App Settings State (Cleaned of legacy offline cache)
  const [dailyNotificationTime, setDailyNotificationTime] = useState('06:30')
  const [dailyNotificationText, setDailyNotificationText] = useState(
    'Ton rendez-vous du jour t\'attend 🌿 Prends un moment pour te poser avec la Parole.',
  )
  const [afternoonReminder, setAfternoonReminder] = useState(true)

  // Social & Global Integration State
  const [instagramAccount, setInstagramAccount] = useState('@rdv_theapp')
  const [websiteDomain, setWebsiteDomain] = useState('https://rdv-app.org')
  const [youtubeChannel, setYoutubeChannel] = useState('Ligue pour la Lecture de la Bible Afrique')

  // Team Members
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: 't1',
      name: 'Emmanuel J. KIKI',
      email: 'emmanuel.kiki@llb-benin.org',
      role: 'Administrateur',
      country: 'Bénin 🇧🇯',
      avatar: 'EK',
    },
    {
      id: 't2',
      name: 'Coordinateur Éditorial',
      email: 'redaction@llb-afrique.org',
      role: 'Rédacteur',
      country: 'Côte d’Ivoire 🇨🇮',
      avatar: 'CE',
    },
    {
      id: 't3',
      name: 'Relectrice Théologique',
      email: 'theologie@llb-rdc.org',
      role: 'Relecteur',
      country: 'RDC 🇨🇩',
      avatar: 'RT',
    },
    {
      id: 't4',
      name: 'Pasteur Référent Jeunesse',
      email: 'jeunesse@llb-togo.org',
      role: 'Relecteur',
      country: 'Togo 🇹🇬',
      avatar: 'PJ',
    },
  ])

  // Invite Modal
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteName, setInviteName] = useState('')
  const [inviteRole, setInviteRole] = useState<'Administrateur' | 'Rédacteur' | 'Relecteur'>(
    'Rédacteur',
  )
  const [inviteCountry, setInviteCountry] = useState('Bénin 🇧🇯')

  const currentSelectedOffice =
    offices.find((o) => o.id === selectedOfficeId) || offices[0]

  const filteredOffices = offices.filter(
    (o) =>
      o.country.toLowerCase().includes(officesSearch.toLowerCase()) ||
      o.city.toLowerCase().includes(officesSearch.toLowerCase()),
  )

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr))
    }, 3500)
  }

  function handleSaveAll() {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      showToast('✅ Tous les paramètres et coordonnées des 14 pays ont été enregistrés avec succès.')
    }, 600)
  }

  function handleUpdateCurrentOffice(field: keyof NationalOffice, value: any) {
    setOffices((prev) =>
      prev.map((o) => (o.id === selectedOfficeId ? { ...o, [field]: value } : o)),
    )
  }

  function handleInviteMember(e: React.FormEvent) {
    e.preventDefault()
    if (!inviteEmail.trim() || !inviteName.trim()) return

    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      country: inviteCountry,
      avatar: inviteName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    }

    setTeamMembers((prev) => [...prev, newMember])
    setShowInviteModal(false)
    setInviteName('')
    setInviteEmail('')
    showToast(`Invitation envoyée avec succès à ${inviteEmail} !`)
  }

  function handleDeleteMember(id: string, name: string) {
    if (teamMembers.length <= 1) {
      showToast('Impossible de supprimer le dernier administrateur.')
      return
    }
    setTeamMembers((prev) => prev.filter((m) => m.id !== id))
    showToast(`Membre « ${name} » retiré de l’équipe.`)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#ECF1FE] text-[#082253] lg:flex-row selection:bg-[#ECF1FE] selection:text-[#3C76F1]">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#CED3DD] bg-[#ECF1FE]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Title */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#082253]">
                  Paramètres &amp; Configuration Panafricaine
                </h1>
                <span className="rounded-full bg-[#ECF1FE] border border-[#10CFC9]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#3C76F1]">
                  14 Pays LLB
                </span>
              </div>
              <p className="text-xs text-[#6B7A98] font-medium mt-0.5">
                Centre de contrôle de la plateforme, gestion des 14 ligues nationales et synchronisation mobile
              </p>
            </div>

            {/* Right Action */}
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSaveAll}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#3C76F1] px-5 py-2.5 text-xs font-bold text-[#ECF1FE] shadow-xs transition-all hover:bg-[#082253] active:scale-[0.98] disabled:opacity-60"
            >
              <Save className="size-3.5" />
              <span>{isSaving ? 'Enregistrement…' : 'Enregistrer les modifications'}</span>
            </button>
          </div>
        </header>

        {/* MAIN BODY: Vertical Navigation / Tabs + Content */}
        <div className="flex-1 flex flex-col md:flex-row">
          {/* Secondary Settings Sidebar */}
          <aside className="w-full md:w-72 shrink-0 border-b md:border-b-0 md:border-r border-[#CED3DD] bg-white p-4">
            <p className="mb-3 text-[10.5px] font-black uppercase tracking-wider text-[#6B7A98] px-2">
              Sections de Réglages
            </p>

            <nav className="flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
              {[
                {
                  id: 'offices',
                  label: '14 Pays LLB & Guide Papier',
                  badge: 'Vitrine Mobile',
                  icon: MapPin,
                },
                { id: 'mobile', label: 'App Mobile & Rappels', icon: Bell },
                { id: 'general', label: 'Général & Profil', icon: User },
                { id: 'team', label: 'Équipe & Rôles Panafricains', icon: Users },
                { id: 'publication', label: 'Publication & Bibles', icon: BookOpen },
                { id: 'social', label: 'Portails & Réseaux Globaux', icon: Globe },
                { id: 'backup', label: 'Sauvegardes & Cloud', icon: Database },
              ].map((tab) => {
                const Icon = tab.icon
                const isSelected = activeTab === tab.id

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as SettingsTab)}
                    className={cn(
                      'flex shrink-0 items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-all text-left',
                      isSelected
                        ? 'bg-[#3C76F1] text-[#ECF1FE] shadow-xs'
                        : 'text-[#6B7A98] hover:bg-[#ECF1FE] hover:text-[#3C76F1]',
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="size-4 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </div>
                    {tab.badge && (
                      <span
                        className={cn(
                          'hidden sm:inline-block rounded-full px-1.5 py-0.5 text-[9px] font-extrabold uppercase',
                          isSelected
                            ? 'bg-[#10CFC9] text-[#082253]'
                            : 'bg-[#ECF1FE] text-[#3C76F1]',
                        )}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>

            {/* Support Box */}
            <div className="mt-8 hidden md:block rounded-3xl border border-[#CED3DD] bg-[#ECF1FE] p-4 text-xs text-[#6B7A98] space-y-2">
              <div className="flex items-center gap-2 font-black text-[#082253]">
                <HelpCircle className="size-4 text-[#3C76F1]" />
                <span>Assistance Panafricaine</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Les coordonnées des 14 pays sont diffusées en temps réel dans l&apos;application mobile des jeunes.
              </p>
              <div className="pt-1">
                <span className="text-[10px] font-bold text-[#3C76F1] bg-white px-2.5 py-1 rounded-xl border border-[#CED3DD]">
                  support@llb-afrique.org
                </span>
              </div>
            </div>
          </aside>

          {/* Settings Panels Area */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl">
            {/* ============================================================ */}
            {/* 1. NOUVEAU PILIER MAJEUR : 14 PAYS LLB & GUIDE PAPIER (LA CUISINE POUR L'APPLICATION) */}
            {/* ============================================================ */}
            {activeTab === 'offices' && (
              <div className="space-y-8 animate-in fade-in duration-200">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CED3DD] pb-4">
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-[#082253]">
                      Bureaux Nationaux des 14 Pays &amp; Vente du Guide Papier
                    </h2>
                    <p className="text-xs text-[#6B7A98] mt-0.5">
                      Ces informations alimentent directement l&apos;écran Profil de l&apos;application mobile (WhatsApp local, commande Mobile Money, pastorale).
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-2xl bg-white border border-[#CED3DD] px-3 py-1.5 text-xs font-bold text-[#3C76F1] shadow-2xs self-start sm:self-auto">
                    <Sparkles className="size-3.5 text-[#10CFC9]" />
                    <span>Synchronisé avec l&apos;App Mobile</span>
                  </div>
                </div>

                {/* SOUS-BLOC 1 : LE GUIDE PAPIER ANNUEL "RDV THE BOOK" */}
                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CED3DD] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1]">
                        <ShoppingBag className="size-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[#082253]">
                          Le Guide Papier Officiel « RDV The Book »
                        </h3>
                        <p className="text-xs text-[#6B7A98]">
                          Le livre physique annuel vendu par les librairies de la Ligue pour accompagner la jeunesse
                        </p>
                      </div>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer self-start sm:self-auto">
                      <span className="text-xs font-bold text-[#082253]">
                        {bookIsAvailable ? 'En vente active' : 'Indisponible'}
                      </span>
                      <input
                        type="checkbox"
                        checked={bookIsAvailable}
                        onChange={(e) => setBookIsAvailable(e.target.checked)}
                        className="size-5 rounded-lg text-[#3C76F1] accent-[#3C76F1] cursor-pointer"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Visual Mockup of the Book Cover */}
                    <div className="lg:col-span-4 flex flex-col items-center justify-center p-5 rounded-3xl bg-[#ECF1FE] border border-[#CED3DD] text-center">
                      <div className="relative w-44 aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 border-white group transition-transform hover:scale-[1.02]">
                        <Image
                          src={bookCoverImage}
                          alt="Couverture officielle RDV The Book"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-3 text-left">
                          <span className="inline-block rounded-md bg-[#10CFC9] px-1.5 py-0.5 text-[8px] font-black uppercase text-[#082253] self-start mb-1">
                            Édition {bookYear}
                          </span>
                          <p className="text-xs font-black text-white leading-tight">
                            {bookTitle}
                          </p>
                          <p className="text-[9px] text-white/80 mt-0.5">
                            Ligue pour la Lecture de la Bible
                          </p>
                        </div>
                      </div>
                      <p className="text-[11px] font-bold text-[#082253] mt-3">
                        Aperçu du livre dans l&apos;App mobile
                      </p>
                      <p className="text-[10px] text-[#6B7A98]">{bookPages} · Reliure soignée</p>
                    </div>

                    {/* Book Metadata Form */}
                    <div className="lg:col-span-8 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Titre officiel du guide papier
                          </label>
                          <input
                            type="text"
                            value={bookTitle}
                            onChange={(e) => setBookTitle(e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3.5 text-xs text-[#082253] font-bold outline-none focus:border-[#3C76F1] focus:bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Année de publication / Millésime
                          </label>
                          <input
                            type="text"
                            value={bookYear}
                            onChange={(e) => setBookYear(e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3.5 text-xs text-[#082253] font-bold outline-none focus:border-[#3C76F1] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#082253] mb-1.5">
                          Sous-titre / Promesse pédagogique
                        </label>
                        <input
                          type="text"
                          value={bookSubtitle}
                          onChange={(e) => setBookSubtitle(e.target.value)}
                          className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            URL / Chemin de l&apos;image de couverture
                          </label>
                          <input
                            type="text"
                            value={bookCoverImage}
                            onChange={(e) => setBookCoverImage(e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white font-mono text-[11px]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Pagination &amp; Caractéristiques
                          </label>
                          <input
                            type="text"
                            value={bookPages}
                            onChange={(e) => setBookPages(e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SOUS-BLOC 2 : RÉPERTOIRE DES 14 PAYS LLB & COORDINATION NATIONALE */}
                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CED3DD] pb-4">
                    <div>
                      <h3 className="text-base font-bold text-[#082253]">
                        Paramètres Locaux par Pays (14 Ligues Nationales)
                      </h3>
                      <p className="text-xs text-[#6B7A98]">
                        Sélectionnez un pays pour mettre à jour son WhatsApp officiel, le prix en monnaie locale et les paiements Mobile Money.
                      </p>
                    </div>

                    {/* Quick Search */}
                    <div className="relative w-full sm:w-60">
                      <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7A98]" />
                      <input
                        type="text"
                        placeholder="Filtrer un pays…"
                        value={officesSearch}
                        onChange={(e) => setOfficesSearch(e.target.value)}
                        className="h-9 w-full rounded-xl border border-[#CED3DD] bg-[#ECF1FE] pl-9 pr-3 text-xs outline-none focus:border-[#3C76F1] focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Flag Pills Carousel / Grid */}
                  <div className="flex flex-wrap gap-2 pb-2">
                    {filteredOffices.map((office) => {
                      const isSelected = office.id === selectedOfficeId
                      return (
                        <button
                          key={office.id}
                          type="button"
                          onClick={() => setSelectedOfficeId(office.id)}
                          className={cn(
                            'inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-bold transition-all border',
                            isSelected
                              ? 'bg-[#3C76F1] text-[#ECF1FE] border-[#3C76F1] shadow-xs scale-105'
                              : 'bg-[#ECF1FE] text-[#082253] border-[#CED3DD] hover:bg-white hover:border-[#3C76F1]',
                          )}
                        >
                          <span className="text-base">{office.flag}</span>
                          <span>{office.country}</span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Selected Country Edit Card */}
                  <div className="rounded-3xl border border-[#CED3DD] bg-[#ECF1FE]/50 p-6 sm:p-7 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CED3DD] pb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{currentSelectedOffice.flag}</span>
                        <div>
                          <h4 className="text-base font-black text-[#082253]">
                            Ligue pour la Lecture de la Bible — {currentSelectedOffice.country}
                          </h4>
                          <p className="text-xs text-[#6B7A98]">
                            Indicatif national : <span className="font-bold text-[#3C76F1]">{currentSelectedOffice.code}</span> · Siège : {currentSelectedOffice.city}
                          </p>
                        </div>
                      </div>

                      <a
                        href={`https://wa.me/${currentSelectedOffice.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#CED3DD] px-3 py-1.5 text-xs font-bold text-[#3C76F1] hover:bg-[#ECF1FE] transition-colors shadow-2xs"
                      >
                        <Phone className="size-3.5 text-[#3C76F1]" />
                        <span>Tester WhatsApp : {currentSelectedOffice.whatsapp}</span>
                      </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Left: Contact & Pastoral */}
                      <div className="space-y-4">
                        <p className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                          1. Contacts &amp; Ligne Pastorale
                        </p>

                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Numéro WhatsApp Officiel (Secrétariat &amp; Prière)
                          </label>
                          <input
                            type="text"
                            value={currentSelectedOffice.whatsapp}
                            onChange={(e) => handleUpdateCurrentOffice('whatsapp', e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-white px-3.5 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Référent Jeunesse / Contact Pastoral
                          </label>
                          <input
                            type="text"
                            value={currentSelectedOffice.contactPerson}
                            onChange={(e) => handleUpdateCurrentOffice('contactPerson', e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-white px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Adresse de la Librairie / Siège National
                          </label>
                          <input
                            type="text"
                            value={currentSelectedOffice.address}
                            onChange={(e) => handleUpdateCurrentOffice('address', e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-white px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1]"
                          />
                        </div>
                      </div>

                      {/* Right: Book Pricing & Mobile Money */}
                      <div className="space-y-4">
                        <p className="text-xs font-black uppercase tracking-wider text-[#3C76F1]">
                          2. Vente du Livre &amp; Mobile Money
                        </p>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-[#082253] mb-1.5">
                              Prix en monnaie locale
                            </label>
                            <input
                              type="text"
                              value={currentSelectedOffice.bookPrice}
                              onChange={(e) => handleUpdateCurrentOffice('bookPrice', e.target.value)}
                              className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-white px-3.5 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#082253] mb-1.5">
                              Devise
                            </label>
                            <input
                              type="text"
                              value={currentSelectedOffice.currency}
                              onChange={(e) => handleUpdateCurrentOffice('currency', e.target.value)}
                              className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-white px-3.5 text-xs font-bold text-[#3C76F1] outline-none focus:border-[#3C76F1]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Opérateur(s) Mobile Money acceptés
                          </label>
                          <input
                            type="text"
                            value={currentSelectedOffice.mobileMoneyProvider}
                            onChange={(e) => handleUpdateCurrentOffice('mobileMoneyProvider', e.target.value)}
                            placeholder="Ex: MTN MoMo, Wave, Orange Money"
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-white px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#082253] mb-1.5">
                            Numéro marchand pour les paiements
                          </label>
                          <input
                            type="text"
                            value={currentSelectedOffice.mobileMoneyNumber}
                            onChange={(e) => handleUpdateCurrentOffice('mobileMoneyNumber', e.target.value)}
                            className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-white px-3.5 text-xs font-mono font-bold text-[#082253] outline-none focus:border-[#3C76F1]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 2. SECTION: APP MOBILE & RAPPELS (NETTOYÉE ET MODERNE) */}
            {/* ============================================================ */}
            {activeTab === 'mobile' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#082253]">
                    Application Mobile &amp; Notifications Quotidiennes
                  </h2>
                  <p className="text-xs text-[#6B7A98]">
                    Configurez les rappels matinaux et après-midi pour encourager la régularité des jeunes.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Heure par défaut du rappel matinal
                    </label>
                    <input
                      type="time"
                      value={dailyNotificationTime}
                      onChange={(e) => setDailyNotificationTime(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Texte du rappel matinal bienveillant
                    </label>
                    <textarea
                      rows={2}
                      value={dailyNotificationText}
                      onChange={(e) => setDailyNotificationText(e.target.value)}
                      className="w-full resize-none rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] p-4 text-xs font-medium text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                    />
                  </div>

                  <div className="pt-3 border-t border-[#CED3DD]">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-[#082253]">
                          Rappel d&apos;après-midi pour le défi pratique « Vis-le »
                        </p>
                        <p className="text-[11px] text-[#6B7A98]">
                          Notification amicale à 14h30 : « As-tu pu relever ton défi concret aujourd&apos;hui ? »
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={afternoonReminder}
                        onChange={(e) => setAfternoonReminder(e.target.checked)}
                        className="size-5 rounded-lg text-[#3C76F1] accent-[#3C76F1] cursor-pointer"
                      />
                    </label>
                  </div>

                  <div className="pt-4 border-t border-[#CED3DD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-[#082253]">Simulateur de Notifications &amp; Diffusion</p>
                      <p className="text-[11px] text-[#6B7A98]">
                        Prévisualisez en direct le rendu sur écran de verrouillage et canal WhatsApp (06h, 14h, 20h30)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPushModal(true)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#3C76F1] px-4 py-2.5 text-xs font-bold text-[#ECF1FE] hover:bg-[#082253] transition-colors shadow-xs active:scale-95 shrink-0"
                    >
                      <Bell className="size-3.5 text-[#ECF1FE]" />
                      <span>Ouvrir le simulateur</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 3. SECTION: GÉNÉRAL & PROFIL */}
            {/* ============================================================ */}
            {activeTab === 'general' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#082253]">
                    Profil de l&apos;Administrateur Éditorial
                  </h2>
                  <p className="text-xs text-[#6B7A98]">
                    Vos coordonnées de contact et informations d&apos;organisation pour la plateforme.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Nom complet de l&apos;éditeur
                    </label>
                    <input
                      type="text"
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Adresse e-mail professionnelle
                    </label>
                    <input
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Organisation &amp; Territoire
                    </label>
                    <input
                      type="text"
                      value={adminOrganization}
                      onChange={(e) => setAdminOrganization(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 4. SECTION: ÉQUIPE & RÔLES */}
            {/* ============================================================ */}
            {activeTab === 'team' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-[#082253]">
                      Équipe Éditoriale Panafricaine
                    </h2>
                    <p className="text-xs text-[#6B7A98]">
                      Gérez les accès des rédacteurs et relecteurs théologiques des différents pays.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowInviteModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#3C76F1] px-4 py-2 text-xs font-bold text-[#ECF1FE] shadow-xs hover:bg-[#082253] transition-colors self-start sm:self-auto"
                  >
                    <Plus className="size-3.5" />
                    <span>Inviter un collaborateur</span>
                  </button>
                </div>

                <div className="rounded-3xl border border-[#CED3DD] bg-white shadow-2xs overflow-hidden">
                  <div className="divide-y divide-[#CED3DD]">
                    {teamMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 gap-3 hover:bg-[#ECF1FE]/40 transition-colors"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="grid size-10 place-items-center rounded-2xl bg-[#ECF1FE] text-xs font-black text-[#3C76F1] border border-[#CED3DD]">
                            {member.avatar}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-xs font-bold text-[#082253]">{member.name}</p>
                              <span className="rounded-full bg-[#ECF1FE] px-2 py-0.5 text-[10px] font-extrabold text-[#3C76F1]">
                                {member.country}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#6B7A98]">{member.email}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-auto">
                          <span
                            className={cn(
                              'rounded-xl px-2.5 py-1 text-[10.5px] font-bold',
                              member.role === 'Administrateur' && 'bg-[#3C76F1] text-[#ECF1FE]',
                              member.role === 'Rédacteur' && 'bg-[#ECF1FE] text-[#3C76F1]',
                              member.role === 'Relecteur' && 'bg-[#E5FFF9] text-[#213864]',
                            )}
                          >
                            {member.role}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteMember(member.id, member.name)}
                            className="grid size-8 place-items-center rounded-xl text-[#6B7A98] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            title="Retirer le membre"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 5. SECTION: PUBLICATION & BIBLES */}
            {/* ============================================================ */}
            {activeTab === 'publication' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#082253]">
                    Règles de Publication &amp; Bibles
                  </h2>
                  <p className="text-xs text-[#6B7A98]">
                    Contrôlez les heures de diffusion et les versions bibliques de référence.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#082253] mb-2">
                        Année éditoriale active
                      </label>
                      <input
                        type="text"
                        value={activeYear}
                        onChange={(e) => setActiveYear(e.target.value)}
                        className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#082253] mb-2">
                        Heure de bascule du jour (GMT)
                      </label>
                      <input
                        type="time"
                        value={publishHour}
                        onChange={(e) => setPublishHour(e.target.value)}
                        className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Version biblique par défaut pour la jeunesse
                    </label>
                    <select
                      value={defaultBibleVersion}
                      onChange={(e) => setDefaultBibleVersion(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                    >
                      <option value="S21">Segond 21 (Recommandée jeunesse contemporaine)</option>
                      <option value="BDS">La Bible du Semeur (BDS)</option>
                      <option value="NFC">Nouvelle Français Courant (NFC)</option>
                      <option value="PDV">Parole de Vie (PDV - Facile à lire)</option>
                    </select>
                  </div>

                  <div className="pt-3 border-t border-[#CED3DD]">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-[#082253]">Sas de modération obligatoire</p>
                        <p className="text-[11px] text-[#6B7A98]">
                          Exiger une validation pastorale avant que les partages des jeunes soient visibles sur le mur communautaire.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoModerate}
                        onChange={(e) => setAutoModerate(e.target.checked)}
                        className="size-5 rounded-lg text-[#3C76F1] accent-[#3C76F1] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 6. SECTION: PORTAILS & RÉSEAUX GLOBAUX */}
            {/* ============================================================ */}
            {activeTab === 'social' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#082253]">
                    Présence Digitale Globale de la Ligue
                  </h2>
                  <p className="text-xs text-[#6B7A98]">
                    Les lignes WhatsApp nationales sont gérées pays par pays dans l&apos;onglet « 14 Pays LLB ». Ici sont configurés les canaux institutionnels transversaux.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Compte Instagram officiel (@)
                    </label>
                    <input
                      type="text"
                      value={instagramAccount}
                      onChange={(e) => setInstagramAccount(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Site web / Portail officiel LLB Afrique
                    </label>
                    <input
                      type="url"
                      value={websiteDomain}
                      onChange={(e) => setWebsiteDomain(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#082253] mb-2">
                      Chaîne YouTube / Médias Jeunesse
                    </label>
                    <input
                      type="text"
                      value={youtubeChannel}
                      onChange={(e) => setYoutubeChannel(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* 7. SECTION: SAUVEGARDES & CLOUD */}
            {/* ============================================================ */}
            {activeTab === 'backup' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#082253]">
                    Infrastructure Cloud &amp; Sauvegardes
                  </h2>
                  <p className="text-xs text-[#6B7A98]">
                    Surveillance de la base de données et exportations des 365 méditations.
                  </p>
                </div>

                {/* Cloud Status */}
                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#CED3DD] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-9 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1]">
                        <Database className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#082253]">Base de Données Cloud Panafricaine</p>
                        <p className="text-[11px] text-[#6B7A98]">Serveurs hébergés avec réplication multi-régions</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF1FE] border border-[#10CFC9]/40 px-3 py-1 text-[11px] font-bold text-[#3C76F1]">
                      <span className="size-1.5 rounded-full bg-[#10CFC9] animate-pulse" />
                      Opérationnel (99.99%)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-2xl bg-[#ECF1FE] border border-[#CED3DD] p-3.5">
                      <p className="text-[10.5px] text-[#6B7A98]">Méditations en ligne</p>
                      <p className="text-sm font-black text-[#082253] mt-0.5">365 jours complets</p>
                    </div>
                    <div className="rounded-2xl bg-[#ECF1FE] border border-[#CED3DD] p-3.5">
                      <p className="text-[10.5px] text-[#6B7A98]">Dernier backup auto</p>
                      <p className="text-sm font-black text-[#3C76F1] mt-0.5">Aujourd&apos;hui 04:00 GMT</p>
                    </div>
                    <div className="rounded-2xl bg-[#ECF1FE] border border-[#CED3DD] p-3.5 col-span-2 sm:col-span-1">
                      <p className="text-[10.5px] text-[#6B7A98]">Volume de données</p>
                      <p className="text-sm font-black text-[#082253] mt-0.5">1.2 Go / 10 Go</p>
                    </div>
                  </div>
                </div>

                {/* Export Data */}
                <div className="rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#082253] mb-1">
                      Exportation &amp; Souveraineté des Données de la Ligue
                    </h3>
                    <p className="text-xs text-[#6B7A98] leading-relaxed">
                      La Ligue pour la Lecture de la Bible reste propriétaire exclusive de tous ses textes. Vous pouvez exporter l&apos;intégralité des méditations à tout moment.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => showToast('Export JSON des 365 méditations généré.')}
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#3C76F1] px-4 py-2.5 text-xs font-bold text-[#ECF1FE] shadow-xs hover:bg-[#082253] transition-colors"
                    >
                      <Download className="size-3.5" />
                      <span>Exporter les méditations (JSON)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => showToast('Export Excel / CSV des statistiques généré.')}
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-4 py-2.5 text-xs font-bold text-[#082253] hover:bg-[#ECF1FE] hover:text-[#3C76F1] transition-colors"
                    >
                      <Download className="size-3.5 text-[#3C76F1]" />
                      <span>Exporter les données (CSV / Excel)</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#10CFC9]/40 bg-white px-5 py-3.5 text-xs font-bold text-[#082253] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#3C76F1]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL: INVITER UN MEMBRE */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#CED3DD] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#CED3DD] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-2xl bg-[#ECF1FE] text-[#3C76F1]">
                  <Users className="size-4.5" />
                </span>
                <h3 className="text-base font-bold text-[#082253]">Inviter un collaborateur</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#6B7A98] hover:bg-[#ECF1FE]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleInviteMember} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#082253] mb-1.5">
                  Nom et prénom
                </label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Ex : Samuel Agossou"
                  className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#082253] mb-1.5">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="nom@llb-afrique.org"
                  className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3.5 text-xs text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#082253] mb-1.5">
                    Rôle
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as any)}
                    className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                  >
                    <option value="Rédacteur">Rédacteur</option>
                    <option value="Relecteur">Relecteur</option>
                    <option value="Administrateur">Administrateur</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#082253] mb-1.5">
                    Pays / Territoire
                  </label>
                  <select
                    value={inviteCountry}
                    onChange={(e) => setInviteCountry(e.target.value)}
                    className="h-10.5 w-full rounded-2xl border border-[#CED3DD] bg-[#ECF1FE] px-3 text-xs font-bold text-[#082253] outline-none focus:border-[#3C76F1] focus:bg-white"
                  >
                    <option value="Bénin 🇧🇯">Bénin 🇧🇯</option>
                    <option value="Togo 🇹🇬">Togo 🇹🇬</option>
                    <option value="Côte d’Ivoire 🇨🇮">Côte d’Ivoire 🇨🇮</option>
                    <option value="RDC 🇨🇩">RDC 🇨🇩</option>
                    <option value="Cameroun 🇨🇲">Cameroun 🇨🇲</option>
                    <option value="Burkina Faso 🇧🇫">Burkina Faso 🇧🇫</option>
                    <option value="Sénégal 🇸🇳">Sénégal 🇸🇳</option>
                    <option value="Gabon 🇬🇦">Gabon 🇬🇦</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="rounded-2xl border border-[#CED3DD] px-4 py-2 text-xs font-bold text-[#6B7A98] hover:bg-[#ECF1FE]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#3C76F1] px-5 py-2 text-xs font-bold text-[#ECF1FE] shadow-xs hover:bg-[#082253]"
                >
                  Envoyer l&apos;invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Push Notification Scheduler Modal */}
      <PushNotificationModal
        isOpen={showPushModal}
        onClose={() => setShowPushModal(false)}
        meditationTitle="Choix radical"
        verseReference="Jean 15:5"
        publishDate="31 août 2026"
        onToast={showToast}
      />
    </div>
  )
}
