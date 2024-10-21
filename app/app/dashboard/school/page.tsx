'use client'

import Link from "next/link";
import { InfoCard } from "@/components/info-card";
import { Button } from "@/components/ui/button";
import { useCalendars } from "../contexts/calendars-context";

export default function School() {
    const { preCalculatedData, isApprentice } = useCalendars();
    const { currentCourse, nextCourse, nextSchoolDay } = preCalculatedData;

    return (
        <>
            <div className="mx-auto flex w-full flex-col flex-wrap items-start justify-center gap-6 sm:flex-row max-w-4xl">
                <div className="grid w-full gap-6 sm:grid-cols-2 lg:max-w-[22rem] lg:grid-cols-1 xl:max-w-[25rem]">
                    {currentCourse && (
                        <InfoCard 
                            title="Cours actuel" 
                            calendarSchoolEvent={currentCourse} 
                            isLive 
                        />
                    )}
                    {nextCourse && (
                        <InfoCard 
                            title="Prochain cours" 
                            calendarSchoolEvent={nextCourse} 
                            date={nextCourse.start} 
                            showRemaining 
                        />
                    )}
                    <Link href="/dashboard/school/calendar">
                        <Button className="w-full lg:max-w-md text-lg py-6 font-semibold">
                            Voir l&apos;emploi du temps complet
                        </Button>
                    </Link>
                </div>

                <div className="grid w-full gap-6 sm:grid-cols-2 lg:max-w-[22rem] lg:grid-cols-1 xl:max-w-[25rem]">
                    {isApprentice && nextSchoolDay && (
                        <InfoCard 
                            title="Prochain jour à l'école" 
                            date={nextSchoolDay} 
                            showRemaining 
                        />
                    )}
                </div>
            </div>
        </>
    );
}