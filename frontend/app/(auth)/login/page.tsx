"use client";

import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/forms/login-form";
import { authClient } from "@/lib/auth-client";
import type { LoginFormData } from "@/hooks/use-form-validation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = async (credentials: LoginFormData) => {
    try {
      // Call the real auth API
      const result = await authClient.signIn.email({
        email: credentials.email,
        password: credentials.password,
        callbackURL: "/tasks", // Redirect to tasks page after login
      });

      if (result?.error) {
        throw new Error(result.error.message);
      }

      // Redirect to dashboard on successful login
      router.push("/tasks");
    } catch (error) {
      console.error("Login failed:", error);
      // In a real app, you'd show an error message to the user
    }
  };

  return (
    <>
      <h2 className="text-xl font-semibold text-gray-900 text-center mb-6">
        Welcome back
      </h2>
      <LoginForm onSubmit={handleLogin} />
    </>
  );
}
