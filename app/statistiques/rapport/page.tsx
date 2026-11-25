'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft, Download, Lightbulb } from 'lucide-react'
import { Leaves } from '@/components/mobile-app/meditation-flow'
import { Flag } from '@/components/mobile-app/flags'
import { PLATFORM_FONT, readSession } from '@/components/platform/shell'
import { cn } from '@/lib/utils'
import { COUNTRIES } from '@/lib/mobile-app-data'
import { DEMO_TODAY, MONTHS, lookupPassage, parseIso, shortDate, usePlatformDays, type DayDraft } from '@/lib/platform-store'
import { COUNTRY_STATS, DAILY, FIRST_DAY, HOURS, HYMN_PLAYS, TOP_VERSES, previousRows, rangeRows, type DayStats } from '@/lib/stats-demo'
import { WALL_POSTS, useLigues, useTestimonies, useWall, whatsappDigits } from '@/lib/community-store'

/* Plateforme · Rapport d'activité, mis en page en A4 pour être imprimé ou enregistré en PDF.
   On choisit une période (7 jours, 30 jours, depuis le lancement, des dates précises) ou un
   seul jour. Chaque partie est expliquée ; le nombre de pages suit la période. */

const nf = new Intl.NumberFormat('fr-FR')
const pct = (a: number, b: number) => Math.round((a / Math.max(1, b)) * 100)
const STEPS = [
  { label: 'Fais une pause', color: '#0AA7AB', tint: '#E3F8F5' },
  { label: 'Lis ta Bible', color: '#0168FF', tint: '#EAF2FF' },
  { label: 'Médite', color: '#4F5BD5', tint: '#ECEDFD' },
  { label: 'Vis-le', color: '#12C981', tint: '#DDF5E7' },
]
const WEEKDAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
const ROWS_PER_PAGE = 20

type Mode = '7' | '30' | 'tout' | 'jour' | 'dates'

const longFr = (date: string, weekday = false) => {
  const { d, m, y, weekday: w } = parseIso(date)
  return `${weekday ? `${WEEKDAYS[w]} ` : ''}${d === 1 ? '1er' : d} ${MONTHS[m]} ${y}`
}
const clampDate = (d: string | null, fallback: string) => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= FIRST_DAY && d <= DEMO_TODAY ? d : fallback)
const ALL_STARTED = DAILY.reduce((t, d) => t + d.started, 0)

