'use client'

import Link from "next/link"
import { LoginFormFields } from "./login-form-fields"
import { LoginFormButtons } from "./login-form-buttons"
import { LoginFormAlerts } from "./login-form-alerts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useFormStatus } from 'react-dom'
import { login } from "@/app/lib/actions"
import { useActionState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginForm() {
  const router = useRouter()
  const [result, dispacth] = useActionState(login, undefined)
  const { pending } = useFormStatus()

  useEffect(() => {
    if (result?.success) {
      router.push('/dashboard')
    }
  }, [result, router])

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Connexion</CardTitle>
        <CardDescription>
          Entre tes informations pour te connecter
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={dispacth} className="grid gap-4">
          <LoginFormFields />
          <LoginFormButtons loading={pending} />
          {result && <LoginFormAlerts result={result} />}
        </form>
        <div className="mt-4 text-center text-sm">
          Pas encore de compte ?{" "}
          <Link href="/signup" className="underline">
            Inscris-toi
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
