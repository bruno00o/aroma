import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface SignupFormButtonsProps {
  loading: boolean
}

export function SignupFormButtons({ loading }: SignupFormButtonsProps) {
  return (
    <>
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
    </>
  )
}
