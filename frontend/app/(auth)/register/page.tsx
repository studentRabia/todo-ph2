"use client";

import { useRouter } from "next/navigation";
import { RegisterForm } from "@/components/forms/register-form";
import { authClient } from "@/lib/auth-client";
import type { RegisterFormData } from "@/hooks/use-form-validation";

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = async (credentials: RegisterFormData) => {
    try {
      // Call the real auth API
      const result = await authClient.signUp.email({
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
        callbackURL: "/tasks", // Redirect to tasks page after registration
      });

      if (result?.error) {
        throw new Error(result.error.message);
      }

      // Redirect to dashboard on successful registration
      router.push("/tasks");
    } catch (error) {
      console.error("Registration failed:", error);
      // In a real app, you'd show an error message to the user
    }
  };

  return (
    <>
      <h2 className="text-xl font-semibold text-gray-900 text-center mb-6">
        Create your account
      </h2>
      <RegisterForm onSubmit={handleRegister} />
    </>
  );
}
