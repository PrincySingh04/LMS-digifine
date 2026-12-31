"use client";

import { useActionState } from "react";
import { BRANCHES, DAYS, SCHOOLS } from "@/lib/courses";
import { register } from "./actions";

const input = "w-full rounded-lg border border-slate-200 bg-white px-4 py-3";

export default function RegisterForm({ role }: { role: "student" | "instructor" }) {
  const [state, action, pending] = useActionState(register, null);
  const v = state?.values ?? {};
  const who = role === "student" ? "Student" : "Trainer";

  return (
    <form key={JSON.stringify(state)} action={action} className="grid max-w-3xl gap-4 rounded-2xl border border-slate-200 p-6 md:grid-cols-2">
      <input type="hidden" name="role" value={role} />
      <input name="name" placeholder={`${who} name`} defaultValue={v.name} required className={input} />
      <input name="phone" type="tel" placeholder="Phone number" maxLength={10} defaultValue={v.phone} required className={input} />
      <input name="email" type="email" placeholder="Email" defaultValue={v.email} required className={input} />
      <input name="password" type="password" placeholder="Password" autoComplete="new-password" required className={input} />
      <select name="branch" aria-label="Branch" defaultValue={v.branch ?? ""} required className={input}>
        <option value="" disabled>Select branch</option>
        {BRANCHES.map((b) => <option key={b}>{b}</option>)}
      </select>
      <select name="course" aria-label="Course" defaultValue={v.course ?? ""} required className={input}>
        <option value="" disabled>Select course</option>
        {Object.entries(SCHOOLS).map(([s, list]) => <optgroup key={s} label={s}>{list.map((c) => <option key={c}>{c}</option>)}</optgroup>)}
      </select>
      <select name="days" aria-label="Batch days" defaultValue={v.days ?? ""} required className={input}>
        <option value="" disabled>Batch: MWF, TTS or Weekend</option>
        {DAYS.map((d) => <option key={d}>{d}</option>)}
      </select>
      {state && <p role="status" className={`md:col-span-2 ${state.ok ? "text-green-700" : "text-red-700"}`}>{state.message}</p>}
      <button disabled={pending} className="rounded-lg bg-blue-600 py-3 font-semibold text-white disabled:opacity-60 md:col-span-2">
        {pending ? "Registering…" : `Register ${who}`}
      </button>
    </form>
  );
}
