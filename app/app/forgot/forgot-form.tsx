'use client'

import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { forgotPassword } from "@/app/actions"
import { useState } from "react"
import { AlertCircle, Loader2 } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

export default function ForgotForm() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    try {
      setError(null)
      setSuccess(null)
      setLoading(true)

      const { success, message } = await forgotPassword(formData)

      if (!success) {
        throw new Error(message)
      } else {
        setSuccess(message)
      }
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer")
    } finally {
      setLoading(false)
    }
  }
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
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              name="email"
              placeholder="shikamaru@konoha.com"
              required
            />
          </div>
          {loading ? (
            <Button disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Une seconde...
            </Button>
          ) : (
            <Button type="submit" className="w-full">
              Réinitialiser mon mot de passe
            </Button>
          )}
          {error &&
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Erreur</AlertTitle>
              <AlertDescription>
                {error}
              </AlertDescription>
            </Alert>
          }
          {success &&
            <Alert variant="default">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Succès</AlertTitle>
              <AlertDescription>
                {success}
                <br />
                <Link href="/login" className="underline">
                  Connecte-toi
                </Link>
              </AlertDescription>
            </Alert>
          }
          {/* <Button variant="outline" className="w-full" type="button">
            Se connecter avec Google
          </Button> */}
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
