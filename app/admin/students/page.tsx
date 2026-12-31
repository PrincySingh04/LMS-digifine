import { requireRole } from "@/lib/session";
import PeopleList from "../PeopleList";

export default async function Page({ searchParams }: { searchParams: Promise<{ branch?: string }> }) {
  await requireRole("admin");
  const { branch } = await searchParams;
  return <PeopleList role="student" path="/admin/students" title="Students" branch={branch} />;
}
