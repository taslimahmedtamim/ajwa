"use client";

import { useActionState } from "react";
import { saveTest, type FormActionState } from "@/app/admin/actions";

export type TestFormValues = {
  id?: string;
  name?: string;
  code?: string;
  categoryId?: string;
  price?: number;
  sampleType?: string;
  turnaroundHours?: number;
  available?: boolean;
};

const initialState: FormActionState = {};

export default function TestForm({
  test,
  categories,
}: {
  test?: TestFormValues;
  categories: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(saveTest, initialState);
  const fieldClass = "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm";

  return (
    <form action={action} className="grid gap-4 rounded-xl border border-[#e3eceb] bg-white p-5 sm:grid-cols-2">
      {test?.id && <input type="hidden" name="id" value={test.id} />}
      <label className="text-sm font-semibold text-slate-700">Test name<input name="name" required defaultValue={test?.name ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Test code<input name="code" required defaultValue={test?.code ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Category<select name="categoryId" required defaultValue={test?.categoryId ?? ""} className={fieldClass}><option value="" disabled>Select category</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
      <label className="text-sm font-semibold text-slate-700">Price (BDT)<input name="price" type="number" required min="0" step="0.01" defaultValue={test?.price ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Sample type<input name="sampleType" required defaultValue={test?.sampleType ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Turnaround (hours)<input name="turnaroundHours" type="number" required min="1" defaultValue={test?.turnaroundHours ?? 24} className={fieldClass} /></label>
      {test?.id && <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 sm:col-span-2"><input name="available" type="checkbox" defaultChecked={test.available} className="accent-[#337480]" /> Available for new orders</label>}
      {state.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">{state.error}</p>}
      {state.success && <p role="status" className="rounded-lg bg-[#eaf3f2] px-3 py-2 text-sm text-[#285e67] sm:col-span-2">{state.success}</p>}
      <button disabled={pending} className="w-fit rounded-lg bg-[#337480] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#285e67] disabled:opacity-60 sm:col-span-2">
        {pending ? "Saving..." : test?.id ? "Save test changes" : "Add test"}
      </button>
    </form>
  );
}
