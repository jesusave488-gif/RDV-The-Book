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
  stepContent,
  type CountryId,
  type JournalEntry,
  type Meditation,
  type Prayer,
  type PrayerPost,
} from '@/lib/mobile-app-data'
import { reportPost, useWall } from '@/lib/community-store'
import { HomeIndicator, NotificationBanner, StatusBar, TabBar, Toast, type AppTab } from '@/components/mobile-app/chrome'
import { TodayScreen } from '@/components/mobile-app/today-screen'
import { JournalFab, JournalScreen, type JournalSegment } from '@/components/mobile-app/journal-screen'
import { ArchivesScreen } from '@/components/mobile-app/archives-screen'
import { ArchiveDetail } from '@/components/mobile-app/archive-detail'
import { CommunityScreen, type WallFilter } from '@/components/mobile-app/community-screen'
import { MeditationFlow, type BookReading } from '@/components/mobile-app/meditation-flow'
import { NoteSheet, PostSheet, PrayerSheet, TestimonyList, TestimonyPlayer } from '@/components/mobile-app/sheets'
import { CAPTURE_SCREENS, CaptureContext, type CaptureScreen } from '@/components/mobile-app/capture'
import { DEFAULT_REMINDERS, ProfileSheet, hourLabel, type Appearance, type BibleVersion, type ReminderKind, type Reminders } from '@/components/mobile-app/profile-sheet'
import { AccountFlow, IdentityScreen, WelcomeScreen, type AccountMode, type AccountReason } from '@/components/mobile-app/onboarding'

/* Prototype cliquable de l'app mobile (front uniquement).
   - Ordinateur : téléphone centré, mis à l'échelle de la fenêtre.
   - Téléphone : l'app en plein écran.
   - Par défaut : la session enregistrée sur l'appareil reprend, sinon l'écran de bienvenue s'ouvre.
   - ?accueil=0 : passe l'accueil et ouvre l'app avec le compte de démonstration (Sarah), sans rien enregistrer.
   - ?nu=1 : l'écran seul (390 × 846), pour les comparaisons avec la maquette.
   - ?onglet=journal|archives|communaute : onglet ouvert au chargement. */

const SCREEN_W = 390
const SCREEN_H = 846
const BEZEL = 11

type SheetKind = 'note' | 'prayer' | 'post' | 'profile' | null
type Stage = 'boot' | 'welcome' | 'identity' | 'app'

type AppUser = {
  firstName: string
  lastName: string
  countryId: CountryId
  city?: string
  avatar?: string
  hasAccount: boolean
  /* true : compte existant avec son historique. false : nouveau venu, tout démarre à zéro. */
  history: boolean
}

const SARAH: AppUser = {
  firstName: 'Sarah',
  lastName: 'Kouassi',
  countryId: 'ci',
  city: 'Abidjan',
  avatar: '/app/avatar-sarah.jpg',
  hasAccount: true,
  history: true,
}

const SARAH_DONE = () => new Set(PAST.filter((m) => m.status === 'done').map((m) => m.id))
const SARAH_REFLECTIONS = () => Object.fromEntries(PAST.filter((m) => m.reflection).map((m) => [m.id, m.reflection!]))

/* Session enregistrée sur l'appareil (pas de back-end dans le prototype). */
const STORAGE_KEY = 'rdv-app-session-v2'

type SavedSession = {
  user: AppUser
  streak: number
  done: string[]
  reflections: Record<string, string>
  entries: JournalEntry[]
  prayers: Prayer[]
  posts: PrayerPost[]
  reminders: Reminders
  appearance: Appearance
  version: BibleVersion
  bookAnswers?: Record<string, string[]>
  bookReading?: Record<string, BookReading>
}

function readSession(): SavedSession | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const saved = JSON.parse(raw) as SavedSession
    return saved.user?.firstName ? saved : null
  } catch {
    return null
  }
}

