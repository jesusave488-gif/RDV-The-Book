'use client'

import { useEffect, useState } from 'react'
import { Check, ChevronLeft, Copy, Pause, Play, Share2, X } from 'lucide-react'
import { cn } from '@/lib/utils'

/* Parcours en 4 étapes lancé depuis « Commencer mon rendez-vous ».
   Version provisoire en attendant les maquettes de ces écrans. */

const STEPS = [
  { name: 'Fais une pause', color: '#0B918D', tint: '#E7FAFA', cta: 'Je suis prêt à lire' },
  { name: 'Lis la Bible', color: '#2F66DB', tint: '#ECF1FE', cta: 'J’ai lu, je médite' },
  { name: 'Médite', color: '#082253', tint: '#EDF1F8', cta: 'Continuer vers Vis-le' },
  { name: 'Vis-le', color: '#047857', tint: '#E6F6EF', cta: 'Terminer mon rendez-vous' },
] as const

const VERSES = [
  { n: 1, t: 'C’est moi qui suis le vrai cep, et mon Père est le vigneron.' },
  { n: 2, t: 'Tout sarment qui est en moi et qui ne porte pas de fruit, il l’enlève ; et tout sarment qui porte du fruit, il l’émonde afin qu’il porte encore plus de fruit.' },
  { n: 4, t: 'Demeurez en moi et je demeurerai en vous. Le sarment ne peut pas de lui-même porter du fruit s’il ne demeure pas attaché au cep ; il en va de même pour vous si vous ne demeurez pas en moi.' },
  { n: 5, t: 'Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.' },
]

const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }

