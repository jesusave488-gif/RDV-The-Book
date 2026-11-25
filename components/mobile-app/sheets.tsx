'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, Mic, Pause, Play, Square, Trash2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { readVideo, useTestimonies } from '@/lib/community-store'
import { Sheet } from './chrome'
import { AudioChip, durationLabel, useVoiceRecorder } from './voice-note'

const field = (dark: boolean) =>
  cn(
    'w-full resize-none rounded-[14px] border p-[12px] text-[14px] outline-none focus:border-[#1272FF]',
    dark ? 'border-[#2A354B] bg-[#0A1120] text-white placeholder:text-[#7E8AA3]' : 'border-[#E3E7EE] bg-[#F6F8FB] text-[#02173D] placeholder:text-[#8D93A2]',
  )

function PrimaryButton({ disabled, onClick, children }: { disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="mt-[14px] h-[46px] w-full rounded-full bg-[#1272FF] text-[14px] font-semibold text-white transition-opacity disabled:opacity-40"
    >
      {children}
    </button>
  )
}

/* Nouvelle note de journal (texte ou vocale). */
export function NoteSheet({
  dark,
  onClose,
  onSave,
  onToast,
}: {
  dark: boolean
  onClose: () => void
  onSave: (text: string, voice?: { audio: string; duration: string }) => void
  onToast: (message: string) => void
}) {
  const [text, setText] = useState('')
  const voice = useVoiceRecorder(onToast)
  const recording = voice.state === 'recording'
  const hasVoice = voice.state === 'preview' && Boolean(voice.audio)
  const trash = cn('grid size-[42px] shrink-0 place-items-center rounded-full active:scale-95', dark ? 'bg-white/10 text-[#AAB4C8]' : 'bg-[#F0F2F6] text-[#5E6B88]')

  return (
    <Sheet title="Nouvelle note" dark={dark} onClose={onClose}>
      <textarea
        autoFocus
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Qu’est-ce que Dieu t’a dit aujourd’hui ?"
        className={field(dark)}
      />
      {voice.state === 'idle' && (
        <button
          type="button"
          onClick={() => void voice.start()}
          className={cn(
            'mt-[10px] flex h-[44px] w-full items-center justify-center gap-[8px] rounded-full text-[13.5px] font-semibold active:scale-[0.98]',
            dark ? 'bg-[#0D3436] text-[#3FD3C8]' : 'bg-[#D6F9FA] text-[#04A194]',
          )}
        >
          <Mic className="size-[16px]" /> Ajouter une note vocale
        </button>
      )}
      {recording && (
        <div className="mt-[10px] flex items-center gap-[8px]">
          <button type="button" onClick={voice.reset} aria-label="Annuler l’enregistrement" className={trash}>
            <Trash2 className="size-[17px]" strokeWidth={2.2} />
          </button>
          <div role="status" className="flex h-[44px] min-w-0 flex-1 items-center gap-[8px] rounded-full bg-[#FDE8E8] px-[14px] text-[13.5px] font-semibold tabular-nums text-[#D92D20]">
            <span className="size-[9px] shrink-0 rounded-full bg-[#EF4444] motion-safe:animate-pulse" />
            <span className="truncate">Enregistrement · {durationLabel(voice.seconds)}</span>
          </div>
          <button type="button" onClick={voice.stop} aria-label="Arrêter l’enregistrement" className="grid size-[44px] shrink-0 place-items-center rounded-full bg-[#EF4444] text-white active:scale-95">
            <Square className="size-[15px] fill-current" />
          </button>
        </div>
      )}
      {hasVoice && (
        <div className="mt-[10px] flex items-center gap-[8px]">
          <button type="button" onClick={voice.reset} aria-label="Supprimer cette note vocale" className={trash}>
            <Trash2 className="size-[17px]" strokeWidth={2.2} />
          </button>
          <AudioChip src={voice.audio ?? undefined} duration={durationLabel(voice.seconds)} dark={dark} className="h-[42px] px-[14px] text-[13px]" />
        </div>
      )}
      <PrimaryButton
        disabled={recording || (!text.trim() && !hasVoice)}
        onClick={() =>
          onSave(text.trim(), hasVoice && voice.audio ? { audio: voice.audio, duration: durationLabel(voice.seconds) } : undefined)
        }
      >
        Enregistrer dans mon journal
      </PrimaryButton>
    </Sheet>
  )
}

