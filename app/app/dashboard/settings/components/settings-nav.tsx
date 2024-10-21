'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function SettingsNav() {
    const pathname = usePathname()

    return (
        <nav
            className="grid gap-4 text-sm text-muted-foreground"
            x-chunk="A sidebar navigation with links to general, security, integrations, support, organizations, and advanced settings."
            x-chunk-container="chunk-container after:right-0"
        >
            <Link href="/dashboard/settings" className={pathname === '/dashboard/settings' ? "font-semibold text-primary" : ''}>
                Compte
            </Link>
            <Link href="/dashboard/settings/calendars" className={pathname === '/dashboard/settings/calendars' ? "font-semibold text-primary" : ''}>
                Calendriers
            </Link>
            {/* <Link href="/dashboard/settings/themes" className={pathname === '/dashboard/settings/themes' ? "font-semibold text-primary" : ''}>
                Thèmes
            </Link> */}
        </nav>
    )
}