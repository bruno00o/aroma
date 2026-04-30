'use client'

import { Calendar, PreCalculatedData } from "@/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DashboardHeader } from "./dashboard-header";
import { CalendarsProvider } from "../contexts/calendars-context";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RecordModel } from "pocketbase";
import { FriendsProvider } from "../contexts/friends-context";
import { DemoProvider } from "../contexts/demo-context";
import { DemoBanner } from "./demo-banner";

interface DashboardLayoutProps {
    children: React.ReactNode;
    initialCalendars: Calendar[] | [];
    preCalculatedData: PreCalculatedData;
    isApprentice: boolean;
    isDemo: boolean;
    emptyStateMessage?: string | null;
    acceptedFriends: RecordModel[];
    pendingFriends: RecordModel[];
    requests: RecordModel[];
    acceptedBy: RecordModel[];
}

export function DashboardLayout({
    children,
    initialCalendars,
    preCalculatedData,
    isApprentice,
    isDemo,
    emptyStateMessage,
    acceptedFriends,
    pendingFriends,
    requests,
    acceptedBy,
}: DashboardLayoutProps) {
    const pathname = usePathname();

    if (pathname.startsWith("/dashboard/settings")) {
        return (
            <DemoProvider isDemo={isDemo}>
                <div className="flex min-h-screen w-full flex-col">
                    {isDemo && <DemoBanner />}
                    <FriendsProvider acceptedFriends={acceptedFriends} pendingFriends={pendingFriends} requests={requests} acceptedBy={acceptedBy}>
                        <DashboardHeader isApprentice={isApprentice} />
                        <CalendarsProvider
                            calendars={initialCalendars ?? []}
                            preCalculatedData={preCalculatedData}
                            isApprentice={isApprentice}
                        >
                            <main className="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 bg-muted/40 p-4 md:gap-8 md:p-10">
                                {children}
                            </main>
                        </CalendarsProvider>
                    </FriendsProvider>
                </div>
            </DemoProvider>
        )
    }

    if (!initialCalendars || preCalculatedData.mergedCalendars === null) {
        return (
            <DemoProvider isDemo={isDemo}>
                <div className="flex min-h-screen w-full flex-col">
                    {isDemo && <DemoBanner />}
                    <DashboardHeader isApprentice={isApprentice} />
                    <main className="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 bg-muted/40 p-4 md:gap-8 md:p-10">
                        <Card className="max-w-[450px]">
                            <CardHeader>
                                <CardTitle>{emptyStateMessage || "Une erreur est survenue lors des calculs sur les calendriers"}</CardTitle>
                                <CardDescription>
                                    Consulte les actions à entreprendre pour résoudre ce problème
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="list-disc list-inside">
                                    <li>Ajoute des calendriers à ton compte</li>
                                    <li>Assure toi que tes calendriers contiennent des événements</li>
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button>
                                    <Link href="/dashboard/settings/calendars">
                                        Paramètres
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    </main>
                </div>
            </DemoProvider>
        )
    }

    return (
        <DemoProvider isDemo={isDemo}>
            <div className="flex min-h-screen w-full flex-col">
                {isDemo && <DemoBanner />}
                <FriendsProvider acceptedFriends={acceptedFriends} pendingFriends={pendingFriends} requests={requests} acceptedBy={acceptedBy}>
                    <DashboardHeader isApprentice={isApprentice} />
                    <CalendarsProvider
                        calendars={initialCalendars}
                        preCalculatedData={preCalculatedData}
                        isApprentice={isApprentice}
                    >
                        <main className="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 bg-muted/40 p-4 md:gap-8 md:p-10">
                            {children}
                        </main>
                    </CalendarsProvider>
                </FriendsProvider>
            </div>
        </DemoProvider>
    );
}