function writeSession(session: SavedSession | null) {
  try {
    if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    else window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Stockage plein : on garde au moins le reste en retirant le son des notes vocales.
    if (!session) return
    const entries = session.entries.map((e) => (e.chip?.kind === 'audio' ? { ...e, chip: { kind: 'audio' as const, duration: e.chip.duration } } : e))
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...session, entries }))
    } catch {
      // Stockage indisponible (navigation privée) : l'app continue sans enregistrer.
    }
  }
}

type AppNotification = { title: string; body: string; action?: () => void }

const nowHHMM = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

const PRAYER_FRIENDS = ['Esther', 'Kevin', 'Aïcha', 'Fidèle']

/* Le contenu s'efface sous l'heure (haut) et juste avant la barre d'onglets (bas),
   pour qu'on ne le voie pas défiler derrière ni autour de la barre. */
const SCROLL_MASK =
  // Le fondu du haut suit la barre d'état (--status) : il cache le contenu qui passe dessous dans le
  // cadre de démonstration, et disparaît presque sur un vrai téléphone.
  'linear-gradient(to bottom, transparent 0, transparent calc(var(--status, 47px) - 17px), #000 calc(var(--status, 47px) + 7px), #000 calc(100% - 104px), transparent calc(100% - 86px))'

const TAB_PARAM: Record<string, AppTab> = { journal: 'journal', archives: 'archives', communaute: 'community' }

function entryFor(m: Meditation, reflection: string): JournalEntry {
  return {
    id: `j-${m.id}`,
    medId: m.id,
    weekday: m.weekday,
    day: m.day,
    month: m.monthShort === 'janv.' ? 'Janvier 2027' : m.monthShort === 'sept.' ? 'Septembre 2026' : 'Août 2026',
    ref: m.passage,
    quote: reflection,
    body: '',
  }
}

/* Tri du plus récent au plus ancien (septembre puis août). */
const order = (e: JournalEntry) => (e.month === 'Janvier 2027' ? 200 : e.month === 'Septembre 2026' ? 100 : 0) + e.day

