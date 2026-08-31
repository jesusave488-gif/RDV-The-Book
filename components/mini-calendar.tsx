'use client'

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
const START_OFFSET = 5 // Saturday offset

export function MiniCalendar({
  selectedDay = 31,
  selectedMonth = 'Août',
  selectedYear = 2026,
  onSelectDate,
}: MiniCalendarProps) {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-border/80 bg-background/60 p-3 shadow-2xs">
      {/* Calendar Header */}
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <CalendarIcon className="size-3.5 text-rdv-green" />
          <span className="text-xs font-bold text-foreground">
            {selectedMonth} {selectedYear}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectDate(Math.max(1, selectedDay - 1), selectedMonth, selectedYear)}
            title="Jour précédent"
            className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <span className="text-[10px] font-bold text-rdv-green bg-rdv-green-soft px-1.5 py-0.5 rounded">
            {selectedDay} {selectedMonth.slice(0, 4)}.
          </span>
          <button
            type="button"
            onClick={() => onSelectDate(Math.min(31, selectedDay + 1), selectedMonth, selectedYear)}
            title="Jour suivant"
            className="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 text-center border-b border-border/40 pb-1">
        {DAYS_OF_WEEK.map((d, i) => (
          <span key={i} className="text-[9.5px] font-bold text-muted-foreground/70">
            {d}
          </span>
        ))}
      </div>

      {/* Days Grid - 7 distinct columns */}
      <div className="grid grid-cols-7 gap-1 py-1">
        {/* Empty slots for offset */}
        {Array.from({ length: START_OFFSET }).map((_, i) => (
          <span key={`empty-${i}`} className="h-5.5 w-full" />
        ))}

        {AUG_2026_DAYS.map((day) => {
          const isSelected = day === selectedDay
          const isToday = day === 31

          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelectDate(day, selectedMonth, selectedYear)}
              className={cn(
                'flex h-5.5 w-full items-center justify-center rounded-md text-[10.5px] font-semibold transition-all',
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

      {/* Below the calendar: Publication date & Brouillon status pill */}
      <div className="flex items-center justify-between border-t border-border/50 pt-1.5 text-[10.5px]">
        <div className="flex items-center gap-1 text-muted-foreground font-medium">
          <span>Publication :</span>
          <span className="font-bold text-foreground">
            {selectedDay} {selectedMonth.toLowerCase()} {selectedYear}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-rdv-orange-soft px-2 py-0.5 text-[10px] font-bold text-rdv-orange">
          <span className="size-1.5 rounded-full bg-rdv-orange animate-pulse" />
          Brouillon
        </span>
      </div>
    </div>
  )
}
