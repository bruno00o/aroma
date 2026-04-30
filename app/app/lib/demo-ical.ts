type Slot = {
    day: 0 | 1 | 2 | 3 | 4;
    startHour: number;
    startMinute: number;
    endHour: number;
    endMinute: number;
    name: string;
    teacher: string;
    location: string;
};

type Timetable = {
    calendarName: string;
    slots: Slot[];
};

const PROMO: Timetable = {
    calendarName: 'Promo M2 INFO',
    slots: [
        { day: 0, startHour: 8, startMinute: 0, endHour: 10, endMinute: 0, name: 'CM Mathématiques', teacher: 'Mme Dupont', location: 'Amphi A' },
        { day: 0, startHour: 10, startMinute: 15, endHour: 12, endMinute: 15, name: 'CM Anglais', teacher: 'Mr Smith', location: 'Amphi B' },
        { day: 1, startHour: 8, startMinute: 0, endHour: 10, endMinute: 0, name: 'CM Algorithmique', teacher: 'Mr Martin', location: 'Amphi A' },
        { day: 2, startHour: 14, startMinute: 0, endHour: 16, endMinute: 0, name: 'CM Bases de données', teacher: 'Mme Bernard', location: 'Amphi A' },
        { day: 3, startHour: 8, startMinute: 0, endHour: 10, endMinute: 0, name: 'CM Réseaux', teacher: 'Mr Petit', location: 'Amphi A' },
    ],
};

const GROUP: Timetable = {
    calendarName: 'Groupe 3',
    slots: [
        { day: 0, startHour: 14, startMinute: 0, endHour: 16, endMinute: 0, name: 'TD Mathématiques', teacher: 'Mme Dupont', location: 'Salle 201' },
        { day: 1, startHour: 10, startMinute: 15, endHour: 12, endMinute: 15, name: 'TP Programmation', teacher: 'Mr Robert', location: 'Salle Info 1' },
        { day: 2, startHour: 8, startMinute: 0, endHour: 10, endMinute: 0, name: 'TP Algorithmique', teacher: 'Mr Martin', location: 'Salle Info 2' },
        { day: 3, startHour: 14, startMinute: 0, endHour: 16, endMinute: 0, name: 'TD Réseaux', teacher: 'Mr Petit', location: 'Salle 305' },
        { day: 4, startHour: 8, startMinute: 0, endHour: 12, endMinute: 0, name: 'TP Bases de données', teacher: 'Mme Bernard', location: 'Salle Info 1' },
    ],
};

const TIMETABLES: Record<string, Timetable> = { promo: PROMO, group: GROUP };

const PAST_WEEKS = 4;
const FUTURE_WEEKS = 16;

function pad(n: number): string {
    return n.toString().padStart(2, '0');
}

function formatDateTime(d: Date): string {
    return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

function formatStamp(d: Date): string {
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

function startOfWeek(d: Date): Date {
    const out = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const day = out.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    out.setDate(out.getDate() + diff);
    return out;
}

function escapeText(s: string): string {
    return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function generateDemoIcal(type: string, now: Date = new Date()): string | null {
    const timetable = TIMETABLES[type];
    if (!timetable) return null;

    const stamp = formatStamp(now);
    const monday0 = startOfWeek(now);
    const lines: string[] = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//aroma//demo//FR',
        'CALSCALE:GREGORIAN',
    ];

    for (let w = -PAST_WEEKS; w <= FUTURE_WEEKS; w++) {
        const weekMonday = new Date(monday0);
        weekMonday.setDate(weekMonday.getDate() + w * 7);

        for (const slot of timetable.slots) {
            const start = new Date(weekMonday);
            start.setDate(start.getDate() + slot.day);
            start.setHours(slot.startHour, slot.startMinute, 0, 0);
            const end = new Date(start);
            end.setHours(slot.endHour, slot.endMinute, 0, 0);

            const uid = `demo-${type}-w${w + PAST_WEEKS}-d${slot.day}-h${slot.startHour}@aroma.app`;
            const description = `${timetable.calendarName}\n${slot.teacher}`;

            lines.push(
                'BEGIN:VEVENT',
                `UID:${uid}`,
                `DTSTAMP:${stamp}`,
                `DTSTART:${formatDateTime(start)}`,
                `DTEND:${formatDateTime(end)}`,
                `SUMMARY:${escapeText(slot.name)}`,
                `LOCATION:${escapeText(slot.location)}`,
                `DESCRIPTION:${escapeText(description)}`,
                'END:VEVENT',
            );
        }
    }

    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
}
