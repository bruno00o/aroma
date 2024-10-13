import { useState } from "react"
import { signup } from "@/app/actions"

export function useSignupForm() {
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

  return { handleSubmit, error, success, loading }
}
