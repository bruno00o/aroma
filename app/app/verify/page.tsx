import Link from "next/link";
import { Metadata } from "next";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { confirmEmail } from "@/app/lib/actions";

export const metadata: Metadata = {
    title: "Confirmation de l'email",
    description: "Confirme ton adresse email",
};

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    const { token } = await searchParams;
    const result = token
        ? await confirmEmail(token)
        : { success: false, message: "Ce lien de confirmation n'est pas valide" };

    return (
        <div className="flex items-center justify-center h-screen p-4">
            <Card className="mx-auto max-w-sm">
                <CardHeader>
                    <CardTitle className="text-2xl">
                        {result.success ? "Email confirmé" : "Confirmation impossible"}
                    </CardTitle>
                    <CardDescription>{result.message}</CardDescription>
                </CardHeader>
                <CardContent className="text-center text-sm">
                    <Link href={result.success ? "/login" : "/signup"} className="underline">
                        {result.success ? "Connecte-toi" : "Retour à l'inscription"}
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
