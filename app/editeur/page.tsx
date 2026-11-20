'use client'

import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Check, ChevronLeft, ChevronRight, ImagePlus, Info } from 'lucide-react'
import { Button, PlatformShell, StatusDot, Toolbar } from '@/components/platform/shell'
import { PhonePreview } from '@/components/platform/phone-preview'
import { cn } from '@/lib/utils'
import {
  DEMO_PASSAGES,
  DEMO_TODAY,
  IMAGE_LIBRARY,
  SECTIONS,
  STATUS,
  addDays,
  getDay,
  isComplete,
  longDate,
  lookupPassage,
  missingFields,
  saveDay,
  toMeditation,
  type DayDraft,
  type DayStatus,
  type SectionId,
} from '@/lib/platform-store'

/* Plateforme · Éditeur d'une méditation : la carte du jour et les 4 étapes, avec
   exactement les champs que l'app affiche, et l'écran de l'app à côté. */

const SCREEN: Record<SectionId, 'today' | 0 | 1 | 2 | 3> = { card: 'today', pause: 0, bible: 1, medite: 2, vis: 3 }

export default function EditeurPage() {
  return (
    <Suspense fallback={null}>
      <Editor />
    </Suspense>
  )
}

function Editor() {
  const params = useSearchParams()
  const router = useRouter()
  const date = /^\d{4}-\d{2}-\d{2}$/.test(params.get('date') ?? '') ? (params.get('date') as string) : addDays(DEMO_TODAY, 5)
  const [draft, setDraft] = useState<DayDraft | null>(null)
  const [section, setSection] = useState<SectionId>('card')
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Charge le jour demandé (après le montage : les données vivent dans ce navigateur).
  useEffect(() => {
    setDraft(getDay(date))
    setSavedAt(null)
  }, [date])

  // Enregistre tout de suite si on quitte la page pendant une saisie.
  const pending = useRef<DayDraft | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
      if (pending.current) saveDay(pending.current)
    },
    [date],
  )

  const persist = (next: DayDraft, now = false) => {
    if (timer.current) clearTimeout(timer.current)
    pending.current = next
    const run = () => {
      saveDay(next)
      pending.current = null
      setSavedAt(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }))
    }
    if (now) run()
    else timer.current = setTimeout(run, 600)
  }

  const update = (patch: Partial<DayDraft>) => {
    if (!draft) return
    const next: DayDraft = {
      ...draft,
      ...patch,
      // Le premier mot écrit transforme un jour « à rédiger » en brouillon.
      status: draft.status === 'todo' ? 'draft' : draft.status,
      author: draft.author || 'Équipe de rédaction',
    }
    setDraft(next)
    persist(next)
  }

  const setStatus = (status: DayStatus) => {
    if (!draft) return
    const next = { ...draft, status }
    setDraft(next)
    persist(next, true)
  }

  const missing = useMemo(() => (draft ? missingFields(draft) : null), [draft])
  const preview = useMemo(() => (draft ? toMeditation(draft) : null), [draft])

  if (!draft || !missing || !preview) {
    return (
      <PlatformShell>
        <div className="h-dvh" />
      </PlatformShell>
    )
  }

  const complete = isComplete(draft)
  const missingCount = Object.values(missing).flat().length
  const past = date < DEMO_TODAY
  const go = (delta: number) => router.push(`/editeur?date=${addDays(date, delta)}`)

  return (
    <PlatformShell>
      <Toolbar>
        <Button variant="plain" href="/calendrier" className="-ml-[8px] px-[8px]">
          <ChevronLeft className="size-[16px]" />
          Calendrier
        </Button>
        <div className="flex items-center">
          <button type="button" onClick={() => go(-1)} aria-label="Jour précédent" className="grid size-[28px] place-items-center rounded-[7px] hover:bg-black/[0.05]">
            <ChevronLeft className="size-[16px] text-[#6E6E73]" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Jour suivant" className="grid size-[28px] place-items-center rounded-[7px] hover:bg-black/[0.05]">
            <ChevronRight className="size-[16px] text-[#6E6E73]" />
          </button>
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[15px] font-semibold tracking-[-0.01em]">{longDate(date)} 2026</h1>
          <p className="flex items-center gap-[8px] truncate text-[12px] text-[#86868B]">
            <StatusDot color={STATUS[draft.status].dot} label={STATUS[draft.status].label} className="text-[#424245]" />
            {draft.author && <span>· {draft.author}</span>}
            {savedAt && <span>· Enregistré à {savedAt}</span>}
          </p>
        </div>
        <StatusActions status={draft.status} complete={complete} missingCount={missingCount} past={past} onStatus={setStatus} />
      </Toolbar>

      <div className="mx-auto flex max-w-[1320px] gap-[28px] px-[20px] pb-[48px] pt-[20px] sm:px-[28px]">
        {/* Plan de la méditation */}
        <nav aria-label="Parties de la méditation" className="hidden w-[196px] shrink-0 xl:block">
          <ol className="sticky top-[72px] space-y-[2px]">
            {SECTIONS.map((s) => {
              const left = missing[s.id].length
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setSection(s.id)}
                    aria-current={section === s.id ? 'step' : undefined}
                    className={cn(
                      'flex h-[36px] w-full items-center gap-[10px] rounded-[8px] px-[10px] text-left text-[13.5px] transition-colors',
                      section === s.id ? 'bg-black/[0.07] font-medium' : 'hover:bg-black/[0.04]',
                    )}
                  >
                    <span className="grid size-[20px] shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: s.color }}>
                      {s.step ?? '★'}
                    </span>
                    <span className="flex-1 truncate">{s.label}</span>
                    {left ? (
                      <span className="text-[12px] tabular-nums text-[#AEAEB2]" title={`À compléter : ${missing[s.id].join(', ')}`}>
                        {left}
                      </span>
                    ) : (
                      <Check className="size-[15px] text-[#34C759]" strokeWidth={2.6} aria-label="Complet" />
                    )}
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        {/* Saisie */}
        <main className="min-w-0 flex-1">
          {/* Sélecteur compact (petits écrans) */}
          <div className="mb-[16px] flex gap-[4px] overflow-x-auto [scrollbar-width:none] xl:hidden">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSection(s.id)}
                className={cn('h-[30px] shrink-0 rounded-[8px] px-[10px] text-[13px]', section === s.id ? 'bg-black/[0.08] font-medium' : 'text-[#424245]')}
              >
                {s.label}
              </button>
            ))}
          </div>

          {past && draft.status === 'published' && (
            <p className="mb-[16px] flex items-start gap-[8px] rounded-[10px] bg-[#EEF4FF] px-[12px] py-[10px] text-[13px] leading-[18px] text-[#1D3F7A]">
              <Info className="mt-[1px] size-[15px] shrink-0" />
              Publiée le {longDate(date).toLowerCase()} à 05:00. Une correction est envoyée aux téléphones à la prochaine ouverture de l’app.
            </p>
          )}

          <SectionForm section={section} draft={draft} update={update} />

          <div className="mt-[20px] flex justify-between">
            {SECTIONS.findIndex((s) => s.id === section) > 0 ? (
              <Button variant="plain" onClick={() => setSection(SECTIONS[SECTIONS.findIndex((s) => s.id === section) - 1].id)}>
                <ChevronLeft className="size-[15px]" />
                {SECTIONS[SECTIONS.findIndex((s) => s.id === section) - 1].label}
              </Button>
            ) : (
              <span />
            )}
            {SECTIONS.findIndex((s) => s.id === section) < SECTIONS.length - 1 && (
              <Button variant="plain" onClick={() => setSection(SECTIONS[SECTIONS.findIndex((s) => s.id === section) + 1].id)}>
                {SECTIONS[SECTIONS.findIndex((s) => s.id === section) + 1].label}
                <ChevronRight className="size-[15px]" />
              </Button>
            )}
          </div>
        </main>

        {/* Aperçu de l'app */}
        <aside aria-label="Aperçu dans l’app" className="hidden w-[272px] shrink-0 lg:block">
          <div className="sticky top-[72px] flex flex-col items-center">
            <PhonePreview med={preview} screen={SCREEN[section]} scale={0.66} />
            <p className="mt-[10px] text-center text-[12px] text-[#86868B]">Ce que verront les jeunes · se met à jour pendant la saisie</p>
          </div>
        </aside>
      </div>
    </PlatformShell>
  )
}

