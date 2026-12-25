"use client";

import { useActionState } from "react";
import { recordPayment, type FormActionState } from "@/app/admin/actions";

const initialState: FormActionState = {};

export default function PaymentForm({
  orderId,
  due,
}: {
  orderId: string;
  due: number;
}) {
  const [state, action, pending] = useActionState(recordPayment, initialState);
  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <input type="hidden" name="orderId" value={orderId} />
      <label className="text-xs font-semibold text-slate-600">Collect due (BDT)
        <input name="amount" type="number" min="0.01" max={due} step="0.01" required className="mt-1 block w-36 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      </label>
      <label className="text-xs font-semibold text-slate-600">Method
        <select name="method" defaultValue="CASH" className="mt-1 block rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
          <option value="CASH">Cash</option><option value="BKASH">bKash</option><option value="NAGAD">Nagad</option><option value="BANK_TRANSFER">Bank transfer</option><option value="CARD">Card</option><option value="OTHER">Other</option>
        </select>
      </label>
      <button disabled={pending} className="rounded-lg bg-[#337480] px-4 py-2 text-sm font-bold text-white hover:bg-[#285e67] disabled:opacity-60">
        {pending ? "Recording..." : "Record payment"}
      </button>
      {state.error && <p role="alert" className="w-full text-sm text-red-700">{state.error}</p>}
      {state.success && <p role="status" className="w-full text-sm text-[#285e67]">{state.success}</p>}
    </form>
  );
}
