type JCalPropertyType = 'text' | 'date-time' | 'integer';
type JCalPropertyValue = string | number;
type JCalProperty = [string, Record<string, unknown>, JCalPropertyType, JCalPropertyValue];

type ApprenticeEventProperty =
    | ['description', Record<string, unknown>, 'text', 'Cours' | 'Entreprise' | 'FERIE']
    | ['dtend', Record<string, unknown>, 'date-time', string]
    | ['dtstart', Record<string, unknown>, 'date-time', string]
    | ['summary', Record<string, unknown>, 'text', string]
    | ['uid', Record<string, unknown>, 'text', string];

type CourseEventProperty =
    | ['dtstamp', Record<string, unknown>, 'date-time', string]
    | ['dtstart', Record<string, unknown>, 'date-time', string]
    | ['dtend', Record<string, unknown>, 'date-time', string]
    | ['summary', Record<string, unknown>, 'text', string]
    | ['location', Record<string, unknown>, 'text', string]
    | ['description', Record<string, unknown>, 'text', string]
    | ['uid', Record<string, unknown>, 'text', string]
    | ['created', Record<string, unknown>, 'date-time', string]
    | ['last-modified', Record<string, unknown>, 'date-time', string]
    | ['sequence', Record<string, unknown>, 'integer', number];

type ApprenticeEvent = [
    'vevent',
    ApprenticeEventProperty[],
    []
];

type CourseEvent = [
    'vevent',
    CourseEventProperty[],
    []
];

export type CalendarEvent = ApprenticeEvent | CourseEvent;

type JCalCalendar = ['vcalendar', JCalProperty[], CalendarEvent[]];

export interface Calendar {
    apprentice: boolean;
    collectionId: string;
    collectionName: string;
    created: string;
    events: JCalCalendar;
    id: string;
    name: string;
    students: string[];
    updated: string;
    url: string;
}

export type CalendarApprenticeEventType = 'Cours' | 'Entreprise' | 'FERIE';

export interface CalendarApprenticeEvent {
    type: CalendarApprenticeEventType;
    start: Date;
    end: Date;
    description: string;
}

export interface CalendarSchoolEvent {
    start: Date;
    end: Date;
    name: string;
    originalCalendar: string;
    teacher: string;
    location: string;
}

export interface WeekSchoolEvents {
    weekStart: Date;
    monday: CalendarSchoolEvent[];
    tuesday: CalendarSchoolEvent[];
    wednesday: CalendarSchoolEvent[];
    thursday: CalendarSchoolEvent[];
    friday: CalendarSchoolEvent[];
    saturday: CalendarSchoolEvent[];
    sunday: CalendarSchoolEvent[];
}

export interface PreCalculatedData {
    mergedCalendars: Calendar | null;
    currentCourse: CalendarSchoolEvent | null;
    nextCourse: CalendarSchoolEvent | null;
    currentPeriod: CalendarApprenticeEventType | null;
    nextCompanyDay: Date | null;
    nextSchoolDay: Date | null;
}