/* Nouveau sujet de prière personnel (Journal › Prières). */
export function PrayerSheet({
  dark,
  onClose,
  onSave,
}: {
  dark: boolean
  onClose: () => void
  onSave: (title: string, detail: string, share: boolean) => void
}) {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [share, setShare] = useState(true)
  return (
    <Sheet title="Nouvelle prière" dark={dark} onClose={onClose}>
      <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Pour qui, pour quoi ?" className={field(dark)} />
      <textarea
        rows={3}
        value={detail}
        onChange={(e) => setDetail(e.target.value)}
        placeholder="Quelques mots (facultatif)"
        className={cn(field(dark), 'mt-[10px]')}
      />
      <div className="mt-[12px] flex items-center gap-[12px]">
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] font-semibold leading-[18px]">Partager sur le mur</p>
          <p className={cn('text-[11.5px] leading-[16px]', dark ? 'text-[#AAB4C8]' : 'text-[#616778]')}>
            {share ? 'Visible par les jeunes des 14 pays, avec ton prénom et ton pays.' : 'Reste privée, dans ton journal uniquement.'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={share}
          aria-label="Partager sur le mur"
          onClick={() => setShare((s) => !s)}
          className={cn('relative h-[28px] w-[46px] shrink-0 rounded-full transition-colors', share ? 'bg-[#0777FE]' : dark ? 'bg-[#2A354B]' : 'bg-[#D7DDE5]')}
        >
          <span className="absolute top-[2px] size-[24px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.2)] transition-[left]" style={{ left: share ? 20 : 2 }} />
        </button>
      </div>
      <PrimaryButton disabled={!title.trim()} onClick={() => onSave(title.trim(), detail.trim(), share)}>
        {share ? 'Ajouter et partager' : 'Ajouter à mes prières'}
      </PrimaryButton>
    </Sheet>
  )
}

/* Sujet de prière partagé avec la communauté. */
export function PostSheet({
  dark,
  onClose,
  onPublish,
}: {
  dark: boolean
  onClose: () => void
  onPublish: (text: string) => void
}) {
  const [text, setText] = useState('')
  return (
    <Sheet title="Déposer un sujet de prière" dark={dark} onClose={onClose}>
      <textarea
        autoFocus
        rows={4}
        maxLength={240}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ex. : Priez pour mon entretien d’embauche jeudi."
        className={field(dark)}
      />
      <p className={cn('mt-[8px] text-[11.5px] leading-[16px]', dark ? 'text-[#AAB4C8]' : 'text-[#616778]')}>
        Publié tout de suite, visible par les jeunes des 14 pays avec ton prénom et ton pays. Un message signalé est vérifié par l’équipe RDV.
      </p>
      <PrimaryButton disabled={!text.trim()} onClick={() => onPublish(text.trim())}>
        Publier sur le mur
      </PrimaryButton>
    </Sheet>
  )
}

