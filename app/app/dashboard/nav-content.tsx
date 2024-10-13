'use client'

import { Building, House, School/* , Settings, Users */ } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";


interface NavItem {
    name: string;
    href: string;
    icon: React.ReactNode;
    variant: "secondary" | "ghost";
}


export function NavContent({ isApprentice }: { isApprentice: boolean }) {
    const pathname = usePathname();

    const nav: NavItem[] = [
        {
            name: "Accueil",
            href: "/dashboard",
            icon: <House className="mr-2 h-4 w-4" />,
            variant: pathname === "/dashboard" ? "secondary" : "ghost",
        },
        {
            name: "École",
            href: "/dashboard/school",
            icon: <School className="mr-2 h-4 w-4" />,
            variant: pathname.startsWith("/dashboard/school") ? "secondary" : "ghost",
        },
        /* {
            name: "Amis",
            href: "/dashboard/friends",
            icon: <Users className="mr-2 h-4 w-4" />,
            variant: pathname.startsWith("/dashboard/friends") ? "secondary" : "ghost",
        },
        {
            name: "Paramètres",
            href: "/dashboard/settings",
            icon: <Settings className="mr-2 h-4 w-4" />,
            variant: pathname.startsWith("/dashboard/settings") ? "secondary" : "ghost",
        }, */
    ]

    if (isApprentice) {
        nav.splice(2, 0, {
            name: "Entreprise",
            href: "/dashboard/apprentice",
            icon: <Building className="mr-2 h-4 w-4" />,
            variant: pathname.startsWith("/dashboard/apprentice") ? "secondary" : "ghost",
        });
    }

    return (
        <>
            <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold w-[32px] h-[32px] mr-4 mb-4 md:mb-0"
            >
                <Image src={`/favicon.svg`} alt="Logo Aroma" width="32" height="32" />
                <span className="sr-only">Aroma</span>
            </Link>
            {nav.map((item, index) => (
                <Link href={item.href} key={index}>
                    <Button asChild variant={item.variant}>
                        <span className="flex items-center">
                            {item.icon}
                            {item.name}
                        </span>
                    </Button>
                </Link>
            ))}
        </>
    )
}