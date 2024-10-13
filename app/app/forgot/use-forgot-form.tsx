import { useState } from "react"
import { forgotPassword } from "@/app/actions"

export function useForgotForm() {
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

  return { handleSubmit, error, success, loading }
}
