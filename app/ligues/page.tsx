'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, ExternalLink, ImagePlus, Trash2, X } from 'lucide-react'
import { Band, Card, PlatformShell } from '@/components/platform/shell'
import { Flag } from '@/components/mobile-app/flags'
import { cn } from '@/lib/utils'
import { COUNTRIES, type CountryId } from '@/lib/mobile-app-data'
import { saveLigue, useLigues, whatsappDigits, whatsappLink, type Ligue } from '@/lib/community-store'

/* Plateforme · Ligues : les 14 fiches pays qui alimentent la carte « Ligue locale » de l'app
   (Communauté) et « Ma Ligue locale » / « Aide et contact » (profil). */

const nf = new Intl.NumberFormat('fr-FR')
const youthOf = (id: CountryId) => Number(COUNTRIES.find((c) => c.id === id)?.youth.replace(/\s/g, '') ?? 0)
const validNumber = (n: string) => whatsappDigits(n).length >= 8 && n.trim().startsWith('+')

export default function LiguesPage() {
  const ligues = useLigues()
  const [open, setOpen] = useState<CountryId | null>(null)
  const list = COUNTRIES.map((c) => ({ country: c, ligue: ligues[c.id] }))
  const withNumber = list.filter((l) => validNumber(l.ligue.whatsapp)).length
  const withPhoto = list.filter((l) => l.ligue.photo).length

  return (
    <PlatformShell>
      <Band title="Ligues" sub="La carte « Ligue locale » que voient les jeunes de chaque pays : la ville, le numéro WhatsApp et la photo.">
        <div className="mt-[20px] grid gap-[12px] sm:grid-cols-3">
          <Tile tint="#DCE9FF" label="Ligues dans l’app" value={`${COUNTRIES.length}`} note="Afrique francophone" />
          <Tile
            tint={withNumber < COUNTRIES.length ? '#FFE7C7' : '#D6F5E6'}
            label="Numéros WhatsApp"
            value={`${withNumber} / ${COUNTRIES.length}`}
            note={withNumber < COUNTRIES.length ? 'Sans numéro, le bouton WhatsApp de l’app ne mène à personne.' : 'Tous les pays sont joignables.'}
          />
          <Tile tint="#E8DEFF" label="Photos" value={`${withPhoto} / ${COUNTRIES.length}`} note="Sans photo, la carte montre le drapeau." />
        </div>
      </Band>

      <main className="grid w-full gap-[14px] px-[20px] pb-[48px] pt-[22px] sm:grid-cols-2 sm:px-[28px] xl:grid-cols-3 xl:px-[40px] 2xl:grid-cols-4">
        {list.map(({ country, ligue }) => {
          const ok = validNumber(ligue.whatsapp)
          return (
            <button
              key={country.id}
              type="button"
              onClick={() => setOpen(country.id)}
              className="group text-left transition-transform hover:-translate-y-[2px]"
            >
              <Card className="overflow-hidden">
                <span className="relative block h-[110px] bg-[var(--tint-blue)]">
                  {ligue.photo ? (
                    <Image src={ligue.photo} alt="" fill sizes="400px" className="object-cover" />
                  ) : (
                    <Flag id={country.id} className="absolute -right-[10px] top-1/2 h-[110px] w-[165px] -translate-y-1/2 -rotate-6 rounded-none opacity-30 ring-0" />
                  )}
                  <Flag id={country.id} className="absolute bottom-[10px] left-[12px] h-[28px] w-[38px] rounded-[5px] shadow" />
                </span>
                <span className="block p-[14px]">
                  <span className="flex items-baseline justify-between gap-[8px]">
                    <span className="text-[16px] font-bold tracking-[-0.015em]">{country.name}</span>
                    <span className="text-[12px] text-[var(--ink-2)]">{nf.format(youthOf(country.id))} jeunes</span>
                  </span>
                  <span className="block text-[13px] text-[var(--ink-2)]">Ligue locale · {ligue.city}</span>
                  <span className="mt-[10px] flex flex-wrap gap-[6px]">
                    <Chip ok={ok} label={ok ? ligue.whatsapp : 'WhatsApp manquant'} />
                    {!ligue.photo && <Chip ok={false} soft label="Pas de photo" />}
                  </span>
                </span>
              </Card>
            </button>
          )
        })}
      </main>

      {open && <LigueSheet key={open} id={open} ligue={ligues[open]} onClose={() => setOpen(null)} />}
    </PlatformShell>
  )
}

function Tile({ tint, label, value, note }: { tint: string; label: string; value: string; note: string }) {
  return (
    <div className="rounded-[20px] p-[14px] text-[#0B1630]" style={{ background: tint }}>
      <p className="text-[12.5px] font-semibold text-[#4A5672]">{label}</p>
      <p className="mt-[2px] text-[28px] font-bold tabular-nums tracking-[-0.03em]">{value}</p>
      <p className="text-[12px] text-[#4A5672]">{note}</p>
    </div>
  )
}

function Chip({ ok, label, soft }: { ok: boolean; label: string; soft?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex h-[24px] items-center gap-[5px] rounded-full px-[9px] text-[11.5px] font-semibold',
        ok ? 'bg-[var(--tint-green)] text-[var(--green-text)]' : soft ? 'bg-[var(--field)] text-[var(--ink-2)]' : 'bg-[var(--tint-red)] text-[var(--red-text)]',
      )}
    >
      {ok && <Check className="size-[12px]" strokeWidth={3} />}
      {label}
    </span>
  )
}

