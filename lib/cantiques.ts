'use client'

import { useCallback, useEffect, useState } from 'react'

/* Cantiques de l'étape « Fais une pause ».
   La plateforme choisit jusqu'à 4 cantiques ; l'app les propose pendant la pause et fait
   défiler leurs paroles pendant le chant. Sans serveur, la sélection et les paroles saisies
   par l'équipe sont gardées dans ce navigateur (localStorage), et les cantiques ajoutés
   dans IndexedDB : la plateforme et l'app partagent donc les mêmes données quand elles
   sont ouvertes sur le même site. */

/* Une ligne chantée. `t` = seconde où elle commence ; sans `t`, l'app la place d'elle-même
   entre ses voisines. Une ligne vide sépare deux couplets. */
export type LyricLine = { t?: number; text: string }

export type Cantique = {
  id: string
  /* Titre affiché aux jeunes. */
  title: string
  /* Interprète ou recueil. */
  subtitle: string
  src: string
  /* Durée en secondes. */
  duration: number
  lyrics?: LyricLine[]
  /* Auteur des paroles, affiché sous le titre pendant le chant. */
  lyricsBy?: string
  credit?: { text: string; license?: string; licenseUrl?: string; sourceUrl?: string }
  /* true pour un cantique ajouté depuis la plateforme. */
  custom?: boolean
  /* true quand les paroles viennent de la plateforme. */
  lyricsEdited?: boolean
}

const L = (t: number, text: string): LyricLine => ({ t, text })
const GAP: LyricLine = { text: '' }

/* Paroles d'Émile Bonnard (domaine public), calées sur l'enregistrement : 5 couplets. */
const QUEL_AMI: LyricLine[] = [
  L(13.2, 'Quel ami fidèle et tendre'),
  L(18.5, 'Nous avons en Jésus-Christ,'),
  L(25.6, 'Toujours prêt à nous entendre,'),
  L(31.4, 'À répondre à notre cri !'),
  L(37.6, 'Il connaît nos défaillances,'),
  L(43.5, 'Nos chutes de chaque jour.'),
  L(48.6, 'Sévère en ses exigences,'),
  L(55.1, 'Il est riche en son amour.'),
  GAP,
  L(61.1, 'Quel ami fidèle et tendre'),
  L(67.1, 'Nous avons en Jésus-Christ,'),
  L(73.6, 'Toujours prêt à nous comprendre'),
  L(77.5, 'Quand nous sommes en souci !'),
  L(85.8, 'Disons-lui toutes nos craintes,'),
  L(90.4, 'Ouvrons-lui tout notre cœur.'),
  L(97.6, 'Bientôt ses paroles saintes'),
  L(103.2, 'Nous rendront le vrai bonheur.'),
  GAP,
  L(109.6, 'Quel ami fidèle et tendre'),
  L(114.5, 'Nous avons en Jésus-Christ,'),
  L(121.8, 'Toujours prêt à nous défendre'),
  L(126.6, 'Quand nous presse l’ennemi !'),
  L(133.0, 'Il nous suit dans la mêlée,'),
  L(138.0, 'Nous entoure de ses bras,'),
  L(144.8, 'Et c’est lui qui tient l’épée'),
  L(151.0, 'Qui décide des combats.'),
  GAP,
  L(157.6, 'Quel ami fidèle et tendre'),
  L(162.5, 'Nous avons en Jésus-Christ,'),
  L(169.6, 'Toujours prêt à nous apprendre'),
  L(173.8, 'À vaincre en comptant sur lui !'),
  L(181.0, 'S’il nous voit vrais et sincères'),
  L(186.3, 'À chercher la sainteté,'),
  L(191.3, 'Il écoute nos prières,'),
  L(199.3, 'Il nous met en liberté.'),
  GAP,
  L(205.6, 'Quel ami fidèle et tendre'),
  L(211.3, 'Nous avons en Jésus-Christ,'),
  L(217.9, 'Bientôt il viendra nous prendre'),
  L(223.7, 'Pour être au ciel avec lui.'),
  L(230.0, 'Suivons donc l’étroite voie'),
  L(235.7, 'En comptant sur son secours ;'),
  L(239.7, 'Bientôt nous aurons la joie'),
  L(247.6, 'De vivre avec lui toujours !'),
]

