import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireRole(role: "admin" | "instructor" | "student") {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.user.role !== role) redirect("/dashboard");
  return session;
}
