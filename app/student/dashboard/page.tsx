import { requireRole } from "@/lib/session";
import LogoutButton from "@/app/admin/LogoutButton";

const cards = [
  ["My courses", "No courses assigned yet."],
  ["Today’s lesson", "Your lesson will appear here."],
  ["Upcoming deadlines", "Nothing due right now."],
];

export default async function StudentDashboard() {
  const session = await requireRole("student");

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <img src="https://digifine.in/images/logo/digi-logo.svg" alt="Digifine Academy" className="h-10 w-auto" />
        <LogoutButton />
      </header>
      <main className="mx-auto max-w-5xl p-6">
        <h1 className="text-3xl font-bold text-blue-600">Welcome, {session.user.name}</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cards.map(([title, text]) => (
            <section key={title} className="rounded-2xl bg-white p-6 shadow">
              <h2 className="text-lg font-bold">{title}</h2>
              <p className="mt-2 text-slate-600">{text}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}