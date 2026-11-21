'use client'

import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Check, ChevronLeft, ChevronRight, Info, Lock, MessageSquareWarning } from 'lucide-react'
import { Band, Button, Card, PlatformShell, SERIF, StatusBadge, useSession, type Role } from '@/components/platform/shell'
import { PhonePreview } from '@/components/platform/phone-preview'
import { ImagePicker } from '@/components/platform/image-picker'
import { cn } from '@/lib/utils'
import {
  DEMO_PASSAGES,
  DEMO_TODAY,
  SECTIONS,
  STATUS,
  addDays,
  getDay,
  isComplete,
  longDate,
  lookupPassage,
  missingFields,
  openNotes,
  REVIEW_FIELDS,
  saveDay,
  sendToReview,
  setNoteDone,
  takeBack,
  timeLabel,
  usePlatformDays,
  toMeditation,
  type DayDraft,
  type DayStatus,
  type ReviewNote,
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
  const { day } = usePlatformDays()
  const session = useSession()
  const role: Role = session?.role ?? 'redaction'
  const me = session?.name ?? 'Équipe de rédaction'
  // Où chaque photo a déjà servi (hors ce jour), pour éviter les répétitions.
  const usage = useMemo(() => {
    const map = new Map<string, string[]>()
    for (let d = '2026-08-01'; d <= '2026-12-31'; d = addDays(d, 1)) {
      if (d === date) continue
      const img = day(d).image
      if (img) map.set(img, [...(map.get(img) ?? []), d])
    }
    return map
  }, [day, date])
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
      author: draft.author || me,
    }
    setDraft(next)
    persist(next)
  }

  // Changement d'étape du circuit (envoi, reprise…) : enregistré tout de suite.
  const apply = (next: DayDraft) => {
    setDraft(next)
    persist(next, true)
  }
  const setStatus = (status: DayStatus) => {
    if (!draft) return
    if (status === 'review') return apply(sendToReview(draft, me))
    if (status === 'draft' && draft.status === 'review') return apply(takeBack(draft, me))
    apply({ ...draft, status })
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
  const notes = openNotes(draft)
  // Pendant la relecture, le rédacteur ne modifie plus la méditation (il peut la reprendre).
  const locked = draft.status === 'review' && role === 'redaction'
  const notesFor = (sid: SectionId) => (draft.review?.notes ?? []).filter((n) => REVIEW_FIELDS.find((f) => f.id === n.field)?.section === sid)
  const missingCount = Object.values(missing).flat().length
  const past = date < DEMO_TODAY
  const go = (delta: number) => router.push(`/editeur?date=${addDays(date, delta)}`)

  const index = SECTIONS.findIndex((s) => s.id === section)

  return (
    <PlatformShell>
      <Band
        title={
          <span className="flex items-center gap-[8px]">
            <button type="button" onClick={() => go(-1)} aria-label="Jour précédent" className="grid size-[34px] place-items-center rounded-full bg-white/10 hover:bg-white/15">
              <ChevronLeft className="size-[18px]" />
            </button>
            <span className="min-w-0 truncate">{longDate(date)}</span>
            <button type="button" onClick={() => go(1)} aria-label="Jour suivant" className="grid size-[34px] place-items-center rounded-full bg-white/10 hover:bg-white/15">
              <ChevronRight className="size-[18px]" />
            </button>
          </span>
        }
        sub={
          <span className="flex flex-wrap items-center gap-x-[8px] gap-y-[4px]">
            <Link href="/calendrier" className="font-medium text-white/80 hover:text-white">
              ← Calendrier
            </Link>
            <StatusBadge color={STATUS[draft.status].dot} label={STATUS[draft.status].label} onBand />
            {draft.author && <span>{draft.author}</span>}
            {savedAt && <span>· Enregistré à {savedAt}</span>}
          </span>
        }
        actions={
          <StatusActions
            status={draft.status}
            role={role}
            date={date}
            complete={complete}
            missingCount={missingCount}
            openNotes={notes.length}
            past={past}
            onStatus={setStatus}
          />
        }
      >
        {/* Les 5 parties, aux couleurs des étapes de l'app */}
        <ol aria-label="Parties de la méditation" className="-mx-[20px] mt-[20px] flex gap-[10px] overflow-x-auto px-[20px] [scrollbar-width:none] sm:-mx-[28px] sm:px-[28px] xl:-mx-[40px] xl:px-[40px]">
          {SECTIONS.map((s) => {
            const left = missing[s.id].length
            const remarks = notesFor(s.id).filter((n) => !n.done).length
            const on = section === s.id
            return (
              <li key={s.id} className="min-w-[170px] flex-1">
                <button
                  type="button"
                  onClick={() => setSection(s.id)}
                  aria-current={on ? 'step' : undefined}
                  className={cn(
                    'flex h-[84px] w-full flex-col rounded-[18px] p-[12px] text-left transition-[background-color,transform] active:scale-[0.98]',
                    on ? 'bg-white text-[#0B1630]' : 'bg-white/[0.07] text-white ring-1 ring-white/10 hover:bg-white/[0.11]',
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className="grid size-[24px] place-items-center rounded-full text-[11.5px] font-bold text-white" style={{ background: s.color }}>
                      {s.step ?? '★'}
                    </span>
                    {remarks ? (
                      <span className="rounded-full bg-[#E5484D] px-[8px] py-[1px] text-[11.5px] font-bold text-white">
                        {remarks} remarque{remarks > 1 ? 's' : ''}
                      </span>
                    ) : left ? (
                      <span className={cn('text-[11.5px] font-semibold', on ? 'text-[#8C97AD]' : 'text-white/55')} title={`À compléter : ${missing[s.id].join(', ')}`}>
                        {left} à remplir
                      </span>
                    ) : (
                      <span className="grid size-[20px] place-items-center rounded-full bg-[#12C981] text-white" aria-label="Complet">
                        <Check className="size-[12px]" strokeWidth={3.2} />
                      </span>
                    )}
                  </span>
                  <span className="mt-auto text-[14.5px] font-bold tracking-[-0.015em]">{s.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </Band>

      <div className="flex w-full gap-[28px] px-[20px] pb-[48px] pt-[22px] sm:px-[28px] xl:px-[40px]">
        <main className="min-w-0 flex-1">
          {past && draft.status === 'published' && (
            <p className="mb-[16px] flex items-start gap-[8px] rounded-[16px] bg-[var(--tint-blue)] px-[14px] py-[11px] text-[13px] leading-[18px] text-[var(--blue-text)]">
              <Info className="mt-[1px] size-[15px] shrink-0" />
              Publiée le {longDate(date).toLowerCase()} à 05:00. Une correction est envoyée aux téléphones à la prochaine ouverture de l’app.
            </p>
          )}

          <CircuitBanner d={draft} role={role} openNotes={notes.length} />

          <SectionNotes
            notes={notesFor(section)}
            canResolve={draft.status === 'changes'}
            onResolve={(n, done) => apply(setNoteDone(draft, n.id, done))}
          />

          <fieldset disabled={locked} className={cn('min-w-0', locked && 'opacity-75')}>
            <SectionForm section={section} draft={draft} update={update} usage={usage} />
          </fieldset>

          <div className="mt-[20px] flex justify-between">
            {index > 0 ? (
              <Button onClick={() => setSection(SECTIONS[index - 1].id)}>
                <ChevronLeft className="size-[15px]" />
                {SECTIONS[index - 1].label}
              </Button>
            ) : (
              <span />
            )}
            {index < SECTIONS.length - 1 && (
              <Button onClick={() => setSection(SECTIONS[index + 1].id)}>
                {SECTIONS[index + 1].label}
                <ChevronRight className="size-[15px]" />
              </Button>
            )}
          </div>

          <EditorHistory d={draft} />
        </main>

        {/* Aperçu de l'app */}
        <aside aria-label="Aperçu dans l’app" className="hidden w-[300px] shrink-0 lg:block">
          <div className="sticky top-[20px] flex flex-col items-center rounded-[26px] bg-[var(--surface)] p-[14px] shadow-[var(--shadow)]">
            <p className="mb-[10px] flex items-center gap-[6px] self-start text-[13px] font-bold">
              <span className="size-[7px] animate-pulse rounded-full bg-[#12C981]" /> Aperçu en direct
            </p>
            <PhonePreview med={preview} screen={SCREEN[section]} scale={0.66} />
            <p className="mt-[10px] text-center text-[12px] text-[var(--ink-2)]">Ce que verront les jeunes, mis à jour pendant la saisie.</p>
          </div>
        </aside>
      </div>
    </PlatformShell>
  )
}

/* Une seule action principale, selon l'étape du circuit et le rôle :
   le rédacteur envoie en relecture ; le relecteur relit, renvoie ou valide. */
function StatusActions({
  status,
  role,
  date,
  complete,
  missingCount,
  openNotes,
  past,
  onStatus,
}: {
  status: DayStatus
  role: Role
  date: string
  complete: boolean
  missingCount: number
  openNotes: number
  past: boolean
  onStatus: (s: DayStatus) => void
}) {
  const incomplete = `Encore ${missingCount} champ${missingCount > 1 ? 's' : ''} à compléter`
  if (status === 'published') return <span className="text-[13px] text-white/70">Publiée dans les 14 pays</span>
  if (status === 'scheduled') {
    return (
      <div className="flex items-center gap-[8px]">
        <span className="hidden text-[13px] text-white/70 sm:inline">Publication automatique à 05:00</span>
        <Button onBand onClick={() => onStatus('draft')}>Repasser en brouillon</Button>
      </div>
    )
  }
  if (status === 'review') {
    return role === 'relecture' ? (
      <Button variant="primary" href={`/relecture?date=${date}`}>
        Relire cette méditation
      </Button>
    ) : (
      <div className="flex items-center gap-[8px]">
        <span className="hidden text-[13px] text-white/70 sm:inline">En relecture</span>
        <Button onBand onClick={() => onStatus('draft')}>Reprendre en brouillon</Button>
      </div>
    )
  }
  if (status === 'changes') {
    const blocked = !complete || openNotes > 0 || past
    return (
      <div className="flex items-center gap-[10px]">
        {openNotes > 0 && (
          <span className="hidden text-[13px] text-white/70 sm:inline">
            {openNotes} remarque{openNotes > 1 ? 's' : ''} à corriger
          </span>
        )}
        <Button
          variant="primary"
          disabled={blocked}
          title={openNotes ? 'Cochez chaque remarque une fois corrigée.' : !complete ? incomplete : undefined}
          onClick={() => onStatus('review')}
        >
          Renvoyer en relecture
        </Button>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-[10px]">
      {!complete && <span className="hidden text-[13px] text-white/70 sm:inline">{incomplete}</span>}
      <Button variant="primary" disabled={!complete || past} title={!complete ? incomplete : undefined} onClick={() => onStatus('review')}>
        Envoyer en relecture
      </Button>
    </div>
  )
}

/* Où en est la méditation dans le circuit, en une phrase. */
function CircuitBanner({ d, role, openNotes }: { d: DayDraft; role: Role; openNotes: number }) {
  const at = d.history?.[d.history.length - 1]?.at
  if (d.status === 'review') {
    return (
      <p className="mb-[16px] flex items-start gap-[9px] rounded-[16px] bg-[var(--tint-purple)] px-[14px] py-[11px] text-[13.5px] leading-[19px] text-[var(--purple-text)]">
        <Lock className="mt-[2px] size-[15px] shrink-0" />
        {role === 'relecture' ? (
          <span>
            {d.review?.sentBy ?? d.author} vous l’a envoyée en relecture{at ? ` le ${timeLabel(at)}` : ''}.{' '}
            <Link href={`/relecture?date=${d.date}`} className="font-semibold underline underline-offset-2">
              Ouvrir la relecture
            </Link>
          </span>
        ) : (
          <span>
            En relecture{at ? ` depuis le ${timeLabel(at)}` : ''}. Elle ne peut plus être modifiée, sauf en la reprenant en brouillon.
          </span>
        )}
      </p>
    )
  }
  if (d.status === 'changes') {
    const by = [...(d.history ?? [])].reverse().find((h) => h.text.startsWith('a renvoyé'))?.by ?? 'Le relecteur'
    return (
      <p className="mb-[16px] flex items-start gap-[9px] rounded-[16px] bg-[var(--tint-red)] px-[14px] py-[11px] text-[13.5px] leading-[19px] text-[var(--red-text)]">
        <MessageSquareWarning className="mt-[2px] size-[15px] shrink-0" />
        <span>
          {by} a renvoyé cette méditation{openNotes ? ` : ${openNotes} remarque${openNotes > 1 ? 's' : ''} à corriger` : ', toutes les remarques sont corrigées'}. Les remarques apparaissent dans chaque partie ;
          cochez-les une fois corrigées, puis renvoyez en relecture.
        </span>
      </p>
    )
  }
  return null
}

/* Remarques du relecteur pour la partie ouverte. */
function SectionNotes({ notes, canResolve, onResolve }: { notes: ReviewNote[]; canResolve: boolean; onResolve: (n: ReviewNote, done: boolean) => void }) {
  if (!notes.length) return null
  return (
    <ul className="mb-[16px] space-y-[8px]">
      {notes.map((n) => {
        const label = REVIEW_FIELDS.find((f) => f.id === n.field)?.label
        return (
          <li key={n.id} className={cn('flex items-start gap-[10px] rounded-[16px] px-[14px] py-[11px] text-[13.5px] leading-[19px]', n.done ? 'bg-[var(--field)] text-[var(--ink-2)]' : 'bg-[var(--tint-red)] text-[var(--red-text)]')}>
            <span className="min-w-0 flex-1 break-words">
              <span className="block text-[11.5px] font-bold uppercase tracking-[0.05em] opacity-80">
                {label} · remarque de {n.by}
              </span>
              <span className={cn(n.done && 'line-through decoration-1')}>{n.text}</span>
            </span>
            {canResolve && (
              <label className="flex shrink-0 cursor-pointer items-center gap-[6px] rounded-full bg-[var(--surface)] px-[10px] py-[5px] text-[12.5px] font-semibold text-[var(--ink)] shadow-[var(--shadow)]">
                <input type="checkbox" checked={!!n.done} onChange={(e) => onResolve(n, e.target.checked)} className="size-[15px] accent-[#12C981]" />
                Corrigé
              </label>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function EditorHistory({ d }: { d: DayDraft }) {
  if (!d.history?.length) return null
  return (
    <Card as="section" className="mt-[24px] p-[18px]">
      <h2 className="text-[15px] font-bold">Historique</h2>
      <ol className="mt-[10px] space-y-[8px] border-l-2 border-[var(--line)] pl-[14px]">
        {[...d.history].reverse().map((h, i) => (
          <li key={i} className="relative text-[13px]">
            <span className="absolute -left-[20px] top-[5px] size-[10px] rounded-full border-2 border-[var(--surface)] bg-[#0168FF]" />
            <b>{h.by}</b> {h.text}
            <span className="block text-[12px] text-[var(--ink-3)]">{timeLabel(h.at)}</span>
          </li>
        ))}
      </ol>
    </Card>
  )
}

/* ---------------- Formulaires ---------------- */

function SectionForm({
  section,
  draft,
  update,
  usage,
}: {
  section: SectionId
  draft: DayDraft
  update: (p: Partial<DayDraft>) => void
  usage: Map<string, string[]>
}) {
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
          <ImagePicker value={draft.image} usage={usage} onChange={(image) => update({ image })} />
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
        <p className="mt-[10px] px-[4px] text-[12.5px] text-[var(--ink-2)]">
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
              <ul role="radiogroup" aria-label="Verset clé" className="divide-y divide-[var(--line)]">
                {verses.map((v) => {
                  const on = draft.keyVerse === v.n
                  return (
                    <li key={v.n}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => update({ keyVerse: v.n })}
                        className={cn('flex w-full gap-[12px] px-[14px] py-[11px] text-left text-[14px] leading-[20px] transition-colors', on ? 'bg-[var(--tint-blue)]' : 'hover:bg-[var(--field)]')}
                      >
                        <span className={cn('mt-[2px] grid size-[18px] shrink-0 place-items-center rounded-full border', on ? 'border-[#0168FF] bg-[#0168FF] text-white' : 'border-[var(--ink-3)]')}>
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
              <div className="px-[14px] py-[12px] text-[13px] leading-[19px] text-[var(--ink-2)]">
                Ce passage n’est pas dans la démonstration. Sur la vraie plateforme, son texte se remplit depuis les 3 Bibles importées.
                <label className="mt-[10px] flex items-center gap-[10px] text-[13px] text-[var(--ink)]">
                  Numéro du verset clé
                  <input
                    type="number"
                    min={1}
                    value={draft.keyVerse ?? ''}
                    onChange={(e) => update({ keyVerse: e.target.value ? Number(e.target.value) : null })}
                    className="h-[30px] w-[70px] rounded-[7px] border border-[var(--line)] bg-[var(--field)] px-[8px] outline-none focus:border-[#0168FF] focus:ring-[3px] focus:ring-[#0168FF]/20"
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
        <Field label="Référence" value={draft.storyRef} max={24} placeholder="Ex. : Jean 15.1" width="w-[200px]" onChange={(storyRef) => update({ storyRef })} />
      </Group>
    </Pane>
  )
}

function Pane({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-[24px] font-bold tracking-[-0.03em]">{title}</h2>
      <p className="mt-[4px] max-w-[560px] text-[14px] leading-[20px] text-[var(--ink-2)]">{intro}</p>
      <div className="mt-[18px] space-y-[22px]">{children}</div>
    </section>
  )
}

/* Groupe de champs sur fond blanc, comme dans Réglages. */
function Group({ title, note, children }: { title?: string; note?: string; children: React.ReactNode }) {
  return (
    <div>
      {title && <h3 className="mb-[6px] px-[4px] text-[13px] font-semibold text-[var(--ink-2)]">{title}</h3>}
      <div className="overflow-hidden rounded-[22px] bg-[var(--surface)] shadow-[var(--shadow)] [&>*+*]:border-t [&>*+*]:border-[var(--line)]">
        {children}
      </div>
      {note && <p className="mt-[6px] px-[4px] text-[12px] leading-[17px] text-[var(--ink-3)]">{note}</p>}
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
    'mt-[6px] block w-full resize-none rounded-[14px] border border-transparent bg-[var(--field)] px-[14px] py-[10px] text-[14.5px] leading-[21px] text-[var(--ink)] outline-none transition-[background-color,border-color,box-shadow] placeholder:text-[var(--ink-3)] focus:border-[#0168FF] focus:bg-[var(--surface)] focus:ring-[4px] focus:ring-[#0168FF]/20',
    serif && 'italic',
    width,
  )
  return (
    <label className="block px-[14px] py-[12px]">
      <span className="flex items-baseline justify-between gap-[10px] text-[13px] font-medium">
        <span>
          {label}
          {optional && <span className="ml-[6px] font-normal text-[var(--ink-3)]">facultatif</span>}
        </span>
        {max !== undefined && (
          <span className={cn('text-[11.5px] font-normal tabular-nums', over ? 'font-medium text-[#C2410C]' : 'text-[var(--ink-3)]')}>
            {value.length}/{max}
          </span>
        )}
      </span>
      {rows ? (
        <textarea value={value} rows={rows} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={cls} style={serif ? SERIF : undefined} />
      ) : (
        <input
          value={value}
          placeholder={placeholder}
          list={list}
          inputMode={inputMode}
          onChange={(e) => onChange(e.target.value)}
          className={cn(cls, 'h-[44px] py-0')}
          style={serif ? SERIF : undefined}
        />
      )}
      {(hint || over) && (
        <span className={cn('mt-[6px] block text-[12px] leading-[17px]', over ? 'text-[#C2410C]' : 'text-[var(--ink-3)]')}>
          {over ? `Trop long pour l’écran du téléphone : ${value.length - (max ?? 0)} caractère${value.length - (max ?? 0) > 1 ? 's' : ''} en trop.` : hint}
        </span>
      )}
    </label>
  )
}
