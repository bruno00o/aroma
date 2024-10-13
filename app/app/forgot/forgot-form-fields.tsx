import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ForgotFormFields() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="email">Email</Label>
      <Input
        id="email"
        type="email"
        name="email"
        placeholder="shikamaru@konoha.com"
        required
      />
    </div>
  )
}
