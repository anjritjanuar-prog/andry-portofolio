"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("Private works desk.");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("Checking key...");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    const data = (await response.json()) as { message?: string };

    if (!response.ok) {
      setIsSubmitting(false);
      setStatus(data.message ?? "Login gagal.");
      return;
    }

    window.location.href = "/admin/works";
  };

  return (
    <form onSubmit={login} className="mt-12 max-w-xl border-t border-black pt-4 md:mt-16">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase md:text-xs">
        <span>Admin key</span>
        <span>{status}</span>
      </div>

      <label className="mt-8 grid gap-2 font-mono text-[10px] uppercase">
        Password
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          type="password"
          autoComplete="current-password"
          autoFocus
          className="border border-black bg-transparent px-4 py-4 text-base font-bold normal-case outline-none transition-colors focus:bg-black focus:text-white"
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting || !password}
        className="mt-4 w-full border border-black bg-black px-4 py-4 font-mono text-xs uppercase text-white transition-colors hover:bg-[#d7ff38] hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isSubmitting ? "Entering" : "Enter admin"}
      </button>
    </form>
  );
}
