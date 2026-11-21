'use client'

import { HomeIndicator, StatusBar, TabBar } from '@/components/mobile-app/chrome'
import { TodayScreen } from '@/components/mobile-app/today-screen'
import { MeditationFlow } from '@/components/mobile-app/meditation-flow'
import type { Meditation } from '@/lib/mobile-app-data'

/* Téléphone qui affiche le vrai écran de l'app des jeunes (mêmes composants que
   l'app), mis à l'échelle. `screen` : accueil ou étape 0 à 3. */

const W = 390
const H = 846
const B = 11
const noop = () => {}

export function PhonePreview({ med, screen = 'today', scale = 0.68 }: { med: Meditation; screen?: 'today' | 0 | 1 | 2 | 3; scale?: number }) {
  const fw = W + B * 2
  const fh = H + B * 2
  return (
    <div style={{ width: fw * scale, height: fh * scale }} className="shrink-0">
      <div
        className="origin-top-left rounded-[58px] bg-[#1D1D1F] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]"
        style={{ width: fw, padding: B, transform: `scale(${scale})` }}
      >
        <div
          className="relative overflow-hidden rounded-[47px] bg-[linear-gradient(180deg,#F6F9FC_0%,#F8FAFE_55%,#EEF2F8_100%)]"
          style={{ width: W, height: H, fontFamily: 'var(--font-inter), system-ui, sans-serif', overflowWrap: 'break-word' }}
          // L'aperçu se regarde : on ne le pilote pas depuis la plateforme.
          inert
        >
          {screen === 'today' ? (
            <>
              <div className="h-full overflow-hidden">
                <TodayScreen
                  med={med}
                  dark={false}
                  onToggleDark={noop}
                  streak={8}
                  completed={false}
                  onStart={noop}
                  onOpenCommunity={noop}
                  onOpenJournal={noop}
                  onOpenDay={noop}
                  onOpenProfile={noop}
                />
              </div>
              <TabBar active="today" onChange={noop} dark={false} />
            </>
          ) : (
            <MeditationFlow key={`${med.id}-${screen}`} med={med} dark={false} streak={9} initialStep={screen} onEndReached={noop} onClose={noop} onComplete={noop} />
          )}
          <div className="pointer-events-none absolute inset-0 z-[75]">
            <StatusBar dark={false} />
            <HomeIndicator dark={false} />
          </div>
        </div>
      </div>
    </div>
  )
}
