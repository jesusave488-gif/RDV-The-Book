import { createContext, useContext } from 'react'

/* Mode capture (?capture=1&screen=…) : l'écran est rendu seul, à 390 px de large,
   sur toute sa hauteur, sans défilement interne ni animation, pour l'export Figma. */
export const CaptureContext = createContext(false)
export const useCapture = () => useContext(CaptureContext)

export const CAPTURE_SCREENS = {
  aujourdhui: { tab: 'today', step: null },
  pause: { tab: 'today', step: 0 },
  bible: { tab: 'today', step: 1 },
  medite: { tab: 'today', step: 2 },
  visle: { tab: 'today', step: 3 },
  partager: { tab: 'today', step: 4 },
  journal: { tab: 'journal', step: null },
  archives: { tab: 'archives', step: null },
  communaute: { tab: 'community', step: null },
} as const

export type CaptureScreen = keyof typeof CAPTURE_SCREENS
