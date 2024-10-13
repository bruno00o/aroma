import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface LoginFormButtonsProps {
  loading: boolean
}

export function LoginFormButtons({ loading }: LoginFormButtonsProps) {
  return (
    <>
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
    </>
  )
}
