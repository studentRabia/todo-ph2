export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-[400px] space-y-8">
        {/* Logo/Brand */}
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-gray-900">Todo</h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your tasks with ease
          </p>
        </div>

        {/* Auth form container */}
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-card sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
