import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LoginFormFields() {
    return (
        <>
            <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="email@mail.com"
                    required
                />
            </div>
            <div className="grid gap-2">
                <div className="flex items-center">
                    <Label htmlFor="password">Mot de passe</Label>
                    <Link href="/forgot" className="ml-auto inline-block text-sm underline" tabIndex={-1}>
                        Mot de passe oublié ?
                    </Link>
                </div>
                <Input id="password" name="password" type="password" required />
            </div>
        </>
    )
}
