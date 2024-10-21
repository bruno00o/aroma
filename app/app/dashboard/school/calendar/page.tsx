'use client'

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { useCalendars } from "../../contexts/calendars-context"
import { weekSchoolEvents } from "../../utils/calendar-utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Skeleton } from '@/components/ui/skeleton'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'


export default function CalendarTimetable() {
    const SchoolEventCard = dynamic(() => import('@/components/school-event-card').then(mod => mod.SchoolEventCard), { suspense: true, ssr: false })
    
    const searchParams = useSearchParams()

    const queryDate = searchParams.get('date')
    const initialDate = queryDate ? new Date(queryDate) : new Date()

    const { preCalculatedData } = useCalendars()
    const { mergedCalendars } = preCalculatedData

    const [selectedDate, setSelectedDate] = useState(initialDate)
    const [weekStart, setWeekStart] = useState((null) as Date | null)

    const containerRef = useRef<HTMLDivElement>(null)

    const weekEvents = useMemo(() => {
        return weekSchoolEvents(mergedCalendars!, selectedDate)
    }, [mergedCalendars, selectedDate])

    useEffect(() => {
        if (weekEvents.weekStart) {
            setWeekStart(weekEvents.weekStart)
        }
    }, [weekEvents.weekStart])

    const isEmptyWeek = useMemo(() => {
        return Object.values(weekEvents)
            .filter(day => Array.isArray(day))
            .every(day => day.length === 0)
    }, [weekEvents])

    const weekDays = useMemo(() => {
        return ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]
            .filter((_, index) => {
                if (index === 6) return weekEvents.sunday && weekEvents.sunday.length > 0
                if (index === 5) return weekEvents.saturday && weekEvents.saturday.length > 0
                return true
            })
    }, [weekEvents])

    const getEventsForDay = useCallback((day: string) => {
        switch (day.toLowerCase()) {
            case 'lundi': return weekEvents.monday || []
            case 'mardi': return weekEvents.tuesday || []
            case 'mercredi': return weekEvents.wednesday || []
            case 'jeudi': return weekEvents.thursday || []
            case 'vendredi': return weekEvents.friday || []
            case 'samedi': return weekEvents.saturday || []
            case 'dimanche': return weekEvents.sunday || []
            default: return []
        }
    }, [weekEvents])

    const changeWeek = useCallback((direction: 'previous' | 'next') => {
        setSelectedDate(prevDate => {
            const newDate = new Date(prevDate)
            newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7))
            return newDate
        })
    }, [])

    const scrollToDay = useCallback((date: Date) => {
        if (containerRef.current) {
            const dayElement = containerRef.current.querySelector(`[data-date="${date.toDateString()}"]`)
            if (dayElement) {
                const offset = 72;
                const elementPosition = dayElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }, [])

    useEffect(() => {
        if (queryDate) {
            scrollToDay(new Date(queryDate))
        }
    }, [queryDate, scrollToDay])

    return (
        <div className="container mx-auto p-4" ref={containerRef}>
            <div className="flex flex-col justify-between items-center mb-4 lg:flex-row gap-4">
                {weekStart !== null ? (
                    <h1 className="text-2xl font-bold">Emploi du temps de la semaine du {weekStart.toLocaleDateString()}</h1>
                ) : (
                    <div className='flex items-center gap-2'>
                        <h1 className="text-2xl font-bold"  >Emploi du temps de la semaine du</h1>
                        <Skeleton className="w-32 h-6 bg-gray-200" />
                    </div>
                )}
                <div className="flex gap-2 w-full justify-between lg:w-fit">
                    <Button onClick={() => changeWeek('previous')} variant="outline" size="icon" className='flex justify-center items-center'>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button onClick={() => changeWeek('next')} variant="outline" size="icon">
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            {!isEmptyWeek ? (
                <div
                    className={`grid grid-cols-1 gap-4 items-start ${weekDays.length === 5 ? 'xl:grid-cols-5' : ''} ${weekDays.length === 6 ? 'xl:grid-cols-6' : ''} ${weekDays.length === 7 ? 'xl:grid-cols-7' : ''}`}
                >
                    {weekDays.map((day) => {
                        const events = getEventsForDay(day)
                        return (
                            <Card key={day} className="flex flex-col" data-date={events[0]?.start.toDateString()}>
                                <CardHeader className="bg-primary text-primary-foreground rounded-t-lg px-6 py-3">
                                    <CardTitle>
                                        <div className="flex items-baseline gap-2 justify-between">
                                            <span className="text-xl font-bold">{day}</span>
                                            {events.length > 0 && (
                                                <span className="text-sm font-medium text-[#dddddd]">
                                                    ({events[0].start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {events[events.length - 1].end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
                                                </span>
                                            )}
                                        </div>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-2 space-y-2">
                                    {events.length === 0 && (
                                        <p className="text-center text-lg font-medium">Aucun cours</p>
                                    )}
                                    {events.map((event, index) => (
                                        <SchoolEventCard key={index} event={event} />
                                    ))}
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            ) : (
                <div className="flex justify-center items-center h-96">
                    <p className="text-lg font-medium">Aucun cours cette semaine</p>
                </div>
            )}
        </div>
    )
}
