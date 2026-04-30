import { fetchUserCalendars, getFriends } from "@/app/lib/actions";
import { cookies } from "next/headers";
import { calculateCurrentCourse, calculateCurrentPeriod, calculateNextCompanyDay, calculateNextCourse, calculateNextSchoolDay, mergeCalendars } from "../../utils/calendar-utils";
import { InfoCard } from "@/components/info-card";

export default async function Page({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const friendId = (await params).slug
    const pb_auth = (await cookies()).get('pb_auth');
    if (!pb_auth) {
        return [];
    }

    const { model } = JSON.parse(pb_auth.value);
    const userId = model.id;

    const friendships = await getFriends();
    const acceptedFriends = friendships.filter(friendship => friendship.status === 'accepted' && (friendship.sender === userId));
    const friendship = acceptedFriends.find(friend => friend.receiver === friendId)

    if (!friendship) {
        return <div>Friend not found</div>
    }
    
    const friend = friendship.expand!.receiver;
    const initialCalendars = await fetchUserCalendars(friendId);

    const isApprentice = initialCalendars.some(calendar => calendar.apprentice === true);
    const calendarsWithEvents = initialCalendars.filter(cal => !cal.apprentice && cal.events && cal.events.length > 0);

    const apprenticeCalendar = initialCalendars.find(cal => cal.apprentice);
    const mergedNonApprenticeCalendars = calendarsWithEvents.length !== 0 ? mergeCalendars(calendarsWithEvents) : null;


    // const mergedCalendars = mergedNonApprenticeCalendars || null
    const currentCourse = mergedNonApprenticeCalendars ? calculateCurrentCourse(mergedNonApprenticeCalendars) : null
    const nextCourse = mergedNonApprenticeCalendars ? calculateNextCourse(mergedNonApprenticeCalendars) : null
    const currentPeriod = isApprentice && apprenticeCalendar ? calculateCurrentPeriod(apprenticeCalendar) : null
    const nextCompanyDay = isApprentice && apprenticeCalendar ? calculateNextCompanyDay(apprenticeCalendar) : null
    const nextSchoolDay = isApprentice && apprenticeCalendar ? calculateNextSchoolDay(apprenticeCalendar) : null




    return (
        <div className="mx-auto flex w-full flex-col flex-wrap items-start justify-center gap-6 sm:flex-row">
            <div className="grid w-full gap-6 sm:grid-cols-2 lg:max-w-[22rem] lg:grid-cols-1 xl:max-w-[25rem]">
                {currentCourse && (
                    <InfoCard
                        title={`Cours actuel de ${friend.first_name}`}
                        calendarSchoolEvent={currentCourse}
                        isLive
                        linkEnable = {false}
                    />
                )}
                {nextCourse && (
                    <InfoCard
                        title={`Prochain cours de ${friend.first_name}`}
                        calendarSchoolEvent={nextCourse}
                        date={nextCourse.start}
                        showRemaining
                        linkEnable = {false}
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
                            linkEnable = {false}
                        />
                    )}
                    {nextCompanyDay && (
                        <InfoCard
                            title="Prochain jour en entreprise"
                            date={nextCompanyDay}
                            showRemaining
                            linkEnable = {false}
                        />
                    )}
                    {nextSchoolDay && (
                        <InfoCard
                            title="Prochain jour à l'école"
                            date={nextSchoolDay}
                            showRemaining
                            linkEnable = {false}
                        />
                    )}
                </div>
            )}
        </div>
    )
}