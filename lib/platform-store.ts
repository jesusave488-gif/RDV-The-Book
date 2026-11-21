'use client'

import { useCallback, useEffect, useState } from 'react'
import { ALL_MEDITATIONS, type Meditation, type Verse } from '@/lib/mobile-app-data'

/* Plateforme éditoriale : une méditation par jour, avec exactement les champs que
   l'app affiche. Sans serveur, les modifications de l'équipe sont gardées dans ce
   navigateur (localStorage). La démo se passe le vendredi 4 septembre 2026. */

export const DEMO_TODAY = '2026-09-04'

/* Circuit : à rédiger → brouillon → à relire → (à corriger → à relire) → programmée → publiée. */
export type DayStatus = 'published' | 'scheduled' | 'review' | 'changes' | 'draft' | 'todo'

export const STATUS: Record<DayStatus, { label: string; dot: string; text: string; tint: string }> = {
  published: { label: 'Publiée', dot: '#12C981', text: 'var(--green-text)', tint: 'var(--tint-green)' },
  scheduled: { label: 'Programmée', dot: '#0168FF', text: 'var(--blue-text)', tint: 'var(--tint-blue)' },
  review: { label: 'À relire', dot: '#8B5CF6', text: 'var(--purple-text)', tint: 'var(--tint-purple)' },
  changes: { label: 'À corriger', dot: '#E5484D', text: 'var(--red-text)', tint: 'var(--tint-red)' },
  draft: { label: 'Brouillon', dot: '#FF9F0A', text: 'var(--orange-text)', tint: 'var(--tint-orange)' },
  todo: { label: 'À rédiger', dot: '#A0AABB', text: 'var(--grey-text)', tint: 'var(--tint-grey)' },
}

/* Ce que le relecteur relit, partie par partie : chaque élément se coche, et peut recevoir une remarque. */
export type ReviewField = 'title' | 'hook' | 'image' | 'prayer' | 'passage' | 'commentary' | 'authorVerse' | 'bookPage' | 'questions' | 'challenge' | 'story'

export type ReviewNote = { id: string; field: ReviewField; text: string; by: string; at: number; done?: boolean }

export type Review = {
  sentBy?: string
  sentAt?: number
  /* Éléments déjà relus par le relecteur. */
  checked: ReviewField[]
  notes: ReviewNote[]
}

export type HistoryItem = { at: number; by: string; text: string }

export type DayDraft = {
  date: string
  status: DayStatus
  author: string
  /* Carte du jour */
  title: string
  hook: string
  image: string
  /* 1 · Fais une pause */
  prayer: string
  /* 2 · Lis ta Bible */
  passage: string
  keyVerse: number | null
  /* 3 · Médite */
  commentary: string
  authorVerse: string
  bookPage: string
  questions: [string, string]
  /* 4 · Vis-le */
  challenge: string
  storyVerse: string
  storyRef: string
  updatedAt?: number
  /* Relecture en cours ou passée, et ce qui est arrivé à la méditation. */
  review?: Review
  history?: HistoryItem[]
}

/* ---------------- Dates ---------------- */

const WEEKDAYS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
const WEEKDAYS_SHORT = ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.']
export const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

export const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
export function parseIso(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  return { y, m: m - 1, d, weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay() }
}
export function addDays(date: string, n: number) {
  const { y, m, d } = parseIso(date)
  const t = new Date(Date.UTC(y, m, d + n))
  return iso(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())
}
export function longDate(date: string) {
  const { m, d, weekday } = parseIso(date)
  return `${WEEKDAYS[weekday]} ${d === 1 ? '1er' : d} ${MONTHS[m]}`
}
export function shortDate(date: string) {
  const { m, d, weekday } = parseIso(date)
  return `${WEEKDAYS_SHORT[weekday]} ${d} ${MONTHS_SHORT[m]}`
}

/* ---------------- Bible (démo) ----------------
   Sur la vraie plateforme, les 3 versions sont importées une fois avec l'accord des éditeurs,
   et le texte se remplit à partir de la référence. Ici, quelques passages de démonstration. */

