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
import { login } from "@/app/actions"
import { useState } from "react"
import { AlertCircle, Loader2 } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

export default function LoginForm() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    try {
      setError(null)
      setLoading(true)

      const { success, message } = await login(formData)

      if (!success) {
        setError(message)
      }
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Connexion</CardTitle>
        <CardDescription>
          Entre tes informations pour te connecter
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
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Mot de passe</Label>
              <Link href="/forgot" className="ml-auto inline-block text-sm underline">
                Mot de passe oublié ?
              </Link>
            </div>
            <Input id="password" name="password" type="password" required />
          </div>
          {loading ? (
            <Button disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Une seconde...
            </Button>
          ) : (
            <Button type="submit" className="w-full">
              Se connecter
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
          {/* <Button variant="outline" className="w-full" type="button">
            Se connecter avec Google
          </Button> */}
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
