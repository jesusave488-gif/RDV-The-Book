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
} from 'lucide-react'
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
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row text-foreground">
      {/* Sidebar with Paramètres highlighted */}
      <DashboardSidebar />

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left Title */}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  Paramètres
                </h1>
                <span className="rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10px] font-bold text-rdv-green">
                  Édition 2026
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-medium">
                Configuration de la plateforme, de l&apos;équipe et des règles de publication
              </p>
            </div>

            {/* Right Action */}
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSaveAll}
              className="inline-flex items-center gap-2 rounded-xl bg-rdv-green px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-rdv-green/90 active:scale-[0.98] disabled:opacity-60"
            >
              <Save className="size-3.5" />
              <span>{isSaving ? 'Enregistrement…' : 'Enregistrer les modifications'}</span>
            </button>
          </div>
        </header>

        {/* MAIN BODY: Vertical Navigation / Tabs + Content */}
        <div className="flex-1 flex flex-col md:flex-row">
          {/* Secondary Settings Sidebar */}
          <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-border/80 bg-card/60 p-4">
            <p className="mb-3 text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground px-2">
              Sections de Réglages
            </p>

            <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              {[
                { id: 'general', label: 'Général & Profil', icon: User },
                { id: 'team', label: 'Équipe & Rôles', icon: Users },
                { id: 'publication', label: 'Publication & Bibles', icon: BookOpen },
                { id: 'mobile', label: 'App Mobile & Rappels', icon: Bell },
                { id: 'social', label: 'WhatsApp & Réseaux', icon: Globe },
                { id: 'backup', label: 'Sauvegarde & Cloud', icon: Database },
              ].map((tab) => {
                const Icon = tab.icon
                const isSelected = activeTab === tab.id

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as SettingsTab)}
                    className={cn(
                      'flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all text-left',
                      isSelected
                        ? 'bg-rdv-green-soft font-bold text-rdv-green shadow-2xs'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>

            {/* Support Box */}
            <div className="mt-8 hidden md:block rounded-2xl border border-border/80 bg-background/80 p-3.5 text-xs text-muted-foreground shadow-2xs">
              <div className="flex items-center gap-1.5 font-bold text-foreground mb-1">
                <HelpCircle className="size-3.5 text-rdv-green" />
                <span>Assistance & Ligue</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Besoin d&apos;aide pour la configuration ? Contactez le support technique de la Ligue Afrique francophone.
              </p>
            </div>
          </aside>

          {/* Settings Panels Area */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-4xl">
            {/* 1. SECTION: GÉNÉRAL & PROFIL */}
            {activeTab === 'general' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base font-bold text-foreground">
                    Profil de l&apos;Administrateur
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Vos coordonnées de contact et informations d&apos;organisation.
                  </p>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3.5 text-xs text-foreground outline-none focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Adresse e-mail
                    </label>
                    <input
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3.5 text-xs text-foreground outline-none focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Organisation & Structure
                    </label>
                    <input
                      type="text"
                      value={adminOrganization}
                      onChange={(e) => setAdminOrganization(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3.5 text-xs text-foreground outline-none focus:border-rdv-green focus:ring-2 focus:ring-rdv-green/20"
                    />
                  </div>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs">
                  <h3 className="text-sm font-bold text-foreground mb-2">
                    Sécurité & Mot de passe
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Votre mot de passe est sécurisé. Vous pouvez demander un lien de réinitialisation.
                  </p>
                  <button
                    type="button"
                    onClick={() => showToast('Lien de réinitialisation envoyé par e-mail.')}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold text-foreground hover:bg-muted"
                  >
                    <Lock className="size-3.5 text-rdv-green" />
                    <span>Modifier mon mot de passe</span>
                  </button>
                </div>
              </div>
            )}

            {/* 2. SECTION: ÉQUIPE & RÔLES */}
            {activeTab === 'team' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-foreground">
                      Membres de l&apos;Équipe Éditoriale
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Gestion des accès pour la rédaction, la relecture et la publication des méditations.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowInviteModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-green px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
                  >
                    <Plus className="size-3.5" />
                    <span>Inviter un membre</span>
                  </button>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card shadow-2xs overflow-hidden">
                  <div className="divide-y divide-border/60">
                    {teamMembers.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-4 sm:p-5 hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="grid size-10 place-items-center rounded-full bg-rdv-green-soft text-xs font-bold text-rdv-green shadow-2xs">
                            {member.avatar}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-xs font-bold text-foreground">{member.name}</p>
                              <span className="text-[10px] text-muted-foreground">({member.country})</span>
                            </div>
                            <p className="text-[11px] text-muted-foreground">{member.email}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'rounded-full px-2.5 py-0.5 text-[10.5px] font-bold',
                              member.role === 'Administrateur'
                                ? 'bg-rdv-green text-white'
                                : member.role === 'Rédacteur'
                                ? 'bg-rdv-orange-soft text-rdv-orange'
                                : 'bg-blue-50 text-[#2F74C0]',
                            )}
                          >
                            {member.role}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleDeleteMember(member.id, member.name)}
                            className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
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

            {/* 3. SECTION: PUBLICATION & BIBLES */}
            {activeTab === 'publication' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base font-bold text-foreground">
                    Règles de Publication & Bibles
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Paramétrage des cycles de publication et des textes bibliques par défaut.
                  </p>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Année active du guide (RDV The Book)
                    </label>
                    <select
                      value={activeYear}
                      onChange={(e) => setActiveYear(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    >
                      <option value="2026">2026 (En cours de diffusion)</option>
                      <option value="2027">2027 (Préparation du nouveau cycle)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Heure de mise en ligne quotidienne (GMT)
                    </label>
                    <input
                      type="time"
                      value={publishHour}
                      onChange={(e) => setPublishHour(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    />
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Recommandé : 04:00 GMT pour que la méditation soit prête dès l&apos;aube dans les 14 pays.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Traduction biblique par défaut pour les jeunes
                    </label>
                    <select
                      value={defaultBibleVersion}
                      onChange={(e) => setDefaultBibleVersion(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    >
                      <option value="S21">Segond 21 (Moderne, fidèle, accessible)</option>
                      <option value="BFC">Français Courant / BFC (Langage fluide pour ados)</option>
                      <option value="PDV">Parole de Vie / PDV (Vocabulaire simplifié)</option>
                      <option value="BDS">Bible du Semeur / BDS (Style littéraire)</option>
                    </select>
                  </div>

                  <div className="pt-3 border-t border-border/60">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-foreground">Modération des réflexions partagées</p>
                        <p className="text-[11px] text-muted-foreground">
                          Exiger une validation par un relecteur avant publication publique des réflexions.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoModerate}
                        onChange={(e) => setAutoModerate(e.target.checked)}
                        className="size-4.5 rounded text-rdv-green accent-rdv-green"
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
                  <h2 className="text-base font-bold text-foreground">
                    Application Mobile & Notifications Push
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Réglages par défaut de l&apos;application installée sur les téléphones des jeunes.
                  </p>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Heure du rappel matinal par défaut
                    </label>
                    <input
                      type="time"
                      value={dailyNotificationTime}
                      onChange={(e) => setDailyNotificationTime(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Texte de la notification douce du matin
                    </label>
                    <textarea
                      rows={2}
                      value={dailyNotificationText}
                      onChange={(e) => setDailyNotificationText(e.target.value)}
                      className="w-full resize-none rounded-xl border border-border bg-background p-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Méditations en cache hors-ligne (téléphone modeste)
                    </label>
                    <select
                      value={offlineDaysCache}
                      onChange={(e) => setOfflineDaysCache(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    >
                      <option value="3">3 jours (Ultra-léger ~5 Mo)</option>
                      <option value="7">7 jours (Recommandé ~12 Mo)</option>
                      <option value="14">14 jours (Confort ~25 Mo)</option>
                    </select>
                  </div>

                  <div className="pt-3 border-t border-border/60">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <p className="text-xs font-bold text-foreground">Rappel d&apos;après-midi pour le défi « Vis-le »</p>
                        <p className="text-[11px] text-muted-foreground">
                          Notification amicale à 14h : « As-tu pu relever ton défi aujourd&apos;hui ? »
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={afternoonReminder}
                        onChange={(e) => setAfternoonReminder(e.target.checked)}
                        className="size-4.5 rounded text-rdv-green accent-rdv-green"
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
                  <h2 className="text-base font-bold text-foreground">
                    WhatsApp & Présence Réseaux Sociaux
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Coordination des canaux de diffusion et contacts officiels.
                  </p>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Numéro WhatsApp officiel (Contact & Entraide)
                    </label>
                    <input
                      type="text"
                      value={whatsappContact}
                      onChange={(e) => setWhatsappContact(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Compte Instagram officiel (Vitrine)
                    </label>
                    <input
                      type="text"
                      value={instagramAccount}
                      onChange={(e) => setInstagramAccount(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      Site web / Portail officiel
                    </label>
                    <input
                      type="url"
                      value={websiteDomain}
                      onChange={(e) => setWebsiteDomain(e.target.value)}
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 6. SECTION: SAUVEGARDE & CLOUD */}
            {activeTab === 'backup' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h2 className="text-base font-bold text-foreground">
                    Infrastructure Cloud & Sauvegardes
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Surveillance de la base de données et exportations des 365 méditations.
                  </p>
                </div>

                {/* Cloud Status */}
                <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-9 place-items-center rounded-xl bg-rdv-green-soft text-rdv-green">
                        <Database className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-foreground">Serveur Cloud (Garde-manger)</p>
                        <p className="text-[11px] text-muted-foreground">Base Firebase / Supabase internationale</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-rdv-green-soft px-2.5 py-0.5 text-[10.5px] font-bold text-rdv-green">
                      <span className="size-1.5 rounded-full bg-rdv-green animate-pulse" />
                      Opérationnel (99.99%)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-xl bg-muted/40 p-3">
                      <p className="text-[10px] text-muted-foreground">Méditations stockées</p>
                      <p className="text-sm font-bold text-foreground mt-0.5">365 jours</p>
                    </div>
                    <div className="rounded-xl bg-muted/40 p-3">
                      <p className="text-[10px] text-muted-foreground">Dernière sauvegarde</p>
                      <p className="text-sm font-bold text-rdv-green mt-0.5">Aujourd&apos;hui 04:00</p>
                    </div>
                    <div className="rounded-xl bg-muted/40 p-3 col-span-2 sm:col-span-1">
                      <p className="text-[10px] text-muted-foreground">Palier de coût</p>
                      <p className="text-sm font-bold text-foreground mt-0.5">Gratuit (≤ 50k users)</p>
                    </div>
                  </div>
                </div>

                {/* Export Data */}
                <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs">
                  <h3 className="text-sm font-bold text-foreground mb-1">
                    Exportation & Souveraineté des Données
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    La Ligue reste propriétaire à 100% de toutes ses données et peut exporter l&apos;intégralité des 365 méditations.
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => showToast('Export JSON des 365 méditations généré.')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-rdv-green px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
                    >
                      <Download className="size-3.5" />
                      <span>Exporter les méditations (JSON)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => showToast('Export Excel / CSV des statistiques généré.')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-bold text-foreground hover:bg-muted"
                    >
                      <Download className="size-3.5 text-rdv-green" />
                      <span>Exporter en format Excel (CSV)</span>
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
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-rdv-green/40 bg-card px-5 py-3.5 text-xs font-semibold text-foreground shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-4.5 text-rdv-green" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MODAL: INVITER UN MEMBRE */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-rdv-green-soft text-rdv-green">
                  <Users className="size-4" />
                </span>
                <h3 className="text-base font-bold text-foreground">Inviter un membre</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleInviteMember} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Nom et prénom
                </label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Ex : Samuel Agossou"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="nom@llb.org"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-rdv-green"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Rôle
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as any)}
                    className="h-10 w-full rounded-xl border border-border bg-background px-2 text-xs text-foreground outline-none focus:border-rdv-green"
                  >
                    <option value="Rédacteur">Rédacteur</option>
                    <option value="Relecteur">Relecteur</option>
                    <option value="Administrateur">Administrateur</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">
                    Pays
                  </label>
                  <select
                    value={inviteCountry}
                    onChange={(e) => setInviteCountry(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border bg-background px-2 text-xs text-foreground outline-none focus:border-rdv-green"
                  >
                    <option value="Bénin 🇧🇯">Bénin 🇧🇯</option>
                    <option value="Côte d’Ivoire 🇨🇮">Côte d’Ivoire 🇨🇮</option>
                    <option value="RDC 🇨🇩">RDC 🇨🇩</option>
                    <option value="Cameroun 🇨🇲">Cameroun 🇨🇲</option>
                    <option value="Togo 🇹🇬">Togo 🇹🇬</option>
                    <option value="Burkina Faso 🇧🇫">Burkina Faso 🇧🇫</option>
                    <option value="Sénégal 🇸🇳">Sénégal 🇸🇳</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-rdv-green px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-rdv-green/90"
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
