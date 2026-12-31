"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { PASSWORD_MESSAGE, PASSWORD_REGEX } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

// Checks the caller is an admin and the target is not an admin
async function target(id: string) {
  await requireRole("admin");
  return prisma.user.findFirstOrThrow({ where: { id, role: { not: "admin" } } });
}
const done = (id: string, msg: string): never => redirect(`/admin/users/${id}?msg=${encodeURIComponent(msg)}`);

export async function saveDetails(id: string, form: FormData) {
  await target(id);
  const text = (k: string) => String(form.get(k) ?? "").trim();
  const data = { phone: text("phone"), branch: text("branch"), course: text("course"), batchId: text("batchId") || null, days: text("days") || null };
  if (!text("name") || !/^\d{10}$/.test(data.phone)) done(id, "Enter a name and a 10-digit number.");

  await prisma.user.update({ where: { id }, data: { name: text("name") } });
  await prisma.profile.upsert({ where: { userId: id }, update: data, create: { userId: id, ...data } });
  done(id, "Details saved.");
}

export async function toggleActive(id: string) {
  const user = await target(id);
  const options = { body: { userId: id }, headers: await headers() };
  if (user.isActive) await auth.api.banUser(options);
  else await auth.api.unbanUser(options);
  await prisma.user.update({ where: { id }, data: { isActive: !user.isActive } });
  done(id, user.isActive ? "Account deactivated." : "Account activated.");
}

export async function resetPassword(id: string, form: FormData) {
  await target(id);
  const newPassword = String(form.get("password"));
  if (!PASSWORD_REGEX.test(newPassword)) done(id, PASSWORD_MESSAGE);

  await auth.api.setUserPassword({ body: { userId: id, newPassword }, headers: await headers() });
  await prisma.user.update({ where: { id }, data: { mustChangePassword: true } });
  await prisma.session.deleteMany({ where: { userId: id } });
  done(id, "Password reset.");
}