const EXTRA_PASSAGES: Record<string, Verse[]> = {
  'Galates 5.22-23': [
    { n: 22, t: 'Mais le fruit de l’Esprit, c’est l’amour, la joie, la paix, la patience, la bonté, la bénignité, la fidélité,' },
    { n: 23, t: 'la douceur, la tempérance ; la loi n’est pas contre ces choses.' },
  ],
  'Matthieu 11.28-30': [
    { n: 28, t: 'Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos.' },
    { n: 29, t: 'Prenez mon joug sur vous et recevez mes instructions, car je suis doux et humble de cœur ; et vous trouverez du repos pour vos âmes.' },
    { n: 30, t: 'Car mon joug est doux, et mon fardeau léger.' },
  ],
  'Josué 1.8': [
    { n: 8, t: 'Que ce livre de la loi ne s’éloigne point de ta bouche ; médite-le jour et nuit, pour agir fidèlement selon tout ce qui y est écrit ; car c’est alors que tu auras du succès dans tes entreprises, c’est alors que tu réussiras.' },
  ],
  'Jacques 1.2-5': [
    { n: 2, t: 'Mes frères, regardez comme un sujet de joie complète les diverses épreuves auxquelles vous pouvez être exposés,' },
    { n: 3, t: 'sachant que l’épreuve de votre foi produit la patience.' },
    { n: 4, t: 'Mais il faut que la patience accomplisse parfaitement son œuvre, afin que vous soyez parfaits et accomplis, sans faillir en rien.' },
    { n: 5, t: 'Si quelqu’un d’entre vous manque de sagesse, qu’il la demande à Dieu, qui donne à tous simplement et sans reproche, et elle lui sera donnée.' },
  ],
}

const normalizeRef = (r: string) => r.trim().replace(/\s+/g, ' ').replace(/[:,]/g, '.').toLowerCase()

export function lookupPassage(ref: string): Verse[] | null {
  const key = normalizeRef(ref)
  if (!key) return null
  for (const m of ALL_MEDITATIONS) if (normalizeRef(m.passage) === key) return m.verses
  for (const [k, v] of Object.entries(EXTRA_PASSAGES)) if (normalizeRef(k) === key) return v
  return null
}

export const DEMO_PASSAGES = [...new Set([...ALL_MEDITATIONS.map((m) => m.passage), ...Object.keys(EXTRA_PASSAGES)])]

/* ---------------- Données de démonstration ---------------- */

const empty = (date: string): DayDraft => ({
  date,
  status: 'todo',
  author: '',
  title: '',
  hook: '',
  image: '',
  prayer: '',
  passage: '',
  keyVerse: null,
  commentary: '',
  authorVerse: '',
  bookPage: '',
  questions: ['', ''],
  challenge: '',
  storyVerse: '',
  storyRef: '',
})

function fromMeditation(date: string, m: Meditation, status: DayStatus, author: string): DayDraft {
  const key = m.verses.find((v) => m.keyVerse.ref.endsWith(`.${v.n}`)) ?? m.verses[0]
  return {
    date,
    status,
    author,
    title: m.title,
    hook: m.hook,
    image: m.image,
    prayer: m.prayerStart,
    passage: m.passage,
    keyVerse: key?.n ?? null,
    commentary: m.authorWord ?? m.commentary,
    authorVerse: m.authorVerse ?? `« ${m.keyVerse.text} »`,
    bookPage: String(m.bookPage ?? 24),
    questions: [m.bookQuestions?.[0] ?? m.question, m.bookQuestions?.[1] ?? ''],
    challenge: m.challenge,
    storyVerse: m.storyVerse?.text ?? `« ${m.keyVerse.text} »`,
    storyRef: m.storyVerse?.ref ?? m.keyVerse.ref,
  }
}

const AUTHORS = ['Pasteur Daniel K.', 'Esther N.', 'Samuel A.', 'Ruth B.']

