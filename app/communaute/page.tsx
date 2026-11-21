'use client'

import { Suspense, useMemo, useState } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowDown, ArrowUp, Eye, EyeOff, Flag as FlagIcon, Loader2, RotateCcw, Search, Trash2, UploadCloud, Video } from 'lucide-react'
import { Band, Button, Card, PlatformShell } from '@/components/platform/shell'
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
  type Testimony,
} from '@/lib/community-store'

/* Plateforme · Communauté. Les sujets de prière sont publiés tout de suite dans l'app ;
   l'équipe examine ceux que les jeunes signalent et gère les témoignages vidéo. */

type Tab = 'signales' | 'mur' | 'retires' | 'temoignages'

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
  const requested = params.get('onglet') as Tab | null
  // Par défaut, l'onglet des signalements : c'est ce qui demande une action.
  const tab: Tab = requested ?? 'signales'
  const go = (t: Tab) => router.replace(`/communaute?onglet=${t}`)

  const tabs: { id: Tab; label: string; count: number; tint: string; dot: string }[] = [
    { id: 'signales', label: 'Signalés', count: pending.length, tint: '#FFDDDF', dot: '#E5484D' },
    { id: 'mur', label: 'Mur d’encouragement', count: online.length, tint: '#D6F5E6', dot: '#12C981' },
    { id: 'retires', label: 'Retirés', count: removed.length, tint: '#E6EAF0', dot: '#8C97AD' },
    { id: 'temoignages', label: 'Témoignages vidéo', count: testimonies.filter((t) => t.published).length, tint: '#DCE9FF', dot: '#0168FF' },
  ]

  return (
    <PlatformShell>
      <Band title="Communauté" sub="Les sujets de prière sont publiés tout de suite dans l’app. L’équipe vérifie ceux que les jeunes signalent.">
        <div role="tablist" className="mt-[20px] grid gap-[10px] sm:grid-cols-2 xl:grid-cols-4">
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
                  'flex items-center justify-between rounded-[18px] px-[16px] py-[14px] text-left text-[#0B1630] transition-[transform,box-shadow] hover:-translate-y-[2px]',
                  on ? '-translate-y-[2px] shadow-[0_14px_30px_-16px_rgba(0,0,0,0.8)] ring-[3px] ring-white' : '',
                )}
                style={{ background: t.tint }}
              >
                <span className="text-[14.5px] font-bold tracking-[-0.015em]">{t.label}</span>
                <span className="flex items-center gap-[6px] text-[22px] font-bold tabular-nums">
                  <span className="size-[8px] rounded-full" style={{ background: t.dot }} />
                  {t.count}
                </span>
              </button>
            )
          })}
        </div>
      </Band>

      <main className="w-full px-[20px] pb-[48px] pt-[22px] sm:px-[28px] xl:px-[40px]">
        {tab === 'signales' && <Reported ids={pending} reports={wall.reports} />}
        {tab === 'mur' && <Wall posts={online} />}
        {tab === 'retires' && <Removed posts={removed} />}
        {tab === 'temoignages' && <Testimonies list={testimonies} />}
      </main>
    </PlatformShell>
  )
}

/* ---------------- Messages ---------------- */

function PostCard({ p, children, highlight }: { p: PrayerPost; children?: React.ReactNode; highlight?: React.ReactNode }) {
  const cid = countryId(p.country)
  return (
    <Card className="flex flex-col p-[16px]">
      <div className="flex items-center gap-[10px]">
        {p.avatar ? (
          <Image src={p.avatar} alt="" width={36} height={36} className="size-[36px] rounded-full object-cover" />
        ) : (
          <span className="grid size-[36px] place-items-center rounded-full bg-[var(--tint-blue)] text-[14px] font-bold text-[#0168FF]">{p.author[0]}</span>
        )}
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-[6px] text-[14px] font-semibold">
            {p.author} {cid && <Flag id={cid} className="h-[11px] w-[16px] rounded-[2px]" />}
          </p>
          <p className="text-[12px] text-[var(--ink-2)]">
            {p.country} · {p.time}
          </p>
        </div>
        <span className="text-[12px] font-semibold text-[var(--ink-2)]">🙏 {p.count}</span>
      </div>
      <p className="mt-[10px] break-words text-[15px] leading-[22px]">{p.text}</p>
      {highlight}
      {children && <div className="mt-auto flex flex-wrap justify-end gap-[8px] pt-[14px]">{children}</div>}
    </Card>
  )
}

