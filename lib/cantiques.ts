'use client'

import { useCallback, useEffect, useState } from 'react'

/* Cantiques de l'étape « Fais une pause ».
   La plateforme choisit jusqu'à 4 cantiques ; l'app les propose pendant la pause.
   Sans serveur, la sélection est gardée dans ce navigateur (localStorage) et les
   cantiques ajoutés par l'équipe dans IndexedDB : la plateforme et l'app partagent
   donc les mêmes données quand elles sont ouvertes sur le même site. */

export type Cantique = {
  id: string
  /* Titre affiché aux jeunes. */
  title: string
  /* Interprète, recueil ou titre d'origine. */
  subtitle: string
  src: string
  /* Durée en secondes. */
  duration: number
  credit?: { text: string; license: string; licenseUrl: string; sourceUrl: string }
  /* true pour un cantique ajouté depuis la plateforme. */
  custom?: boolean
}

const CC_BY_SA = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }

/* Enregistrements à l'orgue de Richard MS Irwin (Wikimedia Commons, CC BY-SA 4.0).
   Les mélodies et les paroles sont du domaine public. */
export const BUILT_IN_CANTIQUES: Cantique[] = [
  {
    id: 'quel-ami-fidele',
    title: 'Quel ami fidèle et tendre',
    subtitle: 'Mélodie de Charles C. Converse · orgue',
    src: '/app/cantiques/quel-ami-fidele.mp3',
    duration: 131,
    credit: {
      text: '« What a Friend We Have in Jesus », enregistrement de Richard MS Irwin',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:HWW_What_A_Friend_We_Have_In_Jesus.ogg',
      ...CC_BY_SA,
    },
  },
  {
    id: 'grace-etonnante',
    title: 'Grâce étonnante',
    subtitle: 'Mélodie traditionnelle · orgue',
    src: '/app/cantiques/grace-etonnante.mp3',
    duration: 159,
    credit: {
      text: '« Amazing Grace », enregistrement de Richard MS Irwin',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:HWW_Amazing_Grace.ogg',
      ...CC_BY_SA,
    },
  },
  {
    id: 'tel-que-je-suis',
    title: 'Tel que je suis',
    subtitle: 'Mélodie d’Arthur Henry Brown · orgue',
    src: '/app/cantiques/tel-que-je-suis.mp3',
    duration: 208,
    credit: {
      text: '« Just as I Am » (Saffron Walden), enregistrement de Richard MS Irwin',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:HWW_Just_as_I_am_Saffron_Walden.ogg',
      ...CC_BY_SA,
    },
  },
  {
    id: 'a-toi-la-gloire',
    title: 'À toi la gloire',
    subtitle: 'Mélodie de G. F. Haendel · orgue',
    src: '/app/cantiques/a-toi-la-gloire.mp3',
    duration: 172,
    credit: {
      text: '« Thine Be the Glory », enregistrement de Richard MS Irwin',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:HWW_Thine_be_the_glory.ogg',
      ...CC_BY_SA,
    },
  },
]

export const PAUSE_MAX = 4
const SELECTION_KEY = 'rdv-pause-cantiques-v1'
const LAST_KEY = 'rdv-pause-dernier-cantique'
const CHANGE_EVENT = 'rdv-cantiques-change'
const DEFAULT_SELECTION = BUILT_IN_CANTIQUES.map((c) => c.id)

export const durationLabel = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`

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
  savePauseSelection(readPauseSelection().filter((x) => x !== id))
}

/* Bibliothèque complète (cantiques fournis + ajoutés) et sélection de la pause,
   tenues à jour quand la plateforme les modifie. */
export function useCantiques() {
  const [custom, setCustom] = useState<Cantique[]>([])
  const [selection, setSelection] = useState<string[]>(DEFAULT_SELECTION)
  const [ready, setReady] = useState(false)

  const refresh = useCallback(async () => {
    const rows = await listStored()
    // Les anciennes adresses sont libérées par l'effet plus bas quand la liste change.
    setCustom(rows.map((r) => ({ id: r.id, title: r.title, subtitle: r.subtitle, duration: r.duration, src: URL.createObjectURL(r.blob), custom: true })))
    setSelection(readPauseSelection())
    setReady(true)
  }, [])

  useEffect(() => {
    void refresh()
    const onStorage = (e: StorageEvent) => {
      if (e.key === SELECTION_KEY) void refresh()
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

  const library = [...BUILT_IN_CANTIQUES, ...custom]
  const pause = selection.map((id) => library.find((c) => c.id === id)).filter((c): c is Cantique => Boolean(c))
  return { library, selection, pause, ready }
}
