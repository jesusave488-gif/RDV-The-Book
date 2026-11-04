'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Check, ChevronDown, ChevronLeft, Share2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Meditation } from '@/lib/mobile-app-data'

/* Récapitulatif d'une journée passée, ouvert depuis Archives ou Journal. */

const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }

export const STEP_STYLES = [
  { name: 'Fais une pause', color: '#0B918D', tint: '#E7FAFA', darkTint: '#0F2A2C' },
  { name: 'Lis ta Bible', color: '#2F66DB', tint: '#ECF1FE', darkTint: '#13294A' },
  { name: 'Médite', color: '#082253', tint: '#EDF1F8', darkTint: '#1A2540' },
  { name: 'Vis-le', color: '#047857', tint: '#E6F6EF', darkTint: '#0E2A22' },
] as const

export function ArchiveDetail({
  m,
  done,
  reflection,
  answers,
  dark,
  onBack,
  onStart,
}: {
  m: Meditation
  done: boolean
  reflection?: string
  answers?: { question: string; answer: string }[]
  dark: boolean
  onBack: () => void
  onStart: () => void
}) {
  const [showPassage, setShowPassage] = useState(false)
  const ink = dark ? 'text-white' : 'text-[#02173D]'
  const soft = dark ? 'text-[#AAB4C8]' : 'text-[#616778]'
  const card = dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-[#EEF2F8] bg-white shadow-[0_2px_10px_-4px_rgba(15,30,60,0.08)]'
  const caughtUp = done && m.status === 'missed' && m.id !== 'today'
  const shareText = encodeURIComponent(`« ${m.keyVerse.text} » ${m.keyVerse.ref} — médité avec RDV The App`)

  return (
    <div className={cn('absolute inset-0 z-40 flex flex-col animate-in slide-in-from-right-6 fade-in duration-200', dark ? 'bg-[#0A1120]' : 'bg-[#F2F5FA]')}>
      <div className="flex-1 overflow-y-auto [scrollbar-width:none]">
        {/* Visuel du jour */}
        <div className="relative h-[300px] bg-[#001530]">
          <Image src={m.image} alt="" fill sizes="390px" className="object-cover" />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(0,21,48,0.35) 0%, rgba(0,21,48,0) 30%, rgba(0,21,48,0.85) 78%, #001530 100%)' }}
          />
          <div className="absolute inset-x-[14px] top-[52px] flex justify-between">
            <button type="button" onClick={onBack} aria-label="Retour aux archives" className="grid size-[38px] place-items-center rounded-full bg-white/90 text-[#02173D] shadow-sm">
              <ChevronLeft className="size-[20px]" strokeWidth={2.4} />
            </button>
            <a
              href={`https://wa.me/?text=${shareText}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Partager le verset"
              className="grid size-[38px] place-items-center rounded-full bg-white/90 text-[#02173D] shadow-sm"
            >
              <Share2 className="size-[17px]" strokeWidth={2.2} />
            </a>
          </div>
          <div className="absolute inset-x-[16px] bottom-[30px]">
            <span className="inline-flex h-[23px] items-center rounded-full bg-[#3464BD] px-[10px] text-[11px] font-medium text-white">
              {m.passage} ({m.version})
            </span>
            <h1 className="mt-[6px] text-[30px] font-bold leading-[35px] tracking-[-0.03em] text-white">{m.title}</h1>
            <p className="mt-[2px] text-[13px] text-white/75">{m.longDate}</p>
          </div>
        </div>

        <div className={cn('relative -mt-[16px] rounded-t-[22px] px-[14px] pb-[24px] pt-[16px]', dark ? 'bg-[#0A1120]' : 'bg-[#F2F5FA]')}>
          {/* Statut */}
          {done ? (
            <div className={cn('flex items-center gap-[10px] rounded-[14px] px-[12px] py-[10px]', dark ? 'bg-[#0F3324]' : 'bg-[#E3F7EE]')}>
              <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-[#69D5C2] text-white">
                <Check className="size-[14px]" strokeWidth={3} />
              </span>
              <p className={cn('text-[12.5px] leading-[17px]', dark ? 'text-[#C9F2DF]' : 'text-[#0B5F3C]')}>
                <b>{caughtUp ? 'Rattrapée' : 'Méditée'}</b> · {reflection ? 'ta réflexion est gardée dans ton journal.' : 'merci d’avoir pris ce temps avec Dieu.'}
              </p>
            </div>
          ) : (
            <div className={cn('rounded-[14px] px-[12px] py-[10px]', dark ? 'bg-[#3A2C10]' : 'bg-[#FFF4E2]')}>
              <p className={cn('text-[12.5px] leading-[17px]', dark ? 'text-[#FFD9A0]' : 'text-[#8A4B00]')}>
                <b>Pas encore vécue.</b> Ce rendez-vous t’attend toujours : il n’est jamais trop tard.
              </p>
            </div>
          )}

          <p className={cn('mt-[14px] text-[15px] italic leading-[22px]', ink)} style={SERIF}>
            {m.hook}
          </p>

          <h2 className={cn('mt-[20px] text-[15.5px] font-bold tracking-[-0.01em]', ink)}>Récapitulatif de la journée</h2>

          <ol className="relative mt-[12px] space-y-[10px]">
            {STEP_STYLES.map((s, i) => (
              <li key={s.name} className={cn('rounded-[15px] border p-[13px]', card)}>
                <div className="flex items-center gap-[8px]">
                  <span className="grid size-[22px] place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: s.color }}>
                    {i + 1}
                  </span>
                  <span className="text-[12.5px] font-bold" style={{ color: dark && i === 2 ? '#9DBBFF' : s.color }}>
                    {s.name}
                  </span>
                </div>

                <div className="mt-[8px]">
                  {i === 0 && (
                    <p className={cn('text-[14.5px] italic leading-[21px]', ink)} style={SERIF}>
                      {m.prayerStart}
                    </p>
                  )}

                  {i === 1 && (
                    <>
                      <p className="rounded-[10px] bg-[#FFF1BF] px-[10px] py-[8px] text-[14.5px] italic leading-[21px] text-[#02173D]" style={SERIF}>
                        « {m.keyVerse.text} »
                        <span className="mt-[4px] block text-[11px] font-semibold not-italic text-[#2F66DB]" style={{ fontFamily: 'inherit' }}>
                          {m.keyVerse.ref}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowPassage((v) => !v)}
                        aria-expanded={showPassage}
                        className="mt-[8px] flex items-center gap-[4px] text-[12px] font-semibold text-[#2F66DB]"
                      >
                        {showPassage ? 'Masquer le passage' : `Lire tout le passage · ${m.passage}`}
                        <ChevronDown className={cn('size-[14px] transition-transform', showPassage && 'rotate-180')} />
                      </button>
                      {showPassage && (
                        <div className={cn('mt-[6px] space-y-[6px] text-[13.5px] leading-[20px]', ink)}>
                          {m.verses.map((v) => (
                            <p key={v.n}>
                              <sup className="mr-[3px] text-[10px] font-bold text-[#2F66DB]">{v.n}</sup>
                              {v.t}
                            </p>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {i === 2 && (
                    <>
                      <p className={cn('text-[13.5px] font-semibold leading-[19px]', ink)}>{m.question}</p>
                      {reflection ? (
                        <div className={cn('mt-[8px] rounded-[10px] px-[10px] py-[8px]', dark ? 'bg-[#13294A]' : 'bg-[#ECF1FE]')}>
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-[#2F66DB]">Ta réflexion</p>
                          <p className={cn('mt-[3px] text-[13.5px] italic leading-[19px]', ink)} style={SERIF}>
                            {reflection}
                          </p>
                        </div>
                      ) : (
                        <p className={cn('mt-[6px] text-[12px]', soft)}>Ta réflexion apparaîtra ici quand tu l’auras écrite.</p>
                      )}
                      {answers && answers.length > 0 && (
                        <div className={cn('mt-[8px] rounded-[10px] px-[10px] py-[8px]', dark ? 'bg-[#13294A]' : 'bg-[#ECF1FE]')}>
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-[#2F66DB]">Tes réponses · RDV The Book</p>
                          <ul className="mt-[5px] space-y-[8px]">
                            {answers.map((a) => (
                              <li key={a.question}>
                                <p className={cn('text-[12px] font-semibold leading-[16px]', ink)}>{a.question}</p>
                                <p className={cn('mt-[2px] text-[13.5px] italic leading-[19px]', ink)} style={SERIF}>
                                  {a.answer}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <p className={cn('mt-[8px] text-[12.5px] leading-[18px]', soft)}>
                        <b className={ink}>Le commentaire :</b> {m.commentary}
                      </p>
                    </>
                  )}

                  {i === 3 && (
                    <>
                      <p className={cn('text-[13.5px] leading-[19px]', ink)}>{m.challenge}</p>
                      {done && (
                        <span
                          className={cn(
                            'mt-[8px] inline-flex h-[23px] items-center gap-[5px] rounded-full px-[10px] text-[11px] font-semibold',
                            m.challengeDone
                              ? dark ? 'bg-[#0F3324] text-[#3DD68C]' : 'bg-[#D7F7E9] text-[#0DAD64]'
                              : dark ? 'bg-[#1C2639] text-[#AAB4C8]' : 'bg-[#EEF1F6] text-[#616778]',
                          )}
                        >
                          {m.challengeDone ? (
                            <>
                              <Check className="size-[12px]" strokeWidth={3} /> Défi relevé
                            </>
                          ) : (
                            'Défi non coché'
                          )}
                        </span>
                      )}
                      <p className={cn('mt-[10px] text-[14px] italic leading-[20px]', soft)} style={SERIF}>
                        {m.prayerEnd}
                      </p>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Action */}
      <div className={cn('px-[14px] pb-[30px] pt-[10px]', dark ? 'bg-[#0A1120]' : 'bg-[#F2F5FA]')}>
        <button
          type="button"
          onClick={onStart}
          className={cn(
            'h-[46px] w-full rounded-full text-[13.5px] font-semibold transition-transform active:scale-[0.98]',
            done
              ? dark ? 'border border-[#2A354B] bg-[#121B2E] text-white' : 'border border-[#DCE3EE] bg-white text-[#02173D]'
              : 'bg-[#0168FF] text-white shadow-[0_6px_16px_-8px_rgba(1,104,255,0.6)]',
          )}
        >
          {done ? 'Revivre ce rendez-vous' : 'Rattraper cette méditation'}
        </button>
      </div>
    </div>
  )
}
