import Link from "next/link";
import { BRANCHES } from "@/lib/courses";

export default function BranchFilter({ path, active }: { path: string; active?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      {["", ...BRANCHES].map((b) => (
        <Link key={b} href={b ? `${path}?branch=${encodeURIComponent(b)}` : path}
          className={`rounded-full border px-5 py-2 font-semibold ${(active ?? "") === b ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200"}`}>
          {b || "All branches"}
        </Link>
      ))}
    </div>
  );
}
