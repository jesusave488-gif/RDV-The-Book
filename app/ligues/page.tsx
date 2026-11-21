'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, ChevronRight, ExternalLink, ImagePlus, Search, Trash2 } from 'lucide-react'
import { Band, Card, PlatformShell } from '@/components/platform/shell'
import { Flag } from '@/components/mobile-app/flags'
import { cn } from '@/lib/utils'
import { COUNTRIES, type CountryId } from '@/lib/mobile-app-data'
import { saveLigue, useLigues, whatsappDigits, whatsappLink, type Ligue } from '@/lib/community-store'

/* Plateforme · Ligues : les 14 fiches pays qui alimentent la carte « Ligue locale » de l'app
   (Communauté) et « Ma Ligue locale » / « Aide et contact » (profil).
   À gauche la liste des pays et leur état, à droite la fiche du pays choisi. */

const nf = new Intl.NumberFormat('fr-FR')
const youthOf = (id: CountryId) => Number(COUNTRIES.find((c) => c.id === id)?.youth.replace(/\s/g, '') ?? 0)
const validNumber = (n: string) => whatsappDigits(n).length >= 8 && n.trim().startsWith('+')
const isReady = (l: Ligue) => validNumber(l.whatsapp) && !!l.photo

type Filter = 'all' | 'todo' | 'ready'