/* Août 1-25 : méditations publiées (titres de démonstration). */
const AUGUST: [string, string][] = [
  ['Un nouveau mois avec Dieu', 'Lamentations 3.22-23'],
  ['La lumière du monde', 'Jean 8.12'],
  ['Marcher par la foi', '2 Corinthiens 5.7'],
  ['Le bon berger', 'Jean 10.11'],
  ['Une source d’eau vive', 'Jean 4.13-14'],
  ['Ne crains pas', 'Ésaïe 41.10'],
  ['Le pardon libère', 'Matthieu 18.21-22'],
  ['Choisir la joie', 'Philippiens 4.4'],
  ['Le sel de la terre', 'Matthieu 5.13'],
  ['La force dans la faiblesse', '2 Corinthiens 12.9'],
  ['Aimer en actes', '1 Jean 3.18'],
  ['La graine de moutarde', 'Matthieu 13.31-32'],
  ['Un cœur reconnaissant', '1 Thessaloniciens 5.18'],
  ['Le Dieu qui voit', 'Genèse 16.13'],
  ['Bâtir sur le roc', 'Matthieu 7.24-25'],
  ['La parole qui éclaire', 'Psaume 119.105'],
  ['Servir les autres', 'Marc 10.45'],
  ['La paix de Jésus', 'Jean 14.27'],
  ['Courir avec persévérance', 'Hébreux 12.1-2'],
  ['L’ami fidèle', 'Proverbes 17.17'],
  ['Demander la sagesse', 'Jacques 1.5'],
  ['Une nouvelle création', '2 Corinthiens 5.17'],
  ['Le fils prodigue', 'Luc 15.20'],
  ['Être lumière', 'Matthieu 5.14-16'],
  ['Il prend soin de toi', '1 Pierre 5.7'],
]
const IMAGES = ['/thumb-leaves.png', '/hero-pastoral-bg.jpg', '/hero-warm-dawn.jpg', '/thumb-path.png', '/hero-warm-hills.jpg', '/thumb-water.png', '/step-4-vis-le.jpg', '/hero-dawn-bg.jpg', '/thumb-sunrise.png']

export const IMAGE_LIBRARY = ['/app/today-hero.jpg', ...IMAGES, '/step-1-pause.jpg', '/step-2-bible.jpg', '/step-3-medite.jpg']

/* Contenu des jours à venir (5 → 9 septembre). Le 9 est un brouillon : il lui manque la fin. */
const NEXT_CONTENT: Record<number, Partial<DayDraft>> = {
  5: {
    hook: 'Tu essaies d’être patient, bon, joyeux… et tu t’épuises ? Le fruit ne se fabrique pas, il pousse.',
    prayer: 'Saint-Esprit, je ne peux pas produire ce fruit tout seul. Fais-le grandir en moi aujourd’hui. Amen.',
    commentary: 'Paul parle du fruit de l’Esprit, au singulier : un seul fruit aux neuf saveurs. Il ne s’agit pas d’une liste de vertus à cocher, mais de la vie de Jésus qui grandit en toi quand tu restes près de lui.',
    authorVerse: '« Le fruit de l’Esprit, c’est l’amour, la joie, la paix… »',
    bookPage: '25',
    questions: ['Quelle saveur du fruit de l’Esprit te manque le plus en ce moment ?', 'Où as-tu vu Dieu produire en toi ce que tu n’arrivais pas à faire ?'],
    challenge: 'Choisis une personne qui t’agace et pose envers elle un geste de bonté aujourd’hui.',
    storyVerse: '« Le fruit de l’Esprit, c’est l’amour, la joie, la paix. »',
    storyRef: 'Galates 5.22',
  },
  6: {
    hook: 'Fatigué avant même que la semaine commence ? Jésus n’ajoute pas un poids : il t’offre du repos.',
    prayer: 'Jésus, je viens à toi avec ma fatigue. Je dépose ce qui m’alourdit. Donne-moi ton repos. Amen.',
    commentary: 'Le joug est la pièce de bois qui relie deux bœufs pour tirer ensemble. Jésus ne te demande pas de porter seul : il marche à côté de toi et prend la plus grande part de la charge.',
    authorVerse: '« Venez à moi, vous tous qui êtes fatigués et chargés. »',
    bookPage: '26',
    questions: ['Qu’est-ce qui te fatigue le plus cette semaine ?', 'Que signifierait, pour toi, porter ce poids avec Jésus plutôt que seul ?'],
    challenge: 'Prends ce soir dix minutes sans écran pour te reposer devant Dieu.',
    storyVerse: '« Venez à moi… et je vous donnerai du repos. »',
    storyRef: 'Matthieu 11.28',
  },
  7: {
    hook: 'Une nouvelle semaine commence. Et si une seule parole de Dieu pouvait t’accompagner jusqu’à vendredi ?',
    prayer: 'Seigneur, que ta Parole reste sur mes lèvres et dans mon cœur toute cette semaine. Amen.',
    commentary: 'Méditer, dans la Bible, c’est murmurer un texte encore et encore, comme on mâche un aliment pour en tirer toute la saveur. Une seule phrase gardée toute la semaine peut changer ta façon d’agir.',
    authorVerse: '« Médite-le jour et nuit. »',
    bookPage: '27',
    questions: ['Quel verset aimerais-tu garder avec toi cette semaine ?', 'À quel moment de ta journée pourrais-tu le relire ?'],
    challenge: 'Écris un verset sur un papier ou en fond d’écran, et relis-le trois fois aujourd’hui.',
    storyVerse: '« Médite-le jour et nuit. »',
    storyRef: 'Josué 1.8',
  },
  8: {
    hook: 'Une épreuve, un sujet de joie ? Jacques ose le dire. Il ne nie pas la douleur, il montre ce qu’elle peut faire grandir.',
    prayer: 'Seigneur, dans ce qui est difficile pour moi, donne-moi ta sagesse et ta patience. Amen.',
    commentary: 'Jacques ne dit pas que l’épreuve est bonne en soi, mais qu’elle peut produire en toi une patience solide. Et si tu manques de sagesse pour la traverser, tu peux la demander : Dieu la donne sans reproche.',
    authorVerse: '« Si quelqu’un manque de sagesse, qu’il la demande à Dieu. »',
    bookPage: '28',
    questions: ['Quelle épreuve traverses-tu en ce moment ?', 'De quelle sagesse as-tu besoin pour la vivre avec Dieu ?'],
    challenge: 'Demande à Dieu, en une phrase, la sagesse pour une décision précise de ta journée.',
    storyVerse: '« Dieu donne à tous simplement et sans reproche. »',
    storyRef: 'Jacques 1.5',
  },
  9: {
    hook: 'Les soucis tournent en boucle dans ta tête ? Paul te propose de les transformer en prière, un par un.',
    prayer: 'Seigneur, voici ce qui m’inquiète ce matin. Je te le confie. Amen.',
    commentary: 'Paul n’écrit pas « ne pense plus à tes problèmes », mais « fais-les connaître à Dieu ». La prière ne supprime pas toujours la difficulté : elle change le cœur qui la traverse, et la paix de Dieu vient le garder.',
    authorVerse: '« Ne vous inquiétez de rien. »',
    bookPage: '29',
  },
}

