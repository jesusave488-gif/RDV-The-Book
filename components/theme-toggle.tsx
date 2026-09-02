'use client'

import { useTheme } from '@/components/theme-provider'
import { Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
  variant?: 'pill' | 'icon'
}

export function ThemeToggle({ className, variant = 'icon' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className={cn(
          'inline-flex items-center gap-2 rounded-2xl border px-3 py-1.5 text-xs font-bold transition-all active:scale-95 shadow-2xs',
          isDark
            ? 'border-[#2e474b] bg-[#182729] text-[#D0FF71] hover:bg-[#223739]'
            : 'border-[#d2ebe0] bg-white text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43]',
          className,
        )}
        title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
        aria-label="Basculer le thème clair / sombre"
      >
        {isDark ? (
          <>
            <Sun className="size-3.5 text-[#D0FF71]" />
            <span>Mode Clair</span>
          </>
        ) : (
          <>
            <Moon className="size-3.5 text-[#4e6b66]" />
            <span>Mode Sombre</span>
          </>
        )}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        'grid size-9 place-items-center rounded-2xl border transition-all active:scale-95 shadow-2xs',
        isDark
          ? 'border-[#2e474b] bg-[#182729] text-[#D0FF71] hover:bg-[#223739]'
          : 'border-[#d2ebe0] bg-white text-[#183132] hover:bg-[#EBFFF5] hover:text-[#004D43]',
        className,
      )}
      title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      aria-label="Basculer le thème clair / sombre"
    >
      {isDark ? (
        <Sun className="size-4 text-[#D0FF71]" />
      ) : (
        <Moon className="size-4 text-[#4e6b66]" />
      )}
    </button>
  )
}
