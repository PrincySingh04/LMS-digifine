"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { APIError } from "better-auth/api";
import { auth } from "@/lib/auth";
import { BRANCHES, DAYS, SCHOOLS } from "@/lib/courses";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

export async function register(_: unknown, form: FormData) {
  await requireRole("admin");
  const values = Object.fromEntries(
    ["name", "phone", "email", "branch", "course", "days"].map((k) => [k, String(form.get(k) ?? "").trim()])
  );
  const { name, phone, email, branch, course, days } = values;
  const password = String(form.get("password"));
  const role = form.get("role") === "instructor" ? "instructor" : "student";
  const fail = (message: string) => ({ ok: false, message, values });

  if (!/^\d{10}$/.test(phone)) return fail("Enter a 10-digit contact number.");
  if (!BRANCHES.includes(branch) || !DAYS.includes(days) || !Object.values(SCHOOLS).flat().includes(course)) {
    return fail("Select branch, course and batch days.");
  }

  let userId = "";
  try {
    const { user } = await auth.api.createUser({ body: { name, email, password, role }, headers: await headers() });
    userId = user.id;
    const batch = role === "student"
      ? await prisma.batch.findFirst({ where: { branch, course, days }, orderBy: { startDate: "desc" } })
      : null;
    await prisma.profile.create({ data: { userId, phone, branch, course, days, batchId: batch?.id } });
  } catch (e) {
    if (userId) await prisma.user.delete({ where: { id: userId } });
    return fail(e instanceof APIError ? e.message : "Could not create the account.");
  }

  revalidatePath("/admin", "layout");
  return { ok: true, message: `${name} has been registered.`, values: {} as Record<string, string> };
}
