'use client'

import Link from "next/link"
import { useSignupForm } from "./use-signup-form"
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

export default function SignupForm() {
  const { handleSubmit, error, success, loading } = useSignupForm()

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl">S&apos;inscrire</CardTitle>
        <CardDescription>
          Entre tes informations pour créer un compte
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <SignupFormFields />
          <SignupFormAlerts error={error} success={success} />
          <SignupFormButtons loading={loading} />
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
