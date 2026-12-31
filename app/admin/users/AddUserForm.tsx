"use client";

import { useActionState } from "react";
import { addUser } from "./actions";

const input = "rounded-lg border border-slate-300 px-3 py-2.5";

export default function AddUserForm() {
  const [state, action, pending] = useActionState(addUser, null);

  return (
    <form action={action} className="grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-2">
      <input name="name" placeholder="Full name" defaultValue={state?.name} required className={input} />
      <input name="email" type="email" placeholder="Email" defaultValue={state?.email} required className={input} />
      <input name="password" type="password" placeholder="Temporary password" autoComplete="new-password" required className={input} />
      <select name="role" aria-label="Role" className={input}>
        <option value="student">Student</option>
        <option value="instructor">Instructor</option>
      </select>
      {state && <p role="status" className={state.ok ? "text-green-700" : "text-red-700"}>{state.message}</p>}
      <button disabled={pending} className="rounded-lg bg-blue-600 py-2.5 font-semibold text-white disabled:opacity-60 md:col-span-2">
        {pending ? "Creating…" : "Create account"}
      </button>
    </form>
  );
}