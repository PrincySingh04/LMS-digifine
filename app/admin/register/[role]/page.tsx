import { notFound } from "next/navigation";
import { requireRole } from "@/lib/session";
import RegisterForm from "../RegisterForm";

export default async function Page({ params }: { params: Promise<{ role: string }> }) {
  await requireRole("admin");
  const { role } = await params;
  if (role !== "student" && role !== "instructor") notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">New {role === "student" ? "Student" : "Trainer"}</h1>
      <RegisterForm key={role} role={role} />
    </div>
  );
}