/* Dans le medley d'Exo, « À toi la gloire » (Edmond Budry, domaine public) commence à 4:56.
   « À l'Agneau » est un chant récent : ses paroles ne sont pas reproduites. */
const refrain = (t: [number, number, number, number]): LyricLine[] => [
  L(t[0], 'À toi la gloire,'),
  L(t[1], 'Ô Ressuscité !'),
  L(t[2], 'À toi la victoire'),
  L(t[3], 'Pour l’éternité !'),
]
const A_TOI_LA_GLOIRE: LyricLine[] = [
  L(0, '♪ À l’Agneau'),
  GAP,
  ...refrain([296.3, 299.7, 302.5, 306.4]),
  GAP,
  ...refrain([315.2, 319.2, 322.4, 325.1]),
  L(328.3, 'Brillant de lumière,'),
  L(333.1, 'L’ange est descendu,'),
  L(336.5, 'Il roule la pierre'),
  L(339.2, 'Du tombeau vaincu.'),
  GAP,
  ...refrain([343.3, 346.0, 348.9, 352.8]),
  GAP,
  L(358.4, 'Vois-le paraître :'),
  L(362.0, 'C’est lui, c’est Jésus,'),
  L(364.3, 'Ton Sauveur, ton Maître !'),
  L(368.5, 'Oh ! ne doute plus !'),
  L(371.3, 'Sois dans l’allégresse,'),
  L(376.1, 'Peuple du Seigneur,'),
  L(377.8, 'Et redis sans cesse'),
  L(381.9, 'Que Christ est vainqueur !'),
  GAP,
  ...refrain([385.8, 388.5, 392.8, 395.5]),
  GAP,
  L(401, '♪ À l’Agneau (reprise)'),
]

/* Enregistrements fournis par l'équipe RDV pour le prototype.
   Les droits de diffusion restent à obtenir auprès des interprètes avant la publication de l'app.
   Les paroles protégées (chants récents) ne sont pas fournies : l'équipe les saisit sur la
   plateforme une fois l'accord obtenu. */
export const BUILT_IN_CANTIQUES: Cantique[] = [
  {
    id: 'grace-infinie',
    title: 'Grâce infinie',
    subtitle: 'Stéphane Quéry',
    src: '/app/cantiques/grace-infinie.mp3',
    duration: 297,
    credit: { text: '« Grâce infinie », interprété par Stéphane Quéry' },
  },
  {
    id: 'merci',
    title: 'Merci',
    subtitle: 'Rija Rasolondraibe',
    src: '/app/cantiques/merci.mp3',
    duration: 215,
    credit: { text: '« Merci », interprété par Rija Rasolondraibe' },
  },
  {
    id: 'quel-ami-fidele-et-tendre',
    title: 'Quel ami fidèle et tendre',
    subtitle: 'Cantique traditionnel',
    src: '/app/cantiques/quel-ami-fidele-et-tendre.mp3',
    duration: 255,
    lyrics: QUEL_AMI,
    lyricsBy: 'Paroles : Émile Bonnard',
    credit: { text: '« Quel ami fidèle et tendre » : paroles d’Émile Bonnard (domaine public), mélodie de Charles C. Converse' },
  },
  {
    id: 'a-l-agneau-a-toi-la-gloire',
    title: 'À l’Agneau · À toi la gloire',
    subtitle: 'Exo',
    src: '/app/cantiques/a-l-agneau-a-toi-la-gloire.mp3',
    duration: 535,
    lyrics: A_TOI_LA_GLOIRE,
    credit: { text: '« À l’Agneau » et « À toi la gloire », interprétés par Exo · paroles de « À toi la gloire » d’Edmond Budry (domaine public)' },
  },
]

