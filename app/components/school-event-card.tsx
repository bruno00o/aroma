import { CalendarSchoolEvent } from "@/types";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

function getBackgroundColor(event: CalendarSchoolEvent) {
    if (event.name.toLowerCase().includes('cm')) {
        return 'bg-[#D0F4DE]'
    } else if (event.name.toLowerCase().includes('td')) {
        return 'bg-[#FCF6BD]'
    } else if (event.name.toLowerCase().includes('tp')) {
        return 'bg-[#E4C1F9]'
    } else {
        return 'bg-background'
    }
}

export function SchoolEventCard({ event }: { event: CalendarSchoolEvent }) {
    return (
        <Card className={getBackgroundColor(event)}>
            <CardHeader className="pb-2">
                <CardTitle className="text-xl">{event.name}</CardTitle>
                <CardDescription>
                    <p className="font-semibold text-sm">{event.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {event.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    <p>{event.start.toLocaleDateString()}</p>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>{event.teacher}</p>
                <p>{event.location}</p>
            </CardContent>
        </Card>
    )
}