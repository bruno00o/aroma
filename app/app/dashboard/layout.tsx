import type { Metadata } from "next";
import { fetchUserCalendars, getFriends } from "../lib/actions";
import {
    mergeCalendars,
    calculateCurrentCourse,
    calculateNextCourse,
    calculateCurrentPeriod,
    calculateNextCompanyDay,
    calculateNextSchoolDay
} from "./utils/calendar-utils";
import { DashboardLayout } from "./components/dashboard-layout";
import { cookies } from "next/headers";
import { isDemoAccount } from "../lib/demo";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Dashboard Aroma",
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pb_auth = (await cookies()).get('pb_auth');
    if (!pb_auth) {
        return [];
    }

    const { model } = JSON.parse(pb_auth.value);
    const userId = model.id;
    const isDemo = isDemoAccount(model);

    const initialCalendars = await fetchUserCalendars();
    const friendships = await getFriends();
    const isApprentice = initialCalendars.some(calendar => calendar.apprentice === true);
    const calendarsWithEvents = initialCalendars.filter(cal => !cal.apprentice && cal.events && cal.events.length > 0);

    const apprenticeCalendar = initialCalendars.find(cal => cal.apprentice);
    const mergedNonApprenticeCalendars = calendarsWithEvents.length !== 0 ? mergeCalendars(calendarsWithEvents) : null;

    const preCalculatedData = {
        mergedCalendars: mergedNonApprenticeCalendars || null,
        currentCourse: mergedNonApprenticeCalendars ? calculateCurrentCourse(mergedNonApprenticeCalendars) : null,
        nextCourse: mergedNonApprenticeCalendars ? calculateNextCourse(mergedNonApprenticeCalendars) : null,
        currentPeriod: isApprentice && apprenticeCalendar ? calculateCurrentPeriod(apprenticeCalendar) : null,
        nextCompanyDay: isApprentice && apprenticeCalendar ? calculateNextCompanyDay(apprenticeCalendar) : null,
        nextSchoolDay: isApprentice && apprenticeCalendar ? calculateNextSchoolDay(apprenticeCalendar) : null,
    };

    const acceptedFriends = friendships.filter(friendship => friendship.status === 'accepted' && (friendship.sender === userId));
    const pendingFriends = friendships.filter(friendship => friendship.status === 'pending' && (friendship.sender === userId));
    const requests = friendships.filter(friendship => friendship.status === 'pending' && (friendship.receiver === userId));
    const acceptedBy = friendships.filter(friendship => friendship.status === 'accepted' && (friendship.receiver === userId));

    if (mergedNonApprenticeCalendars === null || calendarsWithEvents.length === 0) {
        return (
            <DashboardLayout
                initialCalendars={[]}
                preCalculatedData={preCalculatedData}
                isApprentice={isApprentice}
                isDemo={isDemo}
                emptyStateMessage="Aucun événement trouvé dans tes calendriers"
                acceptedFriends={acceptedFriends}
                pendingFriends={pendingFriends}
                requests={requests}
                acceptedBy={acceptedBy}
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
                isDemo={isDemo}
                emptyStateMessage="Aucun événement trouvé après la fusion de tes calendriers"
                acceptedFriends={acceptedFriends}
                pendingFriends={pendingFriends}
                requests={requests}
                acceptedBy={acceptedBy}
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
            isDemo={isDemo}
            acceptedFriends={acceptedFriends}
            pendingFriends={pendingFriends}
            requests={requests}
            acceptedBy={acceptedBy}
        >
            {children}
        </DashboardLayout>
    );
}