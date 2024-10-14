import { Calendar, CalendarApprenticeEvent, CalendarApprenticeEventType, CalendarEvent, CalendarSchoolEvent, WeekSchoolEvents } from '@/types';

function formatCalendarSchoolEvent(event: CalendarEvent): CalendarSchoolEvent {
    const splitted = event[1][5]?.[3].trim().split('\n') || [];
    const originalCalendar = splitted[0] || '';
    const teacher = splitted[1] || '';
    return {
        start: new Date(event[1][1][3]),
        end: new Date(event[1][2][3]),
        name: event[1][3][3],
        originalCalendar,
        teacher,
        location: event[1][4][3]
    };
}

export function formatApprenticeDayEvent(eventType: CalendarApprenticeEventType): string {
    switch (eventType) {
        case 'Cours': return "À l'école";
        case 'Entreprise': return "En entreprise";
        case 'FERIE': return "Jour férié youhou!";
        default: return eventType;
    }
}

export function findApprenticeDayEvent(date: Date, events: Calendar['events'][2]): CalendarApprenticeEvent | undefined {
    const event = events.find(event => {
        const dtstart = new Date(event[1][2][3]);
        return dtstart.toDateString() === date.toDateString();
    });

    if (!event) return undefined;

    return {
        type: event[1][0][3] as CalendarApprenticeEventType,
        start: new Date(event[1][2][3]),
        end: new Date(event[1][1][3]),
        description: event[1][3][3]
    };
}

export function findNextApprenticeDayEvent(date: Date, events: Calendar['events'][2], eventType: CalendarApprenticeEventType): CalendarApprenticeEvent | undefined {
    const filteredEvents = events.filter(e => e[1][0][3] === eventType);
    const nextEvent = filteredEvents.find(e => {
        const dtstart = new Date(e[1][2][3]);
        return dtstart > date;
    });

    if (!nextEvent) return undefined;

    return {
        type: nextEvent[1][0][3] as CalendarApprenticeEventType,
        start: new Date(nextEvent[1][2][3]),
        end: new Date(nextEvent[1][1][3]),
        description: nextEvent[1][3][3]
    };
}

export function mergeCalendars(calendars: Calendar[]): Calendar {
    const mergedEvents = calendars.flatMap(cal => cal.events[2]);

    mergedEvents.sort((a, b) => new Date(a[1][2][3]).getTime() - new Date(b[1][2][3]).getTime());

    return {
        ...calendars[0],
        events: [
            calendars[0].events[0],
            calendars[0].events[1],
            mergedEvents
        ]
    };
}

export function calculateCurrentCourse(calendar: Calendar): CalendarSchoolEvent | null {
    const now = new Date();
    const currentEvent = calendar.events[2].find(event => {
        const start = new Date(event[1][1][3]);
        const end = new Date(event[1][2][3]);
        return now >= start && now < end;
    });
    return currentEvent ? formatCalendarSchoolEvent(currentEvent) : null;
}

export function calculateNextCourse(calendar: Calendar): CalendarSchoolEvent | null {
    const now = new Date();
    const nextEvent = calendar.events[2].find(event => {
        const start = new Date(event[1][1][3]);
        return start > now;
    });
    return nextEvent ? formatCalendarSchoolEvent(nextEvent) : null;
}

export function calculateCurrentPeriod(calendar: Calendar): CalendarApprenticeEventType | null {
    const event = findApprenticeDayEvent(new Date(), calendar.events[2]);
    return event ? event.type : null;
}

export function calculateNextCompanyDay(calendar: Calendar): Date | null {
    const event = findNextApprenticeDayEvent(new Date(), calendar.events[2], 'Entreprise');
    return event ? event.start : null;
}

export function calculateNextSchoolDay(calendar: Calendar): Date | null {
    const event = findNextApprenticeDayEvent(new Date(), calendar.events[2], 'Cours');
    return event ? event.start : null;
}

export function getMonday(date: Date = new Date()): Date {
    const today = new Date(date);
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    return monday;
}

export function weekSchoolEvents(calendar: Calendar, date: Date = new Date()): WeekSchoolEvents {
    const currentWeekStart = getMonday(date);
    const currentWeekEnd = new Date(currentWeekStart);
    currentWeekEnd.setDate(currentWeekEnd.getDate() + 6);

    const nextWeekStart = new Date(currentWeekStart);
    nextWeekStart.setDate(nextWeekStart.getDate() + 7);
    const nextWeekEnd = new Date(nextWeekStart);
    nextWeekEnd.setDate(nextWeekEnd.getDate() + 6);

    const currentWeekEvents = calendar.events[2].filter(event => {
        const start = new Date(event[1][1][3]);
        return start >= date && start <= currentWeekEnd;
    });

    const nextWeekEvents = calendar.events[2].filter(event => {
        const start = new Date(event[1][1][3]);
        return start >= nextWeekStart && start <= nextWeekEnd;
    });

    const weekEvents = currentWeekEvents.length === 0 ? nextWeekEvents : currentWeekEvents;
    const weekStart = currentWeekEvents.length === 0 ? nextWeekStart : currentWeekStart;

    const monday = [] as CalendarSchoolEvent[];
    const tuesday = [] as CalendarSchoolEvent[];
    const wednesday = [] as CalendarSchoolEvent[];
    const thursday = [] as CalendarSchoolEvent[];
    const friday = [] as CalendarSchoolEvent[];
    const saturday = [] as CalendarSchoolEvent[];
    const sunday = [] as CalendarSchoolEvent[];

    weekEvents.forEach(event => {
        const start = new Date(event[1][1][3]);
        const day = start.getDay();
        switch (day) {
            case 1: monday.push(formatCalendarSchoolEvent(event)); break;
            case 2: tuesday.push(formatCalendarSchoolEvent(event)); break;
            case 3: wednesday.push(formatCalendarSchoolEvent(event)); break;
            case 4: thursday.push(formatCalendarSchoolEvent(event)); break;
            case 5: friday.push(formatCalendarSchoolEvent(event)); break;
            case 6: saturday.push(formatCalendarSchoolEvent(event)); break;
            case 0: sunday.push(formatCalendarSchoolEvent(event)); break;
        }
    });

    return {
        weekStart,
        monday,
        tuesday,
        wednesday,
        thursday,
        friday,
        saturday,
        sunday
    };
}