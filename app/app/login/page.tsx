import LoginForm from "@/app/login/login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connectez-vous à votre compte",
};

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center h-screen p-4">
      <LoginForm />
    </div>
  );
}