/* Versets du passage d'un jour, avec un nombre de surlignages (démo) : le verset clé en tête. */
function dayVerses(d: DayDraft, started: number) {
  const verses = lookupPassage(d.passage) ?? []
  const ref = /^(.*?)\s+(\d+)/.exec(d.passage.trim())
  return verses
    .map((v, i) => ({
      ref: ref ? `${ref[1]} ${ref[2]}.${v.n}` : d.passage,
      text: v.t,
      count: Math.round(started * (v.n === d.keyVerse ? 0.21 : 0.13 - i * 0.015)),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
}

const sum = (rows: DayStats[], k: 'started' | 'finished' | 'challenges' | 'bookAnswers' | 'shares' | 'catchUps' | 'bookRead' | 'noBook' | 'bookRequests') => rows.reduce((s, r) => s + r[k], 0)

/* Écart avec la période précédente, en points (pour un taux) ou en % (pour un nombre). */
function delta(now: number, before: number | null, kind: 'count' | 'rate') {
  if (before === null || before === 0) return null
  const v = kind === 'rate' ? now - before : ((now - before) / before) * 100
  return { value: Math.round(v * 10) / 10, kind }
}

export default function RapportPage() {
  return (
    <Suspense fallback={null}>
      <Rapport />
    </Suspense>
  )
}

function Rapport() {
  const params = useSearchParams()
  const router = useRouter()
  const { day } = usePlatformDays()
  const wall = useWall()
  const ligues = useLigues()
  const testimonies = useTestimonies()
  const [author, setAuthor] = useState('')
  const [generated, setGenerated] = useState('')
  useEffect(() => {
    setAuthor(readSession().name)
    setGenerated(new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }))
  }, [])

  // ---- Période demandée (dans l'adresse, pour pouvoir la partager ou y revenir)
  const jour = params.get('jour')
  const du = params.get('du')
  const au = params.get('au')
  const periode = params.get('periode') ?? '30'
  const mode: Mode = jour ? 'jour' : du || au ? 'dates' : periode === '7' ? '7' : periode === '0' ? 'tout' : '30'
  const [from, to] = useMemo(() => {
    if (mode === 'jour') {
      const d = clampDate(jour, DEMO_TODAY)
      return [d, d]
    }
    if (mode === 'dates') {
      const a = clampDate(du, FIRST_DAY)
      const b = clampDate(au, DEMO_TODAY)
      return a <= b ? [a, b] : [b, a]
    }
    const rows = mode === 'tout' ? DAILY : DAILY.slice(mode === '7' ? -7 : -30)
    return [rows[0].date, rows[rows.length - 1].date]
  }, [mode, jour, du, au])
  const go = (q: string) => router.replace(`/statistiques/rapport?${q}`)

  const rows = useMemo(() => rangeRows(from, to), [from, to])
  const prev = useMemo(() => previousRows(from, rows.length), [from, rows.length])
  const single = rows.length === 1

  // ---- Chiffres
  const s = useMemo(() => {
    const started = sum(rows, 'started')
    const finished = sum(rows, 'finished')
    const challenges = sum(rows, 'challenges')
    const steps = [0, 1, 2, 3].map((i) => rows.reduce((t, r) => t + r.steps[i], 0)) as [number, number, number, number]
    const drops = steps.slice(1).map((v, i) => ({ step: STEPS[i + 1].label, from: STEPS[i].label, lost: steps[i] - v, share: pct(steps[i] - v, steps[i]) }))
    const ranked = [...rows].sort((a, b) => b.finished / b.started - a.finished / a.started)
    const pStarted = prev ? sum(prev, 'started') : null
    const pFinished = prev ? sum(prev, 'finished') : null
    const pChallenges = prev ? sum(prev, 'challenges') : null
    const byWeekday = [0, 1, 2, 3, 4, 5, 6].map((w) => {
      const r = rows.filter((x) => parseIso(x.date).weekday === w)
      return r.length ? sum(r, 'started') / r.length : null
    })
    return {
      started,
      finished,
      avg: Math.round(started / rows.length),
      rate: pct(finished, started),
      challenges,
      challengeRate: pct(challenges, finished),
      bookAnswers: sum(rows, 'bookAnswers'),
      shares: sum(rows, 'shares'),
      catchUps: sum(rows, 'catchUps'),
      reachedMedite: rows.reduce((t, r) => t + r.steps[2], 0),
      bookRead: sum(rows, 'bookRead'),
      noBook: sum(rows, 'noBook'),
      bookRequests: sum(rows, 'bookRequests'),
      steps,
      drops,
      worst: drops.reduce((a, b) => (b.lost > a.lost ? b : a)),
      best5: ranked.slice(0, 5),
      worst5: ranked.slice(-5).reverse(),
      peak: rows.reduce((a, b) => (b.finished > a.finished ? b : a)),
      low: rows.reduce((a, b) => (b.finished < a.finished ? b : a)),
      dAvg: delta(started / rows.length, pStarted === null ? null : pStarted / rows.length, 'count'),
      dFinished: delta(finished, pFinished, 'count'),
      dRate: delta(pct(finished, started), pFinished === null || pStarted === null ? null : pct(pFinished, pStarted), 'rate'),
      dChallenge: delta(pct(challenges, finished), pChallenges === null || pFinished === null ? null : pct(pChallenges, pFinished), 'rate'),
      byWeekday,
    }
  }, [rows, prev])

  const avgCompletion = COUNTRY_STATS.reduce((t, c) => t + c.completion, 0) / COUNTRY_STATS.length
  const totalYouth = COUNTRY_STATS.reduce((t, c) => t + c.youth, 0)
  const countries = [...COUNTRY_STATS]
    .map((c) => ({ ...c, finished: Math.round(s.finished * (c.youth / totalYouth) * (c.completion / avgCompletion)) }))
    .sort((a, b) => b.finished - a.finished)
  const online = WALL_POSTS.filter((p) => !wall.removed[p.id])
  const prayers = online.reduce((t, p) => t + p.count, 0)
  const handled = Object.keys(wall.kept).length + Object.keys(wall.removed).length
  const withNumber = Object.values(ligues).filter((l) => whatsappDigits(l.whatsapp).length >= 8).length
  const title = (date: string) => day(date).title || 'Méditation'
  const periodLabel = single ? `Le ${longFr(from, true)}` : `Du ${longFr(from)} au ${longFr(to)} · ${rows.length} jours`
  const prevLabel = single ? 'la veille' : `les ${rows.length} jours précédents`
  const tips = buildTips({ s, countries, withNumber, single })

  // ---- Pages
  const pages: React.ReactNode[] = []

  pages.push(
    <>
      <Cover periodLabel={periodLabel} generated={generated} author={author} single={single} />
      {single ? <DayCard d={day(from)} stats={rows[0]} /> : null}
      <H2>En bref</H2>
      <p className="text-[9.5pt] leading-[1.55]">
        {single ? (
          <>
            Ce jour-là, <b>{nf.format(s.started)} jeunes</b> ont ouvert la méditation « {title(from)} » et <b>{nf.format(s.finished)}</b> sont allés jusqu’au bout, soit{' '}
            <b>{s.rate} %</b>. {s.dRate ? <>C’est {s.dRate.value >= 0 ? 'plus' : 'moins'} que la veille ({fmtDelta(s.dRate)}). </> : null}
            Les jeunes ont surtout décroché à l’étape « {s.worst.step} ».
          </>
        ) : (
          <>
            Sur cette période, en moyenne <b>{nf.format(s.avg)} jeunes</b> ont ouvert leur méditation chaque jour et <b>{s.rate} %</b> sont allés jusqu’au bout.{' '}
            {s.dRate ? (
              <>
                Par rapport aux {rows.length} jours précédents, c’est {fmtDelta(s.dRate)} pour la part qui termine et {fmtDelta(s.dAvg)} pour le nombre de jeunes par jour.{' '}
              </>
            ) : null}
            Le meilleur jour a été le <b>{longFr(s.peak.date, true)}</b> avec « {title(s.peak.date)} » ({nf.format(s.peak.finished)} méditations terminées). C’est à l’étape{' '}
            <b>« {s.worst.step} »</b> que l’on perd le plus de jeunes.
          </>
        )}
      </p>

      <H2>Les chiffres clés</H2>
      <div className="grid grid-cols-4 gap-[3mm]">
        <Tile tint="#DCE9FF" label={single ? 'Jeunes ce jour-là' : 'Jeunes par jour'} value={nf.format(s.avg)} note={single ? 'ont ouvert la méditation' : 'en moyenne'} change={s.dAvg} />
        <Tile tint="#D6F5E6" label="Méditations terminées" value={nf.format(s.finished)} note={single ? 'jusqu’à « Vis-le »' : `sur ${rows.length} jours`} change={s.dFinished} />
        <Tile tint="#E8DEFF" label="Vont jusqu’au bout" value={`${s.rate} %`} note="de ceux qui commencent" change={s.dRate} />
        <Tile tint="#FFE7C7" label="Relèvent le défi" value={`${s.challengeRate} %`} note="de ceux qui terminent" change={s.dChallenge} />
      </div>
      <Explain>
        {s.dAvg ? `Les petites flèches comparent avec ${prevLabel}. ` : ''}« Vont jusqu’au bout » : sur 100 jeunes qui ouvrent la méditation, combien arrivent à la dernière étape, « Vis-le ». « Relèvent le défi » : parmi ceux-là, combien touchent « Je relève ce défi ».
      </Explain>

      {single ? null : (
        <>
          <H2>Jour après jour</H2>
          <MiniChart rows={rows} />
          <Explain>
            La zone claire montre les jeunes qui ont <b>commencé</b> la méditation ; la ligne foncée, ceux qui l’ont <b>terminée</b>. L’écart entre les deux, ce sont les jeunes
            qui se sont arrêtés en route. Le jour le plus bas : {longFr(s.low.date, true)} ({nf.format(s.low.finished)} terminées).
          </Explain>
        </>
      )}
      {single ? <SingleDayContent d={day(from)} /> : null}
    </>,
  )

  pages.push(
    <>
      <H2 first>Le parcours, étape par étape</H2>
      <p className="text-[9pt] leading-[1.5] text-[#4A5672]">Chaque méditation a 4 étapes. Voici combien de jeunes arrivent à chacune, et combien s’arrêtent entre deux étapes.</p>
      <div className="mt-[4mm] grid grid-cols-4 gap-[3mm]">
        {STEPS.map((st, i) => (
          <div key={st.label} className="rounded-[4mm] p-[3.5mm]" style={{ background: st.tint }}>
            <p className="flex items-center gap-[1.5mm] text-[8pt] font-bold" style={{ color: st.color }}>
              <span className="grid size-[4.5mm] place-items-center rounded-full text-[7pt] text-white" style={{ background: st.color }}>
                {i + 1}
              </span>
              {st.label}
            </p>
            <p className="mt-[1.5mm] text-[15pt] font-bold tabular-nums">{nf.format(s.steps[i])}</p>
            <p className="text-[7.5pt] text-[#4A5672]">{pct(s.steps[i], s.steps[0])} % des jeunes</p>
            <div className="mt-[1.5mm] h-[1.8mm] overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full" style={{ width: `${pct(s.steps[i], s.steps[0])}%`, background: st.color }} />
            </div>
          </div>
        ))}
      </div>
      <table className="mt-[4mm] w-full text-[8.5pt]">
        <thead>
          <tr className="border-b-[0.4mm] border-[#0B1630] text-left">
            <th className="py-[1.5mm] font-semibold">Passage</th>
            <th className="py-[1.5mm] text-right font-semibold">Jeunes qui s’arrêtent</th>
            <th className="py-[1.5mm] text-right font-semibold">Sur 100 jeunes présents</th>
          </tr>
        </thead>
        <tbody>
          {s.drops.map((d) => (
            <tr key={d.step} className={cn('border-b border-[#E4EAF0]', d.step === s.worst.step && 'bg-[#FFF4E5] font-semibold')}>
              <td className="py-[1.5mm]">
                De « {d.from} » à « {d.step} »
              </td>
              <td className="py-[1.5mm] text-right tabular-nums">{nf.format(d.lost)}</td>
              <td className="py-[1.5mm] text-right tabular-nums">{d.share}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Explain>
        La ligne surlignée est le passage où l’on perd le plus de jeunes : <b>avant « {s.worst.step} »</b>. {STEP_HINT[s.worst.step]}
      </Explain>

      <H2>À quelle heure les jeunes méditent</H2>
      <HourChart total={s.started} />
      <Explain>
        Chaque barre montre combien de méditations ont été ouvertes à cette heure-là (heure du pays du jeune). Le pic du matin suit la publication de 05:00 ; un second
        moment, plus petit, arrive le soir vers 21 h : ce sont souvent des rattrapages.
      </Explain>

      <H2>Ce que les jeunes font de la méditation</H2>
      <div className="grid grid-cols-4 gap-[3mm]">
        <Tile tint="#DDF5E7" label="Défis relevés" value={nf.format(s.challenges)} note={`${s.challengeRate} % de ceux qui terminent`} />
        <Tile tint="#ECEDFD" label="Réponses aux questions" value={nf.format(s.bookAnswers)} note={`${pct(s.bookAnswers, s.started)} % des jeunes`} />
        <Tile tint="#EAF2FF" label="Images partagées" value={nf.format(s.shares)} note={`${pct(s.shares, s.finished)} % de ceux qui terminent`} />
        <Tile tint="#F1F4F8" label="Rattrapages" value={nf.format(s.catchUps)} note="méditations faites en retard" />
      </div>
      <Explain>
        Un <b>défi relevé</b> : le jeune a touché « Je relève ce défi » à l’étape Vis-le. Une <b>réponse aux questions</b> : il a répondu aux questions « Observe le texte » dans son journal.
        Une <b>image partagée</b> : il a envoyé l’image du verset en story ou sur WhatsApp. Un <b>rattrapage</b> : une méditation d’un jour passé, faite plus tard depuis les
        Archives.
      </Explain>

      <H2>De l’app au livre</H2>
      <div className="grid grid-cols-3 gap-[3mm]">
        <Tile tint="#DDF5E7" label="Commentaire lu dans le livre" value={nf.format(s.bookRead)} note={`${pct(s.bookRead, s.reachedMedite)} % des jeunes arrivés à « Médite »`} />
        <Tile tint="#E3EAF8" label="Pas encore le livre" value={nf.format(s.noBook)} note={`${pct(s.noBook, s.reachedMedite)} % des jeunes arrivés à « Médite »`} />
        <Tile tint="#DDF7E6" label="Ont écrit à leur Ligue" value={nf.format(s.bookRequests)} note={`${pct(s.bookRequests, s.noBook)} % des jeunes sans livre`} />
      </div>
      <Explain>
        À l’étape « Médite », le jeune est invité à terminer sa méditation en lisant le commentaire du jour dans RDV The Book. Il peut toucher <b>« J’ai lu le
        commentaire »</b>, ou <b>« Je n’ai pas encore le livre »</b> : l’app lui propose alors d’écrire à sa Ligue sur WhatsApp pour se le procurer. Ces chiffres
        montrent si le lien entre l’app et le livre fonctionne.
      </Explain>
    </>,
  )

  pages.push(
    <>
      {single ? (
        <H2 first>Versets et cantiques de ce jour</H2>
      ) : (
        <>
          <H2 first>Les méditations</H2>
          <H3>Les plus suivies</H3>
          <MedTable rows={s.best5} title={title} />
          <H3 className="mt-[4mm]">Celles où l’on décroche le plus</H3>
          <MedTable rows={s.worst5} title={title} />
          <Explain>
            Le classement se fait sur la part des jeunes qui vont jusqu’au bout, pas sur leur nombre : une méditation un dimanche, quand moins de jeunes ouvrent l’app, peut
            très bien être en tête. Comparer les méditations du haut et du bas aide à voir ce qui marche : longueur du passage, du commentaire, type de défi.
          </Explain>
        </>
      )}
      <div className="mt-[6mm] grid grid-cols-2 gap-[6mm]">
        <div>
          <H3>Versets les plus surlignés</H3>
          <ol className="mt-[2mm] space-y-[2mm]">
            {(single ? dayVerses(day(from), rows[0].started) : TOP_VERSES).map((v) => (
              <li key={v.ref} className="text-[8.5pt]">
                <div className="flex justify-between">
                  <b>{v.ref}</b>
                  <span>{nf.format(v.count)}</span>
                </div>
                <p className="truncate italic text-[#4A5672]" style={{ fontFamily: 'Georgia, serif' }}>
                  « {v.text} »
                </p>
              </li>
            ))}
          </ol>
          <Explain>
            Un verset surligné est un verset que le jeune a marqué en couleur pendant la lecture. Il le retrouve ensuite dans son journal.
            {single ? ' Ici : les versets du passage de ce jour, du plus surligné au moins surligné.' : ''}
          </Explain>
        </div>
        <div>
          <H3>Cantiques de la pause</H3>
          <ol className="mt-[2mm] space-y-[2.5mm]">
            {(single ? HYMN_PLAYS.map((h) => ({ ...h, plays: Math.round((h.plays * rows[0].started) / ALL_STARTED) })) : HYMN_PLAYS).map((h, _i, list) => (
              <li key={h.title} className="text-[8.5pt]">
                <div className="flex justify-between">
                  <b>{h.title}</b>
                  <span>{nf.format(h.plays)} écoutes</span>
                </div>
                <div className="mt-[1mm] h-[2mm] overflow-hidden rounded-full bg-[#E3F8F5]">
                  <div className="h-full rounded-full bg-[#0AA7AB]" style={{ width: `${(h.plays / Math.max(1, list[0].plays)) * 100}%` }} />
                </div>
              </li>
            ))}
          </ol>
          <Explain>Le nombre de fois où chaque cantique a été lancé pendant l’étape « Fais une pause ».</Explain>
        </div>
      </div>
    </>,
  )

  // Détail jour par jour (plusieurs pages si la période est longue)
  if (!single) {
    for (let i = 0; i < rows.length; i += ROWS_PER_PAGE) {
      const chunk = rows.slice(i, i + ROWS_PER_PAGE)
      pages.push(
        <>
          <H2 first>Le détail jour par jour{rows.length > ROWS_PER_PAGE ? ` (${Math.floor(i / ROWS_PER_PAGE) + 1}/${Math.ceil(rows.length / ROWS_PER_PAGE)})` : ''}</H2>
          {i === 0 && <p className="mb-[3mm] text-[9pt] leading-[1.5] text-[#4A5672]">Toutes les méditations de la période, avec leurs chiffres. « Fin » = part des jeunes qui vont jusqu’au bout.</p>}
          <DayTable rows={chunk} day={day} />
        </>,
      )
    }
  }

  pages.push(
    <>
      <H2 first>Les 14 pays</H2>
      <table className="w-full text-[8.5pt]">
        <thead>
          <tr className="border-b-[0.4mm] border-[#0B1630] text-left">
            <th className="py-[1.5mm] font-semibold">Pays</th>
            <th className="py-[1.5mm] text-right font-semibold">Jeunes actifs</th>
            <th className="py-[1.5mm] text-right font-semibold">Terminées</th>
            <th className="py-[1.5mm] text-right font-semibold">Part</th>
            <th className="py-[1.5mm] pl-[4mm] font-semibold">Vont jusqu’au bout</th>
            <th className="py-[1.5mm] text-right font-semibold">30 j</th>
            <th className="py-[1.5mm] text-right font-semibold">WhatsApp</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((r) => {
            const c = COUNTRIES.find((x) => x.id === r.id)!
            const ok = whatsappDigits(ligues[r.id].whatsapp).length >= 8
            return (
              <tr key={r.id} className="border-b border-[#E4EAF0]">
                <td className="py-[1.3mm]">
                  <span className="flex items-center gap-[2mm] font-semibold">
                    <Flag id={r.id} className="h-[3mm] w-[4.4mm] rounded-[0.6mm]" />
                    {c.name}
                  </span>
                </td>
                <td className="py-[1.3mm] text-right tabular-nums">{nf.format(r.youth)}</td>
                <td className="py-[1.3mm] text-right tabular-nums">{nf.format(r.finished)}</td>
                <td className="py-[1.3mm] text-right tabular-nums">{pct(r.finished, s.finished)} %</td>
                <td className="py-[1.3mm] pl-[4mm]">
                  <span className="flex items-center gap-[2mm]">
                    <span className="h-[1.6mm] w-[20mm] overflow-hidden rounded-full bg-[#DDF5E7]">
                      <span className="block h-full rounded-full bg-[#12C981]" style={{ width: `${r.completion}%` }} />
                    </span>
                    {r.completion} %
                  </span>
                </td>
                <td className={cn('py-[1.3mm] text-right font-semibold tabular-nums', r.trend >= 0 ? 'text-[#047857]' : 'text-[#A35400]')}>
                  {r.trend >= 0 ? '+' : ''}
                  {r.trend} %
                </td>
                <td className={cn('py-[1.3mm] text-right', ok ? 'text-[#047857]' : 'text-[#C62A2F]')}>{ok ? 'Oui' : 'Manquant'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <Explain>
        <b>Jeunes actifs</b> : jeunes qui ont ouvert l’app au moins une fois ces 7 derniers jours. <b>Terminées</b> et <b>Part</b> : méditations terminées dans le pays sur la
        période, et leur part dans le total. <b>30 j</b> : évolution du nombre de jeunes actifs sur 30 jours. <b>WhatsApp</b> : la Ligue a-t-elle un numéro dans l’app ? (
        {withNumber} sur 14 aujourd’hui).
      </Explain>

      <H2>La communauté</H2>
      <div className="grid grid-cols-4 gap-[3mm]">
        <Tile tint="#D6F5E6" label="Messages en ligne" value={nf.format(online.length)} note="sujets de prière sur le mur" />
        <Tile tint="#DCE9FF" label="Prières reçues" value={nf.format(prayers)} note="« je prie pour toi » 🙏" />
        <Tile tint="#E8DEFF" label="Signalements traités" value={nf.format(handled)} note="par l’équipe" />
        <Tile tint="#FFE7C7" label="Témoignages vidéo" value={nf.format(testimonies.filter((x) => x.published).length)} note="visibles dans l’app" />
      </div>
      <Explain>
        Les sujets de prière sont publiés tout de suite sur le mur. Un jeune peut signaler un message ; l’équipe décide alors de le laisser en ligne ou de le retirer. Une
        « prière reçue », c’est un jeune qui a touché « Je prie » sous un sujet.
      </Explain>
    </>,
  )

  pages.push(
    <>
      <H2 first>Pistes pour la suite</H2>
      <p className="text-[9pt] leading-[1.5] text-[#4A5672]">Des idées tirées des chiffres de ce rapport, à discuter en équipe.</p>
      <ol className="mt-[4mm] space-y-[3mm]">
        {tips.map((tip, i) => (
          <li key={i} className="flex gap-[3mm] rounded-[4mm] bg-[#F1F5F9] p-[3.5mm]">
            <span className="grid size-[7mm] shrink-0 place-items-center rounded-full bg-[#FFE7C7] text-[#A35400]">
              <Lightbulb className="size-[3.8mm]" />
            </span>
            <span className="text-[9pt] leading-[1.5]">
              <b>{tip.title}</b> {tip.text}
            </span>
          </li>
        ))}
      </ol>

      <H2>Les mots du rapport</H2>
      <dl className="grid grid-cols-2 gap-x-[6mm] gap-y-[2.5mm] text-[8.5pt] leading-[1.45]">
        {GLOSSARY.map(([term, def]) => (
          <div key={term}>
            <dt className="font-bold">{term}</dt>
            <dd className="text-[#4A5672]">{def}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-[6mm] rounded-[4mm] bg-[#F1F5F9] p-[4mm] text-[7.5pt] leading-[1.5] text-[#5E7088]">
        <p className="font-semibold text-[#0B1630]">Comment ces chiffres sont mesurés</p>
        <p className="mt-[1mm]">
          Les chiffres viennent de comptages anonymes envoyés par les téléphones (une méditation commencée, une étape atteinte, un défi accepté). Ils ne contiennent jamais le
          contenu des journaux ni l’identité des jeunes. Dans ce prototype, ce sont des données de démonstration, disponibles du {longFr(FIRST_DAY)} au {longFr(DEMO_TODAY)}.
        </p>
      </div>
    </>,
  )

  // Pour un jour seul, versets et cantiques tiennent sur une demi-page : les pays et la communauté les rejoignent.
  if (single && pages.length >= 4) {
    pages.splice(
      2,
      2,
      <>
        {pages[2]}
        <div className="mt-[8mm]" />
        {pages[3]}
      </>,
    )
  }

  return (
    <div className="report min-h-dvh bg-[#E6EBF2] pb-[40px] text-[#0B1630] antialiased print:bg-white print:pb-0" style={PLATFORM_FONT}>
      <Toolbar mode={mode} from={from} to={to} pages={pages.length} go={go} />
      {pages.map((content, i) => (
        <Page key={i} n={i + 1} total={pages.length}>
          {content}
        </Page>
      ))}
    </div>
  )
}

/* ---------------- Barre d'outils (absente du PDF) ---------------- */

function Toolbar({ mode, from, to, pages, go }: { mode: Mode; from: string; to: string; pages: number; go: (q: string) => void }) {
  const choices: { id: Mode; label: string }[] = [
    { id: '7', label: '7 jours' },
    { id: '30', label: '30 jours' },
    { id: 'tout', label: 'Depuis le lancement' },
    { id: 'jour', label: 'Un jour précis' },
    { id: 'dates', label: 'Choisir les dates' },
  ]
  const pick = (m: Mode) => {
    if (m === '7') go('periode=7')
    else if (m === '30') go('periode=30')
    else if (m === 'tout') go('periode=0')
    else if (m === 'jour') go(`jour=${to}`)
    else go(`du=${from}&au=${to}`)
  }
  const date = 'h-[34px] rounded-full bg-white px-[12px] text-[13px] font-semibold text-[#0B1630] outline-none'
  return (
    <div className="no-print sticky top-0 z-10 bg-[#001530] text-white shadow-[0_8px_20px_-12px_rgba(0,0,0,0.6)]">
      <div className="mx-auto flex max-w-[860px] flex-wrap items-center gap-[10px] px-[16px] pt-[12px]">
        <Link href="/statistiques" className="flex h-[36px] items-center gap-[7px] rounded-full bg-white/10 px-[14px] text-[13.5px] font-semibold hover:bg-white/15">
          <ArrowLeft className="size-[16px]" />
          Statistiques
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-[14.5px] font-bold">Rapport d’activité</p>
          <p className="text-[12px] text-white/60">
            {pages} pages A4 · aperçu avant téléchargement
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex h-[38px] items-center gap-[7px] rounded-full bg-[#0168FF] px-[16px] text-[13.5px] font-semibold hover:bg-[#005CE6]"
        >
          <Download className="size-[16px]" />
          Télécharger en PDF
        </button>
      </div>
      <div className="mx-auto flex max-w-[860px] flex-wrap items-center gap-[6px] px-[16px] pb-[12px] pt-[10px]">
        {choices.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => pick(c.id)}
            aria-pressed={mode === c.id}
            className={cn('h-[34px] rounded-full px-[13px] text-[13px] font-semibold', mode === c.id ? 'bg-white text-[#001530]' : 'bg-white/10 text-white/80 hover:bg-white/15')}
          >
            {c.label}
          </button>
        ))}
        {mode === 'jour' && (
          <input type="date" value={from} min={FIRST_DAY} max={DEMO_TODAY} onChange={(e) => e.target.value && go(`jour=${e.target.value}`)} aria-label="Jour du rapport" className={date} />
        )}
        {mode === 'dates' && (
          <span className="flex items-center gap-[6px] text-[13px]">
            du
            <input type="date" value={from} min={FIRST_DAY} max={DEMO_TODAY} onChange={(e) => e.target.value && go(`du=${e.target.value}&au=${to}`)} aria-label="Premier jour" className={date} />
            au
            <input type="date" value={to} min={FIRST_DAY} max={DEMO_TODAY} onChange={(e) => e.target.value && go(`du=${from}&au=${e.target.value}`)} aria-label="Dernier jour" className={date} />
          </span>
        )}
      </div>
    </div>
  )
}

/* ---------------- Éléments du rapport ---------------- */

function Cover({ periodLabel, generated, author, single }: { periodLabel: string; generated: string; author: string; single: boolean }) {
  return (
    <header className="rounded-[6mm] bg-[#001530] p-[7mm] text-white">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-[2.5mm]">
          <span className="grid size-[9mm] place-items-center rounded-[2.5mm] bg-[#0168FF]">
            <Leaves className="size-[5mm]" />
          </span>
          <span className="text-[11pt] font-bold">RDV The App</span>
        </span>
        <span className="text-[8.5pt] text-white/60">Ligue pour la Lecture de la Bible · 14 pays</span>
      </div>
      <h1 className="mt-[6mm] text-[22pt] font-bold leading-[1.1] tracking-[-0.02em]">{single ? 'Rapport du jour' : 'Rapport d’activité'}</h1>
      <p className="mt-[2mm] text-[11pt] text-white/80">{periodLabel}</p>
      <p className="mt-[1mm] text-[8.5pt] text-white/50">
        Préparé le {generated}
        {author ? ` par ${author}` : ''}
      </p>
    </header>
  )
}

function DayCard({ d, stats }: { d: DayDraft; stats: DayStats }) {
  return (
    <div className="mt-[5mm] flex gap-[4mm] rounded-[4mm] bg-[#F1F5F9] p-[3.5mm]">
      {d.image && (
        <span className="relative h-[26mm] w-[38mm] shrink-0 overflow-hidden rounded-[3mm]">
          <Image src={d.image} alt="" fill sizes="160px" className="object-cover" />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-[8pt] font-semibold text-[#0168FF]">La méditation de ce jour</p>
        <p className="text-[13pt] font-bold tracking-[-0.01em]">{d.title || 'Méditation'}</p>
        <p className="text-[8.5pt] text-[#4A5672]">
          {d.passage}
          {d.author ? ` · écrite par ${d.author}` : ''} · publiée à 05:00
        </p>
        {d.hook && (
          <p className="mt-[1mm] line-clamp-2 text-[8.5pt] italic text-[#4A5672]" style={{ fontFamily: 'Georgia, serif' }}>
            {d.hook}
          </p>
        )}
      </div>
      <div className="ml-auto shrink-0 text-right text-[8pt] text-[#4A5672]">
        <p>
          <b className="text-[12pt] text-[#0B1630]">{nf.format(stats.started)}</b>
          <br />
          jeunes
        </p>
      </div>
    </div>
  )
}

/* Pour un jour seul : le contenu de la méditation, à côté de ses chiffres. */
function SingleDayContent({ d }: { d: DayDraft }) {
  const verses = lookupPassage(d.passage)
  const key = verses?.find((v) => v.n === d.keyVerse)
  return (
    <>
      <H2>Ce que les jeunes ont lu ce jour-là</H2>
      <div className="grid grid-cols-2 gap-[4mm] text-[8.5pt] leading-[1.5]">
        <Block title="1 · Prière du jour" color="#0AA7AB">
          <span className="italic" style={{ fontFamily: 'Georgia, serif' }}>
            {d.prayer || '—'}
          </span>
        </Block>
        <Block title={`2 · ${d.passage || 'Passage'}`} color="#0168FF">
          {key ? (
            <>
              Verset clé, v. {key.n} : <span className="italic" style={{ fontFamily: 'Georgia, serif' }}>« {key.t} »</span>
            </>
          ) : (
            '—'
          )}
        </Block>
        <Block title="3 · Commentaire du jour" color="#4F5BD5">
          {d.commentary || '—'}
          {d.bookPage ? <span className="text-[#5E7088]"> (RDV The Book, p. {d.bookPage})</span> : null}
        </Block>
        <Block title="4 · Défi du jour" color="#12C981">
          {d.challenge || '—'}
        </Block>
      </div>
      <Explain>Ce rappel aide à relier les chiffres au contenu : une étape où beaucoup de jeunes s’arrêtent est souvent une étape trop longue ou peu claire ce jour-là.</Explain>
    </>
  )
}

function Block({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[3.5mm] border-l-[1.2mm] bg-[#F7F9FC] p-[3mm]" style={{ borderColor: color }}>
      <p className="text-[8pt] font-bold" style={{ color }}>
        {title}
      </p>
      <p className="mt-[1mm] line-clamp-5">{children}</p>
    </div>
  )
}

function Page({ n, total, children }: { n: number; total: number; children: React.ReactNode }) {
  return (
    <section className="report-page relative mx-auto mt-[24px] flex h-[297mm] w-[210mm] flex-col bg-white px-[14mm] pb-[11mm] pt-[13mm] shadow-[0_20px_50px_-24px_rgba(0,21,48,0.45)] print:m-0 print:shadow-none">
      <div className="flex-1 overflow-hidden">{children}</div>
      <footer className="flex items-center justify-between border-t border-[#E4EAF0] pt-[3mm] text-[7.5pt] text-[#8C97AD]">
        <span>RDV The App · Rapport d’activité</span>
        <span>
          Page {n} / {total}
        </span>
      </footer>
    </section>
  )
}

function H2({ children, first }: { children: React.ReactNode; first?: boolean }) {
  return <h2 className={cn('mb-[2.5mm] text-[13pt] font-bold tracking-[-0.02em]', first ? 'mt-0' : 'mt-[6mm]')}>{children}</h2>
}

function H3({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn('text-[9.5pt] font-bold', className)}>{children}</h3>
}

/* « Ce que ça veut dire » sous chaque partie. */
function Explain({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-[2.5mm] border-l-[0.8mm] border-[#0168FF]/40 pl-[3mm] text-[7.8pt] leading-[1.5] text-[#5E7088]">
      <b className="text-[#0B1630]">Ce que ça veut dire · </b>
      {children}
    </p>
  )
}

function fmtDelta(d: { value: number; kind: 'count' | 'rate' } | null) {
  if (!d) return '—'
  const sign = d.value > 0 ? '+' : d.value < 0 ? '−' : ''
  const v = Math.abs(d.value).toLocaleString('fr-FR', { maximumFractionDigits: 1 })
  return d.kind === 'rate' ? `${sign}${v} point${Math.abs(d.value) >= 2 ? 's' : ''}` : `${sign}${v} %`
}

function Tile({ tint, label, value, note, change }: { tint: string; label: string; value: string; note?: string; change?: { value: number; kind: 'count' | 'rate' } | null }) {
  return (
    <div className="rounded-[4mm] p-[3.2mm]" style={{ background: tint }}>
      <p className="text-[7.5pt] font-semibold text-[#4A5672]">{label}</p>
      <p className="mt-[0.5mm] text-[15pt] font-bold tabular-nums tracking-[-0.02em]">{value}</p>
      {change !== undefined && (
        <p className={cn('text-[7.5pt] font-bold', !change ? 'text-[#8C97AD]' : change.value >= 0 ? 'text-[#047857]' : 'text-[#C2410C]')}>
          {change ? `${change.value >= 0 ? '▲' : '▼'} ${fmtDelta(change)}` : 'pas de données avant'}
        </p>
      )}
      {note && <p className="text-[7pt] text-[#4A5672]">{note}</p>}
    </div>
  )
}

function MedTable({ rows, title }: { rows: DayStats[]; title: (date: string) => string }) {
  return (
    <table className="mt-[2mm] w-full text-[8.5pt]">
      <thead>
        <tr className="border-b-[0.4mm] border-[#0B1630] text-left">
          <th className="py-[1.4mm] font-semibold">Jour</th>
          <th className="py-[1.4mm] font-semibold">Méditation</th>
          <th className="py-[1.4mm] text-right font-semibold">Commencées</th>
          <th className="py-[1.4mm] text-right font-semibold">Terminées</th>
          <th className="py-[1.4mm] text-right font-semibold">Jusqu’au bout</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.date} className="border-b border-[#E4EAF0]">
            <td className="whitespace-nowrap py-[1.3mm] pr-[3mm]">{shortDate(r.date)}</td>
            <td className="max-w-[70mm] truncate py-[1.3mm] font-semibold">{title(r.date)}</td>
            <td className="py-[1.3mm] text-right tabular-nums">{nf.format(r.started)}</td>
            <td className="py-[1.3mm] text-right tabular-nums">{nf.format(r.finished)}</td>
            <td className="py-[1.3mm] text-right font-semibold tabular-nums">{pct(r.finished, r.started)} %</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function DayTable({ rows, day }: { rows: DayStats[]; day: (date: string) => DayDraft }) {
  return (
    <table className="w-full text-[8pt]">
      <thead>
        <tr className="border-b-[0.4mm] border-[#0B1630] text-left">
          <th className="py-[1.4mm] font-semibold">Jour</th>
          <th className="py-[1.4mm] font-semibold">Méditation</th>
          <th className="py-[1.4mm] text-right font-semibold">Début</th>
          <th className="py-[1.4mm] text-right font-semibold">Fin</th>
          <th className="py-[1.4mm] text-right font-semibold">%</th>
          <th className="py-[1.4mm] text-right font-semibold">Défis</th>
          <th className="py-[1.4mm] text-right font-semibold">Partages</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const d = day(r.date)
          return (
            <tr key={r.date} className="border-b border-[#E4EAF0]">
              <td className="whitespace-nowrap py-[1.2mm] pr-[2mm]">{shortDate(r.date)}</td>
              <td className="max-w-[66mm] py-[1.2mm] pr-[2mm]">
                <span className="block truncate font-semibold">{d.title || 'Méditation'}</span>
                <span className="block truncate text-[7pt] text-[#8C97AD]">{d.passage}</span>
              </td>
              <td className="py-[1.2mm] text-right tabular-nums">{nf.format(r.started)}</td>
              <td className="py-[1.2mm] text-right tabular-nums">{nf.format(r.finished)}</td>
              <td className="py-[1.2mm] text-right font-semibold tabular-nums">{pct(r.finished, r.started)}</td>
              <td className="py-[1.2mm] text-right tabular-nums">{nf.format(r.challenges)}</td>
              <td className="py-[1.2mm] text-right tabular-nums">{nf.format(r.shares)}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

function MiniChart({ rows }: { rows: DayStats[] }) {
  const W = 180
  const H = 46
  const max = Math.max(...rows.map((r) => r.started)) * 1.08
  const x = (i: number) => (rows.length === 1 ? 0 : (i / (rows.length - 1)) * W)
  const y = (v: number) => H - (v / max) * H
  const line = (k: 'started' | 'finished') => rows.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)},${y(r[k]).toFixed(2)}`).join(' ')
  return (
    <div>
      <svg viewBox={`0 -2 ${W} ${H + 2}`} className="h-[44mm] w-full" preserveAspectRatio="none">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#E4EAF0" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={`${line('started')} L${W},${H} L0,${H} Z`} fill="#EAF2FF" />
        <path d={line('started')} fill="none" stroke="#0168FF" strokeOpacity="0.4" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <path d={line('finished')} fill="none" stroke="#0168FF" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-[1mm] flex justify-between text-[7pt] text-[#8C97AD]">
        <span>{shortDate(rows[0].date)}</span>
        <span className="flex gap-[4mm]">
          <span className="flex items-center gap-[1mm]">
            <span className="inline-block h-[0.6mm] w-[4mm] bg-[#0168FF]/40" /> Commencées
          </span>
          <span className="flex items-center gap-[1mm]">
            <span className="inline-block h-[0.6mm] w-[4mm] bg-[#0168FF]" /> Terminées
          </span>
        </span>
        <span>{shortDate(rows[rows.length - 1].date)}</span>
      </div>
    </div>
  )
}

function HourChart({ total }: { total: number }) {
  const max = Math.max(...HOURS.map((h) => h.share))
  return (
    <div>
      <div className="flex h-[28mm] items-end gap-[1mm]">
        {HOURS.map((h) => (
          <div key={h.hour} className="flex flex-1 flex-col items-center justify-end">
            <span className="text-[6pt] tabular-nums text-[#8C97AD]">{h.share >= max * 0.5 ? nf.format(Math.round(total * h.share)) : ''}</span>
            <span className={cn('w-full rounded-t-[1mm]', h.hour >= 5 && h.hour <= 7 ? 'bg-[#0168FF]' : 'bg-[#0168FF]/35')} style={{ height: `${(h.share / max) * 22}mm` }} />
          </div>
        ))}
      </div>
      <div className="mt-[1mm] flex gap-[1mm]">
        {HOURS.map((h) => (
          <span key={h.hour} className="flex-1 text-center text-[6.5pt] text-[#8C97AD]">
            {h.hour}h
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Textes ---------------- */

const STEP_HINT: Record<string, string> = {
  'Lis ta Bible': 'Les jeunes s’arrêtent après la pause : un passage trop long peut décourager. Viser 6 à 8 versets.',
  Médite: 'Les jeunes s’arrêtent au moment du commentaire : il est peut-être trop long ou trop difficile. Viser 3 à 4 phrases, avec une question simple.',
  'Vis-le': 'Les jeunes lisent et méditent, mais ne vont pas jusqu’au défi : un défi plus court et plus concret, faisable en 5 minutes, peut aider.',
}

const GLOSSARY: [string, string][] = [
  ['Jeune actif', 'Un jeune qui a ouvert l’app au moins une fois dans les 7 derniers jours.'],
  ['Méditation commencée', 'Le jeune a ouvert la méditation du jour (étape « Fais une pause »).'],
  ['Méditation terminée', 'Le jeune est arrivé à la dernière étape, « Vis-le ».'],
  ['Aller jusqu’au bout', 'Sur 100 jeunes qui commencent, combien terminent.'],
  ['Défi relevé', 'Le jeune a touché « Je relève ce défi » à l’étape Vis-le.'],
  ['Réponse au livre', 'Le jeune a répondu aux questions de RDV The Book dans son journal.'],
  ['Image partagée', 'Le jeune a envoyé l’image du verset en story ou sur WhatsApp.'],
  ['Rattrapage', 'Une méditation d’un jour passé, faite plus tard depuis les Archives.'],
  ['Verset surligné', 'Un verset marqué en couleur pendant la lecture.'],
  ['Signalement', 'Un jeune signale un message du mur ; l’équipe le vérifie.'],
  ['Point', 'Écart entre deux pourcentages : de 78 % à 80 %, c’est +2 points.'],
]

function buildTips({
  s,
  countries,
  withNumber,
  single,
}: {
  s: { worst: { step: string; share: number }; byWeekday: (number | null)[]; avg: number; challengeRate: number; shares: number; finished: number; noBook: number; reachedMedite: number }
  countries: { id: string; completion: number }[]
  withNumber: number
  single: boolean
}) {
  const tips: { title: string; text: string }[] = []
  tips.push({ title: `Alléger l’étape « ${s.worst.step} ».`, text: STEP_HINT[s.worst.step] ?? '' })
  const weak = countries.filter((c) => c.completion < 80).map((c) => COUNTRIES.find((x) => x.id === c.id)?.name)
  if (weak.length) tips.push({ title: 'Accompagner certains pays.', text: `${weak.join(', ')} : moins de 80 % des jeunes vont jusqu’au bout. Un échange avec ces Ligues peut aider à comprendre pourquoi.` })
  if (withNumber < 14) tips.push({ title: 'Compléter les numéros WhatsApp des Ligues.', text: `${14 - withNumber} Ligue${14 - withNumber > 1 ? 's' : ''} n’${14 - withNumber > 1 ? 'ont' : 'a'} pas encore de numéro : les jeunes de ces pays ne peuvent pas joindre leur Ligue depuis l’app.` })
  if (pct(s.noBook, s.reachedMedite) >= 10)
    tips.push({
      title: 'Aider les jeunes qui n’ont pas le livre.',
      text: `${pct(s.noBook, s.reachedMedite)} % des jeunes arrivés à « Médite » n’ont pas encore RDV The Book. Les Ligues peuvent prévoir des livres partagés dans les groupes de jeunes, ou des livres offerts par des parrains.`,
    })
  const sunday = s.byWeekday[0]
  if (!single && sunday !== null && sunday < s.avg * 0.9)
    tips.push({ title: 'Penser au dimanche.', text: 'Moins de jeunes ouvrent l’app le dimanche. Une méditation plus courte ce jour-là, ou un rappel à une autre heure, peut aider.' })
  if (s.challengeRate < 65) tips.push({ title: 'Rendre les défis plus tentants.', text: `${s.challengeRate} % des jeunes qui terminent relèvent le défi. Des défis précis (« envoie un message à… ») marchent mieux que des défis vagues.` })
  if (pct(s.shares, s.finished) < 15) tips.push({ title: 'Encourager le partage.', text: 'Peu de jeunes partagent l’image du verset. Un verset court et fort, et une invitation claire à le partager, font connaître le RDV autour d’eux.' })
  return tips.slice(0, 5)
}
