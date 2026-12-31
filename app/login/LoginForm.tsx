"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [help, setHelp] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) {
      setLoading(false);
      return setError(error.message ?? "Could not log in. Try again.");
    }
    router.replace("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="email" className="mb-2 block font-semibold">Email Address</label>
        <input id="email" name="email" type="email" placeholder="name@company.com" autoComplete="username" required className={input} />
      </div>
      <div>
        <div className="mb-2 flex justify-between">
          <label htmlFor="password" className="font-semibold">Password</label>
          <button type="button" onClick={() => setHelp(!help)} className="text-sm text-blue-600">Forgot Password?</button>
        </div>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" required className={`${input} pr-16`} />
          <button type="button" onClick={() => setShow(!show)} className="absolute inset-y-0 right-4 text-sm text-slate-500">
            {show ? "Hide" : "Show"}
          </button>
        </div>
        {help && <p className="mt-2 text-sm text-slate-600">Ask your admin to reset your password.</p>}
      </div>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      <button disabled={loading} className="w-full rounded-lg bg-blue-600 py-3.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
        {loading ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}