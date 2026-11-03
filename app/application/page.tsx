'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HomeIndicator, StatusBar, TabBar, type AppTab } from '@/components/mobile-app/chrome'
import { TodayScreen } from '@/components/mobile-app/today-screen'
import { UpcomingScreen } from '@/components/mobile-app/upcoming-screen'
import { MeditationFlow } from '@/components/mobile-app/meditation-flow'

/* Prototype cliquable de l'app mobile (front uniquement).
   - Ordinateur : téléphone centré, mis à l'échelle de la fenêtre.
   - Téléphone : l'app en plein écran.
   - ?nu=1 : l'écran seul (390 × 846), pour les comparaisons avec la maquette. */

const SCREEN_W = 390
const SCREEN_H = 846
const BEZEL = 11

type View = 'app' | 'mockup' | 'overlay'

const MOCKUPS: Partial<Record<AppTab, string>> = {
  today: '/screenshots/screen-today.png',
}

export default function MobileAppPrototype() {
  const [tab, setTab] = useState<AppTab>('today')
  const [dark, setDark] = useState(false)
  const [streak, setStreak] = useState(8)
  const [completed, setCompleted] = useState(false)
  const [flowOpen, setFlowOpen] = useState(false)
  const [flowEnded, setFlowEnded] = useState(false)
  const [view, setView] = useState<View>('app')
  const [scale, setScale] = useState(1)
  const [bare, setBare] = useState(false)

  useEffect(() => {
    setBare(new URLSearchParams(window.location.search).get('nu') === '1')
    const fit = () => setScale(Math.min(1, (window.innerHeight - 96) / (SCREEN_H + BEZEL * 2)))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const mockup = MOCKUPS[tab]
  const effectiveView: View = mockup && !flowOpen ? view : 'app'

  function changeTab(next: AppTab) {
    setTab(next)
    setFlowOpen(false)
  }

  const screen = (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden',
        dark ? 'bg-[#0A1120]' : 'bg-[linear-gradient(180deg,#F6F9FC_0%,#F8FAFE_55%,#EEF2F8_100%)]',
      )}
      style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
    >
      <div className={cn('h-full overflow-y-auto [scrollbar-width:none]', effectiveView === 'mockup' && 'invisible')}>
        {tab === 'today' ? (
          <TodayScreen
            dark={dark}
            onToggleDark={setDark}
            streak={streak}
            completed={completed}
            onStart={() => setFlowOpen(true)}
            onOpenCommunity={() => changeTab('community')}
            onOpenJournal={() => changeTab('journal')}
            onOpenArchives={() => changeTab('archives')}
          />
        ) : (
          <UpcomingScreen tab={tab} dark={dark} />
        )}
      </div>

      {effectiveView !== 'mockup' && <TabBar active={tab} onChange={changeTab} dark={dark} />}

      {flowOpen && (
        <MeditationFlow
          dark={dark}
          streak={completed ? streak : streak + 1}
          onEndReached={setFlowEnded}
          onClose={() => setFlowOpen(false)}
          onComplete={() => {
            if (!completed) {
              setCompleted(true)
              setStreak((n) => n + 1)
            }
            setFlowOpen(false)
          }}
        />
      )}

      {mockup && effectiveView !== 'app' && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={mockup}
          alt="Maquette d’origine"
          className={cn(
            'absolute inset-0 z-50 h-full w-full object-cover object-top',
            effectiveView === 'overlay' && 'pointer-events-none opacity-50',
          )}
        />
      )}

      <div className={cn("pointer-events-none absolute inset-0 z-[45]", !bare && "hidden lg:block")}>
        <StatusBar dark={dark || (flowOpen && flowEnded)} />
        <HomeIndicator dark={dark} />
      </div>
    </div>
  )

  if (bare) {
    return <div style={{ width: SCREEN_W, height: SCREEN_H }}>{screen}</div>
  }

  const frameW = SCREEN_W + BEZEL * 2
  const frameH = SCREEN_H + BEZEL * 2

  // Un seul écran monté : le cadre de téléphone ne s'applique qu'à partir de lg.
  return (
    <div className="min-h-dvh bg-[#E8EBF1] lg:flex lg:flex-col lg:items-center">
      <header className="hidden h-[72px] w-full max-w-[1100px] items-center justify-between px-6 lg:flex">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[13px] font-medium text-[#4A5672] shadow-xs hover:text-[#0B1630]"
        >
          <ChevronLeft className="size-4" /> Plateforme
        </Link>
        <p className="text-[14px] font-semibold text-[#0B1630]">
          RDV The App <span className="font-normal text-[#8690A8]">· prototype cliquable</span>
        </p>
        <div className="flex rounded-full bg-white p-1 shadow-xs" role="radiogroup" aria-label="Affichage">
          {(
            [
              ['app', 'Cliquable'],
              ['mockup', 'Maquette'],
              ['overlay', 'Superposer'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={view === id}
              disabled={!mockup && id !== 'app'}
              onClick={() => setView(id)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors disabled:opacity-35',
                view === id ? 'bg-[#0B1630] text-white' : 'text-[#4A5672] hover:text-[#0B1630]',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div
        className="h-dvh lg:h-(--fh) lg:w-(--fw)"
        style={
          {
            '--fh': `${frameH * scale}px`,
            '--fw': `${frameW * scale}px`,
            '--s': scale,
          } as React.CSSProperties
        }
      >
        <div className="h-full lg:h-auto lg:w-[412px] lg:origin-top-left lg:scale-(--s) lg:rounded-[58px] lg:bg-[#16181E] lg:p-[11px] lg:shadow-[0_40px_80px_-30px_rgba(11,22,48,0.45)]">
          <div className="h-full overflow-hidden lg:h-[846px] lg:w-[390px] lg:rounded-[47px]">{screen}</div>
        </div>
      </div>
    </div>
  )
}