function Reported({ ids, reports }: { ids: string[]; reports: Record<string, { count: number; reasons: string[]; at: number }> }) {
  const posts = ids.map((id) => WALL_POSTS.find((p) => p.id === id)).filter((p): p is PrayerPost => Boolean(p))
  if (!posts.length) return <EmptyState emoji="🎉" text="Aucun message signalé. Le mur est calme." />
  return (
    <>
      <p className="mb-[14px] text-[14px] text-[var(--ink-2)]">
        Ces messages restent visibles jusqu’à votre décision. Retirez-les s’ils ne respectent pas le mur (numéro de téléphone, demande d’argent, propos blessants…).
      </p>
      <div className="grid gap-[14px] lg:grid-cols-2">
        {posts.map((p) => {
          const r = reports[p.id]
          const reasons = [...new Set(r.reasons)]
          return (
            <PostCard
              key={p.id}
              p={p}
              highlight={
                <p className="mt-[10px] flex items-center gap-[7px] rounded-[12px] bg-[var(--tint-red)] px-[11px] py-[7px] text-[12.5px] font-semibold text-[var(--red-text)]">
                  <FlagIcon className="size-[14px]" />
                  {r.count} signalement{r.count > 1 ? 's' : ''} · {reasons.join(', ')}
                </p>
              }
            >
              <Button onClick={() => keepPost(p.id)}>
                <Eye className="size-[15px]" />
                Laisser en ligne
              </Button>
              <button
                type="button"
                onClick={() => removePost(p.id)}
                className="inline-flex h-[40px] items-center gap-[7px] rounded-full bg-[#E5484D] px-[18px] text-[13.5px] font-semibold text-white hover:bg-[#D13A3F] active:scale-[0.98]"
              >
                <EyeOff className="size-[15px]" />
                Retirer du mur
              </button>
            </PostCard>
          )
        })}
      </div>
    </>
  )
}

