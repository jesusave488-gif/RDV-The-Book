'use client'

import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Check, CheckCheck, MessageSquarePlus, PenLine, Send, Trash2, Undo2 } from 'lucide-react'
import { Band, Button, Card, PlatformShell, SERIF, StatusBadge, useSession } from '@/components/platform/shell'
import { PhonePreview } from '@/components/platform/phone-preview'
import { cn } from '@/lib/utils'
import {
  DEMO_TODAY,
  REVIEW_FIELDS,
  SECTIONS,
  STATUS,
  addDays,
  addNote,
  getDay,
  longDate,
  lookupPassage,
  openNotes,
  removeNote,
  returnToWriter,
  saveDay,
  shortDate,
  timeLabel,
  toMeditation,
  toggleChecked,
  usePlatformDays,
  validate,
  type DayDraft,
  type ReviewField,
  type SectionId,
} from '@/lib/platform-store'

/* Plateforme · Relecture : le relecteur voit toute la méditation d'un coup, partie par partie.
   Il coche chaque élément relu, laisse une remarque si quelque chose doit changer, puis
   renvoie au rédacteur ou valide et programme la publication. */

const SCREEN: Record<SectionId, 'today' | 0 | 1 | 2 | 3> = { card: 'today', pause: 0, bible: 1, medite: 2, vis: 3 }

export default function RelecturePage() {
  return (
    <Suspense fallback={null}>
      <Relecture />
    </Suspense>
  )
}

