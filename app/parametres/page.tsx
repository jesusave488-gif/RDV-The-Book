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
  Moon,
  Sun,
  Sparkles,
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { useTheme } from '@/components/theme-provider'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { cn } from '@/lib/utils'

type SettingsTab =
  | 'general'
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

export default function ParametresPage() {
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = useState<SettingsTab>('general')
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  // General Settings State
  const [adminName, setAdminName] = useState('Emmanuel J. KIKI')
  const [adminEmail, setAdminEmail] = useState('emmanuel.kiki@llb-benin.org')
  const [adminOrganization, setAdminOrganization] = useState(
    'Ligue pour la Lecture de la Bible — Bénin & Afrique francophone',
  )

  // Publication Settings State
  const [activeYear, setActiveYear] = useState('2026')
  const [publishHour, setPublishHour] = useState('04:00')
  const [defaultBibleVersion, setDefaultBibleVersion] = useState('S21')
  const [autoModerate, setAutoModerate] = useState(true)

  // Mobile App Settings State
  const [dailyNotificationTime, setDailyNotificationTime] = useState('06:30')
  const [dailyNotificationText, setDailyNotificationText] = useState(
    'Ton rendez-vous du jour t\'attend 🌿 Prends un moment pour te poser avec la Parole.',
  )
  const [afternoonReminder, setAfternoonReminder] = useState(true)
  const [offlineDaysCache, setOfflineDaysCache] = useState('7')

  // Social & Integration State
  const [whatsappContact, setWhatsappContact] = useState('+229 97 00 00 00')
  const [instagramAccount, setInstagramAccount] = useState('@rdv_theapp')
  const [websiteDomain, setWebsiteDomain] = useState('https://rdv-app.org')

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
      showToast('✅ Tous les paramètres ont été enregistrés avec succès.')
    }, 600)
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
    <div className="flex min-h-dvh flex-col bg-[#F4FAF6] text-[#183132] lg:flex-row selection:bg-[#D0FF71] selection:text-[#004D43]">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#d2ebe0] bg-[#F4FAF6]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Title */}
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#183132]">
                  Paramètres &amp; Configuration
                </h1>
                <span className="rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#004D43]">
                  Édition 2026
                </span>
              </div>
              <p className="text-xs text-[#4e6b66] font-medium mt-0.5">
                Configuration de la plateforme, gestion de l&apos;équipe des 14 pays et réglages mobiles
              </p>
            </div>

            {/* Right Action: Theme Switcher + Save */}
            <div className="flex items-center gap-2.5">
              <ThemeToggle />
              <button
                type="button"
                disabled={isSaving}
                onClick={handleSaveAll}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-5 py-2.5 text-xs font-bold text-[#D0FF71] shadow-xs transition-all hover:bg-[#183132] active:scale-[0.98] disabled:opacity-60"
              >
                <Save className="size-3.5" />
                <span>{isSaving ? 'Enregistrement…' : 'Enregistrer les modifications'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* MAIN BODY: Vertical Navigation / Tabs + Content */}
        <div className="flex-1 flex flex-col md:flex-row">
          {/* Secondary Settings Sidebar */}
          <aside className="w-full md:w-68 shrink-0 border-b md:border-b-0 md:border-r border-[#d2ebe0] bg-white p-4">
            <p className="mb-3 text-[10.5px] font-black uppercase tracking-wider text-[#4e6b66] px-2">
              Sections de Réglages
            </p>

            <nav className="flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
              {[
                { id: 'general', label: 'Général & Profil', icon: User },
                { id: 'team', label: 'Équipe & Rôles (14 pays)', icon: Users },
                { id: 'publication', label: 'Publication & Bibles', icon: BookOpen },
                { id: 'mobile', label: 'App Mobile & Rappels', icon: Bell },
                { id: 'social', label: 'WhatsApp & Réseaux', icon: Globe },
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
                      'flex shrink-0 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-all text-left',
                      isSelected
                        ? 'bg-[#004D43] text-[#D0FF71] shadow-xs'
                        : 'text-[#4e6b66] hover:bg-[#EBFFF5] hover:text-[#004D43]',
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>

            {/* Support Box */}
            <div className="mt-8 hidden md:block rounded-3xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 text-xs text-[#4e6b66] space-y-2">
              <div className="flex items-center gap-2 font-black text-[#183132]">
                <HelpCircle className="size-4 text-[#004D43]" />
                <span>Assistance &amp; Ligue</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Besoin d&apos;aide pour la configuration ? Contactez le support technique panafricain de la Ligue pour la Lecture de la Bible.
              </p>
              <div className="pt-1">
                <span className="text-[10px] font-bold text-[#004D43] bg-[#EBFFF5] px-2.5 py-1 rounded-xl border border-[#27EAA6]/40">
                  support@llb-afrique.org
                </span>
              </div>
            </div>
          </aside>

          {/* Settings Panels Area */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl">
            {/* 1. SECTION: GÉNÉRAL & PROFIL */}
            {activeTab === 'general' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Profil de l&apos;Administrateur Éditorial
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Vos coordonnées de contact et informations d&apos;organisation pour la plateforme.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Nom complet de l&apos;éditeur
                    </label>
                    <input
                      type="text"
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Adresse e-mail professionnelle
                    </label>
                    <input
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Organisation &amp; Territoire
                    </label>
                    <input
                      type="text"
                      value={adminOrganization}
                      onChange={(e) => setAdminOrganization(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Apparence & Thème de la plateforme */}
                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4 text-[#004D43]" />
                    <h3 className="text-sm font-bold text-[#183132]">
                      Thème Visuel &amp; Apparence
                    </h3>
                  </div>
                  <p className="text-xs text-[#4e6b66] leading-relaxed">
                    Personnalisez le style d&apos;affichage de l&apos;ensemble de la plateforme d&apos;administration RDV The App (Tableau de bord, Éditeur, Bibles, Statistiques).
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {/* Option Mode Clair */}
                    <button
                      type="button"
                      onClick={() => {
                        setTheme('light')
                        showToast('☀️ Mode Clair activé sur toute la plateforme.')
                      }}
                      className={cn(
                        'flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all',
                        theme === 'light'
                          ? 'border-[#004D43] bg-[#EBFFF5] ring-2 ring-[#004D43]/20 shadow-xs'
                          : 'border-[#d2ebe0] bg-[#F4FAF6] hover:bg-white',
                      )}
                    >
                      <div className="grid size-10 place-items-center rounded-xl bg-white border border-[#d2ebe0] text-[#004D43] shadow-2xs">
                        <Sun className="size-5 text-amber-500" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-[#183132]">Mode Clair</p>
                          {theme === 'light' && (
                            <CheckCircle2 className="size-4 text-[#004D43]" />
                          )}
                        </div>
                        <p className="text-[10.5px] text-[#4e6b66]">
                          Palette menthe et pin lumineuse pour travail en journée
                        </p>
                      </div>
                    </button>

                    {/* Option Mode Sombre */}
                    <button
                      type="button"
                      onClick={() => {
                        setTheme('dark')
                        showToast('🌙 Mode Sombre activé sur toute la plateforme.')
                      }}
                      className={cn(
                        'flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all',
                        theme === 'dark'
                          ? 'border-[#27EAA6] bg-[#182C2D] ring-2 ring-[#27EAA6]/30 shadow-xs'
                          : 'border-[#d2ebe0] bg-[#F4FAF6] hover:bg-white',
                      )}
                    >
                      <div className="grid size-10 place-items-center rounded-xl bg-[#0D1617] border border-[#1E3739] text-[#27EAA6] shadow-2xs">
                        <Moon className="size-5 text-[#27EAA6]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className={cn('text-xs font-bold', theme === 'dark' ? 'text-white' : 'text-[#183132]')}>
                            Mode Sombre
                          </p>
                          {theme === 'dark' && (
                            <CheckCircle2 className="size-4 text-[#27EAA6]" />
                          )}
                        </div>
                        <p className={cn('text-[10.5px]', theme === 'dark' ? 'text-[#8FAEA7]' : 'text-[#4e6b66]')}>
                          Écran doux et contrasté pour reposer les yeux la nuit
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2">
                    <Shield className="size-4 text-[#004D43]" />
                    <h3 className="text-sm font-bold text-[#183132]">
                      Sécurité &amp; Accès
                    </h3>
                  </div>
                  <p className="text-xs text-[#4e6b66] leading-relaxed">
                    Votre mot de passe est chiffré et sécurisé. Vous pouvez envoyer un lien de réinitialisation sécurisé à votre adresse e-mail.
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => showToast('Lien de réinitialisation envoyé à votre adresse e-mail.')}
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 py-2 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43] transition-colors"
                    >
                      <Lock className="size-3.5 text-[#004D43]" />
                      <span>Modifier mon mot de passe</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. SECTION: ÉQUIPE & RÔLES */}
            {activeTab === 'team' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-[#183132]">
                      Membres de l&apos;Équipe Éditoriale Panafricaine
                    </h2>
                    <p className="text-xs text-[#4e6b66]">
                      Gestion des accès pour les auteurs, relecteurs et pasteurs référents des 14 pays.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowInviteModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-[#004D43] px-4 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132] transition-colors"
                  >
                    <Plus className="size-3.5" />
                    <span>Inviter un collaborateur</span>
                  </button>
                </div>

                <div className="rounded-3xl border border-[#d2ebe0] bg-white shadow-2xs overflow-hidden">
                  <div className="divide-y divide-[#d2ebe0]/70">
                    {teamMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-4 sm:p-5 hover:bg-[#EBFFF5]/30 transition-colors"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="grid size-10 place-items-center rounded-2xl bg-[#EBFFF5] text-xs font-black text-[#004D43] shadow-2xs">
                            {member.avatar}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-xs sm:text-sm font-black text-[#183132]">{member.name}</p>
                              <span className="text-[11px] text-[#4e6b66]">({member.country})</span>
                            </div>
                            <p className="text-[11px] text-[#4e6b66] mt-0.5">{member.email}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'rounded-full px-3 py-1 text-[11px] font-bold border',
                              member.role === 'Administrateur'
                                ? 'bg-[#004D43] text-[#D0FF71] border-transparent'
                                : member.role === 'Rédacteur'
                                ? 'bg-[#EBFFF5] text-[#004D43] border-[#27EAA6]/40'
                                : 'bg-[#F4FAF6] text-[#183132] border-[#d2ebe0]',
                            )}
                          >
                            {member.role}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleDeleteMember(member.id, member.name)}
                            className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            title="Retirer le collaborateur"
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

            {/* 3. SECTION: PUBLICATION & BIBLES */}
            {activeTab === 'publication' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Règles de Publication &amp; Bibles
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Paramétrage des cycles de diffusion annuelle et choix des textes bibliques par défaut.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Année active du guide (RDV The Book)
                    </label>
                    <select
                      value={activeYear}
                      onChange={(e) => setActiveYear(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    >
                      <option value="2026">2026 (En cours de diffusion panafricaine)</option>
                      <option value="2027">2027 (Préparation du nouveau cycle éditorial)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Heure de mise en ligne quotidienne (GMT)
                    </label>
                    <input
                      type="time"
                      value={publishHour}
                      onChange={(e) => setPublishHour(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    />
                    <p className="mt-1.5 text-[11px] text-[#4e6b66]">
                      Recommandé : 04:00 GMT pour que la méditation soit prête dès l&apos;aube dans les 14 pays (du Sénégal au Tchad).
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Traduction biblique par défaut pour les jeunes lecteurs
                    </label>
                    <select
                      value={defaultBibleVersion}
                      onChange={(e) => setDefaultBibleVersion(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    >
                      <option value="S21">Segond 21 / S21 (Moderne, fidèle, vocabulaire accessible)</option>
                      <option value="BFC">Français Courant / BFC (Langage fluide pour ados &amp; nouveaux lecteurs)</option>
                      <option value="BDS">Bible du Semeur / BDS (Style littéraire contemporain)</option>
                      <option value="LSG">Louis Segond 1910 / LSG (Traditionnelle)</option>
                    </select>
                  </div>

                  <div className="pt-3 border-t border-[#d2ebe0]">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-[#183132]">Sas de modération obligatoire</p>
                        <p className="text-[11px] text-[#4e6b66]">
                          Exiger une validation pastorale avant que les partages des jeunes soient visibles sur le mur communautaire.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoModerate}
                        onChange={(e) => setAutoModerate(e.target.checked)}
                        className="size-5 rounded-lg text-[#004D43] accent-[#004D43] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 4. SECTION: APP MOBILE & NOTIFICATIONS */}
            {activeTab === 'mobile' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Application Mobile &amp; Notifications Push
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Réglages par défaut de l&apos;application installée sur les téléphones des jeunes.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Heure du rappel matinal par défaut
                    </label>
                    <input
                      type="time"
                      value={dailyNotificationTime}
                      onChange={(e) => setDailyNotificationTime(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Texte de la notification douce du matin
                    </label>
                    <textarea
                      rows={2}
                      value={dailyNotificationText}
                      onChange={(e) => setDailyNotificationText(e.target.value)}
                      className="w-full resize-none rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 text-xs font-medium text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Méditations pré-enregistrées en cache hors-ligne
                    </label>
                    <select
                      value={offlineDaysCache}
                      onChange={(e) => setOfflineDaysCache(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    >
                      <option value="3">3 jours (Ultra-léger ~5 Mo, idéal téléphones d&apos;entrée de gamme)</option>
                      <option value="7">7 jours (Recommandé ~12 Mo, synchronisation hebdomadaire au culte)</option>
                      <option value="14">14 jours (Confort ~25 Mo)</option>
                    </select>
                  </div>

                  <div className="pt-3 border-t border-[#d2ebe0]">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-[#183132]">Rappel d&apos;après-midi pour le défi pratique « Vis-le »</p>
                        <p className="text-[11px] text-[#4e6b66]">
                          Notification amicale à 14h30 : « As-tu pu relever ton défi concret aujourd&apos;hui ? »
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={afternoonReminder}
                        onChange={(e) => setAfternoonReminder(e.target.checked)}
                        className="size-5 rounded-lg text-[#004D43] accent-[#004D43] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 5. SECTION: WHATSAPP & RÉSEAUX */}
            {activeTab === 'social' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Canaux WhatsApp &amp; Présence Réseaux
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Coordination des lignes d&apos;écoute, contact pastoral et portails officiels.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Numéro WhatsApp officiel (Ligne d&apos;écoute &amp; Pastorale)
                    </label>
                    <input
                      type="text"
                      value={whatsappContact}
                      onChange={(e) => setWhatsappContact(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Compte Instagram officiel (Vitrine Jeunesse)
                    </label>
                    <input
                      type="text"
                      value={instagramAccount}
                      onChange={(e) => setInstagramAccount(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#183132] mb-2">
                      Site web / Portail officiel LLB
                    </label>
                    <input
                      type="url"
                      value={websiteDomain}
                      onChange={(e) => setWebsiteDomain(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 6. SECTION: SAUVEGARDES & CLOUD */}
            {activeTab === 'backup' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#183132]">
                    Infrastructure Cloud &amp; Sauvegardes
                  </h2>
                  <p className="text-xs text-[#4e6b66]">
                    Surveillance de la base de données et exportations des 365 méditations.
                  </p>
                </div>

                {/* Cloud Status */}
                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#d2ebe0] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-9 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43]">
                        <Database className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#183132]">Base de Données Cloud Panafricaine</p>
                        <p className="text-[11px] text-[#4e6b66]">Serveurs hébergés avec réplication multi-régions</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBFFF5] border border-[#27EAA6]/40 px-3 py-1 text-[11px] font-bold text-[#004D43]">
                      <span className="size-1.5 rounded-full bg-[#27EAA6] animate-pulse" />
                      Opérationnel (99.99%)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] p-3.5">
                      <p className="text-[10.5px] text-[#4e6b66]">Méditations en ligne</p>
                      <p className="text-sm font-black text-[#183132] mt-0.5">365 jours complets</p>
                    </div>
                    <div className="rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] p-3.5">
                      <p className="text-[10.5px] text-[#4e6b66]">Dernier backup auto</p>
                      <p className="text-sm font-black text-[#004D43] mt-0.5">Aujourd&apos;hui 04:00 GMT</p>
                    </div>
                    <div className="rounded-2xl bg-[#F4FAF6] border border-[#d2ebe0] p-3.5 col-span-2 sm:col-span-1">
                      <p className="text-[10.5px] text-[#4e6b66]">Volume de données</p>
                      <p className="text-sm font-black text-[#183132] mt-0.5">1.2 Go / 10 Go</p>
                    </div>
                  </div>
                </div>

                {/* Export Data */}
                <div className="rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xs space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#183132] mb-1">
                      Exportation &amp; Souveraineté des Données de la Ligue
                    </h3>
                    <p className="text-xs text-[#4e6b66] leading-relaxed">
                      La Ligue pour la Lecture de la Bible reste propriétaire exclusive de tous ses textes. Vous pouvez exporter l&apos;intégralité des méditations à tout moment.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => showToast('Export JSON des 365 méditations généré.')}
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#004D43] px-4 py-2.5 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132] transition-colors"
                    >
                      <Download className="size-3.5" />
                      <span>Exporter les méditations (JSON)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => showToast('Export Excel / CSV des statistiques généré.')}
                      className="inline-flex items-center gap-2 rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-4 py-2.5 text-xs font-bold text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43] transition-colors"
                    >
                      <Download className="size-3.5 text-[#004D43]" />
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
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#27EAA6]/40 bg-white px-5 py-3.5 text-xs font-bold text-[#183132] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-[#004D43]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL: INVITER UN MEMBRE */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-[#d2ebe0] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43]">
                  <Users className="size-4.5" />
                </span>
                <h3 className="text-base font-bold text-[#183132]">Inviter un collaborateur</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleInviteMember} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#183132] mb-1.5">
                  Nom et prénom
                </label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Ex : Samuel Agossou"
                  className="h-10.5 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3.5 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#183132] mb-1.5">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="nom@llb-afrique.org"
                  className="h-10.5 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3.5 text-xs text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#183132] mb-1.5">
                    Rôle
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as any)}
                    className="h-10.5 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
                  >
                    <option value="Rédacteur">Rédacteur</option>
                    <option value="Relecteur">Relecteur</option>
                    <option value="Administrateur">Administrateur</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#183132] mb-1.5">
                    Pays / Territoire
                  </label>
                  <select
                    value={inviteCountry}
                    onChange={(e) => setInviteCountry(e.target.value)}
                    className="h-10.5 w-full rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] px-3 text-xs font-bold text-[#183132] outline-none focus:border-[#004D43] focus:bg-white"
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
                  className="rounded-2xl border border-[#d2ebe0] px-4 py-2 text-xs font-bold text-[#4e6b66] hover:bg-[#F4FAF6]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#004D43] px-5 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
                >
                  Envoyer l&apos;invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