export default function LiguesPage() {
  const ligues = useLigues()
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const sorted = useMemo(() => [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'fr')), [])
  // Par défaut : le premier pays qui reste à compléter.
  const [selected, setSelected] = useState<CountryId>(() => sorted[0].id)
  const [touched, setTouched] = useState(false)
  const firstTodo = sorted.find((c) => !isReady(ligues[c.id]))?.id
  const current = touched ? selected : (firstTodo ?? selected)

  const counts = {
    ready: sorted.filter((c) => isReady(ligues[c.id])).length,
    whatsapp: sorted.filter((c) => validNumber(ligues[c.id].whatsapp)).length,
    photo: sorted.filter((c) => ligues[c.id].photo).length,
  }
  const rows = sorted.filter((c) => {
    const ready = isReady(ligues[c.id])
    if (filter === 'todo' && ready) return false
    if (filter === 'ready' && !ready) return false
    const q = query.trim().toLowerCase()
    return !q || `${c.name} ${ligues[c.id].city}`.toLowerCase().includes(q)
  })

  return (
    <PlatformShell>
      <Band title="Ligues" sub="La carte « Ligue locale » que voient les jeunes de chaque pays : la ville, le numéro WhatsApp et la photo.">
        <div className="mt-[18px] flex flex-wrap items-center gap-x-[28px] gap-y-[12px]">
          <div className="min-w-[260px] flex-1">
            <p className="flex items-baseline justify-between text-[13px] text-white/70">
              <span>
                <b className="text-[22px] text-white">{counts.ready}</b> / {COUNTRIES.length} Ligues prêtes
              </span>
              <span>numéro WhatsApp + photo</span>
            </p>
            <div className="mt-[8px] h-[8px] overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-[#12C981] transition-[width] duration-500" style={{ width: `${(counts.ready / COUNTRIES.length) * 100}%` }} />
            </div>
          </div>
          <Pill label="Numéros WhatsApp" value={`${counts.whatsapp} / ${COUNTRIES.length}`} warn={counts.whatsapp < COUNTRIES.length} />
          <Pill label="Photos" value={`${counts.photo} / ${COUNTRIES.length}`} warn={counts.photo < COUNTRIES.length} />
        </div>
      </Band>

      <main className="grid w-full grid-cols-1 items-start gap-[18px] px-[20px] pb-[48px] pt-[20px] sm:px-[28px] lg:grid-cols-[minmax(0,1fr)_460px] xl:px-[40px] [&>*]:min-w-0">
        {/* Liste des pays */}
        <Card as="section" className="overflow-hidden">
          <div className="flex flex-wrap items-center gap-[10px] border-b border-[var(--line)] p-[14px]">
            <span className="relative min-w-[180px] flex-1">
              <Search className="pointer-events-none absolute left-[12px] top-1/2 size-[16px] -translate-y-1/2 text-[var(--ink-3)]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chercher un pays ou une ville"
                aria-label="Chercher un pays ou une ville"
                className="h-[38px] w-full rounded-full bg-[var(--field)] pl-[36px] pr-[12px] text-[13.5px] outline-none placeholder:text-[var(--ink-3)] focus:ring-[3px] focus:ring-[#0168FF]/25"
              />
            </span>
            <div role="radiogroup" aria-label="Filtrer" className="flex rounded-full bg-[var(--field)] p-[3px]">
              {(
                [
                  ['all', 'Toutes'],
                  ['todo', `À compléter · ${COUNTRIES.length - counts.ready}`],
                  ['ready', `Prêtes · ${counts.ready}`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={filter === id}
                  onClick={() => setFilter(id)}
                  className={cn('h-[32px] rounded-full px-[12px] text-[12.5px] font-semibold transition-colors', filter === id ? 'bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow)]' : 'text-[var(--ink-2)]')}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <ul>
            {rows.map((c) => {
              const l = ligues[c.id]
              const on = c.id === current
              const ok = validNumber(l.whatsapp)
              return (
                <li key={c.id} className="border-b border-[var(--line)] last:border-b-0">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(c.id)
                      setTouched(true)
                      // Sur petit écran, la fiche est sous la liste : on y descend.
                      if (window.innerWidth < 1024) setTimeout(() => document.getElementById('fiche-ligue')?.scrollIntoView({ behavior: 'smooth' }), 50)
                    }}
                    aria-current={on ? 'true' : undefined}
                    className={cn('flex w-full items-center gap-[12px] px-[14px] py-[11px] text-left transition-colors', on ? 'bg-[var(--tint-blue)]' : 'hover:bg-[var(--field)]')}
                  >
                    <span className="relative size-[44px] shrink-0 overflow-hidden rounded-[12px] bg-[var(--field)]">
                      {l.photo ? <Image src={l.photo} alt="" fill sizes="44px" className="object-cover" /> : <Flag id={c.id} className="absolute inset-0 m-auto h-[22px] w-[30px] rounded-[4px]" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-[7px] text-[14.5px] font-semibold">
                        <Flag id={c.id} className="h-[12px] w-[17px] rounded-[2px]" />
                        {c.name}
                      </span>
                      <span className="block truncate text-[12.5px] text-[var(--ink-2)]">
                        {l.city} · {nf.format(youthOf(c.id))} jeunes
                      </span>
                    </span>
                    <span className="hidden flex-wrap justify-end gap-[5px] sm:flex">
                      <Status ok={ok} label={ok ? 'WhatsApp' : 'Sans WhatsApp'} />
                      <Status ok={!!l.photo} label={l.photo ? 'Photo' : 'Sans photo'} soft />
                    </span>
                    <ChevronRight className={cn('size-[16px] shrink-0', on ? 'text-[#0168FF]' : 'text-[var(--ink-3)]')} />
                  </button>
                </li>
              )
            })}
            {!rows.length && <li className="px-[14px] py-[28px] text-center text-[13.5px] text-[var(--ink-2)]">Aucun pays pour ce filtre.</li>}
          </ul>
        </Card>

        {/* Fiche du pays choisi */}
        <div id="fiche-ligue" className="lg:sticky lg:top-[20px]">
          <LigueEditor
            key={current}
            id={current}
            ligue={ligues[current]}
            onSaved={() => {
              // La fiche enregistrée reste ouverte (elle ne saute pas au pays suivant à compléter).
              setSelected(current)
              setTouched(true)
            }}
          />
        </div>
      </main>
    </PlatformShell>
  )
}

function Pill({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="rounded-[16px] bg-white/[0.07] px-[14px] py-[9px] ring-1 ring-white/10">
      <p className="text-[12px] text-white/60">{label}</p>
      <p className={cn('text-[18px] font-bold tabular-nums', warn ? 'text-[#FFB547]' : 'text-[#3DD68C]')}>{value}</p>
    </div>
  )
}

function Status({ ok, label, soft }: { ok: boolean; label: string; soft?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex h-[22px] items-center gap-[4px] rounded-full px-[8px] text-[11px] font-semibold',
        ok ? 'bg-[var(--tint-green)] text-[var(--green-text)]' : soft ? 'bg-[var(--field)] text-[var(--ink-2)]' : 'bg-[var(--tint-red)] text-[var(--red-text)]',
      )}
    >
      {ok && <Check className="size-[11px]" strokeWidth={3} />}
      {label}
    </span>
  )
}

