'use client'

import Link from "next/link"
import { useForgotForm } from "./use-forgot-form"
import { ForgotFormFields } from "./forgot-form-fields"
import { ForgotFormButtons } from "./forgot-form-buttons"
import { ForgotFormAlerts } from "./forgot-form-alerts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ForgotForm() {
  const { handleSubmit, error, success, loading } = useForgotForm()

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Mot de passe oublié ?</CardTitle>
        <CardDescription>
          Entre ton email pour réinitialiser ton mot de passe
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <ForgotFormFields />
          <ForgotFormButtons loading={loading} />
          <ForgotFormAlerts error={error} success={success} />
        </form>
        <div className="mt-4 text-center text-sm">
          Tu te souviens de ton mot de passe ?{" "} <br />
          <Link href="/login" className="underline">
            Connecte-toi
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}