function Relecture() {
  const params = useSearchParams()
  const router = useRouter()
  const session = useSession()
  const { day, ready } = usePlatformDays()
  const reviewer = session?.role === 'relecture'

  // File d'attente : à relire (chez le relecteur), puis à corriger (chez le rédacteur).
  const queue = useMemo(() => {
    const toReview: DayDraft[] = []
    const toFix: DayDraft[] = []
    for (let i = -7; i <= 90; i += 1) {
      const d = day(addDays(DEMO_TODAY, i))
      if (d.status === 'review') toReview.push(d)
      if (d.status === 'changes') toFix.push(d)
    }
    return { toReview, toFix }
  }, [day])

  const requested = params.get('date')
  const date = requested ?? queue.toReview[0]?.date ?? queue.toFix[0]?.date ?? null
  const [draft, setDraft] = useState<DayDraft | null>(null)
  const [section, setSection] = useState<SectionId>('card')
  // Dernière version, pour que des clics rapprochés s'ajoutent au lieu de s'écraser.
  const latest = useRef<DayDraft | null>(null)
  useEffect(() => {
    latest.current = date ? getDay(date) : null
    setDraft(latest.current)
    setSection('card')
  }, [date, ready])

  const commit = (change: (d: DayDraft) => DayDraft) => {
    if (!latest.current) return
    const next = change(latest.current)
    latest.current = next
    setDraft(next)
    saveDay(next)
  }

  const me = session?.name ?? 'Relecteur'
  const canReview = reviewer && draft?.status === 'review'
  const checked = draft?.review?.checked ?? []
  const notes = draft ? openNotes(draft) : []
  const allChecked = REVIEW_FIELDS.every((f) => checked.includes(f.id))
  const preview = useMemo(() => (draft ? toMeditation(draft) : null), [draft])

  const select = (d: DayDraft) => router.push(`/relecture?date=${d.date}`)

  return (
    <PlatformShell>
      <Band
        title="Relecture"
        sub={
          reviewer
            ? 'Lisez chaque élément, cochez-le quand il est bon, ou laissez une remarque au rédacteur.'
            : 'Vous voyez la relecture sans pouvoir la modifier : c’est le relecteur qui renvoie ou valide.'
        }
        actions={
          draft &&
          canReview && (
            <>
              <Button
                onBand
                disabled={!notes.length}
                title={notes.length ? undefined : 'Ajoutez d’abord une remarque sur ce qui doit changer.'}
                onClick={() => commit((d) => returnToWriter(d, me))}
              >
                <Undo2 className="size-[15px]" />
                Renvoyer au rédacteur{notes.length ? ` (${notes.length})` : ''}
              </Button>
              <Button
                variant="primary"
                disabled={!allChecked || notes.length > 0}
                title={notes.length ? 'Des remarques sont en attente : renvoyez au rédacteur.' : !allChecked ? 'Cochez chaque élément une fois relu.' : undefined}
                onClick={() => commit((d) => validate(d, me))}
              >
                <CheckCheck className="size-[16px]" />
                Valider et programmer
              </Button>
            </>
          )
        }
      >
        {/* File d'attente */}
        <div className="mt-[20px] flex gap-[10px] overflow-x-auto pb-[2px] [scrollbar-width:none]">
          {ready && !queue.toReview.length && !queue.toFix.length && (
            <p className="rounded-[18px] bg-white/[0.07] px-[16px] py-[14px] text-[14px] text-white/75 ring-1 ring-white/10">Rien à relire pour le moment 🎉</p>
          )}
          {[...queue.toReview, ...queue.toFix].map((d) => {
            const on = d.date === date
            const fixing = d.status === 'changes'
            const done = d.review?.checked.length ?? 0
            return (
              <button
                key={d.date}
                type="button"
                onClick={() => select(d)}
                aria-current={on ? 'true' : undefined}
                className={cn(
                  'flex w-[230px] shrink-0 flex-col rounded-[18px] p-[12px] text-left text-[#0B1630] transition-[transform,box-shadow] hover:-translate-y-[2px]',
                  on && 'ring-[3px] ring-white',
                )}
                style={{ background: fixing ? '#FFDDDF' : '#E8DEFF' }}
              >
                <span className="flex items-center justify-between gap-[8px]">
                  <span className="rounded-full bg-white px-[9px] py-[2px] text-[11.5px] font-semibold">{shortDate(d.date)}</span>
                  <span className="text-[11.5px] font-semibold" style={{ color: fixing ? '#C62A2F' : '#6D3FD1' }}>
                    {fixing ? 'Chez le rédacteur' : `${done}/${REVIEW_FIELDS.length} relus`}
                  </span>
                </span>
                <span className="mt-[8px] truncate text-[14.5px] font-bold tracking-[-0.015em]">{d.title || 'Sans titre'}</span>
                <span className="truncate text-[12px] text-[#4A5672]">
                  {d.review?.sentBy ?? d.author} · {d.passage}
                </span>
              </button>
            )
          })}
        </div>
      </Band>

      {!draft ? (
        <main className="px-[20px] py-[40px] text-center text-[14px] text-[var(--ink-2)] sm:px-[28px] xl:px-[40px]">
          {ready ? 'Aucune méditation n’attend de relecture.' : ''}
        </main>
      ) : (
        <div className="flex w-full gap-[28px] px-[20px] pb-[48px] pt-[22px] sm:px-[28px] xl:px-[40px]">
          <main className="min-w-0 flex-1 space-y-[16px]">
            <SheetHeader d={draft} reviewer={reviewer} checked={checked.length} notes={notes.length} />

            {SECTIONS.map((s) => (
              <Card key={s.id} as="section" className={cn('p-[6px] transition-shadow', section === s.id && 'ring-2 ring-[#0168FF]/40')}>
                <h2 className="flex items-center gap-[8px] px-[12px] pb-[4px] pt-[10px] text-[15px] font-bold tracking-[-0.015em]">
                  <span className="grid size-[22px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: s.color }}>
                    {s.step ?? '★'}
                  </span>
                  {s.label}
                </h2>
                {REVIEW_FIELDS.filter((f) => f.section === s.id).map((f) => (
                  <ReviewRow
                    key={f.id}
                    field={f.id}
                    label={f.label}
                    d={draft}
                    editable={!!canReview}
                    onFocus={() => setSection(s.id)}
                    onToggle={() => commit((d) => toggleChecked(d, f.id))}
                    onNote={(text) => commit((d) => addNote(d, f.id, text, me))}
                    onRemoveNote={(id) => commit((d) => removeNote(d, id))}
                  />
                ))}
              </Card>
            ))}

            <History d={draft} />
          </main>

          {preview && (
            <aside aria-label="Aperçu dans l’app" className="hidden w-[300px] shrink-0 lg:block">
              <div className="sticky top-[20px] flex flex-col items-center rounded-[26px] bg-[var(--surface)] p-[14px] shadow-[var(--shadow)]">
                <div className="mb-[10px] flex w-full flex-wrap gap-[4px]">
                  {SECTIONS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSection(s.id)}
                      className={cn('h-[26px] rounded-full px-[9px] text-[11.5px] font-semibold', section === s.id ? 'bg-[#0168FF] text-white' : 'bg-[var(--field)] text-[var(--ink-2)]')}
                    >
                      {s.step ?? '★'} {s.step ? '' : 'Carte'}
                    </button>
                  ))}
                </div>
                <PhonePreview med={preview} screen={SCREEN[section]} scale={0.66} />
                <p className="mt-[10px] text-center text-[12px] text-[var(--ink-2)]">L’écran que verront les jeunes.</p>
              </div>
            </aside>
          )}
        </div>
      )}
    </PlatformShell>
  )
}

