"use client";

import { Header } from "@/components/layout/header";
import { mockUser } from "@/lib/mock-data";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // In production, user would come from auth context
  const user = mockUser;

  const handleLogout = () => {
    // In production, this would clear auth state and redirect
    console.log("Logout clicked");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
