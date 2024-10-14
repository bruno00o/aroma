import type { Metadata } from "next";
import { fetchUserCalendars } from "../actions";
import { DashboardHeader } from "./dashboard-header";
import { CalendarsProvider } from "./contexts/calendars-context";
import { mergeCalendars, calculateCurrentCourse, calculateNextCourse, calculateCurrentPeriod, calculateNextCompanyDay, calculateNextSchoolDay } from "./utils/calendar-utils";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Dashboard Aroma",
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const initialCalendars = await fetchUserCalendars();
    const isApprentice = initialCalendars.some(calendar => calendar.apprentice === true);

    const mergedNonApprenticeCalendars = mergeCalendars(initialCalendars.filter(cal => !cal.apprentice));
    const apprenticeCalendar = initialCalendars.find(cal => cal.apprentice);

    const currentCourse = calculateCurrentCourse(mergedNonApprenticeCalendars);
    const nextCourse = calculateNextCourse(mergedNonApprenticeCalendars);

    let currentPeriod = null;
    let nextCompanyDay = null;
    let nextSchoolDay = null;

    if (isApprentice && apprenticeCalendar) {
        currentPeriod = calculateCurrentPeriod(apprenticeCalendar);
        nextCompanyDay = calculateNextCompanyDay(apprenticeCalendar);
        nextSchoolDay = calculateNextSchoolDay(apprenticeCalendar);
    }

    const preCalculatedData = {
        mergedCalendars: mergedNonApprenticeCalendars,
        currentCourse,
        nextCourse,
        currentPeriod,
        nextCompanyDay,
        nextSchoolDay,
    };

    return (
        <CalendarsProvider
            calendars={initialCalendars}
            preCalculatedData={preCalculatedData}
            isApprentice={isApprentice}
        >
            <div className="flex min-h-screen w-full flex-col">
                <Suspense>
                    <DashboardHeader isApprentice={isApprentice} />
                    <main className="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 bg-muted/40 p-4 md:gap-8 md:p-10">
                        {children}
                    </main>
                </Suspense>
            </div>
        </CalendarsProvider>
    );
}