/* Fiche d'une Ligue, avec l'aperçu de la carte telle que la voient les jeunes. */
function LigueSheet({ id, ligue, onClose }: { id: CountryId; ligue: Ligue; onClose: () => void }) {
  const country = COUNTRIES.find((c) => c.id === id)!
  const [city, setCity] = useState(ligue.city)
  const [whatsapp, setWhatsapp] = useState(ligue.whatsapp)
  const [photo, setPhoto] = useState(ligue.photo)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const numberOk = !whatsapp.trim() || validNumber(whatsapp)
  const draft: Ligue = { id, city: city.trim() || country.city, whatsapp: whatsapp.trim(), photo }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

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
      saveLigue(draft)
      setSaved(true)
      setTimeout(onClose, 600)
    } catch {
      setError('La photo est trop lourde pour ce navigateur. Essayez une image plus petite.')
    }
  }

  const field = 'mt-[6px] h-[44px] w-full rounded-[12px] border bg-[var(--field)] px-[12px] text-[14.5px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-3)] focus:ring-[3px] focus:ring-[#0168FF]/25'

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#001530]/45 backdrop-blur-[2px]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Ligue ${country.ligue}`}
        onClick={(e) => e.stopPropagation()}
        className="h-full w-full max-w-[480px] overflow-y-auto bg-[var(--bg)] p-[20px] shadow-2xl animate-in slide-in-from-right-8 duration-200 sm:p-[24px]"
      >
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-[10px] text-[22px] font-bold tracking-[-0.025em]">
            <Flag id={id} className="h-[22px] w-[30px] rounded-[4px]" />
            {country.name}
          </h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="grid size-[36px] place-items-center rounded-full bg-[var(--surface)] shadow-[var(--shadow)]">
            <X className="size-[18px]" />
          </button>
        </div>

        {/* Aperçu de la carte dans l'app */}
        <p className="mt-[18px] text-[12.5px] font-semibold text-[var(--ink-2)]">Dans l’app (Communauté)</p>
        <div className="relative mt-[8px] h-[100px] max-w-[365px] overflow-hidden rounded-[18px] border border-white bg-[#EAF2FC] text-[#00011E]">
          {photo ? (
            <Image
              src={photo}
              alt=""
              width={229}
              height={138}
              className="absolute inset-y-0 right-0 h-full w-[170px] object-cover"
              style={{ maskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)', WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)' }}
            />
          ) : (
            <Flag id={id} className="absolute -right-[18px] top-1/2 h-[120px] w-[180px] -translate-y-1/2 -rotate-6 rounded-none opacity-25 ring-0" />
          )}
          <div className="relative flex items-start pl-[11.5px] pt-[14px]">
            <Flag id={id} className="h-[33px] w-[44px] rounded-[6px]" />
            <div className="ml-[13px]">
              <p className="text-[16px] font-bold leading-[20px] tracking-[-0.02em]">{country.name}</p>
              <p className="mt-[3px] text-[11px] text-[#3F4C6A]">Ligue locale · {draft.city}</p>
            </div>
          </div>
          <span className="absolute left-[11.5px] top-[58px] flex h-[30.5px] items-center gap-[6px] rounded-full bg-[#22C35D] px-[12px] text-[11px] font-semibold text-white">
            Contacter sur WhatsApp <ArrowRight className="size-[13px]" />
          </span>
        </div>

        <Card className="mt-[18px] space-y-[16px] p-[16px]">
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
              {numberOk ? `Avec l’indicatif du pays (${country.dial}). C’est là qu’arrivent les messages des jeunes.` : `Écrivez le numéro complet avec l’indicatif, par exemple ${country.dial} 90 00 00 00.`}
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
              <span className="relative h-[70px] w-[110px] overflow-hidden rounded-[12px] bg-[var(--field)]">
                {photo ? <Image src={photo} alt="" fill sizes="110px" className="object-cover" /> : <Flag id={id} className="absolute inset-0 m-auto h-[30px] w-[42px] rounded-[4px]" />}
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
            {error && <p className="mt-[6px] text-[12.5px] text-[var(--red-text)]">{error}</p>}
          </div>
        </Card>

        <Card className="mt-[14px] grid grid-cols-2 gap-[10px] p-[16px]">
          <div>
            <p className="text-[12px] text-[var(--ink-2)]">Jeunes actifs</p>
            <p className="text-[22px] font-bold tabular-nums">{nf.format(youthOf(id))}</p>
          </div>
          <div>
            <p className="text-[12px] text-[var(--ink-2)]">Méditations terminées (7 j)</p>
            <p className="text-[22px] font-bold tabular-nums">{nf.format(Math.round(youthOf(id) * 5.2))}</p>
          </div>
          <p className="col-span-2 text-[11.5px] text-[var(--ink-3)]">Calculés automatiquement · données de démonstration.</p>
        </Card>

        <div className="sticky bottom-0 -mx-[20px] mt-[18px] flex justify-end gap-[8px] bg-[var(--bg)] px-[20px] py-[14px] sm:-mx-[24px] sm:px-[24px]">
          <button type="button" onClick={onClose} className="h-[42px] rounded-full px-[16px] text-[14px] font-semibold text-[var(--ink-2)] hover:bg-[var(--field)]">
            Annuler
          </button>
          <button
            type="button"
            onClick={save}
            disabled={!numberOk}
            className="inline-flex h-[42px] items-center gap-[7px] rounded-full bg-[#0168FF] px-[20px] text-[14px] font-semibold text-white hover:bg-[#005CE6] disabled:opacity-40"
          >
            {saved && <Check className="size-[16px]" strokeWidth={3} />}
            {saved ? 'Enregistré' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  )
}
