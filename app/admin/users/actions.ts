"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { APIError } from "better-auth/api";
import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/session";

export async function addUser(_: unknown, form: FormData) {
  await requireRole("admin");

  const name = String(form.get("name")).trim();
  const email = String(form.get("email")).trim();
  const password = String(form.get("password"));
  const role = form.get("role") === "instructor" ? "instructor" : "student";

  try {
    await auth.api.createUser({
      body: { name, email, password, role },
      headers: await headers(),
    });
  } catch (e) {
    const message = e instanceof APIError ? e.message : "Could not create the account.";
    return { ok: false, message, name, email };
  }

  revalidatePath("/admin/users");
  return { ok: true, message: `Account created for ${name}.`, name: "", email: "" };
}