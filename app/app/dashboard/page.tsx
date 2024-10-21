'use client'

import { useCalendars } from '@/app/dashboard/contexts/calendars-context';
import { InfoCard } from '@/components/info-card';

export default function Dashboard() {
    const { preCalculatedData, isApprentice } = useCalendars();
    const { currentCourse, nextCourse, currentPeriod, nextCompanyDay, nextSchoolDay } = preCalculatedData;

    return (
        <div className="mx-auto flex w-full flex-col flex-wrap items-start justify-center gap-6 sm:flex-row">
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
            </div>

            {isApprentice && (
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
                    {nextSchoolDay && (
                        <InfoCard 
                            title="Prochain jour à l'école" 
                            date={nextSchoolDay} 
                            showRemaining 
                        />
                    )}
                </div>
            )}
        </div>
    );
}