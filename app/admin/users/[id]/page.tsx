import { notFound } from "next/navigation";
import { BRANCHES, DAYS, SCHOOLS } from "@/lib/courses";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";
import { resetPassword, saveDetails, toggleActive } from "./actions";

const field = "w-full rounded-lg border border-slate-200 bg-white px-4 py-3";
const button = "rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white";
const card = "grid max-w-2xl gap-4 rounded-2xl border border-slate-200 p-6";

export default async function Manage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ msg?: string }>;
}) {
  await requireRole("admin");
  const { id } = await params;
  const { msg } = await searchParams;
  const user = await prisma.user.findFirst({ where: { id, role: { not: "admin" } }, include: { profile: true } });
  if (!user) notFound();
  const batches = await prisma.batch.findMany({ orderBy: { startDate: "desc" } });
  const p = user.profile;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{user.name}</h1>
      <p className="text-slate-600">{user.email}, {user.role}, {user.isActive ? "active" : "deactivated"}</p>
      {msg && <p role="status" className="max-w-2xl rounded-lg bg-blue-50 p-3">{msg}</p>}

      <form action={saveDetails.bind(null, id)} className={card}>
        <input name="name" aria-label="Name" defaultValue={user.name} required className={field} />
        <input name="phone" aria-label="Contact number" placeholder="Contact number" defaultValue={p?.phone} required className={field} />
        <select name="branch" aria-label="Branch" defaultValue={p?.branch} className={field}>
          {BRANCHES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select name="course" aria-label="Course" defaultValue={p?.course} className={field}>
          {Object.entries(SCHOOLS).map(([school, courses]) => (
            <optgroup key={school} label={school}>{courses.map((c) => <option key={c}>{c}</option>)}</optgroup>
          ))}
        </select>
        <select name="days" aria-label="Batch days" defaultValue={p?.days ?? "MWF"} className={field}>
          {DAYS.map((d) => <option key={d}>{d}</option>)}
        </select>
        {user.role === "student" && (
          <select name="batchId" aria-label="Batch" defaultValue={p?.batchId ?? ""} className={field}>
            <option value="">No batch</option>
            {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        )}
        <button className={button}>Save details</button>
      </form>

      <form action={resetPassword.bind(null, id)} className={card}>
        <input name="password" type="password" placeholder="New temporary password" autoComplete="new-password" required className={field} />
        <button className={button}>Reset password</button>
      </form>

      <form action={toggleActive.bind(null, id)}>
        <button className={`rounded-lg px-5 py-3 font-semibold text-white ${user.isActive ? "bg-red-600" : "bg-green-700"}`}>
          {user.isActive ? "Deactivate account" : "Activate account"}
        </button>
      </form>
    </div>
  );
}
