'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  COUNTRIES,
  JOURNAL_ENTRIES,
  PAST,
  POSTS,
  PRAYERS,
  daysLabel,
  findMeditation,
  type CountryId,
  type JournalEntry,
  type Meditation,
} from '@/lib/mobile-app-data'
import { HomeIndicator, StatusBar, TabBar, Toast, type AppTab } from '@/components/mobile-app/chrome'
import { TodayScreen } from '@/components/mobile-app/today-screen'
import { JournalFab, JournalScreen, type JournalSegment } from '@/components/mobile-app/journal-screen'
import { ArchivesScreen } from '@/components/mobile-app/archives-screen'
import { ArchiveDetail } from '@/components/mobile-app/archive-detail'
import { CommunityScreen } from '@/components/mobile-app/community-screen'
import { MeditationFlow } from '@/components/mobile-app/meditation-flow'
import { NoteSheet, PostSheet, PrayerSheet, TestimonyPlayer } from '@/components/mobile-app/sheets'
import { CAPTURE_SCREENS, CaptureContext, type CaptureScreen } from '@/components/mobile-app/capture'
import { ProfileSheet, type Appearance, type BibleVersion, type Reminders } from '@/components/mobile-app/profile-sheet'
import { AccountFlow, IdentityScreen, WelcomeScreen, type AccountMode, type AccountReason } from '@/components/mobile-app/onboarding'

/* Prototype cliquable de l'app mobile (front uniquement).
   - Ordinateur : téléphone centré, mis à l'échelle de la fenêtre.
   - Téléphone : l'app en plein écran.
   - Par défaut : l'écran de bienvenue s'ouvre au chargement.
   - ?accueil=0 : passe l'accueil et ouvre l'app avec le compte de démonstration (Sarah).
   - ?nu=1 : l'écran seul (390 × 846), pour les comparaisons avec la maquette.
   - ?onglet=journal|archives|communaute : onglet ouvert au chargement. */

const SCREEN_W = 390
const SCREEN_H = 846
const BEZEL = 11

type SheetKind = 'note' | 'prayer' | 'post' | 'profile' | null
type Stage = 'boot' | 'welcome' | 'identity' | 'app'

type AppUser = {
  firstName: string
  fullName: string
  countryId: CountryId
  city?: string
  avatar?: string
  hasAccount: boolean
  /* true : compte existant avec son historique. false : nouveau venu, tout démarre à zéro. */
  history: boolean
}

const SARAH: AppUser = {
  firstName: 'Sarah',
  fullName: 'Sarah Kouassi',
  countryId: 'ci',
  city: 'Abidjan',
  avatar: '/app/avatar-sarah.jpg',
  hasAccount: true,
  history: true,
}

const SARAH_DONE = () => new Set(PAST.filter((m) => m.status === 'done').map((m) => m.id))
const SARAH_REFLECTIONS = () => Object.fromEntries(PAST.filter((m) => m.reflection).map((m) => [m.id, m.reflection!]))

/* Le contenu s'efface sous l'heure (haut) et juste avant la barre d'onglets (bas),
   pour qu'on ne le voie pas défiler derrière ni autour de la barre. */
const SCROLL_MASK =
  'linear-gradient(to bottom, transparent 0, transparent 30px, #000 54px, #000 calc(100% - 104px), transparent calc(100% - 86px))'

const TAB_PARAM: Record<string, AppTab> = { journal: 'journal', archives: 'archives', communaute: 'community' }

function entryFor(m: Meditation, reflection: string): JournalEntry {
  return {
    id: `j-${m.id}`,
    medId: m.id,
    weekday: m.weekday,
    day: m.day,
    month: m.monthShort === 'sept.' ? 'Septembre 2026' : 'Août 2026',
    ref: m.passage,
    quote: reflection,
    body: '',
  }
}

/* Tri du plus récent au plus ancien (septembre puis août). */
const order = (e: JournalEntry) => (e.month === 'Septembre 2026' ? 100 : 0) + e.day

