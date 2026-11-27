'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Mic, Pause, Pencil, Play, SendHorizontal, Square, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { JournalEntry } from '@/lib/mobile-app-data'

/* Notes vocales : vrai enregistrement avec le micro de l'appareil, écoute, puis envoi au journal.
   Le son est gardé sur l'appareil, d'où la durée limitée et la qualité réduite. */

const MAX_SECONDS = 60
const BITRATE = 32000

export const durationLabel = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

type RecorderState = 'idle' | 'recording' | 'preview'

export function useVoiceRecorder(onError: (message: string) => void) {
  const [state, setState] = useState<RecorderState>('idle')
  const [seconds, setSeconds] = useState(0)
  const [audio, setAudio] = useState<string | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const discard = useRef(false)

  const release = useCallback(() => {
    stream.current?.getTracks().forEach((track) => track.stop())
    stream.current = null
  }, [])

  const stop = useCallback(() => {
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }, [])

  useEffect(() => {
    if (state !== 'recording') return
    // Calculé depuis l'heure réelle : un téléphone chargé ne fausse pas la durée affichée.
    const startedAt = Date.now()
    const id = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 250)
    return () => clearInterval(id)
  }, [state])

  useEffect(() => {
    if (state === 'recording' && seconds >= MAX_SECONDS) stop()
  }, [state, seconds, stop])

  // Coupe le micro si la personne quitte l'écran pendant un enregistrement.
  useEffect(
    () => () => {
      discard.current = true
      if (recorder.current?.state === 'recording') recorder.current.stop()
      stream.current?.getTracks().forEach((track) => track.stop())
    },
    [],
  )

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      onError('Ton appareil ne permet pas d’enregistrer ici')
      return
    }
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      onError('Autorise le micro pour enregistrer une note vocale')
      return
    }
    const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'].find((type) => MediaRecorder.isTypeSupported(type))
    const next = new MediaRecorder(stream.current, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: BITRATE })
    const chunks: Blob[] = []
    next.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data)
    }
    next.onstop = () => {
      release()
      if (discard.current) {
        discard.current = false
        return
      }
      const reader = new FileReader()
      reader.onload = () => {
        setAudio(reader.result as string)
        setState('preview')
      }
      reader.onerror = () => {
        setState('idle')
        onError('Cette note vocale n’a pas pu être enregistrée')
      }
      reader.readAsDataURL(new Blob(chunks, { type: next.mimeType }))
    }
    recorder.current = next
    discard.current = false
    setSeconds(0)
    setAudio(null)
    next.start()
    setState('recording')
  }

  function reset() {
    if (recorder.current?.state === 'recording') {
      discard.current = true
      recorder.current.stop()
    }
    setAudio(null)
    setSeconds(0)
    setState('idle')
  }

  return { state, seconds, audio, start, stop, reset }
}

/* Pastille d'écoute : lit le vrai son s'il existe, sinon reste une note d'exemple. */
export function AudioChip({
  src,
  duration,
  dark,
  className,
}: {
  src?: string
  duration: string
  dark: boolean
  className?: string
}) {
  const [playing, setPlaying] = useState(false)
  const player = useRef<HTMLAudioElement | null>(null)

  useEffect(() => () => player.current?.pause(), [])

  function toggle(e: React.MouseEvent) {
    e.stopPropagation()
    if (!src) {
      setPlaying((p) => !p)
      return
    }
    if (!player.current) {
      player.current = new Audio(src)
      player.current.onended = () => setPlaying(false)
    }
    if (playing) {
      player.current.pause()
      setPlaying(false)
    } else {
      void player.current.play().catch(() => setPlaying(false))
      setPlaying(true)
    }
  }

  const Icon = playing ? Pause : src ? Play : Mic
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Mettre en pause' : `Écouter la note vocale, ${duration}`}
      className={cn(
        'flex h-[30px] w-fit items-center gap-[5px] rounded-full px-[11px] text-[11px] font-semibold tabular-nums active:scale-[0.97]',
        dark ? 'bg-[#0D3436] text-[#3FD3C8]' : 'bg-[#D6F9FA] text-[#04A194]',
        className,
      )}
    >
      <Icon className={cn('size-[13px]', Icon === Play && 'fill-current')} />
      {playing ? 'Lecture…' : duration}
    </button>
  )
}

/* « Garder une pensée » : on écrit ou on enregistre, on envoie, et ça part au journal. */
/* Zone de texte qui s'agrandit avec son contenu : on voit tout ce qu'on écrit, ligne après ligne. */
function GrowingTextarea({
  value,
  onChange,
  placeholder,
  className,
  maxHeight = 147,
  rows = 1,
  label,
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  className?: string
  maxHeight?: number
  rows?: number
  label?: string
}) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    const border = el.offsetHeight - el.clientHeight // la bordure n'est pas comptée dans scrollHeight
    el.style.height = `${Math.min(el.scrollHeight + border, maxHeight)}px`
    el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden'
  }, [value, maxHeight])
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-label={label}
      maxLength={1000}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={className}
    />
  )
}

