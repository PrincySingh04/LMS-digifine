import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

export default async function Dashboard() {
  await requireRole("admin");

  const [students, instructors, batches, inactive, recent] = await Promise.all([
    prisma.user.count({ where: { role: "student" } }),
    prisma.user.count({ where: { role: "instructor" } }),
    prisma.batch.count(),
    prisma.user.count({ where: { isActive: false } }),
    prisma.user.findMany({ where: { role: { not: "admin" } }, orderBy: { createdAt: "desc" }, take: 5 }),
  ]);
  const cards = [
    ["Total students", students, "/admin/students"],
    ["Total trainers", instructors, "/admin/trainers"],
    ["Batches", batches, "/admin/branches"],
    ["Deactivated accounts", inactive, "/admin/users?status=inactive"],
  ] as const;
  const button = "rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700";

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Admin Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, href]) => (
          <Link key={label} href={href} className="rounded-2xl border border-slate-200 p-6 hover:border-blue-600">
            <p className="text-slate-600">{label}</p>
            <p className="mt-3 text-3xl font-bold text-blue-600">{value}</p>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        <Link href="/admin/register/student" className={button}>Register Student</Link>
        <Link href="/admin/register/instructor" className={button}>Register Trainer</Link>
      </div>
      <section className="rounded-2xl border border-slate-200 p-6">
        <h2 className="mb-3 text-xl font-bold">Recently registered</h2>
        {recent.length === 0 && <p className="text-slate-600">No registrations yet.</p>}
        {recent.map((u) => (
          <Link key={u.id} href={`/admin/users/${u.id}`} className="flex justify-between gap-4 border-t border-slate-100 py-3">
            <span className="font-semibold">{u.name}</span>
            <span className="text-slate-600">{u.role}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