function seed(): Record<string, DayDraft> {
  const days: Record<string, DayDraft> = {}
  // Jours connus de l'app (26 août → 4 septembre).
  ALL_MEDITATIONS.forEach((m, i) => {
    const date = iso(2026, m.monthShort === 'août' ? 7 : 8, m.day)
    days[date] = fromMeditation(date, m, 'published', AUTHORS[i % AUTHORS.length])
  })
  AUGUST.forEach(([title, passage], i) => {
    const date = iso(2026, 7, i + 1)
    const base = ALL_MEDITATIONS[i % ALL_MEDITATIONS.length]
    days[date] = { ...fromMeditation(date, base, 'published', AUTHORS[i % AUTHORS.length]), title, passage, keyVerse: null, image: IMAGES[i % IMAGES.length] }
  })
  // Les jours suivants, à différents stades.
  const next: [number, DayStatus, string, string, string][] = [
    [5, 'scheduled', 'Porter du fruit', 'Galates 5.22-23', 'Pasteur Daniel K.'],
    [6, 'scheduled', 'Le repos qui restaure', 'Matthieu 11.28-30', 'Esther N.'],
    [7, 'review', 'Une parole pour la semaine', 'Josué 1.8', 'Esther N.'],
    [8, 'changes', 'Courage dans l’épreuve', 'Jacques 1.2-5', 'Esther N.'],
    [9, 'draft', 'La prière qui change', 'Philippiens 4.6-7', 'Samuel A.'],
  ]
  next.forEach(([d, status, title, passage, author], i) => {
    const date = iso(2026, 8, d)
    const verses = lookupPassage(passage)
    days[date] = {
      ...empty(date),
      ...NEXT_CONTENT[d],
      status,
      author,
      title,
      passage,
      keyVerse: verses?.[0]?.n ?? null,
      image: IMAGES[(i + 2) % IMAGES.length],
      ...REVIEW_DEMO[d],
    }
  })
  return days
}

