'use client'

import Link from "next/link"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ForgotFormAlerts } from "@/app/forgot/forgot-form-alerts"
import { resetPassword } from "@/app/lib/actions"

export default function ResetForm({ token }: { token: string }) {
  const [result, dispatch, pending] = useActionState(resetPassword, undefined)

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Nouveau mot de passe</CardTitle>
        <CardDescription>
          Choisis un nouveau mot de passe pour ton compte
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispatch} className="grid gap-4">
          <input type="hidden" name="token" value={token} />
          <div className="grid gap-2">
            <Label htmlFor="password">Mot de passe</Label>
            <Input id="password" name="password" type="password" minLength={8} maxLength={72} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password-confirm">Confirmer le mot de passe</Label>
            <Input id="password-confirm" name="password-confirm" type="password" minLength={8} maxLength={72} required />
          </div>
          {pending ? (
            <Button disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Une seconde...
            </Button>
          ) : (
            <Button type="submit" className="w-full" disabled={result?.success}>
              Modifier mon mot de passe
            </Button>
          )}
          {result && <ForgotFormAlerts result={result} />}
        </form>
        <div className="mt-4 text-center text-sm">
          Lien expiré ?{" "}
          <Link href="/forgot" className="underline">
            Refais une demande
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
