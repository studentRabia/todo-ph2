import { redirect } from "next/navigation";

export default function HomePage() {
  // In production, check auth state and redirect accordingly
  // For now, redirect to login
  redirect("/login");
}
