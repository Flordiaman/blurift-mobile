import { useState } from "react";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { login, register, needsSetup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isSetup = needsSetup;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (isSetup) {
        await register(email, password);
      } else {
        await login(email, password);
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1
            className="font-black text-4xl tracking-tighter text-blue-500"
            style={{ fontFamily: "Permanent Marker, cursive" }}
            data-testid="text-app-title"
          >
            BLURIFT
          </h1>
          <p className="text-gray-400 font-mono text-xs tracking-widest uppercase mt-2">
            {isSetup ? "CREATE ADMIN ACCOUNT" : "SIGN IN"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg"
              data-testid="text-error"
            >
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-sm"
              placeholder="admin@blurift.local"
              required
              data-testid="input-email"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-sm"
              placeholder="Min 8 characters"
              required
              minLength={8}
              data-testid="input-password"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-black text-white font-bold py-3 px-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50"
            data-testid="button-submit"
          >
            {submitting ? "..." : isSetup ? "CREATE ADMIN" : "SIGN IN"}
          </button>

          {isSetup && (
            <p className="text-center text-xs text-gray-400 mt-4">
              First user becomes the admin. All other accounts are created by admin.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
