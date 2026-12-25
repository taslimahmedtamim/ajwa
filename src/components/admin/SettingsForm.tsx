"use client";

import { useActionState } from "react";
import { saveSettings, type FormActionState } from "@/app/admin/actions";

const initialState: FormActionState = {};

export default function SettingsForm({
  settings,
}: {
  settings: {
    centerName: string;
    phone: string;
    email: string;
    address: string;
    currency: string;
    timezone: string;
  };
}) {
  const [state, action, pending] = useActionState(saveSettings, initialState);
  const fieldClass = "mt-2 w-full rounded-lg border border-slate-300 px-4 py-3";
  return (
    <form action={action} className="mt-6 grid max-w-3xl gap-4 rounded-xl border border-[#e3eceb] bg-white p-6 md:grid-cols-2">
      <label className="text-sm font-bold">Center name<input name="centerName" required defaultValue={settings.centerName} className={fieldClass} /></label>
      <label className="text-sm font-bold">Phone<input name="phone" defaultValue={settings.phone} className={fieldClass} /></label>
      <label className="text-sm font-bold">Email<input name="email" type="email" defaultValue={settings.email} className={fieldClass} /></label>
      <label className="text-sm font-bold">Currency<input name="currency" required defaultValue={settings.currency} className={fieldClass} /></label>
      <label className="text-sm font-bold">Timezone<input name="timezone" required defaultValue={settings.timezone} className={fieldClass} /></label>
      <label className="text-sm font-bold md:col-span-2">Address<textarea name="address" defaultValue={settings.address} className={fieldClass} /></label>
      {state.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 md:col-span-2">{state.error}</p>}
      {state.success && <p role="status" className="rounded-lg bg-[#eaf3f2] px-3 py-2 text-sm text-[#285e67] md:col-span-2">{state.success}</p>}
      <button disabled={pending} className="w-fit rounded-lg bg-[#337480] px-5 py-3 font-bold text-white hover:bg-[#285e67] disabled:opacity-60">
        {pending ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}
