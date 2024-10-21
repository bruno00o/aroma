import { CalendarSchoolEvent } from "@/types";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils";
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { usePathname } from 'next/navigation';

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

function formatDate(date: Date) {
    return date.toLocaleString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'UTC'  // Assurez-vous que c'est le bon fuseau horaire
    });
}

export function SchoolEventCard({ event }: { event: CalendarSchoolEvent }) {
    const formattedDate = event.start.toISOString().split('T')[0];

    const Content = (
        <Card className={cn(getBackgroundColor(event), 'text-[#0D0D0D]')}>
            <CardHeader className="pb-2">
                <CardTitle className="text-xl">
                    {event.name}
                </CardTitle>
                <CardDescription className="flex flex-col">
                    <span className="font-semibold text-sm">
                        {formatDate(event.start)} - {formatDate(event.end)}
                    </span>
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col">
                <span>{event.teacher}</span>
                <span>{event.location}</span>
            </CardContent>
        </Card>
    );

    return (
        <ClientSideLink formattedDate={formattedDate}>
            {Content}
        </ClientSideLink>
    );
}

const ClientSideLink = dynamic(() => Promise.resolve(({ children, formattedDate }: { children: React.ReactNode, formattedDate: string }) => {
    const pathname = usePathname();
    const isCalendarPage = pathname === '/dashboard/school/calendar';

    if (isCalendarPage) {
        return <>{children}</>;
    }

    return (
        <Link href={`/dashboard/school/calendar?date=${formattedDate}`}>
            {children}
        </Link>
    );
}), { ssr: false });