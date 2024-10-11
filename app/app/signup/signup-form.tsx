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
import { signup } from "@/app/actions"
import { useState } from "react"
import { AlertCircle } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Loader2 } from "lucide-react"

export default function SignupForm() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    try {
      setError(null)
      setSuccess(null)
      setLoading(true)

      const password = formData.get("password") as string
      const passwordConfirm = formData.get("password-confirm") as string

      if (password !== passwordConfirm) {
        setError("Les mots de passe ne correspondent pas")
        return
      }

      const { success, message } = await signup(formData)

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
        <CardTitle className="text-xl">S&apos;inscrire</CardTitle>
        <CardDescription>
          Entre tes informations pour créer un compte
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="first-name">Prénom</Label>
              <Input id="first-name" name="first-name" placeholder="Shikamaru" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="last-name">Nom</Label>
              <Input id="last-name" name="last-name" placeholder="Nara" required />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="username">Nom d&apos;utilisateur</Label>
            <Input
              id="username"
              name="username"
              placeholder="shikamaru"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="shikamaru@konoha.com"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Mot de passe</Label>
            <Input id="password" name="password" type="password" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Confirmer le mot de passe</Label>
            <Input id="password-confirm" name="password-confirm" type="password" required />
          </div>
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
          {loading ? (
            <Button disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Une seconde...
            </Button>
          ) : (
            <Button type="submit" className="w-full">
              S&apos;inscrire
            </Button>
          )}

          {/* <Button variant="outline" className="w-full" type="button">
            S&apos;inscrire avec Google
          </Button> */}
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
