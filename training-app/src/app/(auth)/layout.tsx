export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-h1 text-navy-900">Training Authoring</h1>
          <p className="mt-2 text-small text-neutral-700">
            AI-powered training content creation
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
