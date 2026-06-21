"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "@/lib/auth-actions";
import { Loader2 } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/admin";
  const errorParam = params.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(
    errorParam === "not_authorized"
      ? "You don't have access to that page with this account."
      : null
  );
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const result = await signIn(email, password);
    setLoading(false);
    if (!result.success) {
      setError(result.error || "Login failed");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#060308] text-[#e8d9b5] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-bold text-[#c39c4b] tracking-[0.15em] mb-2">
            HASSET
          </h1>
          <p className="text-[#e8d9b5]/40 text-sm tracking-wide">Staff Sign In</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-6 space-y-4"
        >
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-md px-3 py-2">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[10px] text-[#c39c4b]/70 uppercase tracking-[0.1em] mb-2 font-semibold">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@hasset.com"
              className="w-full bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-[#e8d9b5] text-sm outline-none focus:border-[#c39c4b]/60 placeholder:text-[#e8d9b5]/20"
            />
          </div>

          <div>
            <label className="block text-[10px] text-[#c39c4b]/70 uppercase tracking-[0.1em] mb-2 font-semibold">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-[#e8d9b5] text-sm outline-none focus:border-[#c39c4b]/60 placeholder:text-[#e8d9b5]/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#c39c4b] text-[#060308] py-3 rounded-md font-bold tracking-wide hover:bg-[#d4ad5c] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="text-center text-[#e8d9b5]/30 text-xs mt-6">
          First time? Create the owner account in the Supabase dashboard, then sign in here and
          visit <code className="text-[#c39c4b]/50">/auth/setup</code>.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
