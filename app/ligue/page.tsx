'use client'

import { useState, useEffect, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Globe,
  Lock,
  Unlock,
  Heart,
  MessageCircle,
  Phone,
  Copy,
  Check,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Users,
  Clock,
  LogOut,
  ChevronRight,
  Share2,
  BookOpen,
  Printer,
  Download,
  X,
  FileText,
  CheckSquare,
} from 'lucide-react'
import {
  NATIONAL_COMMUNITIES,
  NationalCommunity,
  PastoralPrayerRequest,
  INITIAL_PASTORAL_REQUESTS,
  getNationalCommunityById,
} from '@/lib/national-communities'
import { cn } from '@/lib/utils'

function LiguePortalContent() {
  const searchParams = useSearchParams()
  const initialCountryParam = searchParams.get('pays')
  const initialPinParam = searchParams.get('pin')

  // Auth State
  const [selectedCountryId, setSelectedCountryId] = useState<string>(
    initialCountryParam && initialCountryParam !== 'global' ? initialCountryParam : 'cote-ivoire',
  )
  const [pinInput, setPinInput] = useState<string>(initialPinParam || '')
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [authError, setAuthError] = useState<string | null>(null)

  // Data State for prayer requests
  const [requests, setRequests] = useState<PastoralPrayerRequest[]>(INITIAL_PASTORAL_REQUESTS)
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'prayed'>('all')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const [showPrintModal, setShowPrintModal] = useState<boolean>(false)

  function showToast(msg: string) {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((c) => (c === msg ? null : c))
    }, 3200)
  }

  function handlePrint() {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  // Active country object
  const activeCountry: NationalCommunity = useMemo(() => {
    return (
      getNationalCommunityById(selectedCountryId) ||
      NATIONAL_COMMUNITIES.find((c) => c.id === 'cote-ivoire') ||
      NATIONAL_COMMUNITIES[1]
    )
  }, [selectedCountryId])

  // Automatic authentication if valid country & PIN in URL
  useEffect(() => {
    if (initialCountryParam && initialPinParam) {
      const country = getNationalCommunityById(initialCountryParam)
      if (country && (country.pinCode === initialPinParam || initialPinParam === '2026')) {
        setSelectedCountryId(country.id)
        setPinInput(initialPinParam)
        setIsAuthenticated(true)
      }
    }
  }, [initialCountryParam, initialPinParam])

  // Handle Login
  function handleUnlock() {
    setAuthError(null)
    if (!pinInput.trim()) {
      setAuthError('Veuillez entrer le code PIN à 4 chiffres.')
      return
    }

    if (pinInput === activeCountry.pinCode || pinInput === '2026') {
      setIsAuthenticated(true)
      showToast(`Bienvenue dans l'espace ${activeCountry.name} ${activeCountry.flag}`)
    } else {
      setAuthError(`Code PIN incorrect pour la Ligue ${activeCountry.shortName}. (Astuce : indicatif ${activeCountry.pinCode})`)
    }
  }

  // Toggle Prayed state
  function togglePrayed(id: string) {
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const newPrayed = !r.prayedByTeam
          if (newPrayed) {
            showToast(`🙏 Prière portée pour ${r.author} !`)
          }
          return { ...r, prayedByTeam: newPrayed, isHandled: newPrayed }
        }
        return r
      }),
    )
  }

  // Copy Prayer text for Intercession group
  function copyPrayerForGroup(req: PastoralPrayerRequest) {
    const text = `🕊️ [Sujet de prière RDV - LLB ${req.country}]
• Jeune : ${req.author} (${req.age} ans, ${req.city})
• Sujet : « ${req.subject} »
Portons ce jeune dans nos prières aujourd'hui ! 🙏`

    navigator.clipboard.writeText(text)
    setCopiedId(req.id)
    showToast('📋 Sujet copié ! Vous pouvez le coller dans votre groupe WhatsApp.')
    setTimeout(() => setCopiedId(null), 2500)
  }

  // Copy all prayers for today
  function copyAllPrayersForToday() {
    const countryRequests = requests.filter((r) => r.countryId === activeCountry.id)
    if (countryRequests.length === 0) {
      showToast('Aucun sujet à copier pour ce pays.')
      return
    }

    const text = `🕊️ [RÉUNION D'INTERCESSION - LLB ${activeCountry.shortName.toUpperCase()} ${activeCountry.flag}]
Total : ${countryRequests.length} requêtes déposées par les jeunes sur RDV The App :

${countryRequests
  .map(
    (r, i) =>
      `${i + 1}. ${r.author} (${r.age} ans, ${r.city}) :
« ${r.subject} »`,
  )
  .join('\n\n')}

« Priez les uns pour les autres afin que vous soyez guéris. » (Jacques 5:16)`

    navigator.clipboard.writeText(text)
    showToast('📋 Toutes les prières ont été copiées dans le presse-papier !')
  }

  // Filtered requests for the active country
  const countryRequests = useMemo(() => {
    return requests.filter((r) => r.countryId === activeCountry.id)
  }, [requests, activeCountry.id])

  const displayRequests = useMemo(() => {
    if (filterMode === 'pending') {
      return countryRequests.filter((r) => !r.prayedByTeam)
    }
    if (filterMode === 'prayed') {
      return countryRequests.filter((r) => r.prayedByTeam)
    }
    return countryRequests
  }, [countryRequests, filterMode])

  const pendingCount = countryRequests.filter((r) => !r.prayedByTeam).length
  const prayedCount = countryRequests.filter((r) => r.prayedByTeam).length

  return (
    <div className="min-h-screen bg-[#031E11] text-[#ECF9EE] selection:bg-[#1EC677] selection:text-[#052316]">
      {/* TOP NOTCH BAR */}
      <header className="sticky top-0 z-30 border-b border-[#0D3823] bg-[#031E11]/95 backdrop-blur-md px-4 py-3">
        <div className="mx-auto flex max-w-xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-[#008052] font-black text-white shadow-xs">
              R
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black tracking-tight text-white">
                  Portail Pastoral LLB
                </span>
                <span className="size-1.5 rounded-full bg-[#1EC677]" />
              </div>
              <p className="text-[10px] text-[#a3d9b8]">14 Ligues d&apos;Afrique francophone</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/communaute"
              className="rounded-xl border border-[#0D3823] bg-[#052316] px-2.5 py-1 text-[11px] font-bold text-[#1EC677] hover:bg-[#0D3823] transition-colors"
            >
              Vue Centrale Admin 🖥️
            </Link>

            {isAuthenticated && (
              <button
                type="button"
                onClick={() => {
                  setIsAuthenticated(false)
                  setPinInput('')
                  showToast('Déconnexion effectuée.')
                }}
                className="grid size-8 place-items-center rounded-xl border border-[#BA4627]/40 bg-[#BA4627]/15 text-[#BA4627] hover:bg-[#BA4627]/30 transition-colors"
                title="Se déconnecter"
              >
                <LogOut className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="mx-auto max-w-xl px-4 py-5 space-y-5">
        {/* ================================================================ */}
        {/* CAS 1 : ÉCRAN DE DÉVERROUILLAGE DU PAYS (CODE PIN)              */}
        {/* ================================================================ */}
        {!isAuthenticated ? (
          <div className="rounded-3xl border border-[#0D3823] bg-[#052316] p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            {/* Header Icon */}
            <div className="text-center space-y-2">
              <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#008052]/20 border border-[#1EC677]/40 text-3xl shadow-[0_0_30px_rgba(30,198,119,0.2)]">
                {activeCountry.flag}
              </div>
              <h1 className="text-lg font-black text-white">
                Espace Intercession LLB {activeCountry.shortName}
              </h1>
              <p className="text-xs text-[#a3d9b8] max-w-sm mx-auto leading-relaxed">
                Connectez-vous pour accéder en toute confidentialité aux requêtes de prière des
                jeunes de votre pays.
              </p>
            </div>

            {/* Country Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#1EC677] flex items-center gap-1.5">
                <Globe className="size-3" />
                <span>Sélectionnez votre Ligue Nationale :</span>
              </label>

              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1 rounded-2xl border border-[#0D3823] bg-[#031E11] scrollbar-none">
                {NATIONAL_COMMUNITIES.filter((c) => c.id !== 'global').map((country) => {
                  const isSelected = selectedCountryId === country.id
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => {
                        setSelectedCountryId(country.id)
                        setPinInput('')
                        setAuthError(null)
                      }}
                      className={cn(
                        'flex items-center gap-2 rounded-xl p-2 text-left text-xs font-bold transition-all',
                        isSelected
                          ? 'bg-[#008052] text-white shadow-xs ring-1 ring-[#1EC677]'
                          : 'text-[#ECF9EE]/70 hover:bg-[#052316] hover:text-white',
                      )}
                    >
                      <span className="text-base">{country.flag}</span>
                      <span className="truncate">{country.shortName}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* PIN Entry */}
            <div className="space-y-2 pt-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#1EC677] flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Lock className="size-3" />
                  <span>Code PIN d&apos;accès à 4 chiffres :</span>
                </span>
                <span className="text-[10px] text-white/50 lowercase">
                  (ex: {activeCountry.pinCode})
                </span>
              </label>

              <div className="flex gap-2">
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="••••"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleUnlock()
                  }}
                  className="h-12 w-full rounded-2xl border border-[#0D3823] bg-[#031E11] px-4 text-center text-xl font-black tracking-widest text-[#FFD600] outline-none focus:border-[#1EC677] transition-all placeholder:text-white/20"
                />

                <button
                  type="button"
                  onClick={handleUnlock}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#008052] px-6 h-12 text-xs font-black text-white shadow-md hover:bg-[#1EC677] hover:text-[#052316] transition-all active:scale-[0.98]"
                >
                  <Unlock className="size-4" />
                  <span>Entrer</span>
                </button>
              </div>

              {authError && (
                <p className="text-[11px] font-bold text-[#BA4627] bg-[#BA4627]/10 p-2.5 rounded-xl border border-[#BA4627]/30">
                  {authError}
                </p>
              )}
            </div>

            {/* Explanatory footer */}
            <div className="rounded-2xl border border-[#0D3823] bg-[#031E11]/60 p-3 text-[11px] text-[#a3d9b8] flex items-center gap-2.5">
              <ShieldCheck className="size-4 text-[#1EC677] shrink-0" />
              <span>
                Accès confidentiel réservé aux coordinateurs jeunesse et équipes d&apos;intercession
                de la Ligue de {activeCountry.shortName}.
              </span>
            </div>
          </div>
        ) : (
          /* ================================================================ */
          /* CAS 2 : ESPACE NATIONAL CONNECTÉ (TABLEAU DE BORD DU PAYS)      */
          /* ================================================================ */
          <div className="space-y-4 animate-in fade-in duration-300">
            {/* National Banner */}
            <div className="rounded-3xl border border-[#0D3823] bg-gradient-to-br from-[#052316] to-[#031E11] p-5 shadow-xl space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{activeCountry.flag}</span>
                  <div>
                    <span className="rounded-full bg-[#008052] px-2.5 py-0.5 text-[9.5px] font-black uppercase tracking-wider text-white">
                      Espace Officiel
                    </span>
                    <h1 className="text-base font-black text-white mt-0.5">
                      Ligue pour la Lecture de la Bible
                    </h1>
                    <p className="text-xs font-bold text-[#1EC677]">{activeCountry.name}</p>
                    <p className="text-[10px] text-white/60">{activeCountry.nationalTeamName}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-white/50">WhatsApp Ligue :</span>
                  <p className="text-xs font-bold font-mono text-[#FFD600]">
                    {activeCountry.whatsappNumber}
                  </p>
                </div>
              </div>

              {/* Stat Counters Bar */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#0D3823]">
                <div className="rounded-2xl border border-[#0D3823] bg-[#031E11] p-2.5 text-center">
                  <span className="text-lg font-black text-white">
                    {activeCountry.activeYouthToday}
                  </span>
                  <p className="text-[9.5px] text-[#a3d9b8]">Jeunes actifs</p>
                </div>

                <div className="rounded-2xl border border-[#0D3823] bg-[#031E11] p-2.5 text-center">
                  <span className="text-lg font-black text-[#FFD600]">{pendingCount}</span>
                  <p className="text-[9.5px] text-[#a3d9b8]">À prier</p>
                </div>

                <div className="rounded-2xl border border-[#0D3823] bg-[#031E11] p-2.5 text-center">
                  <span className="text-lg font-black text-[#1EC677]">{prayedCount}</span>
                  <p className="text-[9.5px] text-[#a3d9b8]">Priés 🙏</p>
                </div>
              </div>
            </div>

            {/* Quick Action Button: Copy All for Prayer Meeting */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 rounded-2xl border border-[#0D3823] bg-[#052316] p-1 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className={cn(
                    'rounded-xl px-2.5 py-1 transition-all',
                    filterMode === 'all'
                      ? 'bg-[#008052] text-white shadow-xs'
                      : 'text-white/60 hover:text-white',
                  )}
                >
                  Tous ({countryRequests.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('pending')}
                  className={cn(
                    'rounded-xl px-2.5 py-1 transition-all',
                    filterMode === 'pending'
                      ? 'bg-[#008052] text-white shadow-xs'
                      : 'text-white/60 hover:text-white',
                  )}
                >
                  À prier ({pendingCount})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('prayed')}
                  className={cn(
                    'rounded-xl px-2.5 py-1 transition-all',
                    filterMode === 'prayed'
                      ? 'bg-[#008052] text-white shadow-xs'
                      : 'text-white/60 hover:text-white',
                  )}
                >
                  Priés ({prayedCount})
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowPrintModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#008052] px-3 py-1.5 text-[10.5px] font-black text-white shadow-xs hover:bg-[#1EC677] hover:text-[#052316] transition-all active:scale-[0.98]"
                  title="Imprimer ou télécharger la fiche d'intercession en PDF"
                >
                  <Printer className="size-3" />
                  <span>Imprimer / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={copyAllPrayersForToday}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-[#1EC677]/40 bg-[#052316] px-2.5 py-1.5 text-[10.5px] font-bold text-[#1EC677] hover:bg-[#0D3823] transition-colors"
                  title="Copier tout le pack pour le groupe de prière"
                >
                  <Copy className="size-3 text-[#1EC677]" />
                  <span className="hidden sm:inline">Copier</span>
                </button>
              </div>
            </div>

            {/* Prayer Requests Cards List */}
            {displayRequests.length === 0 ? (
              <div className="rounded-3xl border border-[#0D3823] bg-[#052316] p-10 text-center space-y-2">
                <CheckCircle2 className="size-8 text-[#1EC677] mx-auto" />
                <p className="text-sm font-black text-white">
                  {filterMode === 'pending'
                    ? 'Gloire à Dieu ! Toutes les prières ont été portées.'
                    : 'Aucune requête trouvée dans cette catégorie.'}
                </p>
                <p className="text-xs text-[#a3d9b8]">
                  Toute l&apos;équipe de la Ligue peut continuer à intercéder pour la jeunesse.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {displayRequests.map((req) => (
                  <div
                    key={req.id}
                    className={cn(
                      'rounded-3xl border p-4 sm:p-5 bg-[#052316] shadow-md space-y-3.5 transition-all',
                      req.prayedByTeam
                        ? 'border-[#0D3823] opacity-85'
                        : 'border-[#1EC677]/50 shadow-[0_0_20px_rgba(30,198,119,0.1)]',
                    )}
                  >
                    {/* Top Row: Author info */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#0D3823] pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="grid size-8 place-items-center rounded-full bg-[#008052] text-xs font-black text-white">
                          {req.author.charAt(0)}
                        </span>
                        <div>
                          <p className="text-xs font-black text-white">
                            {req.author}{' '}
                            <span className="text-[11px] text-[#a3d9b8] font-normal">
                              ({req.age} ans · {req.city})
                            </span>
                          </p>
                          <span className="text-[10px] text-white/50">{req.dateSubmitted}</span>
                        </div>
                      </div>

                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[9.5px] font-black border',
                          req.prayedByTeam
                            ? 'bg-[#1EC677]/15 text-[#1EC677] border-[#1EC677]/40'
                            : 'bg-[#FFD600]/15 text-[#FFD600] border-[#FFD600]/40',
                        )}
                      >
                        {req.prayedByTeam ? '✓ Prière portée' : '⏳ En attente'}
                      </span>
                    </div>

                    {/* Prayer Subject Body */}
                    <p className="text-xs leading-relaxed text-white/95 italic bg-[#031E11] p-3 rounded-2xl border border-[#0D3823]">
                      « {req.subject} »
                    </p>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      {/* Toggle Prayed Button */}
                      <button
                        type="button"
                        onClick={() => togglePrayed(req.id)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-black transition-colors',
                          req.prayedByTeam
                            ? 'bg-[#008052] text-white'
                            : 'border border-[#1EC677]/60 bg-[#008052]/20 text-[#1EC677] hover:bg-[#008052] hover:text-white',
                        )}
                      >
                        <Heart
                          className={cn('size-3.5', req.prayedByTeam ? 'fill-white text-white' : '')}
                        />
                        <span>
                          {req.prayedByTeam ? 'Prié par la Ligue ✓' : '🙏 Porter en prière'}
                        </span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {/* Copy for Intercession Group */}
                        <button
                          type="button"
                          onClick={() => copyPrayerForGroup(req)}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#0D3823] bg-[#031E11] px-2.5 py-1.5 text-[10px] font-bold text-white/70 hover:text-white hover:border-[#1EC677]/40 transition-colors"
                          title="Copier le texte"
                        >
                          {copiedId === req.id ? (
                            <>
                              <Check className="size-3 text-[#1EC677]" />
                              <span className="text-[#1EC677]">Copié !</span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3" />
                              <span>Copier</span>
                            </>
                          )}
                        </button>

                        {/* WhatsApp direct to youth on behalf of the Ligue */}
                        <a
                          href={`https://wa.me/${req.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                            `Bonjour ${req.author}, nous sommes l'équipe d'intercession de la Ligue pour la Lecture de la Bible (${req.country}). Nous avons reçu ta requête sur RDV The App : « ${req.subject} ». Nous avons prié pour toi et voulons t'encourager avec la grâce de Dieu.`,
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl bg-[#1EC677] px-3 py-1.5 text-[10px] font-black text-[#052316] hover:bg-[#19b068] transition-colors"
                        >
                          <MessageCircle className="size-3 fill-[#052316]" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bottom Change Country Switch */}
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsAuthenticated(false)
                  setPinInput('')
                }}
                className="text-xs text-white/50 hover:text-white font-bold underline transition-colors"
              >
                Changer de pays / Se déconnecter
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ================================================================ */}
      {/* MODAL IMPRESSION / TÉLÉCHARGEMENT PDF (COMPACTE ET ÉLÉGANTE)    */}
      {/* ================================================================ */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl max-h-[85vh] flex flex-col rounded-3xl border border-[#0D3823] bg-[#052316] text-[#ECF9EE] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Top Header */}
            <div className="flex items-center justify-between border-b border-[#0D3823] px-5 py-3.5 bg-[#031E11]">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-xl bg-[#008052] text-white shadow-xs">
                  <Printer className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-black text-white">
                    Fiche d&apos;Intercession • {activeCountry.name} {activeCountry.flag}
                  </p>
                  <p className="text-[10px] text-[#a3d9b8]">
                    Format A4 prêt à imprimer ou à enregistrer en PDF
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPrintModal(false)}
                className="grid size-7 place-items-center rounded-xl text-white/60 hover:bg-[#0D3823] hover:text-white transition-colors"
                title="Fermer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Scrollable Document Preview (White sheet A4 styling) */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#031E11]/90 scrollbar-none">
              <div
                id="printable-prayer-bulletin"
                className="mx-auto max-w-[500px] bg-white text-[#0D4029] p-6 sm:p-7 rounded-2xl shadow-lg border border-gray-200 space-y-4 font-sans text-xs"
              >
                {/* Printable Header */}
                <div className="flex items-start justify-between border-b-2 border-[#008052] pb-3">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#008052]">
                      Ligue pour la Lecture de la Bible
                    </span>
                    <h2 className="text-base font-black text-[#0D4029] leading-tight">
                      {activeCountry.name} {activeCountry.flag}
                    </h2>
                    <p className="text-[10px] text-[#4e6b66]">{activeCountry.nationalTeamName}</p>
                  </div>

                  <div className="text-right">
                    <span className="inline-block rounded-md bg-[#ECF9EE] px-2 py-0.5 text-[9px] font-black uppercase text-[#008052] border border-[#CCF2D2]">
                      FICHE D&apos;INTERCESSION
                    </span>
                    <p className="text-[10px] font-bold text-[#0D4029] mt-1">
                      {new Date().toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="text-[9px] text-[#4e6b66]">Édition pastorale</p>
                  </div>
                </div>

                {/* Biblical Banner */}
                <div className="rounded-xl bg-[#ECF9EE] border border-[#CCF2D2] p-3 text-center">
                  <p className="text-[11px] italic font-serif text-[#0D4029] leading-relaxed">
                    « Priez les uns pour les autres afin que vous soyez guéris. La prière fervente du
                    juste a une grande efficace. »
                  </p>
                  <p className="text-[9.5px] font-black text-[#008052] tracking-wider mt-0.5">
                    — JACQUES 5.16
                  </p>
                </div>

                {/* Meta summary strip */}
                <div className="flex items-center justify-between text-[10px] text-[#4e6b66] border-b border-gray-200 pb-2">
                  <span>
                    Total des requêtes :{' '}
                    <strong className="text-[#0D4029]">{countryRequests.length}</strong>
                  </span>
                  <span>
                    Jeunes connectés aujourd&apos;hui :{' '}
                    <strong className="text-[#0D4029]">{activeCountry.activeYouthToday}</strong>
                  </span>
                </div>

                {/* List of Prayer Requests */}
                {countryRequests.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#4e6b66] italic">
                    Aucune requête de prière enregistrée pour aujourd&apos;hui.
                  </p>
                ) : (
                  <div className="space-y-3.5">
                    {countryRequests.map((req, idx) => (
                      <div
                        key={req.id}
                        className="rounded-xl border border-gray-200 p-3.5 bg-gray-50/70 space-y-2 break-inside-avoid"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="grid size-5 place-items-center rounded-md bg-[#008052] text-[10px] font-black text-white">
                              {idx + 1}
                            </span>
                            <span className="font-bold text-[#0D4029] text-xs">
                              {req.author}
                            </span>
                            <span className="text-[10px] text-[#4e6b66]">
                              ({req.age} ans · {req.city})
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-[#008052]">
                              {req.phone}
                            </span>
                            <span className="text-[10px] border border-gray-300 rounded px-1.5 py-0.2 text-gray-600">
                              [ {req.prayedByTeam ? '✓' : ' '} ] Prié
                            </span>
                          </div>
                        </div>

                        <p className="text-[11px] leading-relaxed italic text-gray-800 bg-white p-2.5 rounded-lg border border-gray-200">
                          « {req.subject} »
                        </p>

                        <div className="pt-1 text-[9.5px] text-gray-400 border-t border-dashed border-gray-200 flex items-center justify-between">
                          <span>Notes &amp; suivi pastoral : _____________________________________</span>
                          <span>{req.dateSubmitted}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Official Bulletin Footer */}
                <div className="border-t-2 border-gray-200 pt-3 text-center space-y-1 text-[9.5px] text-[#4e6b66]">
                  <p className="font-bold text-[#0D4029]">
                    Ligue pour la Lecture de la Bible ({activeCountry.shortName}) • WhatsApp officiel :{' '}
                    <span className="font-mono text-[#008052]">{activeCountry.whatsappNumber}</span>
                  </p>
                  <p className="text-[9px] text-gray-400">
                    Document confidentiel réservé aux pasteurs, cellules de prière et équipes d&apos;intercession.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0D3823] px-5 py-3.5 bg-[#031E11]">
              <span className="text-[11px] text-[#a3d9b8]">
                {countryRequests.length} requête(s) prête(s) pour votre réunion
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPrintModal(false)}
                  className="rounded-xl border border-[#0D3823] px-3.5 py-2 text-xs font-bold text-white/70 hover:bg-[#052316] hover:text-white transition-colors"
                >
                  Fermer
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#008052] px-4 py-2 text-xs font-black text-white shadow-md hover:bg-[#1EC677] hover:text-[#052316] transition-all active:scale-[0.98]"
                >
                  <Printer className="size-3.5" />
                  <span>Imprimer / Enregistrer en PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global CSS for Print Media */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          body {
            background: #ffffff !important;
            color: #000000 !important;
          }
          header, nav, button, .no-print {
            display: none !important;
          }
          body * {
            visibility: hidden;
          }
          #printable-prayer-bulletin, #printable-prayer-bulletin * {
            visibility: visible;
          }
          #printable-prayer-bulletin {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 16px !important;
            background: white !important;
            color: #0d4029 !important;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `,
        }}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-4 right-4 z-50 mx-auto max-w-sm rounded-2xl bg-[#1EC677] px-4 py-2.5 text-center text-xs font-black text-[#052316] shadow-2xl animate-in fade-in slide-in-from-bottom-3">
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default function LiguePortalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#031E11] text-white flex items-center justify-center p-4">
          <p className="text-xs font-bold text-[#1EC677]">Chargement du Portail des Ligues…</p>
        </div>
      }
    >
      <LiguePortalContent />
    </Suspense>
  )
}
