'use client'

import React from 'react';
import { notFound } from 'next/navigation';
import { useCalendars } from '@/app/dashboard/contexts/calendars-context';
import ApprenticeCalendar from './apprentice-calendar';
import { InfoCard } from '@/components/info-card';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function Apprentice() {
    const { calendars, preCalculatedData, isApprentice } = useCalendars();

    if (!isApprentice) {
        return notFound();
    }

    const apprenticeCalendar = calendars.find(calendar => calendar.apprentice === true)!;
    const { currentPeriod, nextCompanyDay } = preCalculatedData;

    return (
        <div className="mx-auto flex w-full flex-col flex-wrap items-start justify-center gap-6 sm:flex-row">
            <div className="grid w-full gap-6 sm:grid-cols-2 lg:max-w-[22rem] lg:grid-cols-1 xl:max-w-[25rem]">
                {currentPeriod && (
                    <InfoCard
                        title="Aujourd'hui"
                        eventType={currentPeriod}
                        date={new Date()}
                        isLive
                    />
                )}
                {nextCompanyDay && (
                    <InfoCard
                        title="Prochain jour en entreprise"
                        date={nextCompanyDay}
                        showRemaining
                    />
                )}
            </div>

            <div className="grid w-full gap-6 sm:grid-cols-2 lg:max-w-[22rem] lg:grid-cols-1 xl:max-w-[25rem]">
                <Card className="lg:max-w-md">
                    <CardHeader className="space-y-0 bg-primary text-primary-foreground rounded-t-lg">
                        <CardTitle className="text-xl font-bold tabular-nums relative flex items-center gap-3">
                            Calendrier d&apos;alternance
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <ApprenticeCalendar apprenticeCalendar={apprenticeCalendar} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}