export const PAUSE_MAX = 4
/* v2 : les chants ont remplacé les orgues ; l'ancienne sélection ne vaut plus. */
const SELECTION_KEY = 'rdv-pause-cantiques-v2'
const LAST_KEY = 'rdv-pause-dernier-cantique'
const LYRICS_KEY = 'rdv-cantiques-paroles-v1'
const CHANGE_EVENT = 'rdv-cantiques-change'
const DEFAULT_SELECTION = BUILT_IN_CANTIQUES.map((c) => c.id)

export const durationLabel = (s: number) => {
  const whole = Math.max(0, Math.round(s))
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Navigation privée ou stockage plein : la sélection reste valable pour cette visite.
  }
}

export function readPauseSelection(): string[] {
  const ids = readJson<string[] | null>(SELECTION_KEY, null)
  return Array.isArray(ids) ? ids.slice(0, PAUSE_MAX) : DEFAULT_SELECTION
}

export function savePauseSelection(ids: string[]) {
  writeJson(SELECTION_KEY, ids.slice(0, PAUSE_MAX))
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export const readLastCantique = () => readJson<string | null>(LAST_KEY, null)
export const saveLastCantique = (id: string | null) => writeJson(LAST_KEY, id)

/* ---------------- Paroles saisies sur la plateforme ---------------- */

type LyricsStore = Record<string, LyricLine[]>

const readLyricsStore = () => readJson<LyricsStore>(LYRICS_KEY, {})

/* Enregistre les paroles d'un cantique ; `null` revient aux paroles fournies. */
export function saveLyrics(id: string, lines: LyricLine[] | null) {
  const store = readLyricsStore()
  if (lines) store[id] = lines
  else delete store[id]
  writeJson(LYRICS_KEY, store)
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/* Texte collé (une ligne par ligne chantée, une ligne vide entre deux couplets) → paroles.
   Les temps déjà calés sont gardés pour les lignes identiques à la même place. */
export function parseLyrics(text: string, previous: LyricLine[] = []): LyricLine[] {
  const lines = text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.trim())
  // Pas plus d'une ligne vide d'affilée, ni au début ni à la fin.
  const clean: string[] = []
  for (const l of lines) {
    if (!l && (!clean.length || !clean[clean.length - 1])) continue
    clean.push(l)
  }
  while (clean.length && !clean[clean.length - 1]) clean.pop()
  return clean.map((text, i) => (previous[i]?.text === text && previous[i].t !== undefined ? { text, t: previous[i].t } : { text }))
}

export const lyricsToText = (lines: LyricLine[] = []) => lines.map((l) => l.text).join('\n')

/* Seconde de début de chaque ligne chantée (les lignes vides gardent -1).
   Les lignes sans temps sont réparties régulièrement entre leurs voisines calées ;
   sans aucun temps, les paroles occupent tout le chant, après une courte introduction. */
export function lyricTimes(lines: LyricLine[], duration: number): number[] {
  const sung = lines.map((l, i) => (l.text ? i : -1)).filter((i) => i >= 0)
  const times = lines.map(() => -1)
  const known = (i: number) => lines[i].t !== undefined && Number.isFinite(lines[i].t)
  const start = Math.min(8, duration * 0.05)
  const end = duration * 0.96
  let k = 0
  while (k < sung.length) {
    if (known(sung[k])) {
      times[sung[k]] = lines[sung[k]].t as number
      k += 1
      continue
    }
    // Suite de lignes sans temps : entre la précédente calée (ou le début) et la suivante calée (ou la fin).
    let j = k
    while (j < sung.length && !known(sung[j])) j += 1
    const from = k > 0 ? times[sung[k - 1]] : start
    const to = j < sung.length ? (lines[sung[j]].t as number) : end
    const count = j - k + (k > 0 ? 1 : 0)
    for (let n = k; n < j; n += 1) {
      const step = (n - k + (k > 0 ? 1 : 0)) / Math.max(1, count)
      times[sung[n]] = from + (to - from) * step
    }
    k = j
  }
  return times
}

/* Index de la ligne en cours (-1 avant la première). */
export function currentLyric(times: number[], time: number): number {
  let current = -1
  times.forEach((t, i) => {
    if (t >= 0 && t <= time + 0.15) current = i
  })
  return current
}

/* ---------------- Cantiques ajoutés par l'équipe (IndexedDB) ---------------- */

type StoredCantique = { id: string; title: string; subtitle: string; duration: number; blob: Blob; addedAt: number }

const DB_NAME = 'rdv-cantiques'
const STORE = 'cantiques'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' })
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function withStore<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb()
  try {
    return await new Promise<T>((resolve, reject) => {
      const req = run(db.transaction(STORE, mode).objectStore(STORE))
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  } finally {
    db.close()
  }
}

async function listStored(): Promise<StoredCantique[]> {
  try {
    const rows = await withStore<StoredCantique[]>('readonly', (s) => s.getAll() as IDBRequest<StoredCantique[]>)
    return rows.sort((a, b) => a.addedAt - b.addedAt)
  } catch {
    return []
  }
}

/* Lit la durée d'un fichier audio dans le navigateur. */
export function readAudioDuration(file: Blob): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const audio = new Audio()
    audio.preload = 'metadata'
    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(url)
      Number.isFinite(audio.duration) ? resolve(audio.duration) : reject(new Error('durée illisible'))
    }
    audio.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('fichier audio illisible'))
    }
    audio.src = url
  })
}