/* Tous les témoignages, ouverts depuis « Tout voir » dans Communauté. */
export function TestimonyList({
  dark,
  onPlay,
  onClose,
}: {
  dark: boolean
  onPlay: (id: string) => void
  onClose: () => void
}) {
  const testimonies = useTestimonies().filter((t) => t.published)
  return (
    <div className={cn('absolute inset-0 z-40 overflow-y-auto px-[14px] pb-[40px] pt-[calc(var(--status,47px)+9px)] [scrollbar-width:none] animate-in slide-in-from-right-6 fade-in duration-200', dark ? 'bg-[#0A1120]' : 'bg-[#F2F5FA]')}>
      <button
        type="button"
        onClick={onClose}
        aria-label="Retour à la communauté"
        className={cn('grid size-[44px] place-items-center rounded-full active:scale-95', dark ? 'bg-[#1C2639] text-white' : 'bg-white text-[#02173D] shadow-[0_2px_8px_rgba(15,30,60,0.10)]')}
      >
        <ChevronLeft className="size-[22px]" strokeWidth={2.4} />
      </button>
      <h1 className={cn('mt-[14px] text-[25.5px] font-extrabold leading-[30px] tracking-[-0.035em]', dark ? 'text-white' : 'text-[#000014]')}>Témoignages</h1>
      <p className={cn('mt-[2px] text-[13px] leading-[18px]', dark ? 'text-[#94A0B8]' : 'text-[#5D6377]')}>
        Ce que Dieu fait dans la vie de jeunes comme toi.
      </p>
      <ul className="mt-[16px] space-y-[10px]">
        {testimonies.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => onPlay(t.id)}
              className={cn(
                'flex w-full items-center gap-[12px] rounded-[16px] border p-[9px] text-left active:scale-[0.99]',
                dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-[#EEF2F8] bg-white shadow-[0_2px_10px_-4px_rgba(15,30,60,0.08)]',
              )}
            >
              <span className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[12px] bg-[#1B1712]">
                <Image src={t.image} alt="" fill sizes="84px" className="object-cover" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-[30px] place-items-center rounded-full bg-white/85 text-[#2A2A2A]">
                    <Play className="size-[13px] translate-x-[1px] fill-current" />
                  </span>
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className={cn('block text-[14px] font-semibold leading-[19px]', dark ? 'text-white' : 'text-[#02173D]')}>“{t.quote}”</span>
                <span className={cn('mt-[5px] block text-[12px]', dark ? 'text-[#AAB4C8]' : 'text-[#616778]')}>
                  {t.author} · {t.country} · {t.duration}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Lecteur de témoignage (vidéo simulée). */
export function TestimonyPlayer({ id, onClose }: { id: string; onClose: () => void }) {
  const all = useTestimonies()
  const t = all.find((x) => x.id === id) ?? all[0]
  const [playing, setPlaying] = useState(true)
  const [progress, setProgress] = useState(0)
  const [src, setSrc] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Vidéo importée par l'équipe : lue pour de vrai. Sinon, lecture simulée sur l'image.
  useEffect(() => {
    if (!t?.hasVideo) return
    let url: string | null = null
    void readVideo(t.id).then((blob) => {
      if (!blob) return
      url = URL.createObjectURL(blob)
      setSrc(url)
    })
    return () => {
      if (url) URL.revokeObjectURL(url)
    }
  }, [t?.id, t?.hasVideo])

  useEffect(() => {
    if (src) {
      const v = videoRef.current
      if (v) void (playing ? v.play().catch(() => setPlaying(false)) : v.pause())
      return
    }
    if (!playing) return
    const tick = setInterval(() => setProgress((p) => (p >= 100 ? 100 : p + 1)), 120)
    return () => clearInterval(tick)
  }, [playing, src])

  return (
    <div className="absolute inset-0 z-[60] flex flex-col bg-black text-white animate-in fade-in duration-200">
      {src ? (
        <video
          ref={videoRef}
          src={src}
          poster={t.image}
          playsInline
          autoPlay
          onTimeUpdate={(e) => setProgress((e.currentTarget.currentTime / (e.currentTarget.duration || 1)) * 100)}
          onEnded={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Image src={t.image} alt="" fill sizes="390px" className="object-cover opacity-80" />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/90" />
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer"
        className="absolute right-[16px] top-[calc(var(--status,47px)+5px)] grid size-[36px] place-items-center rounded-full bg-white/20 backdrop-blur"
      >
        <X className="size-[18px]" />
      </button>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Pause' : 'Lecture'}
        className="absolute left-1/2 top-1/2 grid size-[64px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#1B1712]"
      >
        {playing ? <Pause className="size-[24px] fill-current" /> : <Play className="size-[24px] translate-x-[2px] fill-current" />}
      </button>
      <div className="absolute inset-x-[20px] bottom-[48px]">
        <p className="text-[20px] font-semibold leading-[26px]">“{t.quote}”</p>
        <p className="mt-[6px] text-[13px] text-white/75">
          {t.author} · {t.country}
        </p>
        <div className="mt-[16px] h-[4px] overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-white transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-[6px] text-right text-[11px] text-white/60">{t.duration}</p>
      </div>
    </div>
  )
}
