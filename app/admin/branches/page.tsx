import { revalidatePath } from "next/cache";
import Link from "next/link";
import { BRANCHES, DAYS, SCHOOLS } from "@/lib/courses";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";
import BranchFilter from "../BranchFilter";

const field = "rounded-lg border border-slate-200 bg-white px-4 py-3";

async function addBatch(form: FormData) {
  "use server";
  await requireRole("admin");
  const text = (k: string) => String(form.get(k) ?? "").trim();
  const match = { branch: text("branch"), course: text("course"), days: text("days") };
  const batch = await prisma.batch.create({
    data: { ...match, name: text("name"), timing: text("timing"), mode: text("mode"),
      startDate: new Date(text("startDate")), instructorId: text("instructorId") || null },
  });
  // students waiting for this branch, course and days join the batch
  await prisma.profile.updateMany({ where: { ...match, batchId: null, user: { role: "student" } }, data: { batchId: batch.id } });
  revalidatePath("/admin", "layout");
}

export default async function Branches({ searchParams }: { searchParams: Promise<{ branch?: string }> }) {
  await requireRole("admin");
  const { branch } = await searchParams;
  const where = branch ? { branch } : {};
  const [profiles, batches, trainers] = await Promise.all([
    prisma.profile.findMany({ select: { branch: true, user: { select: { role: true } } } }),
    prisma.batch.findMany({ where, include: { instructor: true, _count: { select: { students: true } } }, orderBy: { startDate: "desc" } }),
    prisma.user.findMany({ where: { role: "instructor", isActive: true }, include: { profile: true } }),
  ]);
  const count = (b: string, role: string) => profiles.filter((p) => p.branch === b && p.user.role === role).length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Branches</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {BRANCHES.map((b) => (
          <Link key={b} href={`/admin/branches?branch=${encodeURIComponent(b)}`} className="rounded-2xl border border-slate-200 p-5 hover:border-blue-600">
            <h2 className="text-lg font-bold text-blue-600">{b}</h2>
            <p>{count(b, "student")} students</p>
            <p>{count(b, "instructor")} trainers</p>
          </Link>
        ))}
      </div>
      <BranchFilter path="/admin/branches" active={branch} />
      <h2 className="text-xl font-bold">Add batch</h2>
      <form action={addBatch} className="grid max-w-3xl gap-4 md:grid-cols-2">
        <input name="name" placeholder="Batch name" required className={field} />
        <select key={branch} name="branch" aria-label="Branch" defaultValue={branch} className={field}>{BRANCHES.map((b) => <option key={b}>{b}</option>)}</select>
        <select name="course" aria-label="Course" className={field}>
          {Object.entries(SCHOOLS).map(([s, list]) => <optgroup key={s} label={s}>{list.map((c) => <option key={c}>{c}</option>)}</optgroup>)}
        </select>
        <select name="days" aria-label="Days" className={field}>{DAYS.map((d) => <option key={d}>{d}</option>)}</select>
        <input name="timing" placeholder="Timing, e.g. 10 AM to 12 PM" required className={field} />
        <input name="startDate" type="date" aria-label="Start date" required className={field} />
        <select name="mode" aria-label="Mode" className={field}><option>Offline</option><option>Online</option></select>
        <select name="instructorId" aria-label="Trainer" className={field}>
          <option value="">Assign trainer later</option>
          {trainers.map((t) => <option key={t.id} value={t.id}>{t.name}, {t.profile?.course}</option>)}
        </select>
        <button className="rounded-lg bg-blue-600 py-3 font-semibold text-white md:col-span-2">Create batch</button>
      </form>
      <h2 className="text-xl font-bold">Batches</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {batches.map((b) => (
          <div key={b.id} className="rounded-2xl border border-slate-200 p-5">
            <p className="font-bold text-blue-600">{b.name}</p>
            <p>{b.course}</p>
            <p className="text-slate-600">{b.branch}, {b.days}, {b.timing}, {b.mode}</p>
            <p>{b._count.students} students, trainer: {b.instructor?.name ?? "not assigned"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