function Wall({ posts }: { posts: PrayerPost[] }) {
  const [country, setCountry] = useState<string>('all')
  const [query, setQuery] = useState('')
  const shown = posts.filter(
    (p) => (country === 'all' || p.country === country) && `${p.author} ${p.text}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <div className="mb-[16px] flex flex-wrap items-center gap-[10px]">
        <span className="relative">
          <Search className="pointer-events-none absolute left-[13px] top-1/2 size-[16px] -translate-y-1/2 text-[var(--ink-3)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chercher un message"
            aria-label="Chercher un message"
            className="h-[40px] w-[240px] rounded-full bg-[var(--surface)] pl-[38px] pr-[14px] text-[13.5px] shadow-[var(--shadow)] outline-none placeholder:text-[var(--ink-3)] focus:ring-[3px] focus:ring-[#0168FF]/25"
          />
        </span>
        <div className="flex flex-wrap gap-[6px]">
          {['all', ...COUNTRIES.map((c) => c.name)].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCountry(c)}
              className={cn(
                'h-[32px] rounded-full px-[12px] text-[12.5px] font-semibold transition-colors',
                country === c ? 'bg-[#0168FF] text-white' : 'bg-[var(--surface)] text-[var(--ink-2)] shadow-[var(--shadow)] hover:text-[var(--ink)]',
              )}
            >
              {c === 'all' ? 'Tous les pays' : c}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <div className="grid gap-[14px] md:grid-cols-2 2xl:grid-cols-3">
          {shown.map((p) => (
            <PostCard key={p.id} p={p}>
              <Button variant="plain" onClick={() => removePost(p.id)}>
                <EyeOff className="size-[15px]" />
                Retirer
              </Button>
            </PostCard>
          ))}
        </div>
      ) : (
        <EmptyState emoji="🔍" text="Aucun message pour ce filtre." />
      )}
    </>
  )
}

function Removed({ posts }: { posts: PrayerPost[] }) {
  if (!posts.length) return <EmptyState emoji="🌿" text="Aucun message retiré." />
  return (
    <div className="grid gap-[14px] md:grid-cols-2 2xl:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.id} p={p}>
          <Button onClick={() => restorePost(p.id)}>
            <RotateCcw className="size-[15px]" />
            Remettre en ligne
          </Button>
        </PostCard>
      ))}
    </div>
  )
}

function EmptyState({ emoji, text }: { emoji: string; text: string }) {
  return (
    <Card className="grid place-items-center px-[20px] py-[60px] text-center">
      <span className="text-[34px]">{emoji}</span>
      <p className="mt-[8px] text-[15px] font-semibold">{text}</p>
    </Card>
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

  return (
    <div className="grid gap-[20px] xl:grid-cols-[minmax(0,1fr)_400px]">
      <section>
        <p className="mb-[14px] text-[14px] text-[var(--ink-2)]">Ils apparaissent dans cet ordre dans la Communauté de l’app. Seuls les témoignages visibles sont montrés aux jeunes.</p>
        <ol className="space-y-[12px]">
          {list.map((t, i) => (
            <li key={t.id}>
              <Card className={cn('flex flex-wrap items-center gap-[14px] p-[12px]', !t.published && 'opacity-60')}>
                <span className="relative aspect-video w-[150px] shrink-0 overflow-hidden rounded-[14px] bg-[var(--field)]">
                  <Image src={t.image} alt="" fill sizes="150px" className="object-cover" />
                  <span className="absolute bottom-[6px] right-[6px] rounded-full bg-black/60 px-[7px] py-[1px] text-[11px] font-semibold text-white">{t.duration}</span>
                </span>
                <div className="min-w-[200px] flex-1">
                  <p className="break-words text-[15px] font-semibold leading-[21px]">“{t.quote}”</p>
                  <p className="mt-[2px] text-[12.5px] text-[var(--ink-2)]">
                    {t.author} · {t.country}
                    {t.hasVideo ? ' · vidéo importée' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-[4px]">
                  <IconButton label="Monter" disabled={i === 0} onClick={() => move(i, -1)}>
                    <ArrowUp className="size-[16px]" />
                  </IconButton>
                  <IconButton label="Descendre" disabled={i === list.length - 1} onClick={() => move(i, 1)}>
                    <ArrowDown className="size-[16px]" />
                  </IconButton>
                  <button
                    type="button"
                    onClick={() => toggle(t)}
                    className={cn(
                      'ml-[4px] inline-flex h-[34px] items-center gap-[6px] rounded-full px-[12px] text-[12.5px] font-semibold',
                      t.published ? 'bg-[var(--tint-green)] text-[var(--green-text)]' : 'bg-[var(--field)] text-[var(--ink-2)]',
                    )}
                  >
                    {t.published ? <Eye className="size-[14px]" /> : <EyeOff className="size-[14px]" />}
                    {t.published ? 'Visible dans l’app' : 'Masqué'}
                  </button>
                  <IconButton label={`Supprimer le témoignage de ${t.author}`} onClick={() => void remove(t)}>
                    <Trash2 className="size-[16px]" />
                  </IconButton>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </section>
      <AddTestimony onAdded={(t) => saveTestimonies([t, ...list])} />
    </div>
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
      className="grid size-[34px] place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--field)] disabled:opacity-30"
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
    <Card as="section" className="h-fit p-[18px] xl:sticky xl:top-[20px]">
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
        {error && <p className="text-[12.5px] text-[#C2410C]">{error}</p>}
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
