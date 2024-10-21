import Link from "next/link"
import { AlertCircle } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

export function SignupFormAlerts({ result }: { result: { success: boolean, message: string } }) {
  return (
    <>
      {!result.success &&
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Erreur</AlertTitle>
          <AlertDescription>
            {result.message}
          </AlertDescription>
        </Alert>
      }
      {result.success &&
        <Alert variant="default">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Succès</AlertTitle>
          <AlertDescription>
            {result.message}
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
