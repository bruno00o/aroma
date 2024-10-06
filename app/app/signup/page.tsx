import SignupForm from "@/components/authentication-03";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inscription",
  description: "Créez un compte pour accéder à l'application",
};

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center h-screen p-4">
      <SignupForm />
    </div>
  );
}