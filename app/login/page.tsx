"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

async function handleSubmit() {
  setLoading(true);
  setError(false);

  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });

  if (res.ok) {
    window.location.href = "/";
  } else {
    setError(true);
    setLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-[#141414] flex flex-col items-center justify-center">
      {/* Logo */}
      <h1 className="text-[#e50914] text-6xl font-black tracking-tight mb-16">
        Her
      </h1>

      {/* Card */}
      <div className="flex flex-col items-center gap-4 w-full max-w-xs">
        <p className="text-white text-lg font-medium mb-2">
          This is only for you 🤍
        </p>

        <input
          type="password"
          placeholder="Enter your secret password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className={`w-full bg-[#222] text-white placeholder-gray-500 border rounded px-4 py-3 text-sm focus:outline-none focus:border-white transition-all ${
            error ? "border-[#e50914] animate-shake" : "border-[#444]"
          }`}
        />

        {error && (
          <p className="text-[#e50914] text-sm">
            Are you sure you're the right person? 🤔
          </p>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading || !password}
          className="w-full bg-[#e50914] hover:bg-[#c4070f] disabled:opacity-50 text-white font-semibold py-3 rounded transition-all"
        >
          {loading ? "Opening..." : "Come In 🤍"}
        </button>
      </div>
    </main>
  );
}
