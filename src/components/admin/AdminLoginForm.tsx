"use client";

import { useState } from "react";

export function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }

      // Hard navigation ensures HttpOnly session cookie is immediately read by /admin
      window.location.assign("/admin");
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
          Admin Email
        </label>
        <input
          type="email"
          required
          autoComplete="email"
          suppressHydrationWarning
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@zevenly.com"
          className="w-full px-4 py-3 rounded-xl bg-white border border-[#CEC7BA] text-sm outline-none focus:border-[#D9541E]"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
          Password
        </label>
        <input
          type="password"
          required
          autoComplete="current-password"
          suppressHydrationWarning
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••••••"
          className="w-full px-4 py-3 rounded-xl bg-white border border-[#CEC7BA] text-sm outline-none focus:border-[#D9541E]"
        />
      </div>

      {error && (
        <p className="text-xs font-semibold text-[#AC3D12] bg-[#AC3D12]/10 p-3 rounded-xl">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full justify-center"
      >
        {loading ? "Signing in..." : "Sign in to Control Room"}
      </button>
    </form>
  );
}