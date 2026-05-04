import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <main className="w-full max-w-3xl p-10 bg-white rounded-2xl shadow-lg text-center space-y-6">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-900">
          🚀 Debales AI
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600">
          Multi-tenant AI Assistant Platform
        </p>

        {/* Description */}
        <p className="text-sm text-gray-500">
          Build AI-powered sales and support assistants for multiple projects with real-time chat and analytics.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
          
          <Link
            href="/login"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Login
          </Link>

          <Link
            href="/techcorp/chat"
            className="px-6 py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
          >
            Try AI Chat
          </Link>

          <Link
            href="/techcorp/admin"
            className="px-6 py-3 rounded-lg border border-gray-300 text-gray-800 hover:bg-gray-100 transition"
          >
            Admin Dashboard
          </Link>

        </div>
      </main>
    </div>
  );
}