export async function addCustomCantique(file: File, title: string, subtitle: string): Promise<string> {
  const duration = await readAudioDuration(file)
  const id = `perso-${Date.now()}`
  const row: StoredCantique = { id, title, subtitle, duration, blob: file, addedAt: Date.now() }
  await withStore('readwrite', (s) => s.put(row))
  window.dispatchEvent(new Event(CHANGE_EVENT))
  return id
}

export async function removeCustomCantique(id: string) {
  await withStore('readwrite', (s) => s.delete(id))
  saveLyrics(id, null)
  savePauseSelection(readPauseSelection().filter((x) => x !== id))
}

/* Bibliothèque complète (cantiques fournis + ajoutés, avec les paroles saisies sur la
   plateforme) et sélection de la pause, tenues à jour quand la plateforme les modifie. */
export function useCantiques() {
  const [custom, setCustom] = useState<Cantique[]>([])
  const [selection, setSelection] = useState<string[]>(DEFAULT_SELECTION)
  const [lyrics, setLyrics] = useState<LyricsStore>({})
  const [ready, setReady] = useState(false)

  const refresh = useCallback(async () => {
    const rows = await listStored()
    // Les anciennes adresses sont libérées par l'effet plus bas quand la liste change.
    setCustom(rows.map((r) => ({ id: r.id, title: r.title, subtitle: r.subtitle, duration: r.duration, src: URL.createObjectURL(r.blob), custom: true })))
    setSelection(readPauseSelection())
    setLyrics(readLyricsStore())
    setReady(true)
  }, [])

  useEffect(() => {
    void refresh()
    const onStorage = (e: StorageEvent) => {
      if (e.key === SELECTION_KEY || e.key === LYRICS_KEY) void refresh()
    }
    window.addEventListener(CHANGE_EVENT, refresh)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CHANGE_EVENT, refresh)
      window.removeEventListener('storage', onStorage)
    }
  }, [refresh])

  // Libère les adresses des fichiers ajoutés quand le composant disparaît.
  useEffect(() => () => custom.forEach((c) => URL.revokeObjectURL(c.src)), [custom])

  const library = [...BUILT_IN_CANTIQUES, ...custom].map((c) => (lyrics[c.id] ? { ...c, lyrics: lyrics[c.id], lyricsEdited: true } : c))
  const pause = selection.map((id) => library.find((c) => c.id === id)).filter((c): c is Cantique => Boolean(c))
  return { library, selection, pause, ready }
}