function SheetHeader({ d, reviewer, checked, notes }: { d: DayDraft; reviewer: boolean; checked: number; notes: number }) {
  const total = REVIEW_FIELDS.length
  const s = STATUS[d.status]
  return (
    <Card className="p-[18px]">
      <div className="flex flex-wrap items-start justify-between gap-[12px]">
        <div className="min-w-0">
          <p className="text-[13px] text-[var(--ink-2)]">{longDate(d.date)} 2026</p>
          <h1 className="mt-[2px] break-words text-[24px] font-bold tracking-[-0.03em]">{d.title || 'Sans titre'}</h1>
          <p className="mt-[2px] text-[13px] text-[var(--ink-2)]">
            Écrite par {d.review?.sentBy ?? d.author}
            {d.review?.sentAt ? ` · envoyée le ${timeLabel(d.review.sentAt)}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-[8px]">
          <StatusBadge color={s.dot} tint={s.tint} label={s.label} className="text-[var(--ink)]" />
          <Link href={`/editeur?date=${d.date}`} className="inline-flex h-[30px] items-center gap-[6px] rounded-full bg-[var(--field)] px-[12px] text-[12.5px] font-semibold hover:bg-[var(--tint-blue)]">
            <PenLine className="size-[13px]" />
            Ouvrir dans l’éditeur
          </Link>
        </div>
      </div>

      {d.status === 'review' ? (
        <div className="mt-[14px]">
          <div className="flex items-baseline justify-between text-[13px]">
            <span className="font-semibold">
              {checked} sur {total} éléments relus
            </span>
            {notes > 0 && <span className="font-semibold text-[var(--red-text)]">{notes} remarque{notes > 1 ? 's' : ''} pour le rédacteur</span>}
          </div>
          <div className="mt-[6px] h-[8px] overflow-hidden rounded-full bg-[var(--field)]">
            <div className="h-full rounded-full bg-[#12C981] transition-[width] duration-300" style={{ width: `${(checked / total) * 100}%` }} />
          </div>
          {reviewer && (
            <p className="mt-[8px] text-[12.5px] text-[var(--ink-2)]">
              {checked === total && !notes
                ? 'Tout est relu : vous pouvez valider et programmer la publication.'
                : 'Cochez chaque élément quand il est bon. Une remarque renvoie l’élément au rédacteur.'}
            </p>
          )}
        </div>
      ) : (
        <p className="mt-[12px] rounded-[14px] px-[12px] py-[10px] text-[13px]" style={{ background: s.tint, color: s.text }}>
          {d.status === 'changes'
            ? 'Renvoyée au rédacteur : la relecture reprendra quand il aura corrigé et renvoyé la méditation.'
            : d.status === 'scheduled' || d.status === 'published'
              ? 'Relecture terminée : la méditation est validée et programmée.'
              : 'Cette méditation n’a pas encore été envoyée en relecture.'}
        </p>
      )}
    </Card>
  )
}

function ReviewRow({
  field,
  label,
  d,
  editable,
  onFocus,
  onToggle,
  onNote,
  onRemoveNote,
}: {
  field: ReviewField
  label: string
  d: DayDraft
  editable: boolean
  onFocus: () => void
  onToggle: () => void
  onNote: (text: string) => void
  onRemoveNote: (id: string) => void
}) {
  const [writing, setWriting] = useState(false)
  const [text, setText] = useState('')
  const checked = d.review?.checked.includes(field) ?? false
  const notes = (d.review?.notes ?? []).filter((n) => n.field === field)

  return (
    <div onClick={onFocus} className={cn('rounded-[16px] px-[12px] py-[12px] transition-colors', checked ? 'bg-[var(--tint-green)]/60' : 'hover:bg-[var(--field)]/60')}>
      <div className="flex items-start gap-[14px]">
        <div className="min-w-0 flex-1">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[var(--ink-3)]">{label}</p>
          <div className="mt-[4px] break-words">
            <FieldContent field={field} d={d} />
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-[6px]">
          <button
            type="button"
            disabled={!editable}
            onClick={(e) => {
              e.stopPropagation()
              onToggle()
            }}
            aria-pressed={checked}
            className={cn(
              'inline-flex h-[32px] items-center gap-[6px] rounded-full px-[12px] text-[12.5px] font-semibold transition-colors disabled:cursor-default',
              checked ? 'bg-[#12C981] text-white' : 'bg-[var(--field)] text-[var(--ink-2)] hover:text-[var(--ink)] disabled:opacity-60',
            )}
          >
            <Check className="size-[14px]" strokeWidth={3} />
            {checked ? 'Relu' : 'À relire'}
          </button>
          {editable && !writing && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setWriting(true)
              }}
              className="inline-flex h-[28px] items-center gap-[5px] rounded-full px-[8px] text-[12px] font-semibold text-[#0168FF] hover:bg-[var(--tint-blue)]"
            >
              <MessageSquarePlus className="size-[14px]" />
              Remarque
            </button>
          )}
        </div>
      </div>

      {notes.length > 0 && (
        <ul className="mt-[8px] space-y-[6px]">
          {notes.map((n) => (
            <li
              key={n.id}
              className={cn('flex items-start gap-[8px] rounded-[12px] px-[11px] py-[8px] text-[13px] leading-[18px]', n.done ? 'bg-[var(--field)] text-[var(--ink-2)] line-through decoration-1' : 'bg-[var(--tint-red)] text-[var(--red-text)]')}
            >
              <span className="min-w-0 flex-1 break-words">
                <b>{n.by} :</b> {n.text}
                {n.done && <span className="ml-[6px] text-[11.5px] no-underline">(corrigé)</span>}
              </span>
              {editable && !n.done && (
                <button type="button" onClick={() => onRemoveNote(n.id)} aria-label="Supprimer la remarque" className="shrink-0 rounded-full p-[3px] hover:bg-black/5">
                  <Trash2 className="size-[13px]" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {writing && (
        <form
          onClick={(e) => e.stopPropagation()}
          onSubmit={(e) => {
            e.preventDefault()
            if (!text.trim()) return
            onNote(text.trim())
            setText('')
            setWriting(false)
          }}
          className="mt-[8px]"
        >
          <textarea
            autoFocus
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Ce qui doit changer dans « ${label} »…`}
            className="block w-full resize-none rounded-[12px] border border-transparent bg-[var(--surface)] px-[12px] py-[8px] text-[13.5px] outline-none ring-1 ring-[var(--line)] focus:ring-[3px] focus:ring-[#0168FF]/30"
          />
          <div className="mt-[6px] flex justify-end gap-[6px]">
            <button type="button" onClick={() => setWriting(false)} className="h-[30px] rounded-full px-[12px] text-[12.5px] font-semibold text-[var(--ink-2)] hover:bg-[var(--field)]">
              Annuler
            </button>
            <button type="submit" disabled={!text.trim()} className="inline-flex h-[30px] items-center gap-[6px] rounded-full bg-[#0168FF] px-[12px] text-[12.5px] font-semibold text-white disabled:opacity-40">
              <Send className="size-[13px]" />
              Ajouter la remarque
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

const Empty = () => <span className="text-[13.5px] italic text-[var(--red-text)]">Vide</span>

function FieldContent({ field, d }: { field: ReviewField; d: DayDraft }) {
  switch (field) {
    case 'title':
      return d.title ? <p className="text-[17px] font-bold tracking-[-0.015em]">{d.title}</p> : <Empty />
    case 'hook':
      return d.hook ? <p className="text-[14.5px] italic leading-[21px]" style={SERIF}>{d.hook}</p> : <Empty />
    case 'image':
      return d.image ? (
        <span className="relative block aspect-[4/3] w-[180px] overflow-hidden rounded-[12px] bg-[var(--field)]">
          <Image src={d.image} alt="" fill sizes="180px" className="object-cover" />
        </span>
      ) : (
        <Empty />
      )
    case 'prayer':
      return d.prayer ? <p className="text-[15px] italic leading-[22px]" style={SERIF}>{d.prayer}</p> : <Empty />
    case 'passage': {
      if (!d.passage) return <Empty />
      const verses = lookupPassage(d.passage)
      return (
        <div>
          <p className="text-[14.5px] font-bold">{d.passage}</p>
          {verses ? (
            <div className="mt-[4px] space-y-[4px] text-[14px] leading-[21px]">
              {verses.map((v) => (
                <p key={v.n} className={cn(v.n === d.keyVerse && 'rounded-[8px] bg-[#FFF1BF] px-[6px] py-[2px] text-[#02173D]')}>
                  <sup className="mr-[3px] text-[10.5px] font-bold text-[#0168FF]">{v.n}</sup>
                  {v.t}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-[var(--ink-2)]">Texte rempli depuis les Bibles importées.</p>
          )}
          <p className="mt-[4px] text-[12.5px] text-[var(--ink-2)]">{d.keyVerse !== null ? `Verset clé : v. ${d.keyVerse} (surligné)` : 'Pas de verset clé choisi.'}</p>
        </div>
      )
    }
    case 'commentary':
      return d.commentary ? <p className="text-[14.5px] leading-[21px]">{d.commentary}</p> : <Empty />
    case 'authorVerse':
      return d.authorVerse ? <p className="text-[14.5px] italic" style={SERIF}>{d.authorVerse}</p> : <span className="text-[13px] text-[var(--ink-3)]">Facultatif, non rempli</span>
    case 'bookPage':
      return d.bookPage ? <p className="text-[14.5px]">Page {d.bookPage}</p> : <Empty />
    case 'questions': {
      const qs = d.questions.filter((q) => q.trim())
      return qs.length ? (
        <ol className="list-decimal space-y-[2px] pl-[18px] text-[14.5px] leading-[21px]">
          {qs.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      ) : (
        <Empty />
      )
    }
    case 'challenge':
      return d.challenge ? <p className="text-[14.5px] font-semibold leading-[21px]">{d.challenge}</p> : <Empty />
    case 'story':
      return d.storyVerse ? (
        <p className="text-[15px] italic" style={SERIF}>
          {d.storyVerse} <span className="not-italic text-[12.5px] text-[var(--ink-2)]" style={{ fontFamily: 'inherit' }}>· {d.storyRef}</span>
        </p>
      ) : (
        <Empty />
      )
  }
}

function History({ d }: { d: DayDraft }) {
  if (!d.history?.length) return null
  return (
    <Card as="section" className="p-[18px]">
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
