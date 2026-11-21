'use client'

import { Suspense, useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Check,
  CircleDollarSign,
  Eye,
  EyeOff,
  Flag as FlagIcon,
  HeartHandshake,
  Loader2,
  Phone,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  UploadCloud,
  Video,
} from 'lucide-react'
import { Band, Card, PlatformShell } from '@/components/platform/shell'
import { Flag } from '@/components/mobile-app/flags'
import { cn } from '@/lib/utils'
import { COUNTRIES, type CountryId, type PrayerPost } from '@/lib/mobile-app-data'
import {
  WALL_POSTS,
  deleteVideo,
  durationLabel,
  inspectVideo,
  keepPost,
  pendingReports,
  removePost,
  restorePost,
  saveTestimonies,
  saveVideo,
  useTestimonies,
  useWall,
  type Report,
  type Testimony,
  type WallModeration,
} from '@/lib/community-store'

/* Plateforme · Communauté. Les sujets de prière sont publiés tout de suite dans l'app ;
   l'équipe examine ceux que les jeunes signalent et gère les témoignages vidéo. */

type Tab = 'signales' | 'mur' | 'retires' | 'temoignages'

const nf = new Intl.NumberFormat('fr-FR')
const countryId = (name: string): CountryId | undefined => COUNTRIES.find((c) => c.name === name)?.id

export default function CommunautePage() {
  return (
    <Suspense fallback={null}>
      <Communaute />
    </Suspense>
  )
}

function Communaute() {
  const params = useSearchParams()
  const router = useRouter()
  const wall = useWall()
  const testimonies = useTestimonies()
  const pending = pendingReports(wall)
  const online = WALL_POSTS.filter((p) => !wall.removed[p.id])
  const removed = WALL_POSTS.filter((p) => wall.removed[p.id])
  // Par défaut, les signalements : c'est ce qui demande une action.
  const tab = (params.get('onglet') as Tab | null) ?? 'signales'
  const go = (t: Tab) => router.replace(`/communaute?onglet=${t}`, { scroll: false })

  const tabs: { id: Tab; label: string; count: number; alert?: boolean }[] = [
    { id: 'signales', label: 'Signalés', count: pending.length, alert: pending.length > 0 },
    { id: 'mur', label: 'Mur d’encouragement', count: online.length },
    { id: 'retires', label: 'Retirés', count: removed.length },
    { id: 'temoignages', label: 'Témoignages vidéo', count: testimonies.length },
  ]

  return (
    <PlatformShell>
      <Band title="Communauté" sub="Les sujets de prière sont publiés tout de suite dans l’app. L’équipe vérifie ceux que les jeunes signalent.">
        <div role="tablist" className="-mx-[4px] mt-[18px] flex gap-[6px] overflow-x-auto px-[4px] pb-[2px] [scrollbar-width:none]">
          {tabs.map((t) => {
            const on = t.id === tab
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => go(t.id)}
                className={cn(
                  'flex h-[42px] shrink-0 items-center gap-[8px] rounded-full pl-[16px] pr-[8px] text-[14px] font-semibold transition-colors',
                  on ? 'bg-white text-[#001530]' : 'bg-white/[0.07] text-white/80 ring-1 ring-white/10 hover:bg-white/[0.12] hover:text-white',
                )}
              >
                {t.label}
                <span
                  className={cn(
                    'grid h-[26px] min-w-[26px] place-items-center rounded-full px-[7px] text-[12.5px] font-bold tabular-nums',
                    t.alert ? 'bg-[#E5484D] text-white' : on ? 'bg-[#EEF2F7] text-[#001530]' : 'bg-white/10 text-white',
                  )}
                >
                  {t.count}
                </span>
              </button>
            )
          })}
        </div>
      </Band>

      <div className="grid w-full grid-cols-1 items-start gap-[18px] px-[20px] pb-[48px] pt-[20px] sm:px-[28px] lg:grid-cols-[minmax(0,1fr)_340px] xl:px-[40px] [&>*]:min-w-0">
        <main>
          {tab === 'signales' && <Reported ids={pending} reports={wall.reports} />}
          {tab === 'mur' && <Wall posts={online} />}
          {tab === 'retires' && <Removed posts={removed} wall={wall} />}
          {tab === 'temoignages' && <Testimonies list={testimonies} />}
        </main>
        <aside className="space-y-[16px] lg:sticky lg:top-[20px]">
          {tab === 'temoignages' ? (
            <AddTestimony onAdded={(t) => saveTestimonies([t, ...testimonies])} />
          ) : (
            <>
              <Rules />
              <WeekFigures wall={wall} online={online} />
            </>
          )}
        </aside>
      </div>
    </PlatformShell>
  )
}

