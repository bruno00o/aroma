import { useState } from "react"
import { useRouter } from 'next/navigation'
import { login } from '../actions'

export function useLoginForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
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
      } else {
        setSuccess(message)
        router.push('/dashboard')
      }
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.")
    } finally {
      setLoading(false)
    }
  }

  return { handleSubmit, error, success, loading }
}
