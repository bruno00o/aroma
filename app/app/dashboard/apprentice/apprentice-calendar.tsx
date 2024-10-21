"use client"

import * as React from "react"
import { fr } from 'date-fns/locale'
import { Calendar } from "@/components/ui/calendar"
import { Calendar as CalendarType, CalendarApprenticeEvent, CalendarApprenticeEventType } from "@/types"
import { Separator } from "@/components/ui/separator"
import { findApprenticeDayEvent, formatApprenticeDayEvent } from "../utils/calendar-utils"

interface DateLists {
  school: Date[];
  apprentice: Date[];
  holidays: Date[];
}

function useApprenticeCalendar(apprenticeCalendar: CalendarType) {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [selectedEvent, setSelectedEvent] = React.useState<CalendarApprenticeEvent | undefined>(undefined)

  React.useEffect(() => {
    if (date) {
      const event = findApprenticeDayEvent(date, apprenticeCalendar.events[2]);
      setSelectedEvent(event);
    }
  }, [date, apprenticeCalendar.events])

  return { date, setDate, selectedEvent };
}

function getDateLists(apprenticeCalendar: CalendarType): DateLists {
  return apprenticeCalendar.events[2].reduce((acc: DateLists, event) => {
    const description = event[1][0][3] as CalendarApprenticeEventType;
    const dtstart = new Date(event[1][2][3]);

    switch (description) {
      case 'Cours':
        acc.school.push(dtstart);
        break;
      case 'Entreprise':
        acc.apprentice.push(dtstart);
        break;
      case 'FERIE':
        acc.holidays.push(dtstart);
        break;
    }

    return acc;
  }, { school: [], apprentice: [], holidays: [] });
}

export default function ApprenticeCalendar({ apprenticeCalendar }: { apprenticeCalendar: CalendarType }) {
  const { date, setDate, selectedEvent } = useApprenticeCalendar(apprenticeCalendar);
  const { school, apprentice, holidays } = getDateLists(apprenticeCalendar);

  const modifiers = {
    school,
    apprentice,
    holidays,
  }

  const modifiersStyles = {
    school: { backgroundColor: '#ccf2ff', color: '#0D0D0D' },
    apprentice: { backgroundColor: '#ccffcc', color: '#0D0D0D' },
    holidays: { backgroundColor: '#ffcccb', color: '#0D0D0D' },
  }

  return (
    <div className="space-y-4 flex flex-col items-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        classNames={{
          day_today: 'underline',
          day_selected: 'border-2 border-[hsl(var(--primary))]',
          root: '',
          row: 'flex w-full mt-2 gap-1',
          head_row: 'flex w-full gap-1',
        }}
        modifiers={modifiers}
        modifiersStyles={modifiersStyles}
        locale={fr}
      />
      <Separator />
      <div className="flex flex-col justify-center items-center">
        <span className="font-medium">
          {date?.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </span>
        {selectedEvent ? (
          <span className="text-sm text-[#666]">{formatApprenticeDayEvent(selectedEvent.type)}</span>
        ) : (
          <span className="text-sm text-[#666]">Repose toi bien</span>
        )}
      </div>
      <Separator />
      <CalendarLegend />
    </div>
  )
}

function CalendarLegend() {
  return (
    <div className="flex flex-col space-y-2 w-full">
      <div className="flex items-center justify-around space-x-2 h-5">
        <LegendItem color="#ccf2ff" label="École" />
        <Separator orientation="vertical" />
        <LegendItem color="#ccffcc" label="Entreprise" />
        <Separator orientation="vertical" />
        <LegendItem color="#ffcccb" label="Férié" />
      </div>
    </div>
  )
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex gap-2 justify-center items-center">
      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: color }}></div>
      <span>{label}</span>
    </div>
  )
}