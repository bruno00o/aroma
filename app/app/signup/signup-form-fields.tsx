import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SignupFormFields() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="first-name">Prénom</Label>
          <Input id="first-name" name="first-name" placeholder="Shikamaru" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="last-name">Nom</Label>
          <Input id="last-name" name="last-name" placeholder="Nara" required />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="username">Nom d&apos;utilisateur</Label>
        <Input
          id="username"
          name="username"
          placeholder="shikamaru"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="shikamaru@konoha.com"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Mot de passe</Label>
        <Input id="password" name="password" type="password" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Confirmer le mot de passe</Label>
        <Input id="password-confirm" name="password-confirm" type="password" required />
      </div>
    </>
  )
}
