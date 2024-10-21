import type { Metadata } from "next";
import { fetchUserCalendars } from "../lib/actions";
import {
    mergeCalendars,
    calculateCurrentCourse,
    calculateNextCourse,
    calculateCurrentPeriod,
    calculateNextCompanyDay,
    calculateNextSchoolDay
} from "./utils/calendar-utils";
import { DashboardLayout } from "./components/dashboard-layout";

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
    const calendarsWithEvents = initialCalendars.filter(cal => !cal.apprentice && cal.events && cal.events.length > 0);

    const apprenticeCalendar = initialCalendars.find(cal => cal.apprentice);
    const mergedNonApprenticeCalendars = calendarsWithEvents.length !== 0 ? mergeCalendars(calendarsWithEvents) : null;

    console.log(mergedNonApprenticeCalendars);

    const preCalculatedData = {
        mergedCalendars: mergedNonApprenticeCalendars || null,
        currentCourse: mergedNonApprenticeCalendars ? calculateCurrentCourse(mergedNonApprenticeCalendars) : null,
        nextCourse: mergedNonApprenticeCalendars ? calculateNextCourse(mergedNonApprenticeCalendars) : null,
        currentPeriod: isApprentice && apprenticeCalendar ? calculateCurrentPeriod(apprenticeCalendar) : null,
        nextCompanyDay: isApprentice && apprenticeCalendar ? calculateNextCompanyDay(apprenticeCalendar) : null,
        nextSchoolDay: isApprentice && apprenticeCalendar ? calculateNextSchoolDay(apprenticeCalendar) : null,
    };

    if (mergedNonApprenticeCalendars === null || calendarsWithEvents.length === 0) {
        return (
            <DashboardLayout
                initialCalendars={[]}
                preCalculatedData={preCalculatedData}
                isApprentice={isApprentice}
                emptyStateMessage="Aucun événement trouvé dans tes calendriers"
            >
                {children}
            </DashboardLayout>
        );
    }

    if (mergedNonApprenticeCalendars.events[2].length === 0) {
        return (
            <DashboardLayout
                initialCalendars={[]}
                preCalculatedData={preCalculatedData}
                isApprentice={isApprentice}
                emptyStateMessage="Aucun événement trouvé après la fusion de tes calendriers"
            >
                {children}
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout
            initialCalendars={initialCalendars}
            preCalculatedData={preCalculatedData}
            isApprentice={isApprentice}
        >
            {children}
        </DashboardLayout>
    );
}