export function MeditationFlow({
  dark,
  streak,
  onEndReached,
  onClose,
  onComplete,
}: {
  dark: boolean
  streak: number
  onEndReached: (ended: boolean) => void
  onClose: () => void
  onComplete: () => void
}) {
  const [step, setStep] = useState(0) // 0..3 = étapes, 4 = fin
  const [silence, setSilence] = useState({ left: 60, running: false })
  const [highlighted, setHighlighted] = useState<number[]>([5])
  const [reflection, setReflection] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => onEndReached(step === 4), [step, onEndReached])

  useEffect(() => {
    if (!silence.running) return
    const id = setInterval(
      () => setSilence((s) => (s.left <= 1 ? { left: 0, running: false } : { ...s, left: s.left - 1 })),
      1000,
    )
    return () => clearInterval(id)
  }, [silence.running])

  const ink = dark ? 'text-white' : 'text-[#02173D]'
  const soft = dark ? 'text-[#AAB4C8]' : 'text-[#646E86]'
  const card = dark ? 'bg-[#121B2E] border-[#1E2940]' : 'bg-white border-[#EEF1F6]'

  if (step === 4) {
    const shareText = encodeURIComponent(
      '« Je suis le cep, vous êtes les sarments… sans moi vous ne pouvez rien faire. » Jean 15.5 — médité aujourd’hui avec RDV The App',
    )
    return (
      <div className="absolute inset-0 z-40 flex flex-col bg-[#0B1630] px-[20px] pb-[40px] pt-[70px] text-white animate-in fade-in duration-200">
        <div className="flex flex-1 flex-col items-center text-center">
          <span className="grid size-[64px] place-items-center rounded-full bg-[#10B981]">
            <Check className="size-[32px]" strokeWidth={3} />
          </span>
          <h2 className="mt-[18px] text-[28px] font-bold tracking-[-0.02em]">Bravo, c’est fait !</h2>
          <p className="mt-[6px] text-[15px] text-white/75">🔥 {streak} jours d’affilée · comme 14 850 jeunes ce matin</p>

          <figure className="mt-[26px] w-full rounded-[22px] bg-gradient-to-br from-[#2F66DB] via-[#1E3F9A] to-[#082253] p-[22px] text-left">
            <blockquote className="text-[19px] italic leading-[27px]" style={SERIF}>
              « Je suis le cep, vous êtes les sarments… sans moi vous ne pouvez rien faire. »
            </blockquote>
            <figcaption className="mt-[12px] text-[13px] font-semibold text-white/80">Jean 15.5</figcaption>
          </figure>

          <a
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noreferrer"
            className="mt-[18px] flex h-[48px] w-full items-center justify-center gap-[8px] rounded-full bg-[#128C7E] text-[15px] font-semibold"
          >
            <Share2 className="size-[18px]" /> Partager sur WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(decodeURIComponent(shareText))
              setCopied(true)
            }}
            className="mt-[10px] flex h-[44px] w-full items-center justify-center gap-[8px] rounded-full bg-white/10 text-[14px] font-medium"
          >
            {copied ? <Check className="size-[16px]" /> : <Copy className="size-[16px]" />}
            {copied ? 'Copié' : 'Copier le verset'}
          </button>
        </div>
        <button
          type="button"
          onClick={onComplete}
          className="h-[48px] w-full rounded-full bg-white text-[15px] font-semibold text-[#0B1630]"
        >
          Retour à l’accueil
        </button>
      </div>
    )
  }

  const s = STEPS[step]

  return (
    <div
      className={cn(
        'absolute inset-0 z-40 flex flex-col animate-in slide-in-from-bottom-4 fade-in duration-200',
        dark ? 'bg-[#0A1120]' : 'bg-[#F6F9FC]',
      )}
    >
      {/* En-tête : retour, étape, fermer, progression */}
      <div className="px-[16px] pt-[52px]">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => (step === 0 ? onClose() : setStep(step - 1))}
            aria-label="Étape précédente"
            className={cn('grid size-[40px] place-items-center rounded-full', dark ? 'bg-[#121B2E]' : 'bg-white shadow-xs', ink)}
          >
            <ChevronLeft className="size-[20px]" />
          </button>
          <p className={cn('text-[13px] font-semibold', soft)}>Étape {step + 1} sur 4</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className={cn('grid size-[40px] place-items-center rounded-full', dark ? 'bg-[#121B2E]' : 'bg-white shadow-xs', ink)}
          >
            <X className="size-[18px]" />
          </button>
        </div>
        <div className="mt-[14px] grid grid-cols-4 gap-[6px]">
          {STEPS.map((st, i) => (
            <span
              key={st.name}
              className="h-[4px] rounded-full transition-colors"
              style={{ background: i <= step ? st.color : dark ? '#1E2940' : '#E3E7EE' }}
            />
          ))}
        </div>
        <h2 className="mt-[18px] text-[28px] font-bold tracking-[-0.02em]" style={{ color: dark ? '#fff' : s.color }}>
          {s.name}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-[16px] pb-[24px] pt-[12px]">
        {step === 0 && (
          <div className="space-y-[14px]">
            <p className={cn('text-[16px] leading-[24px]', soft)}>
              Pose ton téléphone un instant. Respire lentement. Ce rendez-vous est entre toi et Dieu : rien ne presse.
            </p>
            <div className="flex items-center gap-[16px] rounded-[20px] p-[16px]" style={{ background: dark ? '#0F2A2C' : s.tint }}>
              <span className="text-[30px] font-bold tabular-nums" style={{ color: s.color }}>
                {Math.floor(silence.left / 60)}:{String(silence.left % 60).padStart(2, '0')}
              </span>
              <div className="flex-1">
                <p className={cn('text-[15px] font-semibold', ink)}>Une minute de silence</p>
                <p className={cn('text-[13px]', soft)}>{silence.left === 0 ? 'Terminé, merci.' : 'Facultatif'}</p>
              </div>
              <button
                type="button"
                onClick={() => setSilence((v) => ({ left: v.left === 0 ? 60 : v.left, running: !v.running }))}
                aria-label={silence.running ? 'Mettre en pause' : 'Lancer le silence'}
                className="grid size-[44px] place-items-center rounded-full text-white"
                style={{ background: s.color }}
              >
                {silence.running ? <Pause className="size-[18px]" /> : <Play className="size-[18px] translate-x-px" />}
              </button>
            </div>
            <div className={cn('rounded-[20px] border p-[18px]', card)}>
              <p className={cn('text-[12px] font-semibold uppercase tracking-[0.04em]', soft)}>Prière pour commencer</p>
              <p className={cn('mt-[8px] text-[18px] italic leading-[27px]', ink)} style={SERIF}>
                Seigneur, me voici ce matin. Calme mon esprit agité et ouvre mon cœur à ta Parole. Amen.
              </p>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className={cn('rounded-[20px] border p-[18px]', card)}>
            <p className={cn('text-[13px] font-semibold', soft)}>Jean 15.1-8 · Segond 21</p>
            <div className="mt-[10px] space-y-[6px]">
              {VERSES.map((v) => {
                const on = highlighted.includes(v.n)
                return (
                  <button
                    key={v.n}
                    type="button"
                    onClick={() => setHighlighted((h) => (on ? h.filter((x) => x !== v.n) : [...h, v.n]))}
                    className={cn(
                      'block w-full rounded-[10px] px-[8px] py-[4px] text-left text-[16.5px] leading-[26px] transition-colors',
                      on ? 'bg-[#FFF1BF] text-[#02173D]' : ink,
                    )}
                  >
                    <sup className="mr-[4px] text-[11px] font-bold text-[#2F66DB]">{v.n}</sup>
                    {v.t}
                  </button>
                )
              })}
            </div>
            <p className={cn('mt-[12px] text-[13px]', soft)}>Touche un verset pour le surligner. Il sera gardé dans ton journal.</p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-[14px]">
            <div className={cn('rounded-[20px] border p-[18px]', card)}>
              <p className={cn('text-[16px] font-semibold leading-[23px]', ink)}>
                Quel est le choix le plus radical que tu aies fait récemment pour suivre Jésus ?
              </p>
              <textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                rows={4}
                placeholder="Écris ta réflexion…"
                className={cn(
                  'mt-[12px] w-full resize-none rounded-[14px] border p-[12px] text-[15px] outline-none focus:border-[#2F66DB]',
                  dark ? 'border-[#2A354B] bg-[#0A1120] text-white' : 'border-[#E3E7EE] bg-[#F6F9FC] text-[#02173D]',
                )}
              />
              {reflection && (
                <p className="mt-[6px] flex items-center gap-[6px] text-[13px] text-[#047857]">
                  <Check className="size-[14px]" /> Enregistré dans ton journal, sur ton téléphone
                </p>
              )}
            </div>
            <div className="rounded-[20px] bg-[#082253] p-[18px] text-white">
              <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-white/60">Le commentaire du jour</p>
              <p className="mt-[8px] text-[15px] leading-[23px]">
                Un sarment ne fait aucun effort pour produire du raisin : il reste simplement attaché au cep. Suivre Jésus,
                c’est parfois tout réorienter pour rester branché à lui.
              </p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-[14px]">
            <div className="rounded-[20px] p-[18px]" style={{ background: dark ? '#0E2A22' : s.tint }}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.04em]" style={{ color: s.color }}>
                Ton défi du jour
              </p>
              <p className={cn('mt-[8px] text-[16px] font-medium leading-[24px]', ink)}>
                Repère une habitude qui t’éloigne de Jésus et remplace-la aujourd’hui par 5 minutes avec lui.
              </p>
              <button
                type="button"
                onClick={() => setAccepted((a) => !a)}
                aria-pressed={accepted}
                className={cn(
                  'mt-[14px] flex h-[44px] w-full items-center justify-center gap-[8px] rounded-full text-[15px] font-semibold transition-colors',
                  accepted ? 'bg-[#047857] text-white' : 'border-2 border-[#047857] text-[#047857]',
                )}
              >
                {accepted && <Check className="size-[17px]" strokeWidth={2.6} />}
                {accepted ? 'Défi accepté' : 'Je relève le défi'}
              </button>
            </div>
            <div className={cn('rounded-[20px] border p-[18px]', card)}>
              <p className={cn('text-[12px] font-semibold uppercase tracking-[0.04em]', soft)}>Prions ensemble</p>
              <p className={cn('mt-[8px] text-[18px] italic leading-[27px]', ink)} style={SERIF}>
                Père, donne-moi le courage des choix radicaux. Aide-moi à demeurer en toi aujourd’hui. Amen.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="px-[16px] pb-[30px] pt-[8px]">
        <button
          type="button"
          onClick={() => setStep(step + 1)}
          className="h-[48px] w-full rounded-full text-[15px] font-semibold text-white transition-transform active:scale-[0.98]"
          style={{ background: s.color }}
        >
          {s.cta}
        </button>
      </div>
    </div>
  )
}
