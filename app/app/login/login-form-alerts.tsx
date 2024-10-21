import { AlertCircle } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

export function LoginFormAlerts({ result }: { result: { success: boolean, message: string } }) {
  return (
    <>
      {result.message &&
        <Alert variant={result.success ? "default" : "destructive"}>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{result.success ? "Succès" : "Erreur"}</AlertTitle>
          <AlertDescription>{result.message}</AlertDescription>
        </Alert>
      }
    </>
  )
}
