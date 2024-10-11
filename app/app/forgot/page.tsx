import ForgotForm from "@/app/forgot/forgot-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mot de passe oublié",
    description: "Récupérez votre mot de passe",
};

export default async function ForgotPage() {
    return (
        <div className="flex items-center justify-center h-screen p-4">
            <ForgotForm />
        </div>
    );
}