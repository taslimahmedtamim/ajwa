"use client";

import { useActionState } from "react";
import { createExpense, type FormActionState } from "@/app/admin/actions";

const initialState: FormActionState = {};

export default function ExpenseForm() {
  const [state, action, pending] = useActionState(createExpense, initialState);
  const fieldClass = "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm";
  return (
    <form action={action} className="grid gap-4 rounded-xl border border-[#e3eceb] bg-white p-5 md:grid-cols-2">
      <label className="text-sm font-semibold text-slate-700">Expense title<input name="title" required className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Category<input name="category" required placeholder="Supplies, rent, utilities..." className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Amount (BDT)<input name="amount" type="number" min="0.01" step="0.01" required className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Date<input name="date" type="date" className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Payment method<select name="paymentMethod" defaultValue="CASH" className={fieldClass}><option value="CASH">Cash</option><option value="BKASH">bKash</option><option value="NAGAD">Nagad</option><option value="BANK_TRANSFER">Bank transfer</option><option value="CARD">Card</option><option value="OTHER">Other</option></select></label>
      <label className="text-sm font-semibold text-slate-700">Description<input name="description" className={fieldClass} /></label>
      {state.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 md:col-span-2">{state.error}</p>}
      {state.success && <p role="status" className="rounded-lg bg-[#eaf3f2] px-3 py-2 text-sm text-[#285e67] md:col-span-2">{state.success}</p>}
      <button disabled={pending} className="w-fit rounded-lg bg-[#337480] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#285e67] disabled:opacity-60">{pending ? "Saving..." : "Record expense"}</button>
    </form>
  );
}
