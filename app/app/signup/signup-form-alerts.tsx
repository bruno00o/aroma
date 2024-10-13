import Link from "next/link"
import { AlertCircle } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

interface SignupFormAlertsProps {
  error: string | null
  success: string | null
}

export function SignupFormAlerts({ error, success }: SignupFormAlertsProps) {
  return (
    <>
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
    </>
  )
}
