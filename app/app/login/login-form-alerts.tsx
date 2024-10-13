import { AlertCircle } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

interface LoginFormAlertsProps {
  error: string | null
  success: string | null
}

export function LoginFormAlerts({ error, success }: LoginFormAlertsProps) {
  return (
    <>
      {error &&
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Erreur</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      }
      {success &&
        <Alert variant="default">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Succès</AlertTitle>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      }
    </>
  )
}
