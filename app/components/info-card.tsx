'use client'

import { Building, CalendarDays, Clock, School } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState, useEffect, Suspense, type JSX } from "react"
import { CalendarApprenticeEventType, CalendarSchoolEvent } from "@/types";
import { formatApprenticeDayEvent } from "@/app/dashboard/utils/calendar-utils";
import dynamic from "next/dynamic";
import { Skeleton } from "./ui/skeleton";

const SchoolEventCard = dynamic(() => import('@/components/school-event-card').then(mod => mod.SchoolEventCard), {
    loading: () => <Skeleton className="h-52" />,
    ssr: false
})

interface InfoCardProps {
    title: string;
    content?: string;
    date?: Date;
    isLive?: boolean;
    showRemaining?: boolean;
    eventType?: CalendarApprenticeEventType;
    calendarSchoolEvent?: CalendarSchoolEvent;
    linkEnable?: boolean;
}

export function InfoCard({ title, content, date, isLive = false, showRemaining, eventType, calendarSchoolEvent, linkEnable = true }: InfoCardProps) {

    const [daysRemaining, setDaysRemaining] = useState("")
    const [showInDays, setShowInDays] = useState(true)
    const [eventTypeDiv, setEventTypeDiv] = useState<JSX.Element>()

    useEffect(() => {
        const calculateTimeRemaining = () => {
            const now = new Date();
            const next = date as Date;
            const timeDiff = next.getTime() - now.getTime();
            const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
            const hoursDiff = Math.floor((timeDiff % (1000 * 3600 * 24)) / (1000 * 3600));
            const minutesDiff = Math.floor((timeDiff % (1000 * 3600)) / (1000 * 60));

            if (daysDiff < 0 || (daysDiff === 0 && hoursDiff < 0)) {
                setDaysRemaining("Passé");
                setShowInDays(false);
            } else if (daysDiff === 0) {
                if (hoursDiff === 0) {
                    if (minutesDiff <= 0) {
                        setDaysRemaining("Maintenant");
                    } else {
                        setDaysRemaining(`Dans ${minutesDiff} minute${minutesDiff > 1 ? 's' : ''}`);
                    }
                } else {
                    setDaysRemaining(`Dans ${hoursDiff} heure${hoursDiff > 1 ? 's' : ''}`);
                }
                setShowInDays(false);
            } else if (daysDiff === 1) {
                setDaysRemaining("Demain");
                setShowInDays(true);
            } else {
                setDaysRemaining(`${daysDiff} jours`);
                setShowInDays(true);
            }
        };

        if (date) {
            calculateTimeRemaining()
        }

        if (eventType) {

            let lucideIcon: JSX.Element

            if (eventType === "Cours") {
                lucideIcon = <School className="h-6 w-6 text-primary" />
            } else if (eventType === "Entreprise") {
                lucideIcon = <Building className="h-6 w-6 text-primary" />
            } else {
                lucideIcon = <CalendarDays className="h-6 w-6 text-primary" />
            }

            setEventTypeDiv(
                <div className="flex items-center space-x-4">
                    {lucideIcon}
                    <div>
                        <p className="text-lg font-bold">{formatApprenticeDayEvent(eventType)}</p>
                    </div>
                </div>
            )
        }
    }, [date, eventType])

    return (
        <Card className="w-full lg:max-w-md">
            <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                <CardTitle className="text-xl font-bold flex items-center gap-4">
                    {title}
                    {isLive && (
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                {(!date && calendarSchoolEvent) && (
                    <SchoolEventCard event={calendarSchoolEvent} linkEnable={linkEnable} />
                )}

                {(date) &&
                    <div className="space-y-6">
                        {calendarSchoolEvent && (
                            <SchoolEventCard event={calendarSchoolEvent} linkEnable={linkEnable} />
                        )}

                        <div className="flex items-center space-x-4">
                            <CalendarDays className="h-6 w-6 text-primary" />
                            <div>
                                <p className="text-sm font-medium leading-none">Date</p>
                                <p className="text-lg font-bold">{(date).toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
                            </div>
                        </div>
                        <Suspense>
                            {showRemaining &&
                                <div className="flex items-center space-x-4">
                                    <Clock className="h-6 w-6 text-primary" />
                                    <div>
                                        {showInDays && <p className="text-sm font-medium leading-none">Dans</p>}
                                        <p className="text-lg font-bold">{daysRemaining}</p>
                                    </div>
                                </div>
                            }
                        </Suspense>
                        {eventType && eventTypeDiv}
                    </div>
                }
                {content && <p className="text-lg font-medium my-2">{content}</p>}
            </CardContent>
        </Card>
    )
}