import { requireRole } from "@/lib/session";
import LogoutButton from "./LogoutButton";
import NavLinks from "./NavLinks";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");

  return (
    <div className="min-h-dvh bg-white text-slate-900 md:flex">
      <aside className="flex flex-col gap-1 border-r border-slate-100 p-5 md:sticky md:top-0 md:h-dvh md:w-64 md:overflow-y-auto">
        <img src="https://digifine.in/images/logo/digi-logo.svg" alt="Digifine Academy" className="mb-4 h-10 w-auto self-start" />
        <NavLinks />
        <div className="mt-6 md:mt-auto"><LogoutButton /></div>
      </aside>
      <main className="min-w-0 flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
