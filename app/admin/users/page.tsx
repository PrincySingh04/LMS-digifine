import Link from "next/link";
import { BRANCHES } from "@/lib/courses";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/session";

type Search = { q?: string; role?: string; branch?: string; status?: string; page?: string };
const field = "rounded-lg border border-slate-200 bg-white px-3 py-2";

export default async function Users({ searchParams }: { searchParams: Promise<Search> }) {
  await requireRole("admin");
  const s = await searchParams;
  const page = Math.max(1, Math.floor(Number(s.page)) || 1);
  const where = {
    role: s.role ? s.role : { not: "admin" },
    ...(s.status && { isActive: s.status === "active" }),
    ...(s.branch && { profile: { is: { branch: s.branch } } }),
    ...(s.q && {
      OR: [
        { name: { contains: s.q } },
        { email: { contains: s.q } },
        { profile: { is: { phone: { contains: s.q } } } },
      ],
    }),
  };
  const [total, users] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      include: { profile: { include: { batch: true } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * 20,
      take: 20,
    }),
  ]);
  const link = (p: number) => `/admin/users?${new URLSearchParams({ ...s, page: String(p) })}`;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">User Management</h1>
      <form className="flex flex-wrap gap-3">
        <input name="q" defaultValue={s.q} placeholder="Name, email or phone" className={field} />
        <select name="role" aria-label="Role" defaultValue={s.role ?? ""} className={field}>
          <option value="">All roles</option>
          <option value="student">Students</option>
          <option value="instructor">Instructors</option>
        </select>
        <select name="branch" aria-label="Branch" defaultValue={s.branch ?? ""} className={field}>
          <option value="">All branches</option>
          {BRANCHES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select name="status" aria-label="Status" defaultValue={s.status ?? ""} className={field}>
          <option value="">Any status</option>
          <option value="active">Active</option>
          <option value="inactive">Deactivated</option>
        </select>
        <button className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white">Search</button>
      </form>
      <p className="text-slate-600">{total} users found</p>
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>{["Name", "Contact", "Role", "Course / batch", "Status", "Action"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-slate-100">
                <td className="p-3 font-semibold">{u.name}</td>
                <td className="p-3">{u.email}<br />{u.profile?.phone}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3">{u.profile?.course}<br />{u.profile?.batch?.name}</td>
                <td className={`p-3 ${u.isActive ? "text-green-700" : "text-red-700"}`}>{u.isActive ? "Active" : "Deactivated"}</td>
                <td className="p-3"><Link href={`/admin/users/${u.id}`} className="font-semibold text-blue-600">Manage</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-4 font-semibold text-blue-600">
        {page > 1 && <Link href={link(page - 1)}>Previous</Link>}
        {page * 20 < total && <Link href={link(page + 1)}>Next</Link>}
      </div>
    </div>
  );
}
