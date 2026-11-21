'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Pause, Play, RotateCcw, Timer, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  BUILT_IN_CANTIQUES,
  currentLyric,
  durationLabel,
  lyricTimes,
  lyricsToText,
  parseLyrics,
  saveLyrics,
  type Cantique,
  type LyricLine,
} from '@/lib/cantiques'

/* Plateforme · paroles d'un cantique : l'équipe colle le texte, puis le cale sur le chant
   en touchant « Ligne suivante » au moment où chaque ligne commence. */

export function lyricsStatus(c: Cantique): { label: string; tone: string } {
  const sung = (c.lyrics ?? []).filter((l) => l.text)
  if (!sung.length) return { label: 'à ajouter', tone: 'text-[#B45309]' }
  const timed = sung.filter((l) => l.t !== undefined).length
  if (timed === sung.length) return { label: 'calées sur le chant', tone: 'text-[#047857]' }
  if (timed === 0) return { label: 'défilement régulier', tone: 'text-[var(--ink-3)]' }
  return { label: `${timed}/${sung.length} lignes calées`, tone: 'text-[var(--ink-3)]' }
}

export function LyricsEditor({
  cantique,
  onClose,
  onSaved,
  onBeforePlay,
}: {
  cantique: Cantique
  onClose: () => void
  onSaved: (message: string) => void
  onBeforePlay: () => void
}) {
  const [lines, setLines] = useState<LyricLine[]>(cantique.lyrics ?? [])
  const [text, setText] = useState(lyricsToText(cantique.lyrics))
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  // Index (dans `lines`) de la prochaine ligne à caler ; null hors calage.
  const [syncAt, setSyncAt] = useState<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const original = BUILT_IN_CANTIQUES.find((c) => c.id === cantique.id)
  const duration = cantique.duration
  const times = lyricTimes(lines, duration)
  const current = currentLyric(times, time)
  const sungCount = lines.filter((l) => l.text).length

  // Un seul lecteur pour toute la fenêtre.
  useEffect(() => {
    const audio = new Audio(cantique.src)
    audio.preload = 'auto'
    audio.ontimeupdate = () => setTime(audio.currentTime)
    audio.onplay = () => setPlaying(true)
    audio.onpause = () => setPlaying(false)
    audio.onended = () => {
      setPlaying(false)
      setSyncAt(null)
    }
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [cantique.src])

  const onTextChange = (value: string) => {
    setText(value)
    setLines((prev) => parseLyrics(value, prev))
    setSyncAt(null)
  }

  const play = () => {
    const audio = audioRef.current
    if (!audio) return
    onBeforePlay()
    if (audio.paused) void audio.play().catch(() => undefined)
    else audio.pause()
  }

  const nextSung = (from: number) => {
    for (let i = from; i < lines.length; i += 1) if (lines[i].text) return i
    return null
  }

  const startSync = () => {
    const audio = audioRef.current
    if (!audio || !sungCount) return
    onBeforePlay()
    setLines((prev) => prev.map(({ text }) => ({ text })))
    setSyncAt(nextSung(0))
    audio.currentTime = 0
    void audio.play().catch(() => undefined)
  }

  const mark = () => {
    const audio = audioRef.current
    if (syncAt === null || !audio) return
    const at = Math.round(audio.currentTime * 10) / 10
    setLines((prev) => prev.map((l, i) => (i === syncAt ? { ...l, t: at } : l)))
    const following = nextSung(syncAt + 1)
    setSyncAt(following)
    if (following === null) audio.pause()
  }

  // Espace ou flèche bas = « Ligne suivante » pendant le calage (hors zone de texte).
  useEffect(() => {
    if (syncAt === null) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'TEXTAREA') return
      if (e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault()
        mark()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // La ligne à caler (ou en cours) reste visible dans la liste.
  const focusLine = syncAt ?? current
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-line="${focusLine}"]`)
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [focusLine])

  const save = () => {
    saveLyrics(cantique.id, lines.some((l) => l.text) ? lines : [])
    onSaved(`Paroles de « ${cantique.title} » enregistrées : elles défilent maintenant dans l’app.`)
  }

  const restore = () => {
    saveLyrics(cantique.id, null)
    onSaved(`« ${cantique.title} » reprend ses paroles d’origine.`)
  }

  const syncing = syncAt !== null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B1630]/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lyrics-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-[920px] flex-col overflow-hidden rounded-t-3xl bg-[var(--surface)] shadow-2xl sm:rounded-3xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[var(--hairline)] px-6 py-4">
          <div className="min-w-0">
            <h2 id="lyrics-title" className="truncate text-[18px] font-semibold">
              Paroles · {cantique.title}
            </h2>
            <p className="text-[12.5px] text-[var(--ink-3)]">
              {cantique.subtitle} · {durationLabel(duration)}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Fermer" className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-[var(--paper)]">
            <X className="size-5" />
          </button>
        </header>

        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-6 md:grid-cols-2">
          <section className="flex min-h-0 flex-col">
            <h3 className="text-[14px] font-semibold">1. Collez les paroles</h3>
            <p className="mt-1 text-[12.5px] leading-[18px] text-[var(--ink-3)]">
              Une ligne par ligne chantée, une ligne vide entre deux couplets. Une ligne qui commence par ♪ s’affiche comme une
              indication (ex. : « ♪ Pont instrumental »).
            </p>
            <textarea
              value={text}
              onChange={(e) => onTextChange(e.target.value)}
              spellCheck
              placeholder={'Quel ami fidèle et tendre\nNous avons en Jésus-Christ\n…'}
              className="mt-3 min-h-[260px] flex-1 resize-none rounded-xl border border-[var(--hairline)] p-3 text-[14px] leading-[22px] outline-none focus:border-[#0168FF]"
            />
            <p className="mt-2 text-[11.5px] leading-[16px] text-[var(--ink-3)]">
              Pour un chant récent, n’ajoutez les paroles qu’avec l’accord de leur auteur ou de son éditeur.
            </p>
          </section>

          <section className="flex min-h-0 flex-col">
            <h3 className="text-[14px] font-semibold">2. Calez-les sur le chant</h3>
            <p className="mt-1 text-[12.5px] leading-[18px] text-[var(--ink-3)]">
              Lancez le calage et touchez « Ligne suivante » (ou la barre d’espace) au moment où chaque ligne commence. Sans calage,
              les paroles défilent à vitesse régulière.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={play}
                aria-label={playing ? 'Pause' : 'Écouter'}
                className="grid size-9 place-items-center rounded-full bg-[var(--tint-blue)] text-[#0168FF] hover:bg-[#DCE9FF]"
              >
                {playing ? <Pause className="size-4" fill="currentColor" strokeWidth={0} /> : <Play className="ml-0.5 size-4" fill="currentColor" strokeWidth={0} />}
              </button>
              <span className="min-w-[88px] text-[12.5px] tabular-nums text-[var(--ink-2)]">
                {durationLabel(time)} / {durationLabel(duration)}
              </span>
              <button
                type="button"
                onClick={startSync}
                disabled={!sungCount}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3.5 text-[12.5px] font-semibold hover:bg-[var(--paper)] disabled:opacity-40"
              >
                {syncing ? <RotateCcw className="size-4" /> : <Timer className="size-4" />}
                {syncing ? 'Recommencer' : 'Caler depuis le début'}
              </button>
            </div>

            {syncing && (
              <button
                type="button"
                onClick={mark}
                className="mt-3 h-14 w-full rounded-2xl bg-[#0168FF] text-[16px] font-semibold text-white shadow-[0_8px_20px_-10px_#0168FF] active:scale-[0.99]"
              >
                Ligne suivante
              </button>
            )}

            <ol ref={listRef} className="mt-3 min-h-[180px] flex-1 overflow-y-auto rounded-xl border border-[var(--hairline)] bg-[var(--paper)] p-2 text-[13.5px]">
              {!sungCount && <li className="p-3 text-[var(--ink-3)]">Les lignes apparaîtront ici.</li>}
              {lines.map((l, i) =>
                l.text ? (
                  <li
                    key={i}
                    data-line={i}
                    className={cn(
                      'flex items-baseline gap-3 rounded-lg px-2.5 py-1.5',
                      syncing ? i === syncAt && 'bg-[#0168FF] text-white' : i === current && playing && 'bg-[var(--surface)] font-semibold shadow-2xs',
                    )}
                  >
                    <span className={cn('w-10 shrink-0 text-[11.5px] tabular-nums', syncing && i === syncAt ? 'text-white/80' : 'text-[var(--ink-3)]')}>
                      {l.t !== undefined ? durationLabel(l.t) : '–'}
                    </span>
                    <span className={cn(l.text.startsWith('♪') && 'italic')}>{l.text}</span>
                  </li>
                ) : (
                  <li key={i} aria-hidden className="h-2" />
                ),
              )}
            </ol>
          </section>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] px-6 py-4">
          <div>
            {cantique.lyricsEdited && original && (
              <button type="button" onClick={restore} className="text-[12.5px] font-medium text-[var(--ink-3)] underline underline-offset-2 hover:text-[var(--ink)]">
                {original.lyrics?.length ? 'Revenir aux paroles fournies' : 'Effacer les paroles saisies'}
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onClose} className="h-10 rounded-full px-4 text-[13px] font-semibold text-[var(--ink-2)] hover:bg-[var(--paper)]">
              Annuler
            </button>
            <button
              type="button"
              onClick={save}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0168FF] px-5 text-[13px] font-semibold text-white hover:bg-[#005CE6]"
            >
              <Check className="size-4" strokeWidth={2.6} />
              Enregistrer
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}