/* Démo de relecture : le 7 attend le relecteur, le 8 lui a été renvoyé avec deux remarques. */
const T = (day: number, h: number, m: number) => Date.UTC(2026, 8, day, h - 1, m) // heure de Cotonou (UTC+1)
const REVIEW_DEMO: Record<number, Partial<DayDraft>> = {
  7: {
    review: { sentBy: 'Esther N.', sentAt: T(3, 18, 42), checked: [], notes: [] },
    history: [
      { at: T(2, 9, 15), by: 'Esther N.', text: 'a commencé la rédaction' },
      { at: T(3, 18, 42), by: 'Esther N.', text: 'a envoyé la méditation en relecture' },
    ],
  },
  8: {
    review: {
      sentBy: 'Esther N.',
      sentAt: T(3, 11, 5),
      checked: ['title', 'hook', 'image', 'prayer', 'passage', 'authorVerse', 'bookPage', 'questions', 'story'],
      notes: [
        { id: 'n1', field: 'commentary', text: 'Le commentaire est un peu long pour le téléphone : peux-tu le raccourcir à 3 phrases ?', by: 'Ruth B.', at: T(4, 8, 20) },
        { id: 'n2', field: 'challenge', text: 'Le défi gagnerait à être plus concret : quelle décision précise ?', by: 'Ruth B.', at: T(4, 8, 24) },
      ],
    },
    history: [
      { at: T(1, 16, 0), by: 'Esther N.', text: 'a commencé la rédaction' },
      { at: T(3, 11, 5), by: 'Esther N.', text: 'a envoyé la méditation en relecture' },
      { at: T(4, 8, 25), by: 'Ruth B.', text: 'a renvoyé la méditation avec 2 remarques' },
    ],
  },
}

export const REVIEW_FIELDS: { id: ReviewField; section: SectionId; label: string }[] = [
  { id: 'title', section: 'card', label: 'Titre' },
  { id: 'hook', section: 'card', label: 'Accroche' },
  { id: 'image', section: 'card', label: 'Image' },
  { id: 'prayer', section: 'pause', label: 'Prière du jour' },
  { id: 'passage', section: 'bible', label: 'Passage et verset clé' },
  { id: 'commentary', section: 'medite', label: 'Commentaire du jour' },
  { id: 'authorVerse', section: 'medite', label: 'Verset de l’auteur' },
  { id: 'bookPage', section: 'medite', label: 'Page de RDV The Book' },
  { id: 'questions', section: 'medite', label: 'Questions du livre' },
  { id: 'challenge', section: 'vis', label: 'Défi du jour' },
  { id: 'story', section: 'vis', label: 'Verset à partager' },
]

export const openNotes = (d: DayDraft) => (d.review?.notes ?? []).filter((n) => !n.done)

/* ---------------- Actions du circuit ---------------- */

const log = (d: DayDraft, by: string, text: string): HistoryItem[] => [...(d.history ?? []), { at: Date.now(), by, text }]

export function sendToReview(d: DayDraft, by: string): DayDraft {
  const again = d.status === 'changes'
  return {
    ...d,
    status: 'review',
    // Une nouvelle relecture repart de zéro ; les remarques corrigées restent dans l'historique.
    review: { sentBy: by, sentAt: Date.now(), checked: [], notes: (d.review?.notes ?? []).map((n) => ({ ...n, done: true })) },
    history: log(d, by, again ? 'a corrigé et renvoyé la méditation en relecture' : 'a envoyé la méditation en relecture'),
  }
}

export function takeBack(d: DayDraft, by: string): DayDraft {
  return { ...d, status: 'draft', history: log(d, by, 'a repris la méditation en brouillon') }
}

export function returnToWriter(d: DayDraft, by: string): DayDraft {
  const n = openNotes(d).length
  return { ...d, status: 'changes', history: log(d, by, `a renvoyé la méditation avec ${n} remarque${n > 1 ? 's' : ''}`) }
}

export function validate(d: DayDraft, by: string): DayDraft {
  return { ...d, status: 'scheduled', history: log(d, by, 'a validé et programmé la méditation') }
}

export function toggleChecked(d: DayDraft, field: ReviewField): DayDraft {
  const r: Review = d.review ?? { checked: [], notes: [] }
  const checked = r.checked.includes(field) ? r.checked.filter((f) => f !== field) : [...r.checked, field]
  return { ...d, review: { ...r, checked } }
}