/* ---------------- Messages ---------------- */

function Author({ p }: { p: PrayerPost }) {
  const cid = countryId(p.country)
  return (
    <div className="flex items-center gap-[10px]">
      {p.avatar ? (
        <Image src={p.avatar} alt="" width={38} height={38} className="size-[38px] rounded-full object-cover" />
      ) : (
        <span className="grid size-[38px] place-items-center rounded-full bg-[var(--tint-blue)] text-[15px] font-bold text-[#0168FF]">{p.author[0]}</span>
      )}
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-[6px] text-[14.5px] font-semibold">
          {p.author} {cid && <Flag id={cid} className="h-[11px] w-[16px] rounded-[2px]" />}
        </p>
        <p className="text-[12px] text-[var(--ink-2)]">
          {p.country} · {p.time}
        </p>
      </div>
      <span className="rounded-full bg-[var(--field)] px-[9px] py-[3px] text-[12px] font-semibold text-[var(--ink-2)]" title="Jeunes qui ont prié pour ce sujet">
        🙏 {p.count}
      </span>
    </div>
  )
}

function Reported({ ids, reports }: { ids: string[]; reports: Record<string, Report> }) {
  const posts = ids.map((id) => WALL_POSTS.find((p) => p.id === id)).filter((p): p is PrayerPost => Boolean(p))
  if (!posts.length) return <EmptyState icon={<ShieldCheck className="size-[28px]" />} title="Aucun message signalé" text="Le mur est calme. Les nouveaux signalements des jeunes apparaîtront ici." />
  return (
    <section>
      <p className="mb-[12px] text-[14px] text-[var(--ink-2)]">
        {posts.length} message{posts.length > 1 ? 's' : ''} à examiner. Ils restent visibles dans l’app jusqu’à votre décision.
      </p>
      <ul className="space-y-[12px]">
        {posts.map((p) => {
          const r = reports[p.id]
          const reasons = [...new Set(r.reasons)]
          return (
            <li key={p.id}>
              <Card className="grid gap-[16px] p-[18px] md:grid-cols-[minmax(0,1fr)_190px]">
                <div className="min-w-0">
                  <Author p={p} />
                  <blockquote className="mt-[12px] break-words border-l-[3px] border-[#E5484D]/50 pl-[12px] text-[16px] leading-[24px]">{p.text}</blockquote>
                  <p className="mt-[12px] inline-flex items-center gap-[7px] rounded-full bg-[var(--tint-red)] px-[11px] py-[5px] text-[12.5px] font-semibold text-[var(--red-text)]">
                    <FlagIcon className="size-[13px]" />
                    {r.count} signalement{r.count > 1 ? 's' : ''} · {reasons.join(', ')}
                  </p>
                </div>
                <div className="flex flex-col gap-[8px] md:justify-center">
                  <button
                    type="button"
                    onClick={() => removePost(p.id)}
                    className="inline-flex h-[42px] items-center justify-center gap-[7px] rounded-full bg-[#E5484D] px-[16px] text-[14px] font-semibold text-white hover:bg-[#D13A3F] active:scale-[0.98]"
                  >
                    <EyeOff className="size-[16px]" />
                    Retirer du mur
                  </button>
                  <button
                    type="button"
                    onClick={() => keepPost(p.id)}
                    className="inline-flex h-[42px] items-center justify-center gap-[7px] rounded-full bg-[var(--field)] px-[16px] text-[14px] font-semibold hover:bg-[var(--tint-green)] active:scale-[0.98]"
                  >
                    <Check className="size-[16px]" strokeWidth={2.6} />
                    Laisser en ligne
                  </button>
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Toolbar({ query, setQuery, country, setCountry, count, noun }: { query: string; setQuery: (v: string) => void; country: string; setCountry: (v: string) => void; count: number; noun: string }) {
  return (
    <div className="mb-[14px] flex flex-wrap items-center gap-[10px]">
      <span className="relative min-w-[200px] flex-1">
        <Search className="pointer-events-none absolute left-[13px] top-1/2 size-[16px] -translate-y-1/2 text-[var(--ink-3)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Chercher un prénom ou un mot"
          aria-label="Chercher un message"
          className="h-[42px] w-full rounded-full bg-[var(--surface)] pl-[38px] pr-[14px] text-[14px] shadow-[var(--shadow)] outline-none placeholder:text-[var(--ink-3)] focus:ring-[3px] focus:ring-[#0168FF]/25"
        />
      </span>
      <select
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        aria-label="Pays"
        className="h-[42px] rounded-full bg-[var(--surface)] px-[16px] text-[14px] font-semibold shadow-[var(--shadow)] outline-none focus:ring-[3px] focus:ring-[#0168FF]/25"
      >
        <option value="all">Tous les pays</option>
        {COUNTRIES.map((c) => (
          <option key={c.id} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>
      <span className="text-[13px] text-[var(--ink-2)]">
        {count} {noun}
      </span>
    </div>
  )
}

const matches = (p: PrayerPost, country: string, query: string) =>
  (country === 'all' || p.country === country) && `${p.author} ${p.text}`.toLowerCase().includes(query.trim().toLowerCase())

function Wall({ posts }: { posts: PrayerPost[] }) {
  const [country, setCountry] = useState('all')
  const [query, setQuery] = useState('')
  const shown = posts.filter((p) => matches(p, country, query))
  return (
    <section>
      <Toolbar query={query} setQuery={setQuery} country={country} setCountry={setCountry} count={shown.length} noun={shown.length > 1 ? 'messages en ligne' : 'message en ligne'} />
      {shown.length ? (
        <ul className="grid gap-[12px] xl:grid-cols-2">
          {shown.map((p) => (
            <li key={p.id}>
              <Card className="flex h-full flex-col p-[16px]">
                <Author p={p} />
                <p className="mt-[10px] break-words text-[15px] leading-[22px]">{p.text}</p>
                <div className="mt-auto flex justify-end pt-[12px]">
                  <button
                    type="button"
                    onClick={() => removePost(p.id)}
                    className="inline-flex h-[34px] items-center gap-[6px] rounded-full px-[12px] text-[13px] font-semibold text-[var(--ink-2)] hover:bg-[var(--tint-red)] hover:text-[var(--red-text)]"
                  >
                    <EyeOff className="size-[15px]" />
                    Retirer
                  </button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={<Search className="size-[26px]" />} title="Aucun message" text="Rien ne correspond à cette recherche." />
      )}
    </section>
  )
}

function Removed({ posts, wall }: { posts: PrayerPost[]; wall: WallModeration }) {
  if (!posts.length) return <EmptyState icon={<EyeOff className="size-[26px]" />} title="Aucun message retiré" text="Les messages retirés du mur apparaîtront ici, et pourront être remis en ligne." />
  return (
    <ul className="grid gap-[12px] xl:grid-cols-2">
      {posts.map((p) => {
        const reasons = wall.reports[p.id] ? [...new Set(wall.reports[p.id].reasons)].join(', ') : null
        return (
          <li key={p.id}>
            <Card className="flex h-full flex-col p-[16px]">
              <Author p={p} />
              <p className="mt-[10px] break-words text-[15px] leading-[22px] text-[var(--ink-2)] line-through decoration-[var(--ink-3)]/40">{p.text}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-[8px] pt-[12px]">
                <span className="text-[12px] text-[var(--ink-3)]">{reasons ? `Signalé : ${reasons}` : 'Retiré par l’équipe'}</span>
                <button
                  type="button"
                  onClick={() => restorePost(p.id)}
                  className="inline-flex h-[34px] items-center gap-[6px] rounded-full bg-[var(--field)] px-[12px] text-[13px] font-semibold hover:bg-[var(--tint-green)]"
                >
                  <RotateCcw className="size-[14px]" />
                  Remettre en ligne
                </button>
              </div>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}

function EmptyState({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <Card className="grid place-items-center px-[20px] py-[56px] text-center">
      <span className="grid size-[60px] place-items-center rounded-full bg-[var(--tint-green)] text-[#12C981]">{icon}</span>
      <p className="mt-[12px] text-[16px] font-bold">{title}</p>
      <p className="mt-[4px] max-w-[360px] text-[13.5px] text-[var(--ink-2)]">{text}</p>
    </Card>
  )
}

/* ---------------- Colonne de droite ---------------- */

function Rules() {
  const rules = [
    { icon: <Phone className="size-[16px]" />, text: 'Numéro de téléphone, adresse ou lien', action: 'Retirer', bad: true },
    { icon: <CircleDollarSign className="size-[16px]" />, text: 'Demande d’argent ou publicité', action: 'Retirer', bad: true },
    { icon: <Ban className="size-[16px]" />, text: 'Propos blessants, moqueries, contenu choquant', action: 'Retirer', bad: true },
    { icon: <HeartHandshake className="size-[16px]" />, text: 'Sujet sincère, même hors sujet ou maladroit', action: 'Laisser', bad: false },
  ]
  return (
    <Card as="section" className="p-[18px]">
      <h2 className="text-[15px] font-bold">Règles du mur</h2>
      <p className="mt-[2px] text-[12.5px] text-[var(--ink-2)]">Pour décider vite, et de la même façon dans les 14 pays.</p>
      <ul className="mt-[12px] space-y-[8px]">
        {rules.map((r) => (
          <li key={r.text} className="flex items-center gap-[10px] rounded-[14px] bg-[var(--field)] px-[10px] py-[8px]">
            <span className={cn('grid size-[30px] shrink-0 place-items-center rounded-full', r.bad ? 'bg-[var(--tint-red)] text-[var(--red-text)]' : 'bg-[var(--tint-green)] text-[var(--green-text)]')}>{r.icon}</span>
            <span className="min-w-0 flex-1 text-[12.5px] leading-[17px]">{r.text}</span>
            <span className={cn('text-[11.5px] font-bold', r.bad ? 'text-[var(--red-text)]' : 'text-[var(--green-text)]')}>{r.action}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function WeekFigures({ wall, online }: { wall: WallModeration; online: PrayerPost[] }) {
  const prayers = online.reduce((s, p) => s + p.count, 0)
  const handled = Object.keys(wall.kept).length + Object.keys(wall.removed).length
  return (
    <Card as="section" className="p-[18px]">
      <h2 className="text-[15px] font-bold">Sur le mur</h2>
      <div className="mt-[12px] grid grid-cols-2 gap-[8px]">
        <Figure value={nf.format(online.length)} label="messages en ligne" tint="var(--tint-green)" />
        <Figure value={nf.format(prayers)} label="prières reçues 🙏" tint="var(--tint-blue)" />
        <Figure value={nf.format(handled)} label="signalements traités" tint="var(--tint-purple)" />
        <Figure value={nf.format(Object.keys(wall.removed).length)} label="messages retirés" tint="var(--tint-grey)" />
      </div>
    </Card>
  )
}

function Figure({ value, label, tint }: { value: string; label: string; tint: string }) {
  return (
    <div className="rounded-[14px] px-[12px] py-[10px]" style={{ background: tint }}>
      <p className="text-[20px] font-bold tabular-nums">{value}</p>
      <p className="text-[11.5px] leading-[15px] text-[var(--ink-2)]">{label}</p>
    </div>
  )
}

/* ---------------- Témoignages vidéo ---------------- */

function Testimonies({ list }: { list: Testimony[] }) {
  const move = (i: number, delta: number) => {
    const next = [...list]
    const [item] = next.splice(i, 1)
    next.splice(i + delta, 0, item)
    saveTestimonies(next)
  }
  const toggle = (t: Testimony) => saveTestimonies(list.map((x) => (x.id === t.id ? { ...x, published: !x.published } : x)))
  const remove = async (t: Testimony) => {
    if (!window.confirm(`Supprimer le témoignage de ${t.author} ?`)) return
    saveTestimonies(list.filter((x) => x.id !== t.id))
    if (t.hasVideo) await deleteVideo(t.id).catch(() => undefined)
  }

  if (!list.length) return <EmptyState icon={<Video className="size-[26px]" />} title="Aucun témoignage" text="Importez une première vidéo avec le formulaire à droite." />
  return (
    <section>
      <p className="mb-[12px] text-[14px] text-[var(--ink-2)]">Dans cet ordre dans la Communauté de l’app. Seuls les témoignages visibles sont montrés aux jeunes.</p>
      <ol className="grid gap-[14px] sm:grid-cols-2 xl:grid-cols-3">
        {list.map((t, i) => (
          <li key={t.id}>
            <Card className="flex h-full flex-col overflow-hidden">
              <span className="relative block aspect-video bg-[#1B1712]">
                <Image src={t.image} alt="" fill sizes="420px" className={cn('object-cover', !t.published && 'opacity-40 grayscale')} />
                <span className="absolute left-[10px] top-[10px] grid size-[24px] place-items-center rounded-full bg-white text-[12px] font-bold text-[#001530]">{i + 1}</span>
                <span className="absolute bottom-[10px] right-[10px] rounded-full bg-black/60 px-[8px] py-[2px] text-[11.5px] font-semibold text-white">{t.duration}</span>
                <span className="absolute inset-0 m-auto grid size-[46px] place-items-center rounded-full bg-white/85 text-[#1B1712]">
                  <Play className="ml-[2px] size-[18px] fill-current" />
                </span>
                {!t.published && <span className="absolute right-[10px] top-[10px] rounded-full bg-black/70 px-[8px] py-[2px] text-[11.5px] font-semibold text-white">Masqué</span>}
              </span>
              <div className="flex flex-1 flex-col p-[14px]">
                <p className="break-words text-[15px] font-semibold leading-[21px]">“{t.quote}”</p>
                <p className="mt-[4px] text-[12.5px] text-[var(--ink-2)]">
                  {t.author} · {t.country}
                  {t.hasVideo ? ' · vidéo importée' : ''}
                </p>
                <div className="mt-auto flex items-center gap-[4px] pt-[12px]">
                  <button
                    type="button"
                    onClick={() => toggle(t)}
                    className={cn(
                      'inline-flex h-[34px] flex-1 items-center justify-center gap-[6px] rounded-full px-[12px] text-[12.5px] font-semibold',
                      t.published ? 'bg-[var(--tint-green)] text-[var(--green-text)]' : 'bg-[var(--field)] text-[var(--ink-2)]',
                    )}
                  >
                    {t.published ? <Eye className="size-[14px]" /> : <EyeOff className="size-[14px]" />}
                    {t.published ? 'Visible dans l’app' : 'Masqué'}
                  </button>
                  <IconButton label="Avancer" disabled={i === 0} onClick={() => move(i, -1)}>
                    <ArrowLeft className="size-[16px]" />
                  </IconButton>
                  <IconButton label="Reculer" disabled={i === list.length - 1} onClick={() => move(i, 1)}>
                    <ArrowRight className="size-[16px]" />
                  </IconButton>
                  <IconButton label={`Supprimer le témoignage de ${t.author}`} onClick={() => void remove(t)}>
                    <Trash2 className="size-[16px]" />
                  </IconButton>
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}

function IconButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid size-[34px] shrink-0 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--field)] disabled:opacity-30"
    >
      {children}
    </button>
  )
}

function AddTestimony({ onAdded }: { onAdded: (t: Testimony) => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [quote, setQuote] = useState('')
  const [author, setAuthor] = useState('')
  const [country, setCountry] = useState<string>(COUNTRIES[0].name)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const ready = useMemo(() => !!file && quote.trim() && author.trim(), [file, quote, author])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !ready) return
    setBusy(true)
    setError(null)
    try {
      const { duration, poster } = await inspectVideo(file)
      const id = `t-${Date.now()}`
      await saveVideo(id, file)
      onAdded({ id, image: poster, quote: quote.trim(), author: author.trim(), country, duration: durationLabel(duration), published: true, hasVideo: true, addedAt: Date.now() })
      setFile(null)
      setQuote('')
      setAuthor('')
    } catch {
      setError('Cette vidéo n’a pas pu être lue. Essayez un fichier MP4.')
    } finally {
      setBusy(false)
    }
  }

  const field = 'mt-[6px] h-[42px] w-full rounded-[12px] bg-[var(--field)] px-[12px] text-[14px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)] focus:ring-[3px] focus:ring-[#0168FF]/25'

  return (
    <Card as="section" className="p-[18px]">
      <h2 className="flex items-center gap-[8px] text-[16px] font-bold">
        <Video className="size-[18px] text-[#0168FF]" />
        Ajouter un témoignage
      </h2>
      <form onSubmit={submit} className="mt-[12px] space-y-[12px]">
        <label className={cn('flex cursor-pointer items-center gap-[10px] rounded-[14px] border-2 border-dashed px-[14px] py-[14px] text-[13px]', file ? 'border-[#0168FF]/50 bg-[var(--tint-blue)]' : 'border-[var(--line)] hover:bg-[var(--field)]')}>
          <UploadCloud className="size-[20px] shrink-0 text-[#0168FF]" />
          <span className="min-w-0 flex-1 truncate">{file ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(1)} Mo` : 'Choisir la vidéo (MP4, 2 min maximum conseillé)'}</span>
          <input type="file" accept="video/*" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </label>
        <label className="block text-[13px] font-semibold">
          Phrase du témoignage
          <input value={quote} onChange={(e) => setQuote(e.target.value)} maxLength={70} placeholder="Ex. : Comment RDV a changé ma vie de prière" className={field} />
        </label>
        <div className="grid grid-cols-2 gap-[10px]">
          <label className="block text-[13px] font-semibold">
            Prénom
            <input value={author} onChange={(e) => setAuthor(e.target.value)} maxLength={20} placeholder="Ex. : Grâce" className={field} />
          </label>
          <label className="block text-[13px] font-semibold">
            Pays
            <select value={country} onChange={(e) => setCountry(e.target.value)} className={field}>
              {COUNTRIES.map((c) => (
                <option key={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
        </div>
        {error && <p className="text-[12.5px] text-[var(--red-text)]">{error}</p>}
        <p className="text-[12px] leading-[17px] text-[var(--ink-3)]">Avant d’importer, assurez-vous que la personne filmée a donné son accord pour être vue dans l’app.</p>
        <button
          type="submit"
          disabled={!ready || busy}
          className="flex h-[44px] w-full items-center justify-center gap-[8px] rounded-full bg-[#0168FF] text-[14px] font-semibold text-white hover:bg-[#005CE6] disabled:opacity-40"
        >
          {busy && <Loader2 className="size-[16px] animate-spin" />}
          Importer le témoignage
        </button>
      </form>
    </Card>
  )
}
