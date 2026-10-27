import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight">
          Tooris
        </h1>
        <p className="text-xl text-muted-foreground">
          Secure Education Platform
        </p>
        <p className="text-sm text-gray-500">
          Status: Stage 1 Complete - {new Date().toLocaleDateString()}
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Link 
            href="/dashboard" 
            className="rounded-md bg-black px-6 py-2.5 text-white hover:bg-black/90"
          >
            Dashboard
          </Link>
          <Link 
            href="/courses" 
            className="rounded-md border px-6 py-2.5 hover:bg-gray-50"
          >
            Courses
          </Link>
        </div>
      </div>
    </main>
  );
}