export function addNote(d: DayDraft, field: ReviewField, text: string, by: string): DayDraft {
  const r: Review = d.review ?? { checked: [], notes: [] }
  const note: ReviewNote = { id: `n${Date.now()}`, field, text, by, at: Date.now() }
  // Une remarque retire la coche : l'élément n'est plus « bon ».
  return { ...d, review: { ...r, checked: r.checked.filter((f) => f !== field), notes: [...r.notes, note] } }
}

export function setNoteDone(d: DayDraft, id: string, done: boolean): DayDraft {
  const r: Review = d.review ?? { checked: [], notes: [] }
  return { ...d, review: { ...r, notes: r.notes.map((n) => (n.id === id ? { ...n, done } : n)) } }
}

export function removeNote(d: DayDraft, id: string): DayDraft {
  const r: Review = d.review ?? { checked: [], notes: [] }
  return { ...d, review: { ...r, notes: r.notes.filter((n) => n.id !== id) } }
}

export function timeLabel(at: number) {
  const date = new Date(at)
  return `${date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Porto-Novo' })} à ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Porto-Novo' })}`
}

/* ---------------- Champs requis ---------------- */

export type SectionId = 'card' | 'pause' | 'bible' | 'medite' | 'vis'

export const SECTIONS: { id: SectionId; label: string; step?: number; color: string; tint: string }[] = [
  { id: 'card', label: 'Carte du jour', color: '#FF9F0A', tint: 'var(--tint-orange)' },
  { id: 'pause', label: 'Fais une pause', step: 1, color: '#0AA7AB', tint: 'var(--tint-teal)' },
  { id: 'bible', label: 'Lis ta Bible', step: 2, color: '#0168FF', tint: 'var(--tint-blue)' },
  { id: 'medite', label: 'Médite', step: 3, color: '#4F5BD5', tint: 'var(--tint-indigo)' },
  { id: 'vis', label: 'Vis-le', step: 4, color: '#12C981', tint: 'var(--tint-green)' },
]

export function missingFields(d: DayDraft): Record<SectionId, string[]> {
  const need = (ok: boolean, label: string) => (ok ? [] : [label])
  return {
    card: [...need(!!d.title.trim(), 'Titre'), ...need(!!d.hook.trim(), 'Accroche'), ...need(!!d.image, 'Image')],
    pause: need(!!d.prayer.trim(), 'Prière du jour'),
    bible: [...need(!!d.passage.trim(), 'Passage'), ...need(d.keyVerse !== null, 'Verset clé')],
    medite: [
      ...need(!!d.commentary.trim(), 'Commentaire du jour'),
      ...need(!!d.bookPage.trim(), 'Page du livre'),
      ...need(!!d.questions[0].trim(), 'Question du livre'),
    ],
    vis: [...need(!!d.challenge.trim(), 'Défi du jour'), ...need(!!d.storyVerse.trim() && !!d.storyRef.trim(), 'Verset à partager')],
  }
}

export const isComplete = (d: DayDraft) => Object.values(missingFields(d)).every((m) => m.length === 0)

/* ---------------- Aperçu : brouillon → méditation de l'app ---------------- */

export function toMeditation(d: DayDraft): Meditation {
  const { d: day, m, weekday } = parseIso(d.date)
  const verses = lookupPassage(d.passage) ?? (d.passage ? [{ n: 1, t: 'Le texte du passage apparaîtra ici, dans la version choisie par le jeune.' }] : [])
  const key = verses.find((v) => v.n === d.keyVerse)
  const ref = /^(.*?)\s+(\d+)(?:[.:].*)?$/.exec(d.passage.trim())
  return {
    id: `platform-${d.date}`,
    weekday: WEEKDAYS_SHORT[weekday],
    day,
    monthShort: MONTHS_SHORT[m],
    longDate: longDate(d.date),
    image: d.image || '/app/today-hero.jpg',
    passage: d.passage || 'Passage',
    version: 'Segond 21',
    title: d.title || 'Titre de la méditation',
    hook: d.hook || 'L’accroche apparaîtra ici.',
    verses: verses.length ? verses : [{ n: 1, t: 'Indiquez le passage pour afficher le texte biblique.' }],
    keyVerse: { ref: key && ref ? `${ref[1]} ${ref[2]}.${key.n}` : d.passage, text: key?.t ?? '' },
    prayerStart: d.prayer,
    question: d.questions[0],
    commentary: d.commentary,
    challenge: d.challenge || 'Le défi du jour apparaîtra ici.',
    prayerEnd: '',
    status: 'missed',
    authorWord: d.commentary || 'Le commentaire du jour apparaîtra ici.',
    authorVerse: d.authorVerse,
    bookPage: Number(d.bookPage) || undefined,
    bookQuestions: d.questions.filter((q) => q.trim()).length ? d.questions.filter((q) => q.trim()) : ['La question du livre apparaîtra ici.'],
    storyVerse: { text: d.storyVerse || '« Le verset à partager »', ref: d.storyRef || d.passage },
  }
}