export function ThoughtComposer({
  dark,
  ink,
  card,
  value,
  onChange,
  thoughts,
  onSend,
  onError,
  compact = false,
  title,
  hint,
  prompts,
}: {
  dark: boolean
  ink: string
  card: string
  value: string
  onChange: (value: string) => void
  thoughts: JournalEntry[]
  onSend: (thought: { text: string } | { audio: string; duration: string }) => void
  onError: (message: string) => void
  compact?: boolean
  /* Titre (par défaut « Garder une pensée ») et questions d'introspection du jour. */
  title?: string
  /* Phrase d'invitation sous le titre, à la place de la phrase par défaut. */
  hint?: string
  prompts?: string[]
}) {
  const voice = useVoiceRecorder(onError)
  const hasText = Boolean(value.trim())

  // Après un envoi, on fait défiler jusqu'à la confirmation, sinon cachée sous le bas de l'écran.
  const sentList = useRef<HTMLUListElement>(null)
  const sentCount = useRef(thoughts.length)
  useEffect(() => {
    if (thoughts.length > sentCount.current) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      sentList.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' })
    }
    sentCount.current = thoughts.length
  }, [thoughts.length])

  function sendText() {
    if (!hasText) return
    onSend({ text: value.trim() })
    onChange('')
  }

  function sendVoice() {
    if (!voice.audio) return
    onSend({ audio: voice.audio, duration: durationLabel(voice.seconds) })
    voice.reset()
  }

  const roundButton = 'grid size-[51px] shrink-0 place-items-center rounded-full text-white transition-transform active:scale-95'
  const trash = cn('grid size-[44px] shrink-0 place-items-center rounded-full active:scale-95', dark ? 'bg-[#1C2639] text-[#AAB4C8]' : 'bg-[#EEF1F5] text-[#5E6B88]')

  return (
    <section className={cn('mt-[14px] rounded-[22px] border', compact ? 'px-[16px] pb-[16px] pt-[15px]' : 'px-[14px] pb-[14px] pt-[13px]', card)}>
      {!compact && <h2 className={cn('text-[14px] font-bold', ink)}>Garder une pensée dans mon journal</h2>}

      {/* Version développée (Médite) : un vrai espace d'écriture. Titre, invitation, une grande zone de
          texte de 3 lignes qui grandit avec ce qu'on écrit, puis « Note vocale » et « Garder ». */}
      {compact && (
        <div className="flex items-start gap-[11px]">
          <span className={cn('grid size-[36px] shrink-0 place-items-center rounded-full', dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-[#E8F1FF] text-[#1273F8]')}>
            <Pencil className="size-[17px]" strokeWidth={2.2} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className={cn('flex items-baseline justify-between gap-[8px] text-[17px] font-bold leading-[22px] tracking-[-0.02em]', ink)}>
              {(title ?? 'Garder une pensée').replace(/ ([?!:;»])/g, ' $1')}
              {!hint && <span className={cn('shrink-0 text-[12.5px] font-medium tracking-normal', dark ? 'text-[#8C97AD]' : 'text-[#6B7A90]')}>si tu veux</span>}
            </h2>
            {prompts?.length ? (
              // Questions d'introspection écrites par l'équipe pour ce jour.
              <ul className="mt-[6px] space-y-[6px]">
                {prompts.map((q) => (
                  <li key={q} className={cn('flex gap-[8px] text-[14px] leading-[20px]', dark ? 'text-[#C9D3E6]' : 'text-[#33435F]')}>
                    <span aria-hidden className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#1273F8]" />
                    <span className="min-w-0">{q.replace(/ ([?!:;»])/g, ' $1')}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={cn('mt-[2px] text-[13.5px] leading-[19px]', dark ? 'text-[#AAB4C8]' : 'text-[#4E5F81]')}>
                {hint ?? 'Ce que Dieu te dit aujourd’hui, en quelques mots ou à voix haute.'}
              </p>
            )}
          </div>
        </div>
      )}

      {compact && voice.state === 'idle' && (
        <>
          <GrowingTextarea
            value={value}
            onChange={onChange}
            rows={3}
            maxHeight={220}
            label="Ta pensée du jour"
            placeholder="Écris ici… Tu peux revenir à la ligne."
            className={cn(
              'mt-[12px] block w-full resize-none rounded-[16px] border px-[14px] py-[11px] text-[15.5px] leading-[23px] outline-none transition-colors',
              dark
                ? 'border-[#2A354B] bg-[#0F1A2C] text-white placeholder:text-[#7E8AA3] focus:border-[#4F8CFF]'
                : 'border-[#E3E8EF] bg-[#F6F8FB] text-[#03031B] placeholder:text-[#8A96AA] focus:border-[#1273F8] focus:bg-white',
            )}
          />
          <div className="mt-[10px] flex items-center justify-between gap-[10px]">
            <button
              type="button"
              onClick={() => void voice.start()}
              className={cn('flex h-[42px] items-center gap-[7px] rounded-full px-[14px] text-[14px] font-semibold active:scale-[0.97]', dark ? 'bg-[#1A2A4A] text-[#7DB0FF]' : 'bg-[#E8F1FF] text-[#1273F8]')}
            >
              <Mic className="size-[17px]" strokeWidth={2.3} /> Note vocale
            </button>
            <button
              type="button"
              onClick={sendText}
              disabled={!hasText}
              aria-label="Envoyer dans mon journal"
              className="flex h-[42px] items-center gap-[7px] rounded-full bg-[#1273F8] px-[18px] text-[14px] font-semibold text-white transition-opacity active:scale-[0.97] disabled:opacity-35"
            >
              Garder <SendHorizontal className="size-[16px]" strokeWidth={2.3} />
            </button>
          </div>
        </>
      )}

      {!compact && voice.state === 'idle' && (
        <div className="mt-[10px] flex items-center gap-[10px]">
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendText()
            }}
            enterKeyHint="send"
            placeholder="Ce que Dieu te dit aujourd’hui…"
            className={cn(
              'h-[52px] min-w-0 flex-1 rounded-[18px] px-[14px] text-[13.5px] outline-none focus:ring-2 focus:ring-[#0E75F9]/40',
              dark ? 'bg-[#1C2639] text-white placeholder:text-[#7E8AA3]' : 'bg-[#EEF1F5] text-[#03031B] placeholder:text-[#6B7A90]',
            )}
          />
          {hasText ? (
            <button type="button" onClick={sendText} aria-label="Envoyer dans mon journal" className={cn(roundButton, 'bg-[#0E75F9]')}>
              <SendHorizontal className="size-[21px]" strokeWidth={2.2} />
            </button>
          ) : (
            <button type="button" onClick={() => void voice.start()} aria-label="Enregistrer une note vocale" className={cn(roundButton, 'bg-[#22C3BE]')}>
              <Mic className="size-[22px]" strokeWidth={2.2} />
            </button>
          )}
        </div>
      )}

      {voice.state === 'recording' && (
        <div className="mt-[10px] flex items-center gap-[10px]">
          <button type="button" onClick={voice.reset} aria-label="Annuler l’enregistrement" className={trash}>
            <Trash2 className="size-[18px]" strokeWidth={2.2} />
          </button>
          <div role="status" className={cn('flex h-[52px] min-w-0 flex-1 items-center gap-[9px] rounded-[18px] px-[14px] text-[13.5px] font-medium tabular-nums', dark ? 'bg-[#3A1414] text-[#FF8A8A]' : 'bg-[#FDECEC] text-[#D92D20]')}>
            <span className="size-[9px] shrink-0 rounded-full bg-[#EF4444] motion-safe:animate-pulse" />
            <span className="truncate">Enregistrement · {durationLabel(voice.seconds)}</span>
          </div>
          <button type="button" onClick={voice.stop} aria-label="Arrêter l’enregistrement" className={cn(roundButton, 'bg-[#EF4444]')}>
            <Square className="size-[18px] fill-current" />
          </button>
        </div>
      )}

      {voice.state === 'preview' && voice.audio && (
        <div className="mt-[10px] flex items-center gap-[10px]">
          <button type="button" onClick={voice.reset} aria-label="Supprimer cette note vocale" className={trash}>
            <Trash2 className="size-[18px]" strokeWidth={2.2} />
          </button>
          <div className={cn('flex h-[52px] min-w-0 flex-1 items-center rounded-[18px] px-[10px]', dark ? 'bg-[#1C2639]' : 'bg-[#EEF1F5]')}>
            <AudioChip src={voice.audio} duration={durationLabel(voice.seconds)} dark={dark} />
          </div>
          <button type="button" onClick={sendVoice} aria-label="Envoyer dans mon journal" className={cn(roundButton, 'bg-[#0E75F9]')}>
            <SendHorizontal className="size-[21px]" strokeWidth={2.2} />
          </button>
        </div>
      )}

      {thoughts.length > 0 && (
        <ul ref={sentList} className="mt-[11px] space-y-[8px]" aria-label="Pensées envoyées">
          {thoughts.map((t) => (
            <li key={t.id} className="flex items-start gap-[8px]">
              <span className="mt-[3px] grid size-[17px] shrink-0 place-items-center rounded-full bg-[#69D5C2] text-white">
                <Check className="size-[11px]" strokeWidth={3.2} />
              </span>
              {t.chip?.kind === 'audio' ? (
                <AudioChip src={t.chip.src} duration={t.chip.duration} dark={dark} />
              ) : (
                <p className={cn('min-w-0 text-[13px] leading-[19px]', ink)}>{t.quote}</p>
              )}
            </li>
          ))}
          <li className="pl-[25px] text-[11.5px] text-[#047857]">Gardé dans ton journal</li>
        </ul>
      )}
    </section>
  )
}
