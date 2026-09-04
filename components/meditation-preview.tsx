'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Volume2,
  Share2,
  Bookmark,
  Heart,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Sun,
  Moon,
  MessageCircle,
  ShieldCheck,
  Headphones,
  Play,
  Pause,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Step } from '@/lib/meditation'

interface MeditationPreviewProps {
  title: string
  teaser: string
  steps: Step[]
  publishDate?: string
  featuredImage?: string
}

export function MeditationPreview({
  title,
  teaser,
  steps,
  publishDate = '31 août 2026',
  featuredImage = '/meditation-featured.png',
}: MeditationPreviewProps) {
  const [activeStepTab, setActiveStepTab] = useState<number | 'all'>('all')
  const [phoneTheme, setPhoneTheme] = useState<'day' | 'night'>('day')
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)

  const isNight = phoneTheme === 'night'

  return (
    <div className="flex flex-col items-center justify-center py-4 select-none">
      {/* Top Controls: Step Filter + Day/Night Toggle */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 w-full max-w-[440px]">
        {/* Step Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-[#CCF2D2] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveStepTab('all')}
            className={cn(
              'rounded-xl px-3 py-1.5 text-xs font-bold transition-colors',
              activeStepTab === 'all'
                ? 'bg-[#008052] text-[#ECF9EE] shadow-2xs'
                : 'text-[#4e6b66] hover:text-[#0D4029]',
            )}
          >
            Tout afficher
          </button>
          {steps.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveStepTab(idx)}
              className={cn(
                'inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold transition-colors',
                activeStepTab === idx
                  ? 'bg-[#008052] text-[#ECF9EE] shadow-2xs'
                  : 'text-[#4e6b66] hover:text-[#0D4029]',
              )}
            >
              <span>{idx + 1}.</span>
              <span>{st.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Day / Night Mode Switcher */}
        <div className="flex items-center rounded-2xl border border-[#CCF2D2] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setPhoneTheme('day')}
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all',
              !isNight
                ? 'bg-[#FDF8CB] text-[#BA4627] shadow-2xs'
                : 'text-[#4e6b66] hover:text-[#0D4029]',
            )}
            title="Simuler le mode jour (méditation à 6h30 au réveil)"
          >
            <Sun className="size-3.5 text-[#FFD600]" />
            <span>Jour</span>
          </button>
          <button
            type="button"
            onClick={() => setPhoneTheme('night')}
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all',
              isNight
                ? 'bg-[#0D4029] text-[#1EC677] shadow-2xs'
                : 'text-[#4e6b66] hover:text-[#0D4029]',
            )}
            title="Simuler le mode sombre (méditation dans le noir au coucher)"
          >
            <Moon className="size-3.5 text-[#1EC677]" />
            <span>Nuit</span>
          </button>
        </div>
      </div>

      {/* Realistic Smartphone Showcase Frame */}
      <div
        className={cn(
          'w-full max-w-[400px] overflow-hidden rounded-[2.8rem] border-[10px] shadow-[0_25px_70px_rgba(0,128,82,0.22)] transition-colors duration-300',
          isNight ? 'border-[#052316] bg-[#082a1d]' : 'border-[#0D4029] bg-[#ECF9EE]',
        )}
      >
        {/* Dynamic Island / Top Notch */}
        <div
          className={cn(
            'relative flex h-9 items-center justify-between px-6 text-[11px] font-semibold transition-colors duration-300',
            isNight ? 'bg-[#052316] text-white' : 'bg-[#0D4029] text-white',
          )}
        >
          <span>06:30</span>
          <div className="h-3.5 w-20 rounded-full bg-black" />
          <div className="flex items-center gap-1.5">
            <span className="text-[9px]">5G</span>
            <div className="h-2.5 w-4 rounded-xs border border-white/80 p-0.5">
              <div className="h-full w-full rounded-2xs bg-white" />
            </div>
          </div>
        </div>

        {/* Scrollable Mobile App Body */}
        <div
          className={cn(
            'max-h-[640px] overflow-y-auto scrollbar-thin transition-colors duration-300',
            isNight ? 'bg-[#082a1d] text-[#ECF9EE]' : 'bg-[#ECF9EE] text-[#0D4029]',
          )}
        >
          {/* Mobile Header Bar */}
          <div
            className={cn(
              'flex items-center justify-between px-4 py-3 border-b transition-colors duration-300',
              isNight ? 'bg-[#0c3625] border-[#134933]' : 'bg-white border-[#CCF2D2]',
            )}
          >
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-xl bg-[#008052] text-xs font-black text-[#ECF9EE]">
                R
              </span>
              <div>
                <p className={cn('text-xs font-black', isNight ? 'text-white' : 'text-[#0D4029]')}>
                  RDV The App
                </p>
                <p className={cn('text-[10px]', isNight ? 'text-[#a3d9b8]' : 'text-[#4e6b66]')}>
                  {publishDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#134933] text-[#1EC677]' : 'bg-[#ECF9EE] text-[#008052]',
                )}
                title="Écouter l'audio"
              >
                <Volume2 className="size-3.5" />
              </button>
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#134933] text-white' : 'bg-[#ECF9EE] text-[#0D4029]',
                )}
                title="Favoris"
              >
                <Bookmark className="size-3.5" />
              </button>
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#134933] text-white' : 'bg-[#ECF9EE] text-[#0D4029]',
                )}
                title="Partager"
              >
                <Share2 className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="relative bg-[#008052] px-5 py-6 text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#ECF9EE]/20 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#ECF9EE]">
                Méditation du jour
              </span>
              <span className="text-[11px] text-[#ECF9EE]/80 font-medium">3 min de lecture</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black leading-tight text-white">
              {title || 'Choix radical'}
            </h1>

            {teaser && (
              <p className="text-xs leading-relaxed text-[#ECF9EE]/90 font-normal">
                {teaser}
              </p>
            )}

            {/* Audio Bar Pill */}
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-black/25 p-2.5 text-xs backdrop-blur-xs">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#1EC677] text-[#052316]">
                  <Volume2 className="size-3.5" />
                </span>
                <span className="text-[11px] font-bold text-white">Version Audio (Podcast RDV)</span>
              </div>
              <span className="text-[10px] text-[#FFD600] font-black">2:45 min</span>
            </div>
          </div>

          {/* 4 Steps Section Loop */}
          <div className="p-4 space-y-4 font-sans">
            {steps.map((step, idx) => {
              if (activeStepTab !== 'all' && activeStepTab !== idx) return null

              return (
                <section
                  key={step.id}
                  className={cn(
                    'rounded-3xl border p-4 sm:p-5 shadow-2xs space-y-3 transition-colors duration-300',
                    isNight
                      ? 'bg-[#0c3625] border-[#134933]'
                      : 'bg-white border-[#CCF2D2]',
                  )}
                >
                  {/* Step Title Header */}
                  <div className="flex items-center justify-between border-b pb-2.5 border-[#CCF2D2]/50">
                    <div className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-xl bg-[#008052] text-white text-[11px] font-black">
                        {idx + 1}
                      </span>
                      <h2 className={cn('text-xs sm:text-sm font-black', isNight ? 'text-white' : 'text-[#0D4029]')}>
                        {step.title}
                      </h2>
                    </div>
                    <span className="text-[10.5px] font-bold text-[#008052] bg-[#ECF9EE] px-2 py-0.5 rounded-md border border-[#CCF2D2]">
                      Étape {idx + 1}
                    </span>
                  </div>

                  {/* Step Content Blocks */}
                  <div className="space-y-3 text-xs leading-relaxed">
                    {step.blocks.map((b) => {
                      if (b.kind === 'bible') {
                        return (
                          <div
                            key={b.id}
                            className={cn(
                              'rounded-2xl border p-3.5 space-y-2',
                              isNight
                                ? 'bg-[#052316] border-[#134933]'
                                : 'bg-[#ECF9EE]/60 border-[#CCF2D2]',
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-black text-[#008052] bg-[#ECF9EE] px-2 py-0.5 rounded-md border border-[#CCF2D2]">
                                📖 {b.reference || 'Passage biblique'}
                              </span>
                              <span className="text-[10px] font-bold text-[#4e6b66]">
                                Segond 21
                              </span>
                            </div>

                            {/* Mobile App Bible Audio Player Pill */}
                            <div
                              className={cn(
                                'flex items-center justify-between rounded-2xl p-2.5 border transition-colors',
                                isNight
                                  ? 'bg-[#0c3625] border-[#1a5e42]'
                                  : 'bg-white border-[#CCF2D2] shadow-2xs',
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <span className="grid size-7 place-items-center rounded-xl bg-[#008052] text-[#ECF9EE]">
                                  <Headphones className="size-3.5" />
                                </span>
                                <div>
                                  <p className={cn('text-[11px] font-bold leading-tight', isNight ? 'text-white' : 'text-[#0D4029]')}>
                                    Bible Audio · Écouter
                                  </p>
                                  <p className="text-[9.5px] text-[#4e6b66]">
                                    {isPlayingAudio ? 'Lecture en cours… 01:14' : 'Lecture voix parlée · 01:45'}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#008052] px-3 py-1 text-[11px] font-bold text-[#ECF9EE] shadow-2xs hover:bg-[#0D4029] transition-all active:scale-95"
                              >
                                {isPlayingAudio ? (
                                  <>
                                    <Pause className="size-2.5 fill-[#1EC677]" />
                                    <span>Pause</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="size-2.5 fill-[#1EC677]" />
                                    <span>Play</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Waveform indicator when playing */}
                            {isPlayingAudio && (
                              <div className="flex items-center gap-1 h-2.5 px-2">
                                {[50, 85, 100, 45, 90, 60, 75, 100, 35, 70, 95, 55, 80].map((h, i) => (
                                  <div
                                    key={i}
                                    className="flex-1 bg-[#1EC677] rounded-full animate-pulse"
                                    style={{
                                      height: `${h}%`,
                                      animationDelay: `${i * 90}ms`,
                                    }}
                                  />
                                ))}
                              </div>
                            )}

                            <p className={cn('font-sans not-italic font-normal leading-relaxed text-xs sm:text-sm', isNight ? 'text-[#e0f2ed]' : 'text-[#0D4029]')}>
                              {b.value}
                            </p>

                            {/* Official Biblical Copyright Notice */}
                            <div className="pt-2 border-t border-[#CCF2D2]/40 flex items-center gap-1.5 text-[9.5px] text-[#4e6b66]">
                              <ShieldCheck className="size-3 text-[#008052]" />
                              <span>Texte biblique : Segond 21 © Société Biblique de Genève. Avec autorisation.</span>
                            </div>
                          </div>
                        )
                      }

                      if (b.kind === 'question') {
                        return (
                          <div
                            key={b.id}
                            className={cn(
                              'rounded-2xl border p-3 space-y-1.5',
                              isNight ? 'bg-[#00464F]/40 border-[#00464F]' : 'bg-[#E5FFF9]/50 border-[#B0E9E5]',
                            )}
                          >
                            <p className="font-bold text-[#00464F] text-xs">💡 Question de réflexion :</p>
                            <p className={cn('font-medium', isNight ? 'text-white' : 'text-[#0D4029]')}>{b.value}</p>
                            <div
                              className={cn(
                                'rounded-xl border border-dashed p-2.5 text-[11px]',
                                isNight ? 'border-[#00464F] text-[#B0E9E5]' : 'border-[#B0E9E5] text-[#00464F]',
                              )}
                            >
                              ✍️ Écris ta réflexion intime ici dans ton carnet personnel…
                            </div>
                          </div>
                        )
                      }

                      return (
                        <p
                          key={b.id}
                          className={cn('leading-relaxed', isNight ? 'text-[#d0e5df]' : 'text-[#0D4029]')}
                        >
                          {b.value}
                        </p>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>

          {/* Bottom Community Banner inside App */}
          <div
            className={cn(
              'm-4 rounded-3xl border p-4 text-center space-y-2',
              isNight ? 'bg-[#0c3625] border-[#134933]' : 'bg-white border-[#CCF2D2]',
            )}
          >
            <p className={cn('text-xs font-black', isNight ? 'text-white' : 'text-[#0D4029]')}>
              As-tu été béni par cette méditation ?
            </p>
            <p className={cn('text-[11px]', isNight ? 'text-[#a3d9b8]' : 'text-[#4e6b66]')}>
              Partage ton témoignage avec les autres jeunes de ta communauté RDV !
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#008052] px-3.5 py-1.5 text-xs font-bold text-[#ECF9EE]"
            >
              <Share2 className="size-3 text-[#1EC677]" />
              <span>Partager sur le mur</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
