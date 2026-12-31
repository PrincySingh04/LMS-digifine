import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

export default async function Trainer({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("admin");
  const { id } = await params;
  const user = await prisma.user.findFirst({
    where: { id, role: "instructor" },
    include: { profile: true, batches: { include: { _count: { select: { students: true } } }, orderBy: { startDate: "desc" } } },
  });
  if (!user) notFound();
  const now = new Date();
  const groups = [
    ["Ongoing batches", user.batches.filter((b) => b.startDate <= now)],
    ["Upcoming batches", user.batches.filter((b) => b.startDate > now)],
  ] as const;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{user.name}</h1>
      <p className="text-slate-600">{user.profile?.course}, {user.profile?.branch}<br />{user.email}, {user.profile?.phone}</p>
      <Link href={`/admin/users/${id}`} className="font-semibold text-blue-600">Edit profile</Link>
      {groups.map(([title, list]) => (
        <section key={title}>
          <h2 className="mb-3 text-xl font-bold">{title}</h2>
          {list.length === 0 && <p className="text-slate-600">None yet.</p>}
          {list.map((b) => (
            <div key={b.id} className="mb-3 rounded-2xl border border-slate-200 p-5">
              <p className="font-bold text-blue-600">{b.name}</p>
              <p>{b.course}</p>
              <p className="text-slate-600">{b.days ?? "Days not set"}, {b.timing}, {b.branch}</p>
              <p>{b._count.students} students</p>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
