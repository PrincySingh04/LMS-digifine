import { requireRole } from "@/lib/session";
import LogoutButton from "@/app/admin/LogoutButton";

export default async function InstructorDashboard() {
  const session = await requireRole("instructor");

  return (
    <main className="min-h-dvh bg-slate-50 p-6 text-slate-900">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-blue-600">Welcome, {session.user.name}</h1>
        <LogoutButton />
      </div>
      <p className="mt-4 text-slate-600">No batches assigned yet.</p>
    </main>
  );
}