import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function ThemesSettings() {
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Choix du thème</CardTitle>
                    <CardDescription>
                        Personnalise l&apos;apparence de l&apos;application
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="lastname">Nom d&apos;utilisateur</Label>
                            <Input id="username" placeholder="Nom d&apos;utilisateur" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="firstname">Prénom</Label>
                            <Input id="firstname" placeholder="Prénom" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastname">Nom</Label>
                            <Input id="lastname" placeholder="Nom" />
                        </div>
                        {/* <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Email" />
                    </div> */}
                    </form>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Sauvegarder</Button>
                </CardFooter>
            </Card>
        </>
    );
}