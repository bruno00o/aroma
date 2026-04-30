'use client'

import Link from "next/link"
import { SignupFormFields } from "./signup-form-fields"
import { SignupFormButtons } from "./signup-form-buttons"
import { SignupFormAlerts } from "./signup-form-alerts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useFormStatus } from 'react-dom'
import { useActionState } from 'react'
import { signup } from "@/app/lib/actions"

export default function SignupForm() {
  const [result, dispacth] = useActionState(signup, undefined)
  const { pending } = useFormStatus()

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl">S&apos;inscrire</CardTitle>
        <CardDescription>
          Entre tes informations pour créer un compte
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispacth} className="grid gap-4">
          <SignupFormFields />
          {result && <SignupFormAlerts result={result} />}
          <SignupFormButtons loading={pending} />
        </form>
        <div className="mt-4 text-center text-sm">
          Déjà un compte ?{" "}
          <Link href="/login" className="underline">
            Connecte-toi
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
