'use client'

import { useState } from 'react'
import { BookOpen, Bookmark, Check, ChevronRight, CloudOff, Highlighter, Mic, Plus, Search, Share2, Sparkles, Undo2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { JournalEntry, Prayer } from '@/lib/mobile-app-data'
import { ScreenTitle } from './chrome'
import { AudioChip } from './voice-note'

/* Écran « Journal » : deux espaces seulement.
   - Réflexions : ce que le jeune garde de chaque rendez-vous, y compris les versets qu'il a
     surlignés pendant « Lis ta Bible ».
   - Prières : ses sujets de prière, qu'il peut partager sur le mur de la communauté, et marquer
     « Exaucée · Amen » quand Dieu a répondu. */

export type JournalSegment = 'reflections' | 'prayers'
const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }

export function JournalScreen({
  dark,
  segment,
  onSegment: setSegment,
  entries,
  prayers,
  onToggleAnswered,
  onOpenDay,
  onToast,
  history = true,
  onCreateAccount,
  onSharePrayer,
  onOpenWall,
  prayingCount = {},
}: {
  /* Nombre de jeunes qui prient avec toi sur le mur, pour chaque prière partagée (clé : message du mur). */
  prayingCount?: Record<string, number>
  onSharePrayer: (id: string) => void
  onOpenWall: () => void
  dark: boolean
  /* false pour un nouveau venu : compteurs à zéro, ni souvenir ni verset d'exemple. */
  history?: boolean
  /* Présent tant que la personne n'a pas de compte : affiche le rappel de sauvegarde. */
  onCreateAccount?: () => void
  segment: JournalSegment
  onSegment: (s: JournalSegment) => void
  entries: JournalEntry[]
  prayers: Prayer[]
  onToggleAnswered: (id: string) => void
  onOpenDay: (medId: string) => void
  onToast: (msg: string) => void
}) {
  const [query, setQuery] = useState('')
  const [bookmarked, setBookmarked] = useState(true)

  const q = query.trim().toLowerCase()
  const match = (...parts: string[]) => !q || parts.join(' ').toLowerCase().includes(q)

  const ink = dark ? 'text-white' : 'text-[#00000F]'
  const soft = dark ? 'text-[#AAB4C8]' : 'text-[#616778]'
  const card = dark
    ? 'border-[#1E2940] bg-[#121B2E]'
    : 'border-[#EEF2F8] bg-white shadow-[0_2px_10px_-4px_rgba(15,30,60,0.08)]'

  const answered = prayers.filter((p) => p.answered).length
  const stats = [
    { n: (history ? 19 : 0) + entries.length, label: 'réflexions', icon: '📘', bg: dark ? '#13294A' : '#E0F1FF', go: 'reflections' as const },
    { n: history ? 12 : 0, label: 'défis relevés', icon: '🏆', bg: dark ? '#3A2C10' : '#FFF1D6', go: null },
    { n: answered, label: 'prières exaucées', icon: '🙏', bg: dark ? '#0F3324' : '#DDF5E7', go: 'prayers' as const },
  ]

  const months = ['Janvier 2027', 'Septembre 2026', 'Août 2026'] as const
  const visibleEntries = entries.filter((e) =>
    match(
      e.ref,
      e.quote,
      e.body,
      ...(e.answers ?? []).flatMap((a) => [a.question, a.answer]),
      ...(e.verses ?? []).flatMap((v) => [v.ref, v.text]),
    ),
  )
  const visiblePrayers = prayers.filter((p) => match(p.title, p.detail))

  return (
    <div className="px-[14px] pb-[190px] pt-[calc(var(--status,47px)+11px)]">
      <div className="pl-[1px]">
        <ScreenTitle title="Journal" subtitle="Ta marche avec Dieu, jour après jour." dark={dark} />
      </div>

      {onCreateAccount && (
        <button
          type="button"
          onClick={onCreateAccount}
          className={cn(
            'mt-[12px] flex min-h-[44px] w-full items-center gap-[9px] rounded-[13px] px-[12px] py-[8px] text-left active:scale-[0.99]',
            dark ? 'bg-[#13294A]' : 'bg-[#E6F0FE]',
          )}
        >
          <CloudOff className={cn('size-[17px] shrink-0', dark ? 'text-[#7DB0FF]' : 'text-[#0168FF]')} strokeWidth={2.2} />
          <span className={cn('min-w-0 flex-1 text-[12px] leading-[16px]', ink)}>Sauvegardé sur ce téléphone uniquement</span>
          <span className={cn('shrink-0 text-[12px] font-semibold', dark ? 'text-[#7DB0FF]' : 'text-[#0168FF]')}>Créer un compte</span>
        </button>
      )}

      {/* Compteurs */}
      <div className="mt-[12px] grid grid-cols-3 gap-[10.5px]">
        {stats.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() =>
              s.go
                ? setSegment(s.go)
                : onToast(history ? '12 défis relevés depuis le 1er janvier 🎉' : 'Tes défis relevés apparaîtront ici')
            }
            className={cn('flex h-[49.5px] items-center gap-[6px] rounded-[12.5px] border pl-[9px] text-left active:scale-[0.98]', card)}
          >
            <span className="grid size-[28px] shrink-0 place-items-center rounded-[8px] text-[15px]" style={{ background: s.bg }}>
              {s.icon}
            </span>
            <span className="min-w-0">
              <span className={cn('block text-[18px] font-bold leading-[20px] tracking-[-0.01em]', ink)}>{s.n}</span>
              <span className={cn('block whitespace-nowrap text-[8.5px] leading-[12px] tracking-[-0.01em] max-[379px]:whitespace-normal max-[379px]:leading-[10px]', dark ? 'text-[#AAB4C8]' : 'text-[#585A6F]')}>
                {s.label}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Segments */}
      <div
        role="tablist"
        className={cn('mt-[15.5px] grid h-[34px] grid-cols-2 rounded-full p-[3px]', dark ? 'bg-[#1C2639]' : 'bg-[#E9EDF3]')}
      >
        {(
          [
            ['reflections', 'Réflexions'],
            ['prayers', 'Prières'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={segment === id}
            onClick={() => setSegment(id)}
            className={cn(
              'rounded-full text-[13px] font-semibold transition-colors',
              segment === id ? 'bg-[#1272FF] text-white shadow-[0_2px_8px_-2px_rgba(18,114,255,0.5)]' : dark ? 'text-[#AAB4C8]' : 'text-[#565E6D]',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Recherche */}
      <label
        className={cn(
          'mt-[11.5px] flex h-[29.5px] items-center gap-[8px] rounded-full px-[11px]',
          dark ? 'bg-[#1C2639]' : 'bg-[#EBEEF4]',
        )}
      >
        <Search className={cn('size-[14px] shrink-0', dark ? 'text-[#AAB4C8]' : 'text-[#1A1937]')} strokeWidth={2.4} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher dans mon journal"
          className={cn(
            'w-full bg-transparent text-[11.5px] outline-none',
            dark ? 'text-white placeholder:text-[#7E8AA3]' : 'text-[#02173D] placeholder:text-[#8D93A2]',
          )}
        />
      </label>

      {segment === 'reflections' && (
        <>
          {/* Il y a 1 an */}
          {history && match('Philippiens 4.6 Ne vous inquiétez de rien examens') && (
            <div
              className={cn(
                'relative mt-[13.5px] h-[101px] rounded-[17px] border px-[14px] pt-[12px]',
                dark ? 'border-[#4A3A12] bg-[#2A2210]' : 'border-[#F8EACB] bg-[#FDF6E5]',
              )}
            >
              <p className="text-[12px] font-bold leading-[15px] text-[#FF9F00]">Il y a 1 an</p>
              <p className={cn('mt-[5px] text-[11px] leading-[14px]', dark ? 'text-[#C5B48E]' : 'text-[#657079]')}>
                Philippiens 4.6
              </p>
              <p className={cn('mt-[5px] text-[15px] italic leading-[20px]', ink)} style={SERIF}>
                « Ne vous inquiétez de rien. »
              </p>
              <p className={cn('mt-[6px] text-[10.5px] leading-[14px]', dark ? 'text-[#E6DCC6]' : 'text-[#000124]')}>
                Tu avais écrit : « J’ai appris à confier mes examens. »
              </p>
              <button
                type="button"
                onClick={() => {
                  setBookmarked((b) => !b)
                  onToast(bookmarked ? 'Souvenir retiré de tes favoris' : 'Souvenir gardé dans tes favoris')
                }}
                aria-pressed={bookmarked}
                aria-label="Garder ce souvenir"
                className={cn(
                  'absolute right-[16px] top-[14px] grid size-[37px] place-items-center rounded-[12px] shadow-[0_2px_8px_-3px_rgba(150,100,0,0.35)]',
                  dark ? 'bg-[#3A2F17]' : 'bg-[#FEFAF4]',
                )}
              >
                <Bookmark className={cn('size-[17px] text-[#FEB60E]', bookmarked && 'fill-[#FEB60E]')} strokeWidth={2.2} />
              </button>
            </div>
          )}

          {months.map((month) => {
            const list = visibleEntries.filter((e) => e.month === month)
            if (!list.length) return null
            return (
              <section key={month}>
                <h2 className={cn('mt-[18px] text-[15.5px] font-bold leading-[20px] tracking-[-0.01em]', ink)}>{month}</h2>
                <ol className="relative mt-[12px] space-y-[9.5px]">
                  <span aria-hidden className={cn('absolute bottom-0 left-[7px] top-[4px] w-[2px] rounded-full', dark ? 'bg-[#1E2E52]' : 'bg-[#D5E2FA]')} />
                  {list.map((e) => (
                    <li key={e.id} className="relative pl-[26px]">
                      <span aria-hidden className="absolute left-[3.75px] top-[16px] size-[8.5px] rounded-full bg-[#1170FE] ring-[3px] ring-[#F2F5FA]" style={dark ? { boxShadow: '0 0 0 3px #0A1120' } : undefined} />
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => (e.medId ? onOpenDay(e.medId) : onToast('Note personnelle'))}
                        onKeyDown={(k) => k.key === 'Enter' && e.medId && onOpenDay(e.medId)}
                        className={cn('relative flex cursor-pointer gap-[16.5px] rounded-[15px] border p-[11px] pb-[12px] active:scale-[0.99]', card)}
                      >
                        <div
                          className={cn(
                            'flex h-[47px] w-[44px] shrink-0 flex-col items-center justify-center rounded-[10px]',
                            dark ? 'bg-[#13294A]' : 'bg-[#DBEAFD]',
                          )}
                        >
                          <span className="text-[10.5px] font-medium leading-[13px] text-[#4086F2]">{e.weekday}</span>
                          <span className={cn('text-[19px] font-bold leading-[22px]', ink)}>{e.day}</span>
                        </div>
                        <div className="min-w-0 flex-1 pr-[14px] pt-[1px]">
                          <p className={cn('text-[12.5px] font-bold leading-[17px]', ink)}>{e.ref}</p>
                          {e.quote && (
                            <p className={cn('mt-[2px] text-[12px] italic leading-[15px]', ink)} style={SERIF}>
                              {e.quote}
                            </p>
                          )}
                          {e.body && (
                            <p className={cn('mt-[4px] line-clamp-2 text-[10px] leading-[14px]', soft)}>{e.body}</p>
                          )}
                          {!!e.verses?.length && (
                            <div className="mt-[6px]">
                              <p className="flex items-center gap-[4px] text-[10px] font-semibold text-[#B7791F]">
                                <Highlighter className="size-[11px]" strokeWidth={2.4} /> {e.verses.length > 1 ? 'Versets surlignés' : 'Verset surligné'}
                              </p>
                              <ul className="mt-[3px] space-y-[4px]">
                                {e.verses.map((v) => (
                                  <li key={v.ref} className={cn('text-[12px] italic leading-[17px]', ink)} style={SERIF}>
                                    <mark className="rounded-[4px] bg-[#FCE7A2] px-[2px] text-[#00000E] [box-decoration-break:clone]">{v.text}</mark>{' '}
                                    <span className="whitespace-nowrap font-sans text-[10.5px] font-semibold not-italic text-[#4086F2]">{v.ref}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {e.answers && (
                            <div className="mt-[5px]">
                              <p className="flex items-center gap-[4px] text-[10px] font-semibold text-[#4086F2]">
                                <BookOpen className="size-[11px]" strokeWidth={2.4} /> Mes réponses du jour
                              </p>
                              <ul className="mt-[4px] space-y-[5px]">
                                {e.answers.map((a) => (
                                  <li key={a.question}>
                                    <p className={cn('text-[10px] font-medium leading-[13px]', soft)}>{a.question}</p>
                                    <p className={cn('mt-[1px] line-clamp-3 text-[12px] italic leading-[15px]', ink)} style={SERIF}>
                                      {a.answer}
                                    </p>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {e.chip?.kind === 'audio' && (
                            <AudioChip src={e.chip.src} duration={e.chip.duration} dark={dark} className="mt-[7px]" />
                          )}
                          {e.chip?.kind === 'challenge' && (
                            <span
                              className={cn(
                                'mt-[7px] flex h-[23px] w-fit items-center gap-[5px] rounded-full px-[10px] text-[10.5px] font-semibold',
                                dark ? 'bg-[#0F3324] text-[#3DD68C]' : 'bg-[#D7F7E9] text-[#0DAD64]',
                              )}
                            >
                              <Check className="size-[12px]" strokeWidth={3} /> Défi relevé
                            </span>
                          )}
                        </div>
                        <ChevronRight className="absolute right-[12px] top-[13px] size-[16px] text-[#808493]" strokeWidth={2.2} />
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )
          })}
          {!visibleEntries.length && (
            <Empty
              dark={dark}
              text={q ? 'Aucune réflexion ne correspond à ta recherche.' : 'Ta première réflexion apparaîtra ici.'}
            />
          )}
        </>
      )}

      {segment === 'prayers' && (
        <div className="mt-[14px] space-y-[18px]">
          {([false, true] as const).map((isAnswered) => {
            const list = prayers.filter((p) => p.answered === isAnswered && match(p.title, p.detail))
            if (!list.length) return null
            return (
              <section key={String(isAnswered)}>
                <h2 className={cn('flex items-baseline gap-[8px] text-[15.5px] font-bold', ink)}>
                  {isAnswered ? 'Exaucées' : 'En cours'}
                  <span className={cn('text-[12.5px] font-medium', soft)}>{list.length}</span>
                </h2>
                <ul className="mt-[10px] space-y-[10px]">
                  {list.map((p) => {
                    const praying = p.postId ? prayingCount[p.postId] ?? 0 : 0
                    return (
                      <li
                        key={p.id}
                        className={cn(
                          'rounded-[18px] border p-[14px] transition-colors duration-300',
                          isAnswered ? (dark ? 'border-[#1C4A3B] bg-[#0F2A1E]' : 'border-[#CDEEDB] bg-[#F1FBF5]') : card,
                        )}
                      >
                        <div className="flex items-start gap-[12px]">
                          <span
                            aria-hidden
                            className={cn(
                              'grid size-[40px] shrink-0 place-items-center rounded-full text-[19px]',
                              isAnswered ? 'bg-[#12C981]/15 animate-in zoom-in-50 duration-300' : dark ? 'bg-[#13294A]' : 'bg-[#EEF4FF]',
                            )}
                          >
                            {isAnswered ? '🙌' : '🙏'}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className={cn('text-[14.5px] font-bold leading-[19px]', ink)}>{p.title}</p>
                            {p.detail && <p className={cn('mt-[3px] text-[12.5px] leading-[17px]', soft)}>{p.detail}</p>}
                            <p className={cn('mt-[5px] text-[11.5px] font-semibold', isAnswered ? 'text-[#0B9A68]' : 'text-[#4086F2]')}>{p.since}</p>
                          </div>
                        </div>

                        {/* Lien avec la communauté */}
                        <button
                          type="button"
                          onClick={() => (p.postId ? onOpenWall() : onSharePrayer(p.id))}
                          className={cn(
                            'mt-[11px] flex min-h-[36px] w-full items-center gap-[7px] rounded-[12px] px-[11px] py-[7px] text-left text-[12.5px] font-semibold active:scale-[0.99]',
                            p.postId
                              ? dark ? 'bg-[#13294A] text-[#9CC3FF]' : 'bg-[#EEF4FF] text-[#1B5FD9]'
                              : dark ? 'bg-[#1C2639] text-[#AAB4C8]' : 'bg-[#F2F5FA] text-[#46526C]',
                          )}
                        >
                          {p.postId ? (
                            <>
                              <span aria-hidden>🙏</span>
                              <span className="min-w-0 flex-1">
                                {praying > 0 ? `${praying} ${praying > 1 ? 'jeunes prient' : 'jeune prie'} avec toi sur le mur` : 'Partagée sur le mur'}
                              </span>
                              <span className="shrink-0 text-[12px]">Voir</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="size-[14px]" strokeWidth={2.4} />
                              <span className="flex-1">Demander à la communauté de prier</span>
                            </>
                          )}
                        </button>

                        {/* Exaucée · Amen : un vrai moment, pas une petite case à cocher */}
                        {isAnswered ? (
                          <div className="mt-[10px] flex items-center justify-between gap-[10px]">
                            <p className={cn('text-[13.5px] font-bold', dark ? 'text-[#3DD68C]' : 'text-[#0B8F4A]')}>Amen ! Gloire à Dieu 🙌</p>
                            <button
                              type="button"
                              onClick={() => onToggleAnswered(p.id)}
                              className={cn('flex shrink-0 items-center gap-[4px] text-[12px] font-medium', soft)}
                            >
                              <Undo2 className="size-[13px]" strokeWidth={2.2} /> Annuler
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onToggleAnswered(p.id)}
                            className="mt-[10px] flex h-[44px] w-full items-center justify-center gap-[8px] rounded-full bg-[#12B76F] text-[14px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(18,183,111,0.9)] active:scale-[0.98]"
                          >
                            <span aria-hidden>🙌</span> Dieu a répondu · Amen
                          </button>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
          {!visiblePrayers.length && (
            <Empty dark={dark} text={q ? 'Aucune prière ne correspond à ta recherche.' : 'Tes sujets de prière apparaîtront ici.'} />
          )}
        </div>
      )}
    </div>
  )
}

function Empty({ dark, text }: { dark: boolean; text: string }) {
  return (
    <p className={cn('mt-[30px] flex items-center justify-center gap-[6px] text-[13px]', dark ? 'text-[#AAB4C8]' : 'text-[#8D93A2]')}>
      <Sparkles className="size-[14px]" /> {text}
    </p>
  )
}

/* Bouton flottant, rendu hors de la zone qui défile. */
export function JournalFab({ segment, onWrite }: { segment: JournalSegment; onWrite: (kind: 'note' | 'prayer') => void }) {
  return (
    <button
      type="button"
      onClick={() => onWrite(segment === 'prayers' ? 'prayer' : 'note')}
      className="absolute bottom-[140.5px] right-[15px] z-20 flex h-[43px] items-center gap-[6px] rounded-full bg-[#1374FE] px-[15px] text-[12px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(19,116,254,0.6)] active:scale-[0.97]"
    >
      <Plus className="size-[16px]" strokeWidth={2.6} />
      {segment === 'prayers' ? (
        'Nouvelle prière'
      ) : (
        <>
          <Mic className="size-[15px]" strokeWidth={2.4} /> Écrire une note
        </>
      )}
    </button>
  )
}