/* Une seule action principale, selon l'étape du circuit : rédaction → relecture → programmée → publiée. */
function StatusActions({
  status,
  complete,
  missingCount,
  past,
  onStatus,
}: {
  status: DayStatus
  complete: boolean
  missingCount: number
  past: boolean
  onStatus: (s: DayStatus) => void
}) {
  const incomplete = `Encore ${missingCount} champ${missingCount > 1 ? 's' : ''} à compléter`
  if (status === 'published') return <span className="text-[12.5px] text-[#6E6E73]">Publiée dans les 14 pays</span>
  if (status === 'scheduled') {
    return (
      <div className="flex items-center gap-[8px]">
        <span className="hidden text-[12.5px] text-[#6E6E73] sm:inline">Publication automatique à 05:00</span>
        <Button onClick={() => onStatus('draft')}>Repasser en brouillon</Button>
      </div>
    )
  }
  if (status === 'review') {
    return (
      <div className="flex items-center gap-[8px]">
        <Button onClick={() => onStatus('draft')}>Renvoyer en brouillon</Button>
        <Button variant="primary" disabled={!complete || past} title={!complete ? incomplete : undefined} onClick={() => onStatus('scheduled')}>
          Valider et programmer
        </Button>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-[10px]">
      {!complete && <span className="hidden text-[12.5px] text-[#6E6E73] sm:inline">{incomplete}</span>}
      <Button variant="primary" disabled={!complete} title={!complete ? incomplete : undefined} onClick={() => onStatus('review')}>
        Envoyer en relecture
      </Button>
    </div>
  )
}

/* ---------------- Formulaires ---------------- */

function SectionForm({ section, draft, update }: { section: SectionId; draft: DayDraft; update: (p: Partial<DayDraft>) => void }) {
  if (section === 'card') {
    return (
      <Pane title="Carte du jour" intro="La première chose que voit le jeune le matin, sur l’écran d’accueil.">
        <Group>
          <Field label="Titre" value={draft.title} max={30} placeholder="Ex. : Choix radical" onChange={(title) => update({ title })} />
          <Field
            label="Accroche"
            value={draft.hook}
            max={160}
            rows={3}
            placeholder="Une question ou une phrase qui donne envie d’ouvrir la méditation."
            onChange={(hook) => update({ hook })}
          />
        </Group>
        <Group title="Image">
          <ImagePicker value={draft.image} onChange={(image) => update({ image })} />
        </Group>
      </Pane>
    )
  }

  if (section === 'pause') {
    return (
      <Pane title="1 · Fais une pause" intro="Un temps pour prier avant la lecture. La prière du jour s’affiche au-dessus des cantiques.">
        <Group>
          <Field
            label="Prière du jour"
            value={draft.prayer}
            max={220}
            rows={4}
            serif
            placeholder="Ex. : Seigneur, me voici ce matin. Calme mon esprit agité et ouvre mon cœur à ta Parole. Amen."
            hint="Une à trois phrases, au « je », que le jeune peut reprendre à son compte."
            onChange={(prayer) => update({ prayer })}
          />
        </Group>
        <p className="mt-[10px] px-[4px] text-[12.5px] text-[#6E6E73]">
          Les 4 cantiques de la pause sont les mêmes chaque jour.{' '}
          <Link href="/cantiques" className="text-[#0168FF] hover:underline">
            Les choisir dans Cantiques
          </Link>
        </p>
      </Pane>
    )
  }

  if (section === 'bible') {
    const verses = lookupPassage(draft.passage)
    return (
      <Pane title="2 · Lis ta Bible" intro="Le passage s’affiche dans la version choisie par le jeune : Segond 21, Bible du Semeur ou Parole de Vie.">
        <Group>
          <Field
            label="Passage"
            value={draft.passage}
            placeholder="Ex. : Jean 15.1-8"
            list="passages-demo"
            onChange={(passage) => update({ passage, keyVerse: lookupPassage(passage)?.[0]?.n ?? null })}
            hint="Écrivez la référence : le texte se remplit tout seul."
          />
          <datalist id="passages-demo">
            {DEMO_PASSAGES.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
        </Group>

        {draft.passage.trim() && (
          <Group title="Verset clé" note="Il est mis en avant dans le journal et dans les archives du jeune.">
            {verses ? (
              <ul role="radiogroup" aria-label="Verset clé" className="divide-y divide-black/[0.06]">
                {verses.map((v) => {
                  const on = draft.keyVerse === v.n
                  return (
                    <li key={v.n}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => update({ keyVerse: v.n })}
                        className={cn('flex w-full gap-[12px] px-[14px] py-[11px] text-left text-[14px] leading-[20px] transition-colors', on ? 'bg-[#F0F6FF]' : 'hover:bg-[#FAFAFB]')}
                      >
                        <span className={cn('mt-[2px] grid size-[18px] shrink-0 place-items-center rounded-full border', on ? 'border-[#0168FF] bg-[#0168FF] text-white' : 'border-black/20')}>
                          {on && <Check className="size-[11px]" strokeWidth={3.2} />}
                        </span>
                        <span>
                          <sup className="mr-[4px] text-[11px] font-semibold text-[#0168FF]">{v.n}</sup>
                          {v.t}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="px-[14px] py-[12px] text-[13px] leading-[19px] text-[#6E6E73]">
                Ce passage n’est pas dans la démonstration. Sur la vraie plateforme, son texte se remplit depuis les 3 Bibles importées.
                <label className="mt-[10px] flex items-center gap-[10px] text-[13px] text-[#1D1D1F]">
                  Numéro du verset clé
                  <input
                    type="number"
                    min={1}
                    value={draft.keyVerse ?? ''}
                    onChange={(e) => update({ keyVerse: e.target.value ? Number(e.target.value) : null })}
                    className="h-[30px] w-[70px] rounded-[7px] border border-black/[0.12] px-[8px] outline-none focus:border-[#0168FF] focus:ring-[3px] focus:ring-[#0168FF]/20"
                  />
                </label>
              </div>
            )}
          </Group>
        )}
      </Pane>
    )
  }

  if (section === 'medite') {
    return (
      <Pane title="3 · Médite" intro="Le commentaire du jour, tiré de RDV The Book, puis les questions du livre auxquelles le jeune répond dans son journal.">
        <Group>
          <Field
            label="Commentaire du jour"
            value={draft.commentary}
            max={600}
            rows={6}
            placeholder="Le commentaire de RDV The Book pour ce jour."
            hint="Affiché sous « Le mot de l’auteur »."
            onChange={(commentary) => update({ commentary })}
          />
          <Field
            label="Verset de l’auteur"
            optional
            value={draft.authorVerse}
            max={120}
            serif
            placeholder="Ex. : « Demeurez en moi, et je demeurerai en vous. »"
            onChange={(authorVerse) => update({ authorVerse })}
          />
          <Field
            label="Page de RDV The Book"
            value={draft.bookPage}
            placeholder="Ex. : 24"
            inputMode="numeric"
            width="w-[120px]"
            onChange={(bookPage) => update({ bookPage: bookPage.replace(/\D/g, '').slice(0, 4) })}
          />
        </Group>
        <Group title="Questions du livre">
          <Field label="Question 1" value={draft.questions[0]} max={140} placeholder="Ex. : Quelle habitude Dieu veut-il tailler dans ta vie ?" onChange={(q) => update({ questions: [q, draft.questions[1]] })} />
          <Field label="Question 2" optional value={draft.questions[1]} max={140} placeholder="Une seconde question, si le livre en propose une." onChange={(q) => update({ questions: [draft.questions[0], q] })} />
        </Group>
      </Pane>
    )
  }

  return (
    <Pane title="4 · Vis-le" intro="Un défi concret pour la journée, et le verset que le jeune peut partager en image.">
      <Group>
        <Field
          label="Défi du jour"
          value={draft.challenge}
          max={180}
          rows={3}
          placeholder="Ex. : Identifie une habitude qui t’éloigne de Jésus et décide aujourd’hui de la tailler."
          hint="Une action simple, faisable aujourd’hui. Le jeune peut demander un rappel."
          onChange={(challenge) => update({ challenge })}
        />
      </Group>
      <Group title="Verset de l’image à partager" note="Il est écrit sur l’image que le jeune partage en story ou sur WhatsApp.">
        <Field label="Verset" value={draft.storyVerse} max={90} serif placeholder="Ex. : « Je suis le vrai cep… »" onChange={(storyVerse) => update({ storyVerse })} />
        <Field label="Référence" value={draft.storyRef} max={30} placeholder="Ex. : Jean 15.1" width="w-[200px]" onChange={(storyRef) => update({ storyRef })} />
      </Group>
    </Pane>
  )
}

function Pane({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-[24px] font-bold tracking-[-0.025em]">{title}</h2>
      <p className="mt-[4px] max-w-[560px] text-[14px] leading-[20px] text-[#6E6E73]">{intro}</p>
      <div className="mt-[18px] space-y-[22px]">{children}</div>
    </section>
  )
}

/* Groupe de champs sur fond blanc, comme dans Réglages. */
function Group({ title, note, children }: { title?: string; note?: string; children: React.ReactNode }) {
  return (
    <div>
      {title && <h3 className="mb-[6px] px-[4px] text-[13px] font-semibold text-[#424245]">{title}</h3>}
      <div className="overflow-hidden rounded-[12px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)] [&>*+*]:border-t [&>*+*]:border-black/[0.06]">
        {children}
      </div>
      {note && <p className="mt-[6px] px-[4px] text-[12px] leading-[17px] text-[#86868B]">{note}</p>}
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  max,
  rows,
  hint,
  optional,
  serif,
  list,
  inputMode,
  width,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  max?: number
  rows?: number
  hint?: string
  optional?: boolean
  serif?: boolean
  list?: string
  inputMode?: 'numeric'
  width?: string
}) {
  const over = max !== undefined && value.length > max
  const cls = cn(
    'mt-[6px] block w-full resize-none rounded-[8px] border border-transparent bg-[#F5F5F7] px-[10px] py-[8px] text-[14.5px] leading-[21px] text-[#1D1D1F] outline-none transition-[background-color,border-color,box-shadow] placeholder:text-[#AEAEB2] focus:border-[#0168FF] focus:bg-white focus:ring-[3px] focus:ring-[#0168FF]/20',
    serif && 'font-serif italic',
    width,
  )
  return (
    <label className="block px-[14px] py-[12px]">
      <span className="flex items-baseline justify-between gap-[10px] text-[13px] font-medium">
        <span>
          {label}
          {optional && <span className="ml-[6px] font-normal text-[#AEAEB2]">facultatif</span>}
        </span>
        {max !== undefined && (
          <span className={cn('text-[11.5px] font-normal tabular-nums', over ? 'font-medium text-[#C93400]' : 'text-[#AEAEB2]')}>
            {value.length}/{max}
          </span>
        )}
      </span>
      {rows ? (
        <textarea value={value} rows={rows} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={cls} style={serif ? { fontFamily: 'Georgia, serif' } : undefined} />
      ) : (
        <input
          value={value}
          placeholder={placeholder}
          list={list}
          inputMode={inputMode}
          onChange={(e) => onChange(e.target.value)}
          className={cn(cls, 'h-[36px] py-0')}
          style={serif ? { fontFamily: 'Georgia, serif' } : undefined}
        />
      )}
      {(hint || over) && (
        <span className={cn('mt-[6px] block text-[12px] leading-[17px]', over ? 'text-[#C93400]' : 'text-[#86868B]')}>
          {over ? `Trop long pour l’écran du téléphone : ${value.length - (max ?? 0)} caractère${value.length - (max ?? 0) > 1 ? 's' : ''} en trop.` : hint}
        </span>
      )}
    </label>
  )
}

function ImagePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [error, setError] = useState<string | null>(null)
  const custom = value && !IMAGE_LIBRARY.includes(value) ? [value] : []

  // L'image importée est réduite à 1200 px de large pour rester légère sur les téléphones.
  const importFile = (file: File | undefined) => {
    setError(null)
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Choisissez une image (JPG ou PNG).')
    const url = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      const scale = Math.min(1, 1200 / img.width)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      onChange(canvas.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      setError('Cette image n’a pas pu être lue.')
    }
    img.src = url
  }

  return (
    <div className="p-[14px]">
      <div role="radiogroup" aria-label="Image du jour" className="grid grid-cols-3 gap-[8px] sm:grid-cols-5">
        {[...custom, ...IMAGE_LIBRARY].map((src) => {
          const on = value === src
          return (
            <button
              key={src.slice(0, 80)}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={src.startsWith('data:') ? 'Image importée' : src.split('/').pop()}
              onClick={() => onChange(src)}
              className={cn(
                'relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#F5F5F7] outline-none transition-shadow focus-visible:ring-[3px] focus-visible:ring-[#0168FF]/40',
                on ? 'ring-[2.5px] ring-[#0168FF] ring-offset-2' : 'hover:opacity-90',
              )}
            >
              <Image src={src} alt="" fill sizes="140px" className="object-cover" />
              {on && (
                <span className="absolute right-[5px] top-[5px] grid size-[18px] place-items-center rounded-full bg-[#0168FF] text-white shadow">
                  <Check className="size-[11px]" strokeWidth={3.2} />
                </span>
              )}
            </button>
          )
        })}
        <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-[4px] rounded-[8px] border border-dashed border-black/20 text-[12px] font-medium text-[#0168FF] hover:bg-[#F5F8FF]">
          <ImagePlus className="size-[18px]" />
          Importer
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => importFile(e.target.files?.[0])} />
        </label>
      </div>
      {error && <p className="mt-[8px] text-[12.5px] text-[#C93400]">{error}</p>}
    </div>
  )
}
