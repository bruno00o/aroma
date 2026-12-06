import { Metadata } from "next";
import ResetForm from "@/app/reset/reset-form";

export const metadata: Metadata = {
    title: "Nouveau mot de passe",
    description: "Choisis un nouveau mot de passe",
};

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    const { token } = await searchParams;

    return (
        <div className="flex items-center justify-center h-screen p-4">
            <ResetForm token={token ?? ""} />
        </div>
    );
}
