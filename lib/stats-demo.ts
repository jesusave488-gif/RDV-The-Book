/* Chiffres de démonstration de la page Statistiques. Dans la vraie app, ce sont des comptages
   anonymes envoyés par les téléphones (« quelqu'un a terminé l'étape 3 »), jamais le contenu
   des journaux. Les 7 derniers jours reprennent ceux de l'accueil. */

import { COUNTRIES, type CountryId } from '@/lib/mobile-app-data'
import { BUILT_IN_CANTIQUES } from '@/lib/cantiques'
import { DEMO_TODAY, WEEK_ACTIVITY, addDays, parseIso } from '@/lib/platform-store'

export type DayStats = {
  date: string
  started: number
  /* Jeunes arrivés à chaque étape : pause, Bible, Médite, Vis-le. */
  steps: [number, number, number, number]
  finished: number
  challenges: number
  bookAnswers: number
  shares: number
  catchUps: number
  /* RDV The Book, à l'étape « Médite » : « J'ai lu le commentaire », « Je n'ai pas encore le livre »,
     et les jeunes sans livre qui ont écrit à leur Ligue sur WhatsApp pour se le procurer. */
  bookRead: number
  noBook: number
  bookRequests: number
}

// Hasard reproductible : les mêmes chiffres à chaque visite.
const noise = (i: number, salt = 1) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

export const FIRST_DAY = '2026-08-01'

function build(): DayStats[] {
  const out: DayStats[] = []
  for (let i = 0, date = FIRST_DAY; date <= DEMO_TODAY; i += 1, date = addDays(date, 1)) {
    const known = WEEK_ACTIVITY.find((w) => w.date === date)
    const sunday = parseIso(date).weekday === 0
    const started = known?.started ?? Math.round((10400 + i * 95) * (sunday ? 0.8 : 1) + noise(i) * 900)
    const finished = known?.finished ?? Math.round(started * (0.72 + noise(i, 2) * 0.12))
    const bible = Math.round(started * (0.95 + noise(i, 3) * 0.03))
    const medite = Math.round(finished + (bible - finished) * (0.35 + noise(i, 4) * 0.3))
    const noBook = Math.round(medite * (0.17 + noise(i, 11) * 0.05))
    out.push({
      bookRead: Math.round(medite * (0.58 + i * 0.002 + noise(i, 12) * 0.06)),
      noBook,
      bookRequests: Math.round(noBook * (0.11 + noise(i, 13) * 0.06)),
      date,
      started,
      steps: [started, bible, medite, finished],
      finished,
      challenges: Math.round(finished * (0.5 + noise(i, 5) * 0.15)),
      bookAnswers: Math.round(started * (0.32 + noise(i, 6) * 0.1)),
      shares: Math.round(finished * (0.09 + noise(i, 7) * 0.06)),
      catchUps: Math.round(started * (0.05 + noise(i, 8) * 0.04)),
    })
  }
  return out
}

export const DAILY: DayStats[] = build()

export const COUNTRY_STATS: { id: CountryId; youth: number; completion: number; trend: number; noBook: number }[] = COUNTRIES.map((c, i) => {
  const youth = Number(c.youth.replace(/\s/g, ''))
  return {
    id: c.id,
    youth,
    completion: Math.round(74 + noise(i, 9) * 17),
    trend: Math.round((noise(i, 10) - 0.35) * 14),
    /* Jeunes de ce pays qui ont indiqué ne pas encore avoir RDV The Book (30 derniers jours). */
    noBook: Math.round(youth * (0.08 + noise(i, 14) * 0.3)),
  }
})

export const TOP_VERSES: { ref: string; text: string; count: number }[] = [
  { ref: 'Jean 15.5', text: 'Je suis le cep, vous êtes les sarments… sans moi vous ne pouvez rien faire.', count: 4812 },
  { ref: 'Philippiens 4.6', text: 'Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu.', count: 3954 },
  { ref: 'Josué 1.9', text: 'L’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.', count: 3610 },
  { ref: 'Psaume 23.2', text: 'Il me dirige près des eaux paisibles.', count: 2877 },
  { ref: 'Matthieu 6.33', text: 'Cherchez premièrement le royaume et la justice de Dieu.', count: 2540 },
]

export const HYMN_PLAYS: { title: string; subtitle: string; plays: number }[] = BUILT_IN_CANTIQUES.map((c, i) => ({
  title: c.title,
  subtitle: c.subtitle,
  plays: [21430, 17860, 15210, 9940][i] ?? 5000,
}))

/* À quelle heure les jeunes ouvrent leur méditation (part des ouvertures, heure de leur pays). */
const HOUR_WEIGHTS: Record<number, number> = {
  4: 2, 5: 11, 6: 19, 7: 15, 8: 7, 9: 4, 10: 3, 11: 2.5, 12: 4, 13: 3, 14: 2.5, 15: 2, 16: 2, 17: 2.5, 18: 3, 19: 3.5, 20: 4.5, 21: 5.5, 22: 3.5, 23: 1.5,
}
const HOUR_TOTAL = Object.values(HOUR_WEIGHTS).reduce((s, v) => s + v, 0)
export const HOURS: { hour: number; share: number }[] = Object.entries(HOUR_WEIGHTS).map(([h, w]) => ({ hour: Number(h), share: w / HOUR_TOTAL }))

/* Les jours d'une période (bornes comprises). */
export const rangeRows = (from: string, to: string) => DAILY.filter((d) => d.date >= from && d.date <= to)

/* La période de même longueur juste avant, si les données existent. */
export function previousRows(from: string, length: number): DayStats[] | null {
  const i = DAILY.findIndex((d) => d.date === from)
  if (i < length) return null
  return DAILY.slice(i - length, i)
}
