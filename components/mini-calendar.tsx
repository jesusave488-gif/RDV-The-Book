'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MiniCalendarProps {
  selectedDay: number
  selectedMonth: string
  selectedYear: number
  onSelectDate: (day: number, month: string, year: number) => void
}

const DAYS_OF_WEEK = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

// August 2026 starts on Saturday (index 5) with 31 days
const AUG_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1)
const START_OFFSET = 5 // Saturday

export function MiniCalendar({
  selectedDay = 31,
  selectedMonth = 'Août',
  selectedYear = 2026,
  onSelectDate,
}: MiniCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState('Août')
  const [currentYear, setCurrentYear] = useState(2026)

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-card p-3.5 shadow-[0_1px_3px_rgba(31,42,27,0.04)] transition-all hover:border-border">
      {/* Calendar Header */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <CalendarIcon className="size-3.5 text-rdv-green" />
          <span className="text-xs font-bold text-foreground">
            {currentMonth} {currentYear}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectDate(Math.max(1, selectedDay - 1), currentMonth, currentYear)}
            title="Jour précédent"
            className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <span className="text-[10px] font-bold text-rdv-green bg-rdv-green-soft px-1.5 py-0.5 rounded">
            {selectedDay} {currentMonth.slice(0, 4)}.
          </span>
          <button
            type="button"
            onClick={() => onSelectDate(Math.min(31, selectedDay + 1), currentMonth, currentYear)}
            title="Jour suivant"
            className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {DAYS_OF_WEEK.map((d, i) => (
          <span key={i} className="text-[9.5px] font-semibold text-muted-foreground/70">
            {d}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="mt-1 grid grid-cols-7 gap-1">
        {/* Empty slots for offset */}
        {Array.from({ length: START_OFFSET }).map((_, i) => (
          <span key={`empty-${i}`} className="h-6 w-full" />
        ))}

        {AUG_2026_DAYS.map((day) => {
          const isSelected = day === selectedDay
          const isToday = day === 31

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelectDate(day, currentMonth, currentYear)}
              className={cn(
                'flex h-6 w-full items-center justify-center rounded-md text-[11px] font-medium transition-all',
                isSelected
                  ? 'bg-rdv-green font-bold text-white shadow-xs scale-105'
                  : 'text-foreground/80 hover:bg-rdv-green-soft hover:text-rdv-green',
                isToday && !isSelected && 'border border-rdv-green/40 font-bold text-rdv-green',
              )}
            >
              {day}
            </button>
          )
        })}
      </div>

      {/* Footer hint */}
      <div className="mt-2 flex items-center justify-between border-t border-border/50 pt-1.5 text-[10px] text-muted-foreground">
        <span>Date de publication</span>
        <span className="font-semibold text-foreground">
          {selectedDay} {currentMonth.toLowerCase()} {currentYear}
        </span>
      </div>
    </div>
  )
}
