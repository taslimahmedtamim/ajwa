"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LockKeyhole } from "lucide-react";

export default function LoginForm({ demoMode }: { demoMode: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const form = new FormData(event.currentTarget);
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const data = await response.json();
      if (!response.ok) setError(data.error ?? "Unable to sign in");
      else router.push("/admin");
    } catch {
      setError("Unable to sign in. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f9f8] px-5">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-[#e3eceb] bg-white p-8 shadow-[0_24px_70px_rgba(40,94,103,.12)]">
        <div className="flex items-center gap-3">
          <Image src="/ajwa-logo.png" alt="" width={56} height={56} className="h-14 w-14 rounded-xl object-cover" />
          <div><h1 className="text-xl font-bold text-[#285e67]">Ajwa Diagnostic Center</h1><p className="text-sm text-slate-500">Secure staff login</p></div>
        </div>
        {demoMode && <p className="mt-5 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">Demo login: <strong>admin@ajwa.test</strong> / <strong>Admin@123</strong></p>}
        {error && <div role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        <label className="mt-7 block text-sm font-bold">Email<input name="email" type="email" required className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3" placeholder="admin@ajwa.test" /></label>
        <label className="mt-4 block text-sm font-bold">Password<div className="mt-2 flex items-center rounded-lg border border-slate-300 px-3"><LockKeyhole size={17} className="text-slate-400" /><input name="password" type="password" required className="w-full px-3 py-3 outline-none" /></div></label>
        <button disabled={loading} className="mt-6 w-full rounded-xl bg-[#337480] py-3.5 font-bold text-white transition hover:bg-[#285e67] disabled:opacity-60">{loading ? "Signing in..." : "Sign In"}</button>
      </form>
    </main>
  );
}