/* ---------------- Stockage ---------------- */

const KEY = 'rdv-plateforme-jours-v1'
const EVENT = 'rdv-plateforme-change'

function readEdits(): Record<string, DayDraft> {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Record<string, DayDraft>) : {}
  } catch {
    return {}
  }
}

const SEED = seed()

/* Le jour publié automatiquement à 05:00 : tout jour programmé passé devient « Publiée ». */
function withAutoPublish(d: DayDraft): DayDraft {
  return d.status === 'scheduled' && d.date <= DEMO_TODAY ? { ...d, status: 'published' } : d
}

export function getDay(date: string, edits: Record<string, DayDraft> = readEdits()): DayDraft {
  return withAutoPublish(edits[date] ?? SEED[date] ?? empty(date))
}

export function saveDay(day: DayDraft) {
  const edits = readEdits()
  edits[day.date] = { ...day, updatedAt: Date.now() }
  try {
    localStorage.setItem(KEY, JSON.stringify(edits))
  } catch {
    // Stockage plein (image trop lourde) : la modification reste visible jusqu'au rechargement.
  }
  window.dispatchEvent(new Event(EVENT))
}

export function resetDemo() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignoré
  }
  window.dispatchEvent(new Event(EVENT))
}

/* Toutes les méditations, tenues à jour quand l'éditeur enregistre. */
export function usePlatformDays() {
  const [edits, setEdits] = useState<Record<string, DayDraft>>({})
  const [ready, setReady] = useState(false)
  const refresh = useCallback(() => {
    setEdits(readEdits())
    setReady(true)
  }, [])
  useEffect(() => {
    refresh()
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) refresh()
    }
    window.addEventListener(EVENT, refresh)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENT, refresh)
      window.removeEventListener('storage', onStorage)
    }
  }, [refresh])
  const day = useCallback((date: string) => getDay(date, edits), [edits])
  return { day, ready }
}

/* Part des champs requis déjà remplis (0 → 1). */
export function completion(d: DayDraft) {
  const total = 11
  const left = Object.values(missingFields(d)).flat().length
  return (total - left) / total
}

/* ---------------- Chiffres de démonstration ----------------
   Dans la vraie app, ce sont des comptages anonymes envoyés par les téléphones. */

export const WEEK_ACTIVITY: { date: string; started: number; finished: number }[] = [
  { date: '2026-08-29', started: 13120, finished: 10240 },
  { date: '2026-08-30', started: 11480, finished: 8610 },
  { date: '2026-08-31', started: 14310, finished: 11530 },
  { date: '2026-09-01', started: 14880, finished: 12020 },
  { date: '2026-09-02', started: 15120, finished: 12460 },
  { date: '2026-09-03', started: 14650, finished: 11990 },
  { date: '2026-09-04', started: 14850, finished: 12420 },
]

/* Ce qui attend l'équipe hors calendrier (pages Communauté à venir). */
export const COMMUNITY_TODO = { wall: 5, reported: 1, testimonies: 1 }

/* Jours (hors celui donné) où une photo a déjà servi : on évite qu'une image revienne trop souvent. */
export function usedOn(day: (date: string) => DayDraft, src: string, except?: string): string[] {
  if (!src) return []
  const out: string[] = []
  for (let date = '2026-08-01'; date <= '2026-12-31'; date = addDays(date, 1)) {
    if (date !== except && day(date).image === src) out.push(date)
  }
  return out
}
