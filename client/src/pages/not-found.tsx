import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex mb-4 gap-2 items-center">
          <AlertCircle className="h-6 w-6 text-red-500" />
          <h1 className="text-xl font-bold text-gray-900">Page Not Found</h1>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          The page you're looking for doesn't exist.
        </p>
        <Link href="/games" className="text-blue-500 text-sm font-bold" data-testid="link-home">
          Go to Games
        </Link>
      </div>
    </div>
  );
}
