import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface ForgotFormButtonsProps {
  loading: boolean
}

export function ForgotFormButtons({ loading }: ForgotFormButtonsProps) {
  return (
    <>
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
    </>
  )
}
