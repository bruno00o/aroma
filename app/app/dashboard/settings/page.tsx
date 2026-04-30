import { cookies } from "next/headers";
import { GlobalSettings } from "./components/global-settings";
import InstallPrompt from "./components/install-app";

export default async function Settings() {
    const cookie = (await cookies()).get('pb_auth');
    const { model } = JSON.parse(cookie!.value);

    return (
        <>
            {/* <Card>
                <CardHeader>
                    <CardTitle>Partage d&apos;emploi du temps</CardTitle>
                    <CardDescription>
                        Partage ton emploi du temps avec des personnes non inscrites sur Aroma
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex items-center space-x-2">
                        <Switch id="share" />
                        <Label htmlFor="share">Activer le partage d&apos;emploi du temps</Label>
                    </div>
                    <div className="space-y-2">
                        <Link href="#">Lien de partage</Link>
                    </div>
                </CardContent>
            </Card> */}
            <InstallPrompt />
            <GlobalSettings model={model} />
            {/* <Card>
                <CardHeader>
                    <CardTitle>Photo de profil</CardTitle>
                    <CardDescription>
                        Change ta photo de profil pour que tes amis te reconnaissent !
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="flex flex-col gap-4">
                        <Input type="file" />
                    </form>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button>Sauvegarder</Button>
                </CardFooter>
            </Card> */}
        </>
    );
}