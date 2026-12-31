"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await authClient.signOut();
    router.replace("/login");
  }

  return (
    <button onClick={logout} className="rounded-md bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700">
      Log out
    </button>
  );
}