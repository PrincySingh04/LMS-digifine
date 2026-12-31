import type { Metadata } from "next";
import { redirect } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import { getSession } from "@/lib/session";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Log in", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await getSession()) redirect("/dashboard");

  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <SiteHeader showLogin={false} />
      <main className="mx-auto mt-10 max-w-md px-6 pb-10">
        <div className="rounded-2xl bg-white p-8 shadow-xl shadow-slate-200 ring-1 ring-slate-100">
          <h1 className="text-center text-3xl font-bold text-blue-600">Welcome Back</h1>
          <p className="mt-3 mb-8 text-center text-slate-600">Please enter your details to sign in</p>
          <LoginForm />
        </div>
      </main>
    </div>
  );
}