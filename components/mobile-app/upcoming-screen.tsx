'use client'

import { cn } from '@/lib/utils'
import { APP_TABS, type AppTab } from './chrome'

/* Écrans en attente de maquette : on garde la navigation fonctionnelle
   et on annonce clairement le rôle de chaque page. */

const COPY: Record<Exclude<AppTab, 'today'>, { title: string; purpose: string; points: string[] }> = {
  journal: {
    title: 'Journal',
    purpose: 'Le journal du lecteur : tout ce que tu as vécu avec Dieu, au même endroit.',
    points: ['Tes réflexions écrites pendant « Médite »', 'Tes versets surlignés', 'Ta série de jours'],
  },
  archives: {
    title: 'Archives',
    purpose: 'Toutes les méditations passées. Touche un jour pour la relire en entier.',
    points: ['Liste des jours précédents', 'Jours manqués à rattraper', 'Recherche par titre ou passage'],
  },
  community: {
    title: 'Communauté',
    purpose: 'Dépose un sujet de prière et prie pour les jeunes des 14 pays.',
    points: ['Sujets de prière partagés', 'Jeunes connectés par pays', '« Je prie avec toi »'],
  },
}

export function UpcomingScreen({ tab, dark }: { tab: Exclude<AppTab, 'today'>; dark: boolean }) {
  const { title, purpose, points } = COPY[tab]
  const Icon = APP_TABS.find((t) => t.id === tab)!.Icon

  return (
    <div className="px-[20px] pb-[120px] pt-[62px]">
      <h1 className={cn('text-[32px] font-bold tracking-[-0.02em]', dark ? 'text-white' : 'text-[#02173D]')}>
        {title}
      </h1>

      <div
        className={cn(
          'mt-[24px] rounded-[22px] border p-[22px] text-center',
          dark ? 'border-[#1E2940] bg-[#121B2E]' : 'border-[#F0F2F6] bg-white shadow-[0_2px_10px_-4px_rgba(15,30,60,0.08)]',
        )}
      >
        <div className="mx-auto grid size-[56px] place-items-center rounded-full bg-[#0168FF]/10 text-[#0168FF]">
          <Icon className="size-[26px]" cutout={dark ? '#1A2A4A' : '#E6EFFF'} />
        </div>
        <p className={cn('mt-[14px] text-[16px] font-semibold', dark ? 'text-white' : 'text-[#02173D]')}>
          Maquette à venir
        </p>
        <p className={cn('mt-[6px] text-[14px] leading-[20px]', dark ? 'text-[#AAB4C8]' : 'text-[#646E86]')}>
          {purpose}
        </p>
        <ul className="mt-[16px] space-y-[8px] text-left">
          {points.map((p) => (
            <li
              key={p}
              className={cn(
                'flex items-center gap-[10px] rounded-[14px] px-[14px] py-[11px] text-[14px]',
                dark ? 'bg-[#1C2639] text-[#D5DBE7]' : 'bg-[#F5F7FB] text-[#34405A]',
              )}
            >
              <span className="size-[6px] shrink-0 rounded-full bg-[#0168FF]" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
