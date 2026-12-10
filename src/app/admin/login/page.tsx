"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next") || "/admin";
  const nextPath =
    rawNext.startsWith("/admin") && !rawNext.startsWith("//") && rawNext !== "/admin/login"
      ? rawNext
      : "/admin";

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || "Incorrect password. Please try again.");
      } else {
        router.replace(nextPath);
        router.refresh();
      }
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-toucan-charcoal via-[#062d2c] to-[#041f1e] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border-2 border-toucan-yellow/70 overflow-hidden">
        {/* Top Brand Header */}
        <div className="bg-toucan-charcoal text-white px-7 py-7 text-center border-b-4 border-toucan-yellow space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-toucan-yellow text-toucan-charcoal flex items-center justify-center font-black text-2xl shadow-md">
            T
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Tucan Holidays Admin
          </h1>
          <p className="text-xs text-toucan-yellow font-bold uppercase tracking-wider">
            Colombo &amp; London Operations Portal
          </p>
        </div>

        {/* Password Form */}
        <form onSubmit={handleSubmit} className="p-7 sm:p-8 space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block text-xs font-extrabold uppercase tracking-wider text-toucan-charcoal"
            >
              Admin Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoFocus
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter operations password"
                className="w-full pl-4 pr-16 py-3 rounded-xl border border-gray-300 text-sm font-semibold text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500 hover:text-toucan-charcoal cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm shadow-md transition-colors cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Verifying..." : "🔒 Sign In to Admin Portal"}
          </button>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>Session stays signed in for 7 days</span>
            <Link href="/" className="font-bold text-toucan-green hover:underline">
              ← Public Site
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-toucan-charcoal flex items-center justify-center text-sm font-bold text-white/70">
          Loading Admin Portal...
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
