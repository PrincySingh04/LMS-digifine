import Link from "next/link";
import { prisma } from "@/lib/prisma";
import BranchFilter from "./BranchFilter";

export default async function PeopleList({ role, path, title, branch }: {
  role: "student" | "instructor"; path: string; title: string; branch?: string;
}) {
  const people = await prisma.user.findMany({
    where: { role, ...(branch && { profile: { is: { branch } } }) },
    include: { profile: { include: { batch: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <BranchFilter path={path} active={branch} />
      <p className="text-slate-600">{people.length} found</p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {people.map((u) => (
          <Link key={u.id} href={role === "instructor" ? `/admin/trainers/${u.id}` : `/admin/users/${u.id}`}
            className="rounded-2xl border border-slate-200 p-5 hover:border-blue-600">
            <h2 className="text-lg font-bold">{u.name}</h2>
            <p className="font-semibold text-blue-600">{u.profile?.course ?? "Course not set"}</p>
            <p className="text-slate-600">{u.profile?.branch}, {u.profile?.days ?? "days not set"}</p>
            <p className="text-slate-600">{u.profile?.phone}</p>
            {role === "student" && <p>Batch: {u.profile?.batch?.name ?? "not assigned"}</p>}
            {!u.isActive && <p className="text-red-700">Deactivated</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