/* Fiche d'une Ligue, avec l'aperçu de la carte telle que la voient les jeunes. */
function LigueEditor({ id, ligue, onSaved }: { id: CountryId; ligue: Ligue; onSaved: () => void }) {
  const country = COUNTRIES.find((c) => c.id === id)!
  const [city, setCity] = useState(ligue.city)
  const [whatsapp, setWhatsapp] = useState(ligue.whatsapp)
  const [photo, setPhoto] = useState(ligue.photo)
  const [error, setError] = useState<string | null>(null)
  const [savedAt, setSavedAt] = useState<number | null>(null)
  const numberOk = !whatsapp.trim() || validNumber(whatsapp)
  const draft: Ligue = { id, city: city.trim() || country.city, whatsapp: whatsapp.trim(), photo }
  const dirty = draft.city !== ligue.city || draft.whatsapp !== ligue.whatsapp || draft.photo !== ligue.photo
  const ready = isReady(draft)

  const importPhoto = (file: File | undefined) => {
    setError(null)
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Choisissez une image (JPG ou PNG).')
    const url = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      const scale = Math.min(1, 900 / img.width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      setPhoto(canvas.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      setError('Cette image n’a pas pu être lue.')
    }
    img.src = url
  }

  const save = () => {
    if (!numberOk) return
    try {
      onSaved()
      saveLigue(draft)
      setSavedAt(Date.now())
    } catch {
      setError('La photo est trop lourde pour ce navigateur. Essayez une image plus petite.')
    }
  }

  const field = 'mt-[6px] h-[44px] w-full rounded-[12px] border bg-[var(--field)] px-[12px] text-[14.5px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)] focus:ring-[3px] focus:ring-[#0168FF]/25'

  return (
    <Card as="section" className="overflow-hidden">
      {/* En-tête de la fiche */}
      <header className="flex items-center gap-[12px] border-b border-[var(--line)] px-[18px] py-[14px]">
        <Flag id={id} className="h-[26px] w-[36px] rounded-[5px]" />
        <div className="min-w-0 flex-1">
          <h2 className="text-[19px] font-bold tracking-[-0.02em]">Ligue {country.ligue}</h2>
          <p className="text-[12.5px] text-[var(--ink-2)]">
            {nf.format(youthOf(id))} jeunes · {nf.format(Math.round(youthOf(id) * 5.2))} méditations terminées cette semaine
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-[6px]">
          <button
            type="button"
            onClick={save}
            disabled={!numberOk || !dirty}
            className="inline-flex h-[38px] items-center gap-[7px] rounded-full bg-[#0168FF] px-[18px] text-[13.5px] font-semibold text-white hover:bg-[#005CE6] disabled:opacity-40"
          >
            {savedAt && !dirty && <Check className="size-[15px]" strokeWidth={3} />}
            Enregistrer
          </button>
          <span className={cn('text-[11.5px]', dirty ? 'font-semibold text-[var(--orange-text)]' : 'text-[var(--ink-3)]')}>
            {dirty ? 'Non enregistré' : savedAt ? 'Visible dans l’app' : ready ? 'Prête' : 'À compléter'}
          </span>
        </div>
      </header>

      <div className="space-y-[18px] p-[18px]">
        {/* Aperçu de la carte dans l'app */}
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--ink-3)]">Ce que voient les jeunes</p>
          <div className="relative mt-[8px] h-[100px] overflow-hidden rounded-[18px] border border-white bg-[#EAF2FC] text-[#00011E]">
            {photo ? (
              <Image
                src={photo}
                alt=""
                width={229}
                height={138}
                className="absolute inset-y-0 right-0 h-full w-[200px] object-cover"
                style={{ maskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)', WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)' }}
              />
            ) : (
              <Flag id={id} className="absolute -right-[18px] top-1/2 h-[120px] w-[180px] -translate-y-1/2 -rotate-6 rounded-none opacity-25 ring-0" />
            )}
            <div className="relative flex items-start pl-[12px] pt-[14px]">
              <Flag id={id} className="h-[33px] w-[44px] rounded-[6px]" />
              <div className="ml-[13px]">
                <p className="text-[16px] font-bold leading-[20px] tracking-[-0.02em]">{country.name}</p>
                <p className="mt-[3px] text-[11px] text-[#3F4C6A]">Ligue locale · {draft.city}</p>
              </div>
            </div>
            <span className={cn('absolute left-[12px] top-[58px] flex h-[30px] items-center gap-[6px] rounded-full px-[12px] text-[11px] font-semibold text-white', validNumber(draft.whatsapp) ? 'bg-[#22C35D]' : 'bg-[#22C35D]/60')}>
              Contacter sur WhatsApp <ArrowRight className="size-[13px]" />
            </span>
          </div>
        </div>

        <label className="block text-[13px] font-semibold">
          Ville affichée
          <input value={city} onChange={(e) => setCity(e.target.value)} maxLength={28} placeholder={country.city} className={cn(field, 'border-transparent')} />
        </label>

        <div>
          <label className="block text-[13px] font-semibold">
            Numéro WhatsApp de la Ligue
            <input
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              inputMode="tel"
              placeholder={`${country.dial} …`}
              aria-invalid={!numberOk}
              className={cn(field, numberOk ? 'border-transparent' : 'border-[#E5484D]')}
            />
          </label>
          <p className={cn('mt-[6px] text-[12px] leading-[17px]', numberOk ? 'text-[var(--ink-3)]' : 'text-[var(--red-text)]')}>
            {numberOk ? `Avec l’indicatif ${country.dial}. C’est là qu’arrivent les messages des jeunes.` : `Écrivez le numéro complet avec l’indicatif, par exemple ${country.dial} 90 00 00 00.`}
          </p>
          {whatsapp.trim() && numberOk && (
            <a
              href={whatsappLink(draft, `Test depuis la plateforme RDV : ce numéro reçoit les messages des jeunes de ${country.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-[8px] inline-flex h-[32px] items-center gap-[6px] rounded-full bg-[var(--tint-green)] px-[12px] text-[12.5px] font-semibold text-[var(--green-text)]"
            >
              Tester dans WhatsApp <ExternalLink className="size-[13px]" />
            </a>
          )}
        </div>

        <div>
          <p className="text-[13px] font-semibold">Photo de la carte</p>
          <div className="mt-[8px] flex flex-wrap items-center gap-[10px]">
            <span className="relative h-[64px] w-[100px] overflow-hidden rounded-[12px] bg-[var(--field)]">
              {photo ? <Image src={photo} alt="" fill sizes="100px" className="object-cover" /> : <Flag id={id} className="absolute inset-0 m-auto h-[26px] w-[36px] rounded-[4px]" />}
            </span>
            <label className="inline-flex h-[36px] cursor-pointer items-center gap-[6px] rounded-full bg-[var(--tint-blue)] px-[14px] text-[13px] font-semibold text-[#0168FF]">
              <ImagePlus className="size-[15px]" />
              {photo ? 'Changer' : 'Importer une photo'}
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => importPhoto(e.target.files?.[0])} />
            </label>
            {photo && (
              <button type="button" onClick={() => setPhoto('')} className="inline-flex h-[36px] items-center gap-[6px] rounded-full px-[10px] text-[13px] font-semibold text-[var(--ink-2)] hover:bg-[var(--field)]">
                <Trash2 className="size-[14px]" />
                Retirer
              </button>
            )}
          </div>
          <p className="mt-[6px] text-[12px] text-[var(--ink-3)]">Une photo de la Ligue ou de sa ville. Sans photo, la carte montre le drapeau.</p>
          {error && <p className="mt-[6px] text-[12.5px] text-[var(--red-text)]">{error}</p>}
        </div>
      </div>
    </Card>
  )
}