export default function MobileAppPrototype() {
  const [tab, setTab] = useState<AppTab>('today')
  const [appearance, setAppearance] = useState<Appearance>('auto')
  const dark = appearance === 'dark'
  const setDark = (d: boolean) => setAppearance(d ? 'dark' : 'light')
  const [version, setVersion] = useState<BibleVersion>('S21')
  const [reminders, setReminders] = useState<Reminders>({ daily: true, challenge: true, community: true })
  const [stage, setStage] = useState<Stage>('boot')
  const [user, setUser] = useState<AppUser>(SARAH)
  const [account, setAccount] = useState<{ mode: AccountMode; reason?: AccountReason } | null>(null)
  const afterAccount = useRef<(() => void) | null>(null)
  const [streak, setStreak] = useState(8)
  const [done, setDone] = useState<Set<string>>(SARAH_DONE)
  const [reflections, setReflections] = useState<Record<string, string>>(SARAH_REFLECTIONS)
  const [flowId, setFlowId] = useState<string | null>(null)
  const [detailId, setDetailId] = useState<string | null>(null)
  const [entries, setEntries] = useState(JOURNAL_ENTRIES)
  const [prayers, setPrayers] = useState(PRAYERS)
  const [posts, setPosts] = useState(POSTS)
  const [segment, setSegment] = useState<JournalSegment>('reflections')
  const [sheet, setSheet] = useState<SheetKind>(null)
  const [videoId, setVideoId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const [bare, setBare] = useState(false)
  const [capture, setCapture] = useState<CaptureScreen | null>(null)
  const [flowStep, setFlowStep] = useState(0)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setBare(params.get('nu') === '1')
    const t = TAB_PARAM[params.get('onglet') ?? '']
    if (t) setTab(t)
    const cs = params.get('screen') as CaptureScreen | null
    const isCapture = params.get('capture') === '1' && Boolean(cs && cs in CAPTURE_SCREENS)
    // Les liens directs et la capture Figma ouvrent l'app sans passer par l'accueil.
    setStage(isCapture || t || params.get('nu') === '1' || params.get('accueil') === '0' ? 'app' : 'welcome')
    if (params.get('capture') === '1' && cs && cs in CAPTURE_SCREENS) {
      const conf = CAPTURE_SCREENS[cs]
      setCapture(cs)
      setTab(conf.tab)
      if (conf.step !== null) {
        setFlowStep(conf.step)
        setFlowId('today')
      }
    }
    const fit = () => setScale(Math.min(1, (window.innerHeight - 96) / (SCREEN_H + BEZEL * 2)))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  const isDone = (id: string) => done.has(id)
  const darkChrome = dark || Boolean(videoId) || (stage === 'welcome' && !account)

  function changeTab(next: AppTab) {
    setTab(next)
    setFlowId(null)
    setDetailId(null)
    setSheet(null)
    setVideoId(null)
  }

  /* Remet l'app à l'état voulu quand on change de personne. */
  function loadPerson(person: AppUser, data: { streak: number; done: Set<string>; reflections: Record<string, string>; entries: JournalEntry[]; prayers: typeof PRAYERS }) {
    setUser(person)
    setStreak(data.streak)
    setDone(data.done)
    setReflections(data.reflections)
    setEntries(data.entries)
    setPrayers(data.prayers)
    setPosts(POSTS)
    setSegment('reflections')
    setAppearance('auto')
    setVersion('S21')
    setReminders({ daily: true, challenge: true, community: true })
    changeTab('today')
    setFlowStep(0)
    setAccount(null)
    afterAccount.current = null
  }

  function enterAsSarah() {
    loadPerson(SARAH, { streak: 8, done: SARAH_DONE(), reflections: SARAH_REFLECTIONS(), entries: JOURNAL_ENTRIES, prayers: PRAYERS })
    setStage('app')
  }

  function enterAsNewcomer(firstName: string, countryId: CountryId) {
    loadPerson(
      { firstName, fullName: firstName, countryId, hasAccount: false, history: false },
      { streak: 0, done: new Set(), reflections: {}, entries: [], prayers: [] },
    )
    setStage('app')
  }

  function backToWelcome(message?: string) {
    loadPerson(SARAH, { streak: 8, done: SARAH_DONE(), reflections: SARAH_REFLECTIONS(), entries: JOURNAL_ENTRIES, prayers: PRAYERS })
    setStage('welcome')
    setToast(message ?? null)
  }

  /* Exécute l'action si la personne a un compte, sinon propose d'en créer un puis la reprend. */
  function withAccount(reason: AccountReason, action: () => void) {
    if (user.hasAccount) return action()
    afterAccount.current = action
    setAccount({ mode: 'signup', reason })
  }

  function togglePray(id: string) {
    const p = posts.find((x) => x.id === id)!
    setPosts((list) => list.map((x) => (x.id === id ? { ...x, prayed: !x.prayed, count: x.count + (x.prayed ? -1 : 1) } : x)))
    if (!p.prayed) setToast(`Tu pries avec ${p.author} 🙏`)
  }

  function finishAccount() {
    if (account?.mode === 'login') {
      enterAsSarah()
      return
    }
    const pending = afterAccount.current
    afterAccount.current = null
    setUser((u) => ({ ...u, hasAccount: true }))
    setAccount(null)
    setToast('Compte créé. Tout est sauvegardé ✓')
    pending?.()
  }

  const accountSummary =
    account?.mode === 'login'
      ? [
          { icon: '🔥', label: `${daysLabel(8)} d’affilée retrouvés` },
          { icon: '📘', label: '22 méditations et ton journal' },
          { icon: '🙏', label: `${PRAYERS.length} sujets de prière` },
        ]
      : [
          { icon: '🔥', label: streak > 0 ? `Série de ${daysLabel(streak)} conservée` : 'Ta série est prête à démarrer' },
          {
            icon: '📘',
            label: entries.length
              ? `${entries.length} réflexion${entries.length > 1 ? 's' : ''} dans ton journal`
              : 'Ton journal te suivra partout',
          },
          { icon: '🙏', label: 'Tu peux prier et publier avec la communauté' },
        ]

  function completeFlow(id: string, reflection: string) {
    const m = findMeditation(id)
    if (!done.has(id)) {
      setDone((prev) => new Set(prev).add(id))
      if (id === 'today') {
        setStreak((n) => n + 1)
        // Première méditation d'un nouveau venu : le bon moment pour proposer le compte.
        if (!user.hasAccount) setAccount({ mode: 'signup', reason: 'streak' })
      }
    }
    if (reflection) {
      setReflections((r) => ({ ...r, [id]: reflection }))
      setEntries((list) => {
        const existing = list.find((e) => e.medId === id)
        const next = existing ? { ...existing, quote: reflection } : entryFor(m, reflection)
        return [...list.filter((e) => e.medId !== id), next].sort((a, b) => order(b) - order(a))
      })
    }
    setFlowId(null)
    setFlowStep(0)
    if (id !== 'today') setToast(`« ${m.title} » est rattrapée ✓`)
  }

  const screen = (
    <div
      id={capture ? 'capture-root' : undefined}
      className={cn(
        capture ? 'relative min-h-[844px] w-[390px] overflow-hidden' : 'relative h-full w-full overflow-hidden',
        dark ? 'bg-[#0A1120]' : 'bg-[linear-gradient(180deg,#F6F9FC_0%,#F8FAFE_55%,#EEF2F8_100%)]',
      )}
      style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
    >
      {stage === 'welcome' && (
        <WelcomeScreen onStart={() => setStage('identity')} onLogin={() => setAccount({ mode: 'login' })} />
      )}
      {stage === 'identity' && <IdentityScreen onBack={() => setStage('welcome')} onDone={enterAsNewcomer} />}

      {stage === 'app' && (
        <>
      <div
        key={tab}
        className={cn(!capture && 'h-full overflow-y-auto [scrollbar-width:none]', capture && flowId && 'hidden')}
        style={capture ? undefined : { maskImage: SCROLL_MASK, WebkitMaskImage: SCROLL_MASK }}
      >
        {tab === 'today' && (
          <TodayScreen
            dark={dark}
            firstName={user.firstName}
            avatar={user.avatar ?? null}
            history={user.history}
            onToggleDark={setDark}
            streak={streak}
            completed={isDone('today')}
            onStart={() => setFlowId('today')}
            onOpenCommunity={() => changeTab('community')}
            onOpenJournal={() => changeTab('journal')}
            onOpenDay={setDetailId}
            onOpenProfile={() => setSheet('profile')}
          />
        )}
        {tab === 'journal' && (
          <JournalScreen
            dark={dark}
            history={user.history}
            onCreateAccount={user.hasAccount ? undefined : () => setAccount({ mode: 'signup', reason: 'journal' })}
            segment={segment}
            onSegment={setSegment}
            entries={entries}
            prayers={prayers}
            onToggleAnswered={(id) =>
              setPrayers((list) =>
                list.map((p) =>
                  p.id === id
                    ? { ...p, answered: !p.answered, since: p.answered ? 'Depuis aujourd’hui' : 'Exaucée aujourd’hui' }
                    : p,
                ),
              )
            }
            onOpenDay={setDetailId}
            onToast={setToast}
          />
        )}
        {tab === 'archives' && <ArchivesScreen dark={dark} history={user.history} isDone={isDone} onOpenDay={setDetailId} />}
        {tab === 'community' && (
          <CommunityScreen
            dark={dark}
            initialCountry={user.history ? 'togo' : user.countryId}
            posts={posts}
            onTogglePray={(id) => withAccount('community', () => togglePray(id))}
            onCompose={() => withAccount('community', () => setSheet('post'))}
            onPlay={setVideoId}
            onToast={setToast}
          />
        )}
      </div>

      {tab === 'journal' && <JournalFab segment={segment} onWrite={(k) => setSheet(k)} />}
      {!(capture && flowId) && <TabBar active={tab} onChange={changeTab} dark={dark} />}

      {detailId && (
        <ArchiveDetail
          key={`detail-${detailId}`}
          m={findMeditation(detailId)}
          done={isDone(detailId)}
          reflection={reflections[detailId]}
          dark={dark}
          onBack={() => setDetailId(null)}
          onStart={() => setFlowId(detailId)}
        />
      )}

      {flowId && (
        <MeditationFlow
          key={`flow-${flowId}-${flowStep}`}
          initialStep={flowStep}
          med={findMeditation(flowId)}
          dark={dark}
          firstName={user.firstName}
          history={user.history}
          streak={isDone('today') ? streak : streak + 1}
          defaultVersion={version}
          onEndReached={() => {}}
          onClose={() => {
            setFlowId(null)
            setFlowStep(0)
          }}
          onComplete={(reflection) => completeFlow(flowId, reflection)}
        />
      )}

      {sheet === 'note' && (
        <NoteSheet
          dark={dark}
          onClose={() => setSheet(null)}
          onSave={(text, secs) => {
            setEntries((list) => [
              {
                id: `n${Date.now()}`,
                weekday: 'Ven.',
                day: 4,
                month: 'Septembre 2026',
                ref: 'Note personnelle',
                quote: text || 'Note vocale',
                body: '',
                chip: secs ? { kind: 'audio', duration: `0:${String(secs).padStart(2, '0')}` } : undefined,
              },
              ...list,
            ])
            setSegment('reflections')
            setSheet(null)
            setToast('Note enregistrée dans ton journal')
          }}
        />
      )}
      {sheet === 'prayer' && (
        <PrayerSheet
          dark={dark}
          onClose={() => setSheet(null)}
          onSave={(title, detail) => {
            setPrayers((list) => [{ id: `p${Date.now()}`, title, detail, since: 'Depuis aujourd’hui', answered: false }, ...list])
            setSheet(null)
            setToast('Prière ajoutée à ton journal 🙏')
          }}
        />
      )}
      {sheet === 'post' && (
        <PostSheet
          dark={dark}
          onClose={() => setSheet(null)}
          onPublish={(text) => {
            setPosts((list) => [
              {
                id: `s${Date.now()}`,
                author: user.firstName,
                country: COUNTRIES.find((c) => c.id === user.countryId)!.name,
                time: 'à l’instant',
                avatar: user.avatar,
                text,
                count: 0,
                prayed: false,
              },
              ...list,
            ])
            setSheet(null)
            setToast('Ton sujet de prière est publié sur le mur')
          }}
        />
      )}
      {sheet === 'profile' && (
        <ProfileSheet
          dark={dark}
          user={user}
          onCreateAccount={() => {
            setSheet(null)
            setAccount({ mode: 'signup', reason: 'profile' })
          }}
          onLogout={() => backToWelcome('Tu es déconnecté·e. À bientôt !')}
          onDeleteAccount={() => backToWelcome('Ton compte a été supprimé')}
          streak={streak}
          meditations={user.history ? 22 + (isDone('today') ? 1 : 0) : done.size}
          challenges={user.history ? 12 : done.size}
          reminders={reminders}
          onReminders={setReminders}
          appearance={appearance}
          onAppearance={setAppearance}
          version={version}
          onVersion={setVersion}
          onClose={() => setSheet(null)}
          onToast={setToast}
        />
      )}
      {videoId && <TestimonyPlayer id={videoId} onClose={() => setVideoId(null)} />}
        </>
      )}

      {account && (
        <AccountFlow
          key={`${account.mode}-${account.reason ?? 'direct'}`}
          mode={account.mode}
          reason={account.reason}
          dark={dark}
          streak={streak}
          firstName={account.mode === 'login' ? SARAH.firstName : user.firstName}
          avatar={account.mode === 'login' ? SARAH.avatar : user.avatar}
          defaultCountry={account.mode === 'login' ? SARAH.countryId : user.countryId}
          summary={accountSummary}
          onClose={() => {
            afterAccount.current = null
            setAccount(null)
          }}
          onDone={finishAccount}
          onStartInstead={() => {
            setAccount(null)
            setStage('identity')
          }}
          onToast={setToast}
        />
      )}

      <Toast message={toast} />

      <div className={cn('pointer-events-none absolute inset-0 z-[75]', !bare && !capture && 'hidden lg:block')}>
        <StatusBar dark={darkChrome} />
        {!capture && <HomeIndicator dark={darkChrome} />}
      </div>
    </div>
  )

  if (capture) {
    return (
      <CaptureContext.Provider value>
        <style>{'*,*::before,*::after{animation:none!important;transition:none!important}body{margin:0}'}</style>
        {screen}
      </CaptureContext.Provider>
    )
  }

  if (bare) {
    return <div style={{ width: SCREEN_W, height: SCREEN_H }}>{screen}</div>
  }

  const frameW = SCREEN_W + BEZEL * 2
  const frameH = SCREEN_H + BEZEL * 2

  // Un seul écran monté : le cadre de téléphone ne s'applique qu'à partir de lg.
  return (
    <div className="min-h-dvh bg-[#E8EBF1] lg:flex lg:flex-col lg:items-center">
      <header className="hidden h-[72px] w-full max-w-[1100px] items-center justify-between px-6 lg:flex">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-medium text-[#4A5672] shadow-xs hover:text-[#0B1630]"
        >
          <ChevronLeft className="size-4" /> Plateforme
        </Link>
        <div className="flex items-center gap-2 text-[13px] font-medium text-[#4A5672]">
          <span className="mr-1 text-[12px] text-[#7A849A]">Démo</span>
          <button
            type="button"
            onClick={() => backToWelcome()}
            className="rounded-full bg-white px-3.5 py-2 shadow-xs hover:text-[#0B1630]"
          >
            Voir l’accueil
          </button>
          <button
            type="button"
            onClick={enterAsSarah}
            className="rounded-full bg-white px-3.5 py-2 shadow-xs hover:text-[#0B1630]"
          >
            Passer à l’app
          </button>
        </div>
      </header>

      <div
        className="h-dvh lg:h-(--fh) lg:w-(--fw)"
        style={
          {
            '--fh': `${frameH * scale}px`,
            '--fw': `${frameW * scale}px`,
            '--s': scale,
          } as React.CSSProperties
        }
      >
        <div className="h-full lg:h-auto lg:w-[412px] lg:origin-top-left lg:scale-(--s) lg:rounded-[58px] lg:bg-[#16181E] lg:p-[11px] lg:shadow-[0_40px_80px_-30px_rgba(11,22,48,0.45)]">
          <div className="h-full overflow-hidden lg:h-[846px] lg:w-[390px] lg:rounded-[47px]">{screen}</div>
        </div>
      </div>
    </div>
  )
}
