'use client'

import { useCallback, useEffect, useState } from 'react'
import { COUNTRIES, POSTS, TESTIMONIES, type CountryId, type PrayerPost } from '@/lib/mobile-app-data'

/* Communauté, Ligues et témoignages : ce que l'équipe règle sur la plateforme et que l'app affiche.
   Sans serveur, tout est gardé dans ce navigateur (localStorage, et IndexedDB pour les vidéos) :
   la plateforme et l'app partagent les mêmes données quand elles sont ouvertes sur le même site. */

const EVENT = 'rdv-communaute-change'

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
  window.dispatchEvent(new Event(EVENT))
}

/* Relit les données quand la plateforme ou l'app les change (même onglet ou autre onglet). */
function useStored<T>(read: () => T, keys: string[], initial: T): T {
  // Départ identique au rendu serveur ; les données du navigateur sont lues après le montage.
  const [value, setValue] = useState<T>(initial)
  const refresh = useCallback(() => setValue(read()), [read])
  useEffect(() => {
    refresh()
    const onStorage = (e: StorageEvent) => {
      if (e.key && keys.includes(e.key)) refresh()
    }
    window.addEventListener(EVENT, refresh)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENT, refresh)
      window.removeEventListener('storage', onStorage)
    }
    // keys est une liste fixe
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refresh])
  return value
}

/* ---------------- Ligues ---------------- */

export type Ligue = { id: CountryId; city: string; whatsapp: string; photo: string }

const LIGUES_KEY = 'rdv-ligues-v1'

/* Les numéros WhatsApp des 14 Ligues restent à collecter : ils sont vides au départ. */
const DEFAULT_LIGUES: Record<CountryId, Ligue> = Object.fromEntries(
  COUNTRIES.map((c) => [c.id, { id: c.id, city: c.city, whatsapp: '', photo: c.id === 'togo' ? '/app/community-togo.jpg' : '' }]),
) as Record<CountryId, Ligue>

export function readLigues(): Record<CountryId, Ligue> {
  const edits = readJson<Partial<Record<CountryId, Partial<Ligue>>>>(LIGUES_KEY, {})
  return Object.fromEntries(COUNTRIES.map((c) => [c.id, { ...DEFAULT_LIGUES[c.id], ...edits[c.id] }])) as Record<CountryId, Ligue>
}

export function saveLigue(l: Ligue) {
  const edits = readJson<Partial<Record<CountryId, Partial<Ligue>>>>(LIGUES_KEY, {})
  edits[l.id] = { city: l.city, whatsapp: l.whatsapp, photo: l.photo }
  writeJson(LIGUES_KEY, edits)
}

export const useLigues = () => useStored(readLigues, [LIGUES_KEY], DEFAULT_LIGUES)

/* « +229 97 00 12 34 » → « 22997001234 » (format attendu par wa.me). */
export const whatsappDigits = (n: string) => n.replace(/\D/g, '')

/* Lien WhatsApp vers la Ligue ; sans numéro, WhatsApp s'ouvre et le jeune choisit le contact. */
export function whatsappLink(l: Ligue | undefined, message: string) {
  const digits = l ? whatsappDigits(l.whatsapp) : ''
  return `https://wa.me/${digits.length >= 8 ? digits : ''}?text=${encodeURIComponent(message)}`
}

/* ---------------- Mur d'encouragement ---------------- */

export type Report = { count: number; reasons: string[]; at: number }
export type WallModeration = {
  /* Messages retirés du mur par l'équipe. */
  removed: Record<string, number>
  /* Signalements reçus depuis l'app. */
  reports: Record<string, Report>
  /* Signalements examinés : le message reste en ligne. */
  kept: Record<string, number>
}

const WALL_KEY = 'rdv-mur-v1'
const H = (hoursAgo: number) => Date.UTC(2026, 8, 4, 8, 0) - hoursAgo * 3600_000

/* Démo : deux messages signalés à examiner. */
const DEFAULT_WALL: WallModeration = {
  removed: {},
  reports: {
    e13: { count: 2, reasons: ['Demande d’argent', 'Demande d’argent'], at: H(3) },
    e10: { count: 1, reasons: ['Hors sujet'], at: H(5) },
  },
  kept: {},
}

