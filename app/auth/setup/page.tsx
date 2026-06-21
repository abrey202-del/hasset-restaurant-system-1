"use client";

import { useState } from "react";
import { runStaffSetup } from "@/lib/auth-actions";
import { Loader2, Copy, Check } from "lucide-react";

interface StaffResult {
  email: string;
  role: string;
  status: "created" | "already_exists" | "error";
  password: string | null;
  message?: string;
}

export default function SetupPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<StaffResult[] | null>(null);
  const [promotedOwner, setPromotedOwner] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  async function handleRun() {
    setLoading(true);
    setError(null);
    const res = await runStaffSetup();
    setLoading(false);
    if (!res.success) {
      setError(res.error || "Setup failed");
      return;
    }
    setResults(res.staff as StaffResult[]);
    setPromotedOwner(Boolean(res.promotedCallerToOwner));
  }

  function copy(text: string) {
    navigator.clipboard?.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="min-h-screen bg-[#060308] text-[#e8d9b5] px-4 py-12">
      <div className="max-w-lg mx-auto">
        <h1 className="font-serif text-2xl font-bold text-[#c39c4b] mb-2">Staff Account Setup</h1>
        <p className="text-[#e8d9b5]/50 text-sm mb-8">
          Run this once. It creates the cashier, kitchen, and bar accounts with random passwords
          shown only this one time — save them now.
        </p>

        {!results && (
          <button
            onClick={handleRun}
            disabled={loading}
            className="w-full bg-[#c39c4b] text-[#060308] py-3 rounded-md font-bold tracking-wide hover:bg-[#d4ad5c] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Creating staff accounts...
              </>
            ) : (
              "Create Staff Accounts"
            )}
          </button>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-md px-3 py-2 mt-4">
            {error}
          </div>
        )}

        {results && (
          <div className="space-y-3 mt-4">
            {promotedOwner && (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm rounded-md px-3 py-2">
                Your account has been set as the Owner.
              </div>
            )}
            {results.map((r) => (
              <div
                key={r.email}
                className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-md p-4"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-[#e8d9b5]">{r.email}</span>
                  <span className="text-[10px] uppercase tracking-wide text-[#c39c4b]/70">
                    {r.role}
                  </span>
                </div>
                {r.status === "created" && r.password && (
                  <div className="flex items-center gap-2 mt-2">
                    <code className="bg-[#060308] border border-[#c39c4b]/30 rounded px-2 py-1 text-sm text-[#c39c4b] flex-1">
                      {r.password}
                    </code>
                    <button
                      onClick={() => copy(r.password!)}
                      className="p-2 bg-[#c39c4b]/10 rounded hover:bg-[#c39c4b]/20 transition-colors"
                    >
                      {copied === r.password ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-[#c39c4b]" />
                      )}
                    </button>
                  </div>
                )}
                {r.status === "already_exists" && (
                  <p className="text-[#e8d9b5]/40 text-xs mt-1">
                    Already exists — password unchanged.
                  </p>
                )}
                {r.status === "error" && (
                  <p className="text-red-400 text-xs mt-1">{r.message}</p>
                )}
              </div>
            ))}
            <p className="text-[#e8d9b5]/30 text-xs text-center pt-2">
              These passwords won&apos;t be shown again. Have each staff member sign in and you
              should set up password resets via Supabase Auth if they need to change it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
