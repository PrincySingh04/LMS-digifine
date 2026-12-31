"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  ["Overview", "/admin/dashboard"],
  ["Trainers", "/admin/trainers"],
  ["Students", "/admin/students"],
  ["Branches", "/admin/branches"],
];
const registration = [
  ["New Student", "/admin/register/student"],
  ["New Trainer", "/admin/register/instructor"],
];

export default function NavLinks() {
  const path = usePathname();
  const item = ([label, href]: string[]) => (
    <Link key={href} href={href}
      className={`rounded-xl px-4 py-3 font-semibold ${path.startsWith(href) ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50"}`}>
      {label}
    </Link>
  );
  return (
    <>
      {menu.map(item)}
      <p className="px-4 pt-4 text-sm font-bold text-slate-400">New Registration</p>
      {registration.map(item)}
    </>
  );
}