export default function MobileAppPrototype() {
  const [tab, setTab] = useState<AppTab>('today')
  // Clair par défaut, comme les maquettes ; « Auto » reste au choix dans le profil.
  const [appearance, setAppearance] = useState<Appearance>('light')
  const [systemDark, setSystemDark] = useState(false)
  const dark = appearance === 'dark' || (appearance === 'auto' && systemDark)
  const setDark = (d: boolean) => setAppearance(d ? 'dark' : 'light')
  const [version, setVersion] = useState<BibleVersion>('LSG')
  const [reminders, setReminders] = useState<Reminders>(DEFAULT_REMINDERS)
  const [notification, setNotification] = useState<AppNotification | null>(null)
  const [persist, setPersist] = useState(false)
  const [wallFilter, setWallFilter] = useState<WallFilter>('all')
  const [testimoniesOpen, setTestimoniesOpen] = useState(false)
  const [bookAnswers, setBookAnswers] = useState<Record<string, string[]>>({})
  // Pour chaque méditation : commentaire lu dans RDV The Book, ou « pas encore le livre ».
  const [bookReading, setBookReading] = useState<Record<string, BookReading>>({})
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
  // Messages retirés du mur par l’équipe (page Communauté de la plateforme).
  const wall = useWall()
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
    // La capture Figma, la comparaison et ?accueil=0 ouvrent l'app telle que sur la maquette, sans rien enregistrer.
    const pristine = isCapture || params.get('nu') === '1' || params.get('accueil') === '0'
    const saved = pristine ? null : readSession()
    if (saved) {
      setUser(saved.user)
      setStreak(saved.streak)
      setDone(new Set(saved.done))
      setReflections(saved.reflections)
      setEntries(saved.entries)
      setPrayers(saved.prayers)
      setPosts(saved.posts)
      setReminders({ ...DEFAULT_REMINDERS, ...saved.reminders })
      setAppearance(saved.appearance)
      // Ancienne valeur « S21 » : la version de lecture est désormais la Louis Segond 1910.
      setVersion((saved.version as string) === 'S21' ? 'LSG' : saved.version)
      setBookAnswers(saved.bookAnswers ?? {})
      setBookReading(saved.bookReading ?? {})
    }
    setPersist(!pristine)
    setStage(pristine || t || saved ? 'app' : 'welcome')
    // « Auto » suit le réglage clair ou sombre de l'appareil, sauf sur les vues fidèles à la maquette.
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    const followScheme = () => setSystemDark(scheme.matches)
    if (!isCapture && params.get('nu') !== '1') {
      followScheme()
      scheme.addEventListener('change', followScheme)
    }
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
    return () => {
      window.removeEventListener('resize', fit)
      scheme.removeEventListener('change', followScheme)
    }
  }, [])

  /* Enregistre la session tant que quelqu'un utilise l'app ; l'efface au retour à l'accueil. */
  useEffect(() => {
    if (!persist || stage === 'boot') return
    writeSession(
      stage === 'app'
        ? { user, streak, done: [...done], reflections, entries, prayers, posts, reminders, appearance, version, bookAnswers, bookReading }
        : null,
    )
  }, [persist, stage, user, streak, done, reflections, entries, prayers, posts, reminders, appearance, version, bookAnswers, bookReading])

  useEffect(() => {
    if (!notification) return
    const id = setTimeout(() => setNotification(null), 7000)
    return () => clearTimeout(id)
  }, [notification])

  /* Déclenche les rappels à l'heure choisie, une fois par jour, tant que l'app est ouverte. */
  const latest = useRef({ reminders, done, posts, stage })
  const fired = useRef(new Set<string>())
  useEffect(() => {
    latest.current = { reminders, done, posts, stage }
  })
  useEffect(() => {
    if (capture) return
    const check = () => {
      const { reminders: r, done: d, stage: s } = latest.current
      if (s !== 'app') return
      const time = nowHHMM()
      const today = new Date().toDateString()
      const once = (kind: ReminderKind, run: () => void) => {
        const key = `${today}-${kind}-${time}`
        if (fired.current.has(key)) return
        fired.current.add(key)
        run()
      }
      if (r.daily && r.dailyTime === time && !d.has('today')) once('daily', () => notify(reminderNotification('daily')))
      if (r.challenge && r.challengeTime === time) once('challenge', () => notify(reminderNotification('challenge')))
    }
    check()
    const id = setInterval(check, 5000)
    return () => clearInterval(id)
    // notify et reminderNotification ne lisent que des setters d'état.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [capture])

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
    setWallFilter('all')
    setTestimoniesOpen(false)
  }

  /* Bannière dans l'app, ou vraie notification du navigateur si l'app est en arrière-plan et autorisée. */
  function notify(n: AppNotification) {
    if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
      try {
        const system = new Notification(n.title, { body: n.body, icon: '/icon.svg' })
        system.onclick = () => {
          window.focus()
          n.action?.()
        }
        return
      } catch {
        // Certains navigateurs mobiles refusent ce constructeur : on garde la bannière.
      }
    }
    setNotification(n)
  }

  function askNotifications() {
    if ('Notification' in window && Notification.permission === 'default') void Notification.requestPermission()
  }

  function reminderNotification(kind: ReminderKind): AppNotification {
    return kind === 'daily'
      ? {
          title: 'Ton rendez-vous du jour',
          body: 'C’est l’heure de ton rendez-vous avec Dieu 🙏',
          action: () => {
            changeTab('today')
            setFlowId('today')
          },
        }
      : {
          title: 'Ton défi du jour',
          body: `N’oublie pas de vivre ton défi : ${findMeditation('today').challenge}`,
          action: () => changeTab('today'),
        }
  }

  /* Crée le message du mur lié à une prière du journal, puis simule un premier soutien. */
  function publishPrayer(prayer: Pick<Prayer, 'id' | 'title' | 'detail' | 'answered'>) {
    const postId = `s${Date.now()}`
    setPosts((list) => [
      {
        id: postId,
        author: user.firstName,
        country: COUNTRIES.find((c) => c.id === user.countryId)!.name,
        time: 'à l’instant',
        avatar: user.avatar,
        text: prayer.detail ? `${prayer.title} : ${prayer.detail}` : prayer.title,
        count: 0,
        prayed: false,
        mine: true,
        prayerId: prayer.id,
        answered: prayer.answered,
      },
      ...list,
    ])
    setPrayers((list) => list.map((p) => (p.id === prayer.id ? { ...p, postId } : p)))
    setToast('Ta prière est sur le mur 🙏')
    setTimeout(() => {
      if (!latest.current.posts.some((p) => p.id === postId)) return
      setPosts((list) => list.map((p) => (p.id === postId ? { ...p, count: p.count + 1 } : p)))
      if (latest.current.reminders.community) {
        const friend = PRAYER_FRIENDS[Math.floor(Math.random() * PRAYER_FRIENDS.length)]
        notify({
          title: 'Mur d’encouragement',
          body: `${friend} prie avec toi 🙏`,
          action: () => openMyPrayers(),
        })
      }
    }, 8000)
  }

  function openMyPrayers() {
    changeTab('community')
    setWallFilter('mine')
  }

  function removePost(id: string) {
    setPosts((list) => list.filter((p) => p.id !== id))
    setPrayers((list) => list.map((p) => (p.postId === id ? { ...p, postId: undefined } : p)))
    setToast('Retirée du mur. Elle reste dans ton journal.')
  }

  /* Remet l'app à l'état voulu quand on change de personne. */
  function loadPerson(person: AppUser, data: { streak: number; done: Set<string>; reflections: Record<string, string>; entries: JournalEntry[]; prayers: Prayer[] }) {
    setUser(person)
    setStreak(data.streak)
    setDone(data.done)
    setReflections(data.reflections)
    setBookAnswers({})
    setEntries(data.entries)
    setPrayers(data.prayers)
    setPosts(POSTS)
    setSegment('reflections')
    setAppearance('light')
    setVersion('LSG')
    setReminders(DEFAULT_REMINDERS)
    setNotification(null)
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
      { firstName, lastName: '', countryId, hasAccount: false, history: false },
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

  /* Réaction à un sujet de prière du mur (comme sur WhatsApp) : une seule par personne ;
     toucher la même réaction la retire, en toucher une autre la remplace. */
  function reactTo(id: string, emoji: string) {
    setPosts((list) =>
      list.map((p) => {
        if (p.id !== id) return p
        const reactions = { ...(p.reactions ?? {}) }
        if (p.myReaction) {
          reactions[p.myReaction] = (reactions[p.myReaction] ?? 1) - 1
          if (reactions[p.myReaction] <= 0) delete reactions[p.myReaction]
        }
        const next = p.myReaction === emoji ? undefined : emoji
        if (next) reactions[next] = (reactions[next] ?? 0) + 1
        return { ...p, reactions, myReaction: next }
      }),
    )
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

  /* Une pensée écrite ou vocale part tout de suite au journal. */
  function sendThought(id: string, thought: { text: string } | { audio: string; duration: string }) {
    const m = findMeditation(id)
    const isText = 'text' in thought
    const entry: JournalEntry = {
      ...entryFor(m, isText ? thought.text : 'Note vocale'),
      id: `t${Date.now()}`,
      chip: isText ? undefined : { kind: 'audio', duration: thought.duration, src: thought.audio },
    }
    setEntries((list) => [entry, ...list].sort((a, b) => order(b) - order(a)))
    setReflections((r) => ({ ...r, [id]: isText ? thought.text : `Note vocale · ${thought.duration}` }))
  }

  /* Les réponses de RDV The Book forment une seule entrée du journal, mise à jour à chaque enregistrement. */
  /* Versets surlignés ou gardés pendant « Lis ta Bible » : ils rejoignent la réflexion du jour. */
  function saveVerses(id: string, verses: { ref: string; text: string }[]) {
    const m = findMeditation(id)
    const entryId = `verses-${id}`
    setEntries((list) => {
      const others = list.filter((e) => e.id !== entryId)
      if (!verses.length) return others
      const entry: JournalEntry = { ...entryFor(m, ''), id: entryId, verses }
      return [entry, ...others].sort((a, b) => order(b) - order(a))
    })
  }

  function saveBookAnswers(id: string, answers: string[]) {
    const m = findMeditation(id)
    const content = stepContent(m)
    const entryId = `book-${id}`
    const filled = content.bookQuestions.map((question, i) => ({ question, answer: answers[i] ?? '' })).filter((a) => a.answer)
    setBookAnswers((all) => ({ ...all, [id]: answers }))
    setEntries((list) => {
      const others = list.filter((e) => e.id !== entryId)
      if (!filled.length) return others
      const entry: JournalEntry = { ...entryFor(m, ''), id: entryId, answers: filled, bookPage: content.bookPage }
      return [entry, ...others].sort((a, b) => order(b) - order(a))
    })
  }

  function completeFlow(id: string) {
    const m = findMeditation(id)
    if (!done.has(id)) {
      setDone((prev) => new Set(prev).add(id))
      if (id === 'today') {
        setStreak((n) => n + 1)
        // Première méditation d'un nouveau venu : le bon moment pour proposer le compte.
        if (!user.hasAccount) setAccount({ mode: 'signup', reason: 'streak' })
      }
    }
    setFlowId(null)
    setFlowStep(0)
    if (id !== 'today') setToast(`« ${m.title} » est rattrapée ✓`)
  }

  const screen = (
    <div
      id={capture ? 'capture-root' : undefined}
      className={cn(
        // --status : hauteur de la barre d'état. 47 px dans le cadre de démonstration (fausse barre « 09:41 »),
        // presque rien sur un vrai téléphone, où le navigateur affiche déjà la sienne.
        capture
          ? 'relative min-h-[844px] w-[390px] overflow-hidden [--status:47px]'
          : 'relative h-full w-full overflow-hidden [--status:calc(env(safe-area-inset-top,0px)+6px)] lg:[--status:47px]',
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
            countryId={user.countryId}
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
            onSharePrayer={(id) => {
              const prayer = prayers.find((p) => p.id === id)!
              withAccount('community', () => publishPrayer(prayer))
            }}
            onOpenWall={openMyPrayers}
            prayingCount={Object.fromEntries(posts.map((p) => [p.id, p.count]))}
            onToggleAnswered={(id) => {
              const prayer = prayers.find((p) => p.id === id)!
              const answered = !prayer.answered
              setPrayers((list) =>
                list.map((p) => (p.id === id ? { ...p, answered, since: answered ? 'Exaucée aujourd’hui' : 'Depuis aujourd’hui' } : p)),
              )
              // Le mur suit le journal : la communauté voit la prière exaucée.
              setPosts((list) => list.map((p) => (p.prayerId === id ? { ...p, answered } : p)))
              if (answered) setToast(prayer.postId ? 'Amen ! La communauté le voit sur le mur 🙌' : 'Amen ! Gloire à Dieu 🙌')
            }}
            onOpenDay={setDetailId}
            onToast={setToast}
          />
        )}
        {tab === 'archives' && <ArchivesScreen dark={dark} history={user.history} isDone={isDone} onOpenDay={setDetailId} />}
        {tab === 'community' && (
          <CommunityScreen
            dark={dark}
            // Sarah ouvre sur le Togo comme sur la maquette, tant qu'elle n'a pas changé de pays.
            initialCountry={user.history && user.countryId === SARAH.countryId ? 'togo' : user.countryId}
            initialWallFilter={wallFilter}
            firstName={user.firstName}
            onHidePost={(id) => {
              setPosts((list) => list.filter((p) => p.id !== id))
              setToast('Message masqué')
            }}
            onReportPost={(id) => {
              // Le signalement part à l'équipe (page Communauté) ; le message disparaît pour la personne qui signale.
              reportPost(id)
              setPosts((list) => list.filter((p) => p.id !== id))
              setToast('Merci, ce message est signalé à l’équipe de ta Ligue')
            }}
            onRemovePost={removePost}
            onOpenTestimonies={() => setTestimoniesOpen(true)}
            posts={posts.filter((p) => !wall.removed[p.id])}
            onTogglePray={(id) => withAccount('community', () => togglePray(id))}
            onReact={(id, emoji) => withAccount('community', () => reactTo(id, emoji))}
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
          answers={entries.find((e) => e.id === `book-${detailId}`)?.answers}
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
          dailyReminder={{ on: reminders.daily, time: reminders.dailyTime }}
          challengeReminder={{ on: reminders.challenge, time: hourLabel(reminders.challengeTime) }}
          onChallengeReminder={(on) => {
            if (on) askNotifications()
            setReminders((r) => ({ ...r, challenge: on }))
          }}
          streak={isDone('today') ? streak : streak + 1}
          defaultVersion={version}
          onEndReached={() => {}}
          onClose={() => {
            setFlowId(null)
            setFlowStep(0)
          }}
          bookAnswers={bookAnswers[flowId]}
          onSaveBookAnswers={(answers) => saveBookAnswers(flowId, answers)}
          onVerses={(verses) => saveVerses(flowId, verses)}
          countryId={user.countryId}
          bookReading={bookReading[flowId] ?? null}
          onBookReading={(value) =>
            setBookReading((all) => {
              const { [flowId]: _old, ...rest } = all
              return value ? { ...rest, [flowId]: value } : rest
            })
          }
          thoughts={entries.filter((e) => e.medId === flowId && !e.answers && e.id.startsWith('t'))}
          onSendThought={(thought) => sendThought(flowId, thought)}
          onComplete={() => completeFlow(flowId)}
        />
      )}

      {sheet === 'note' && (
        <NoteSheet
          dark={dark}
          onClose={() => setSheet(null)}
          onToast={setToast}
          onSave={(text, voice) => {
            setEntries((list) => [
              {
                id: `n${Date.now()}`,
                weekday: 'Ven.',
                day: 4,
                month: 'Septembre 2026',
                ref: 'Note personnelle',
                quote: text || 'Note vocale',
                body: '',
                chip: voice ? { kind: 'audio', duration: voice.duration, src: voice.audio } : undefined,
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
          onSave={(title, detail, share) => {
            const prayer: Prayer = { id: `p${Date.now()}`, title, detail, since: 'Depuis aujourd’hui', answered: false }
            setPrayers((list) => [prayer, ...list])
            setSheet(null)
            setToast('Prière ajoutée à ton journal 🙏')
            if (share) withAccount('community', () => publishPrayer(prayer))
          }}
        />
      )}
      {sheet === 'post' && (
        <PostSheet
          dark={dark}
          onClose={() => setSheet(null)}
          onPublish={(text) => {
            // Une prière écrite sur le mur se retrouve aussi dans le journal.
            const prayer: Prayer = { id: `p${Date.now()}`, title: text, detail: '', since: 'Depuis aujourd’hui', answered: false }
            setPrayers((list) => [prayer, ...list])
            publishPrayer(prayer)
            setSheet(null)
          }}
        />
      )}
      {sheet === 'profile' && (
        <ProfileSheet
          dark={dark}
          user={user}
          onSaveProfile={(changes) => {
            setUser((u) => ({ ...u, ...changes }))
            // Les prières déjà sur le mur prennent le nouveau nom, pays et photo.
            const country = COUNTRIES.find((c) => c.id === changes.countryId)!.name
            setPosts((list) => list.map((p) => (p.mine ? { ...p, author: changes.firstName, country, avatar: changes.avatar } : p)))
          }}
          onNavigate={changeTab}
          onTryReminder={(kind) => {
            setToast(null)
            setNotification(reminderNotification(kind))
          }}
          onAskNotifications={askNotifications}
          onCreateAccount={() => {
            setSheet(null)
            setAccount({ mode: 'signup', reason: 'profile' })
          }}
          onLogout={() => backToWelcome('Tu es déconnecté·e. À bientôt !')}
          onDeleteAccount={() => backToWelcome(user.hasAccount ? 'Ton compte a été supprimé' : 'Tes données ont été effacées')}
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
      {testimoniesOpen && <TestimonyList dark={dark} onPlay={setVideoId} onClose={() => setTestimoniesOpen(false)} />}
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
      {notification && !toast && (
        <NotificationBanner
          title={notification.title}
          body={notification.body}
          dark={dark}
          onOpen={() => {
            const action = notification.action
            setNotification(null)
            action?.()
          }}
        />
      )}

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
