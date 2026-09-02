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
  seriesTitle?: string
  seriesEpisode?: number
  seriesTotal?: number
}

export function MeditationPreview({
  title,
  teaser,
  steps,
  publishDate = '31 août 2026',
  featuredImage = '/meditation-featured.png',
  seriesTitle,
  seriesEpisode,
  seriesTotal,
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
        <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-[#d2ebe0] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveStepTab('all')}
            className={cn(
              'rounded-xl px-3 py-1.5 text-xs font-bold transition-colors',
              activeStepTab === 'all'
                ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                : 'text-[#4e6b66] hover:text-[#183132]',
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
                  ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                  : 'text-[#4e6b66] hover:text-[#183132]',
              )}
            >
              <span>{idx + 1}.</span>
              <span>{st.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Day / Night Mode Switcher */}
        <div className="flex items-center rounded-2xl border border-[#d2ebe0] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setPhoneTheme('day')}
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all',
              !isNight
                ? 'bg-amber-100 text-amber-900 shadow-2xs'
                : 'text-[#4e6b66] hover:text-[#183132]',
            )}
            title="Simuler le mode jour (méditation à 6h30 au réveil)"
          >
            <Sun className="size-3.5 text-amber-600" />
            <span>Jour</span>
          </button>
          <button
            type="button"
            onClick={() => setPhoneTheme('night')}
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all',
              isNight
                ? 'bg-[#183132] text-[#D0FF71] shadow-2xs'
                : 'text-[#4e6b66] hover:text-[#183132]',
            )}
            title="Simuler le mode sombre (méditation dans le noir au coucher)"
          >
            <Moon className="size-3.5 text-[#D0FF71]" />
            <span>Nuit</span>
          </button>
        </div>
      </div>

      {/* Realistic Smartphone Showcase Frame */}
      <div
        className={cn(
          'w-full max-w-[400px] overflow-hidden rounded-[2.8rem] border-[10px] shadow-[0_25px_70px_rgba(0,77,67,0.22)] transition-colors duration-300',
          isNight ? 'border-[#0a1415] bg-[#121e1f]' : 'border-[#183132] bg-[#F4FAF6]',
        )}
      >
        {/* Dynamic Island / Top Notch */}
        <div
          className={cn(
            'relative flex h-9 items-center justify-between px-6 text-[11px] font-semibold transition-colors duration-300',
            isNight ? 'bg-[#0a1415] text-white' : 'bg-[#183132] text-white',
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
            isNight ? 'bg-[#121e1f] text-[#EBFFF5]' : 'bg-[#F4FAF6] text-[#183132]',
          )}
        >
          {/* Mobile Header Bar */}
          <div
            className={cn(
              'flex items-center justify-between px-4 py-3 border-b transition-colors duration-300',
              isNight ? 'bg-[#182729] border-[#25393c]' : 'bg-white border-[#d2ebe0]',
            )}
          >
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-xl bg-[#004D43] text-xs font-black text-[#D0FF71]">
                R
              </span>
              <div>
                <p className={cn('text-xs font-black', isNight ? 'text-white' : 'text-[#183132]')}>
                  RDV The App
                </p>
                <p className={cn('text-[10px]', isNight ? 'text-[#87a9a3]' : 'text-[#4e6b66]')}>
                  {publishDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#25393c] text-[#D0FF71]' : 'bg-[#EBFFF5] text-[#004D43]',
                )}
                title="Écouter l'audio"
              >
                <Volume2 className="size-3.5" />
              </button>
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#25393c] text-white' : 'bg-[#F4FAF6] text-[#183132]',
                )}
                title="Favoris"
              >
                <Bookmark className="size-3.5" />
              </button>
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#25393c] text-white' : 'bg-[#F4FAF6] text-[#183132]',
                )}
                title="Partager"
              >
                <Share2 className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="relative bg-[#004D43] px-5 py-6 text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#EBFFF5]/20 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#D0FF71]">
                Méditation du jour
              </span>
              <span className="text-[11px] text-[#EBFFF5]/80 font-medium">3 min de lecture</span>
            </div>

            {/* Thematic Series Badge on Mobile */}
            {seriesTitle && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-black/30 border border-[#27EAA6]/40 px-2.5 py-0.5 text-[10px] font-bold text-[#D0FF71]">
                <span>🔥 Série : {seriesTitle}</span>
                <span>·</span>
                <span>Épisode {seriesEpisode || 1}/{seriesTotal || 7}</span>
              </div>
            )}

            <h1 className="text-xl sm:text-2xl font-black leading-tight text-white">
              {title || 'Choix radical'}
            </h1>

            {teaser && (
              <p className="text-xs leading-relaxed text-[#EBFFF5]/90 font-normal">
                {teaser}
              </p>
            )}

            {/* Audio Bar Pill */}
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-black/25 p-2.5 text-xs backdrop-blur-xs">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#D0FF71] text-[#004D43]">
                  <Volume2 className="size-3.5" />
                </span>
                <span className="text-[11px] font-bold text-white">Version Audio (Podcast RDV)</span>
              </div>
              <span className="text-[10px] text-[#D0FF71] font-black">2:45 min</span>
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
                      ? 'bg-[#182729] border-[#25393c]'
                      : 'bg-white border-[#d2ebe0]',
                  )}
                >
                  {/* Step Title Header */}
                  <div className="flex items-center justify-between border-b pb-2.5 border-[#d2ebe0]/50">
                    <div className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-xl bg-[#004D43] text-white text-[11px] font-black">
                        {idx + 1}
                      </span>
                      <h2 className={cn('text-xs sm:text-sm font-black', isNight ? 'text-white' : 'text-[#183132]')}>
                        {step.title}
                      </h2>
                    </div>
                    <span className="text-[10.5px] font-bold text-[#004D43] bg-[#EBFFF5] px-2 py-0.5 rounded-md">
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
                                ? 'bg-[#0f1a1b] border-[#25393c]'
                                : 'bg-[#EBFFF5]/40 border-[#27EAA6]/40',
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-black text-[#004D43] bg-[#EBFFF5] px-2 py-0.5 rounded-md">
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
                                  ? 'bg-[#182729] border-[#2e474b]'
                                  : 'bg-white border-[#27EAA6]/40 shadow-2xs',
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <span className="grid size-7 place-items-center rounded-xl bg-[#004D43] text-[#D0FF71]">
                                  <Headphones className="size-3.5" />
                                </span>
                                <div>
                                  <p className={cn('text-[11px] font-bold leading-tight', isNight ? 'text-white' : 'text-[#183132]')}>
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
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#004D43] px-3 py-1 text-[11px] font-bold text-[#D0FF71] shadow-2xs hover:bg-[#183132] transition-all active:scale-95"
                              >
                                {isPlayingAudio ? (
                                  <>
                                    <Pause className="size-2.5 fill-[#D0FF71]" />
                                    <span>Pause</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="size-2.5 fill-[#D0FF71]" />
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
                                    className="flex-1 bg-[#27EAA6] rounded-full animate-pulse"
                                    style={{
                                      height: `${h}%`,
                                      animationDelay: `${i * 90}ms`,
                                    }}
                                  />
                                ))}
                              </div>
                            )}

                            <p className={cn('font-sans not-italic font-normal leading-relaxed text-xs sm:text-sm', isNight ? 'text-[#e0f2ed]' : 'text-[#183132]')}>
                              {b.value}
                            </p>

                            {/* Official Biblical Copyright Notice */}
                            <div className="pt-2 border-t border-[#d2ebe0]/40 flex items-center gap-1.5 text-[9.5px] text-[#4e6b66]">
                              <ShieldCheck className="size-3 text-[#004D43]" />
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
                              isNight ? 'bg-[#1a2d30] border-[#2d4549]' : 'bg-[#F4FAF6] border-[#d2ebe0]',
                            )}
                          >
                            <p className="font-bold text-[#004D43] text-xs">💡 Question de réflexion :</p>
                            <p className={cn('font-medium', isNight ? 'text-white' : 'text-[#183132]')}>{b.value}</p>
                            <div
                              className={cn(
                                'rounded-xl border border-dashed p-2.5 text-[11px]',
                                isNight ? 'border-[#3c5c61] text-[#87a9a3]' : 'border-[#d2ebe0] text-[#4e6b66]',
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
                          className={cn('leading-relaxed', isNight ? 'text-[#d0e5df]' : 'text-[#183132]')}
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
              isNight ? 'bg-[#182729] border-[#25393c]' : 'bg-white border-[#d2ebe0]',
            )}
          >
            <p className={cn('text-xs font-black', isNight ? 'text-white' : 'text-[#183132]')}>
              As-tu été béni par cette méditation ?
            </p>
            <p className={cn('text-[11px]', isNight ? 'text-[#87a9a3]' : 'text-[#4e6b66]')}>
              Partage ton témoignage avec les autres jeunes de ta communauté RDV !
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#004D43] px-3.5 py-1.5 text-xs font-bold text-[#D0FF71]"
            >
              <Share2 className="size-3 text-[#D0FF71]" />
              <span>Partager sur le mur</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
