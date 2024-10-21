import { CalendarSchoolEvent } from "@/types";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { Suspense } from "react";
import { cn } from "@/lib/utils";

function getBackgroundColor(event: CalendarSchoolEvent) {
    if (event.name.toLowerCase().includes('cm')) {
        return 'bg-[#fcd7e5]'
    } else if (event.name.toLowerCase().includes('td')) {
        return 'bg-[#FCF6BD]'
    } else if (event.name.toLowerCase().includes('tp')) {
        return 'bg-[#E4C1F9]'
    } else {
        return 'bg-[#ccfcfb]'
    }
}

export function SchoolEventCard({ event }: { event: CalendarSchoolEvent }) {
    const pathname = usePathname();
    const isCalendarPage = pathname === '/dashboard/school/calendar';
    const formattedDate = event.start.toISOString().split('T')[0];

    const Content = (
        <Card className={cn(getBackgroundColor(event), 'text-[#0D0D0D]')}>
            <CardHeader className="pb-2">
                <CardTitle className="text-xl">
                    {event.name}
                </CardTitle>
                <Suspense>
                    <CardDescription className="flex flex-col">
                        <span className="font-semibold text-sm">
                            {event.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {event.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span>{event.start.toLocaleDateString()}</span>
                    </CardDescription>
                </Suspense>
            </CardHeader>
            <CardContent className="flex flex-col">
                <span>{event.teacher}</span>
                <span>{event.location}</span>
            </CardContent>
        </Card>
    );

    if (isCalendarPage) {
        return Content;
    }

    return (
        <Link href={`/dashboard/school/calendar?date=${formattedDate}`}>
            {Content}
        </Link>
    );
}