export const readWall = (): WallModeration => ({ ...DEFAULT_WALL, ...readJson<Partial<WallModeration>>(WALL_KEY, {}) })
export const useWall = () => useStored(readWall, [WALL_KEY], DEFAULT_WALL)

/* Signalement venu de l'app (« Signaler ce message »). Le message reste en ligne jusqu'à la décision de l'équipe. */
export function reportPost(id: string, reason = 'Signalé depuis l’app') {
  const w = readWall()
  const prev = w.reports[id]
  w.reports = { ...w.reports, [id]: { count: (prev?.count ?? 0) + 1, reasons: [...(prev?.reasons ?? []), reason], at: Date.now() } }
  const kept = { ...w.kept }
  delete kept[id]
  writeJson(WALL_KEY, { ...w, kept })
}

export function removePost(id: string) {
  const w = readWall()
  writeJson(WALL_KEY, { ...w, removed: { ...w.removed, [id]: Date.now() } })
}

export function restorePost(id: string) {
  const w = readWall()
  const removed = { ...w.removed }
  delete removed[id]
  const reports = { ...w.reports }
  delete reports[id]
  writeJson(WALL_KEY, { ...w, removed, reports })
}

export function keepPost(id: string) {
  const w = readWall()
  writeJson(WALL_KEY, { ...w, kept: { ...w.kept, [id]: Date.now() } })
}

/* Messages signalés qui attendent une décision. */
export const pendingReports = (w: WallModeration) => Object.keys(w.reports).filter((id) => !w.removed[id] && !w.kept[id])

/* Le mur tel que le voit la plateforme : les messages de démonstration. */
export const WALL_POSTS: PrayerPost[] = POSTS

/* ---------------- Témoignages vidéo ---------------- */

export type Testimony = {
  id: string
  image: string
  quote: string
  author: string
  country: string
  duration: string
  published: boolean
  /* true quand une vidéo a été importée (gardée dans IndexedDB). */
  hasVideo?: boolean
  addedAt: number
}

const TESTIMONY_KEY = 'rdv-temoignages-v1'

const DEFAULT_TESTIMONIES: Testimony[] = TESTIMONIES.map((t, i) => {
  const [author, country] = t.author.split(' · ')
  return { id: t.id, image: t.image, quote: t.quote.replace(/^[“"]|[”"]$/g, ''), author, country, duration: t.duration, published: true, addedAt: i }
})

export const readTestimonies = (): Testimony[] => readJson<Testimony[] | null>(TESTIMONY_KEY, null) ?? DEFAULT_TESTIMONIES
export const saveTestimonies = (list: Testimony[]) => writeJson(TESTIMONY_KEY, list)
export const useTestimonies = () => useStored(readTestimonies, [TESTIMONY_KEY], DEFAULT_TESTIMONIES)

/* Vidéos importées : IndexedDB (trop lourdes pour localStorage). */
const DB = 'rdv-temoignages'
const STORE = 'videos'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function withStore<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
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

export const saveVideo = (id: string, blob: Blob) => withStore('readwrite', (s) => s.put(blob, id))
export const deleteVideo = (id: string) => withStore('readwrite', (s) => s.delete(id))
export async function readVideo(id: string): Promise<Blob | null> {
  try {
    return ((await withStore('readonly', (s) => s.get(id))) as Blob | undefined) ?? null
  } catch {
    return null
  }
}

/* Durée et image d'aperçu d'une vidéo, lues dans le navigateur. */
export function inspectVideo(file: Blob): Promise<{ duration: number; poster: string }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const video = document.createElement('video')
    video.preload = 'auto'
    video.muted = true
    video.playsInline = true
    video.onloadedmetadata = () => {
      video.currentTime = Math.min(1, (video.duration || 2) / 2)
    }
    video.onseeked = () => {
      const scale = Math.min(1, 800 / (video.videoWidth || 800))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round((video.videoWidth || 800) * scale)
      canvas.height = Math.round((video.videoHeight || 450) * scale)
      canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height)
      const poster = canvas.toDataURL('image/jpeg', 0.8)
      URL.revokeObjectURL(url)
      resolve({ duration: video.duration, poster })
    }
    video.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('vidéo illisible'))
    }
    video.src = url
  })
}

export const durationLabel = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
