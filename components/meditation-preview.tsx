'use client'

import { useState } from 'react'
import {
  Volume2,
  Share2,
  Bookmark,
  Sun,
  Moon,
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
        <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-[#E8E4DD] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveStepTab('all')}
            className={cn(
              'rounded-xl px-3 py-1.5 text-xs font-bold transition-colors',
              activeStepTab === 'all'
                ? 'bg-[#351E28] text-[#FAF9F5] shadow-2xs'
                : 'text-[#7A6E75] hover:text-[#351E28]',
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
                  ? 'bg-[#351E28] text-[#FAF9F5] shadow-2xs'
                  : 'text-[#7A6E75] hover:text-[#351E28]',
              )}
            >
              <span>{idx + 1}.</span>
              <span>{st.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Day / Night Mode Switcher */}
        <div className="flex items-center rounded-2xl border border-[#E8E4DD] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setPhoneTheme('day')}
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all',
              !isNight
                ? 'bg-[#E9F056] text-[#351E28] shadow-2xs'
                : 'text-[#7A6E75] hover:text-[#351E28]',
            )}
            title="Simuler le mode jour (méditation à 6h30 au réveil)"
          >
            <Sun className="size-3.5 text-[#FF5C34]" />
            <span>Jour</span>
          </button>
          <button
            type="button"
            onClick={() => setPhoneTheme('night')}
            className={cn(
              'flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-bold transition-all',
              isNight
                ? 'bg-[#351E28] text-[#E9F056] shadow-2xs'
                : 'text-[#7A6E75] hover:text-[#351E28]',
            )}
            title="Simuler le mode sombre (méditation dans le noir au coucher)"
          >
            <Moon className="size-3.5 text-[#E9F056]" />
            <span>Nuit</span>
          </button>
        </div>
      </div>

      {/* Realistic Smartphone Showcase Frame */}
      <div
        className={cn(
          'w-full max-w-[400px] overflow-hidden rounded-[2.8rem] border-[10px] shadow-[0_25px_70px_rgba(53,30,40,0.22)] transition-colors duration-300',
          isNight ? 'border-[#1F1218] bg-[#1F1218]' : 'border-[#351E28] bg-[#FAF9F5]',
        )}
      >
        {/* Dynamic Island / Top Notch */}
        <div
          className={cn(
            'relative flex h-9 items-center justify-between px-6 text-[11px] font-semibold transition-colors duration-300',
            isNight ? 'bg-[#1F1218] text-white' : 'bg-[#351E28] text-white',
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
            isNight ? 'bg-[#1F1218] text-[#FAF9F5]' : 'bg-[#FAF9F5] text-[#351E28]',
          )}
        >
          {/* Mobile Header Bar */}
          <div
            className={cn(
              'flex items-center justify-between px-4 py-3 border-b transition-colors duration-300',
              isNight ? 'bg-[#2A1720] border-[#3D232F]' : 'bg-white border-[#E8E4DD]',
            )}
          >
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-xl bg-[#FF5C34] text-xs font-black text-white">
                R
              </span>
              <div>
                <p className={cn('text-xs font-black', isNight ? 'text-white' : 'text-[#351E28]')}>
                  RDV The App
                </p>
                <p className={cn('text-[10px]', isNight ? 'text-[#AEB8A0]' : 'text-[#7A6E75]')}>
                  {publishDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#3D232F] text-[#E9F056]' : 'bg-[#F5F2EB] text-[#351E28] hover:bg-[#E8E4DD]',
                )}
                title="Écouter l'audio"
              >
                <Volume2 className="size-3.5" />
              </button>
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#3D232F] text-white' : 'bg-[#F5F2EB] text-[#351E28] hover:bg-[#E8E4DD]',
                )}
                title="Favoris"
              >
                <Bookmark className="size-3.5" />
              </button>
              <button
                type="button"
                className={cn(
                  'grid size-7 place-items-center rounded-full transition-colors',
                  isNight ? 'bg-[#3D232F] text-white' : 'bg-[#F5F2EB] text-[#351E28] hover:bg-[#E8E4DD]',
                )}
                title="Partager"
              >
                <Share2 className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="relative bg-[#351E28] px-5 py-6 text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#FF5C34] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                Méditation du jour
              </span>
              <span className="text-[11px] text-[#FAF9F5]/75 font-medium">3 min de lecture</span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black leading-tight text-white">
              {title || 'Choix radical'}
            </h1>

            {teaser && (
              <p className="text-xs leading-relaxed text-[#FAF9F5]/90 font-normal">
                {teaser}
              </p>
            )}

            {/* Audio Bar Pill */}
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-black/35 p-2.5 text-xs backdrop-blur-xs border border-white/10">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-lg bg-[#E9F056] text-[#351E28]">
                  <Volume2 className="size-3.5" />
                </span>
                <span className="text-[11px] font-bold text-white">Version Audio (Podcast RDV)</span>
              </div>
              <span className="text-[10px] text-[#E9F056] font-black">2:45 min</span>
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
                      ? 'bg-[#2A1720] border-[#3D232F]'
                      : 'bg-white border-[#E8E4DD]',
                  )}
                >
                  {/* Step Title Header */}
                  <div className="flex items-center justify-between border-b pb-2.5 border-[#E8E4DD]/60">
                    <div className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-xl bg-[#351E28] text-[#FAF9F5] text-[11px] font-black">
                        {idx + 1}
                      </span>
                      <h2 className={cn('text-xs sm:text-sm font-black', isNight ? 'text-white' : 'text-[#351E28]')}>
                        {step.title}
                      </h2>
                    </div>
                    <span className="text-[10.5px] font-bold text-[#351E28] bg-[#F5F2EB] px-2 py-0.5 rounded-md border border-[#E8E4DD]">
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
                                ? 'bg-[#1F1218] border-[#3D232F]'
                                : 'bg-[#D7EFFF]/40 border-[#BDDDF4]',
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-black text-[#1B4965] bg-[#D7EFFF] px-2 py-0.5 rounded-md border border-[#BDDDF4]">
                                📖 {b.reference || 'Passage biblique'}
                              </span>
                              <span className="text-[10px] font-bold text-[#7A6E75]">
                                Segond 21
                              </span>
                            </div>

                            {/* Mobile App Bible Audio Player Pill */}
                            <div
                              className={cn(
                                'flex items-center justify-between rounded-2xl p-2.5 border transition-colors',
                                isNight
                                  ? 'bg-[#2A1720] border-[#3D232F]'
                                  : 'bg-white border-[#BDDDF4] shadow-2xs',
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <span className="grid size-7 place-items-center rounded-xl bg-[#351E28] text-[#E9F056]">
                                  <Headphones className="size-3.5" />
                                </span>
                                <div>
                                  <p className={cn('text-[11px] font-bold leading-tight', isNight ? 'text-white' : 'text-[#351E28]')}>
                                    Bible Audio · Écouter
                                  </p>
                                  <p className="text-[9.5px] text-[#7A6E75]">
                                    {isPlayingAudio ? 'Lecture en cours… 01:14' : 'Lecture voix parlée · 01:45'}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5C34] px-3 py-1 text-[11px] font-bold text-white shadow-2xs hover:bg-[#E04D28] transition-all active:scale-95"
                              >
                                {isPlayingAudio ? (
                                  <>
                                    <Pause className="size-2.5 fill-white" />
                                    <span>Pause</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="size-2.5 fill-white" />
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
                                    className="flex-1 bg-[#FF5C34] rounded-full animate-pulse"
                                    style={{
                                      height: `${h}%`,
                                      animationDelay: `${i * 90}ms`,
                                    }}
                                  />
                                ))}
                              </div>
                            )}

                            <p className={cn('font-sans not-italic font-normal leading-relaxed text-xs sm:text-sm', isNight ? 'text-[#FAF9F5]' : 'text-[#351E28]')}>
                              {b.value}
                            </p>

                            {/* Official Biblical Copyright Notice */}
                            <div className="pt-2 border-t border-[#E8E4DD] flex items-center gap-1.5 text-[9.5px] text-[#7A6E75]">
                              <ShieldCheck className="size-3 text-[#351E28]" />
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
                              isNight ? 'bg-[#351E28]/40 border-[#3D232F]' : 'bg-[#E9F056]/20 border-[#E9F056]/60',
                            )}
                          >
                            <p className="font-bold text-[#351E28] text-xs">💡 Question de réflexion :</p>
                            <p className={cn('font-medium', isNight ? 'text-white' : 'text-[#351E28]')}>{b.value}</p>
                            <div
                              className={cn(
                                'rounded-xl border border-dashed p-2.5 text-[11px]',
                                isNight ? 'border-[#3D232F] text-[#FAF9F5]/70' : 'border-[#351E28]/30 text-[#351E28]/80',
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
                          className={cn('leading-relaxed', isNight ? 'text-[#FAF9F5]/90' : 'text-[#351E28]')}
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
              isNight ? 'bg-[#2A1720] border-[#3D232F]' : 'bg-white border-[#E8E4DD]',
            )}
          >
            <p className={cn('text-xs font-black', isNight ? 'text-white' : 'text-[#351E28]')}>
              As-tu été béni par cette méditation ?
            </p>
            <p className={cn('text-[11px]', isNight ? 'text-[#AEB8A0]' : 'text-[#7A6E75]')}>
              Partage ton témoignage avec les autres jeunes de ta communauté RDV !
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5C34] px-3.5 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-[#E04D28] transition-all"
            >
              <Share2 className="size-3 text-[#E9F056]" />
              <span>Partager sur le mur</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
