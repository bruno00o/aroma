import ICAL from 'ical.js';
import { Calendar, CalendarApprenticeEvent, CalendarApprenticeEventType, CalendarSchoolEvent, WeekSchoolEvents } from '@/types';

function getICALComponent(calendar: Calendar): ICAL.Component {
    return new ICAL.Component(calendar.events);
}

function formatCalendarSchoolEvent(vevent: ICAL.Component): CalendarSchoolEvent {
    const event = new ICAL.Event(vevent);
    const description = vevent.getFirstPropertyValue('description') as string;
    const [originalCalendar = '', teacher = ''] = (description || '').trim().split('\n');

    return {
        start: event.startDate.toJSDate(),
        end: event.endDate.toJSDate(),
        name: event.summary,
        originalCalendar,
        teacher,
        location: vevent.getFirstPropertyValue('location') as string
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

export function findApprenticeDayEvent(date: Date, calendar: Calendar): CalendarApprenticeEvent | undefined {
    const icalComponent = getICALComponent(calendar);
    const vevents = icalComponent.getAllSubcomponents('vevent');
    const event = vevents.find(vevent => {
        const eventObj = new ICAL.Event(vevent);
        return eventObj.startDate.toJSDate().toDateString() === date.toDateString();
    });

    if (!event) return undefined;

    return {
        type: event.getFirstPropertyValue('description') as CalendarApprenticeEventType,
        start: new ICAL.Event(event).startDate.toJSDate(),
        end: new ICAL.Event(event).endDate.toJSDate(),
        description: event.getFirstPropertyValue('summary') as string
    };
}

export function findNextApprenticeDayEvent(date: Date, calendar: Calendar, eventType: CalendarApprenticeEventType): CalendarApprenticeEvent | undefined {
    const icalComponent = getICALComponent(calendar);
    const vevents = icalComponent.getAllSubcomponents('vevent');
    const filteredEvents = vevents.filter(e =>
        e.getFirstPropertyValue('description') === eventType
    );

    const nextEvent = filteredEvents.find(e => {
        const eventObj = new ICAL.Event(e);
        return eventObj.startDate.toJSDate() > date;
    });

    if (!nextEvent) return undefined;

    return {
        type: nextEvent.getFirstPropertyValue('description') as CalendarApprenticeEventType,
        start: new ICAL.Event(nextEvent).startDate.toJSDate(),
        end: new ICAL.Event(nextEvent).endDate.toJSDate(),
        description: nextEvent.getFirstPropertyValue('summary') as string
    };
}

export function mergeCalendars(calendars: Calendar[]): Calendar {
    const icalComponents = calendars.map(cal => getICALComponent(cal));

    const mergedCalendar = new ICAL.Component(['vcalendar', [], []]);

    const allEvents = icalComponents.flatMap(cal =>
        cal.getAllSubcomponents('vevent')
    );

    allEvents.sort((a, b) => {
        const dateA = new ICAL.Event(a).startDate.toJSDate().getTime();
        const dateB = new ICAL.Event(b).startDate.toJSDate().getTime();
        return dateA - dateB;
    });

    allEvents.forEach(event => {
        mergedCalendar.addSubcomponent(event);
    });

    return {
        ...calendars[0],
        events: mergedCalendar.toJSON()
    };
}

export function calculateCurrentCourse(calendar: Calendar): CalendarSchoolEvent | null {
    const now = new Date();
    const icalComponent = getICALComponent(calendar);
    const vevents = icalComponent.getAllSubcomponents('vevent');

    const currentEvent = vevents.find(event => {
        const icalEvent = new ICAL.Event(event);
        const start = icalEvent.startDate.toJSDate();
        const end = icalEvent.endDate.toJSDate();
        return now >= start && now < end;
    });

    return currentEvent ? formatCalendarSchoolEvent(currentEvent) : null;
}

export function calculateNextCourse(calendar: Calendar): CalendarSchoolEvent | null {
    const now = new Date();
    const icalComponent = getICALComponent(calendar);
    const vevents = icalComponent.getAllSubcomponents('vevent');

    const nextEvent = vevents.find(event => {
        const icalEvent = new ICAL.Event(event);
        return icalEvent.startDate.toJSDate() > now;
    });

    return nextEvent ? formatCalendarSchoolEvent(nextEvent) : null;
}

export function calculateCurrentPeriod(calendar: Calendar): CalendarApprenticeEventType | null {
    const event = findApprenticeDayEvent(new Date(), calendar);
    return event ? event.type : null;
}

export function calculateNextCompanyDay(calendar: Calendar): Date | null {
    const event = findNextApprenticeDayEvent(new Date(), calendar, 'Entreprise');
    return event ? event.start : null;
}

export function calculateNextSchoolDay(calendar: Calendar): Date | null {
    const event = findNextApprenticeDayEvent(new Date(), calendar, 'Cours');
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

    const icalComponent = getICALComponent(calendar);
    const vevents = icalComponent.getAllSubcomponents('vevent');
    const weekEvents = vevents.filter(event => {
        const icalEvent = new ICAL.Event(event);
        const start = icalEvent.startDate.toJSDate();
        return start >= currentWeekStart && start <= currentWeekEnd;
    });

    const days = Array.from({ length: 7 }, () => [] as CalendarSchoolEvent[]);

    weekEvents.forEach(event => {
        const icalEvent = new ICAL.Event(event);
        const start = icalEvent.startDate.toJSDate();
        const day = start.getDay();
        const index = day === 0 ? 6 : day - 1;
        days[index].push(formatCalendarSchoolEvent(event));
    });

    return {
        weekStart: currentWeekStart,
        monday: days[0],
        tuesday: days[1],
        wednesday: days[2],
        thursday: days[3],
        friday: days[4],
        saturday: days[5],
        sunday: days[6]
    };
}