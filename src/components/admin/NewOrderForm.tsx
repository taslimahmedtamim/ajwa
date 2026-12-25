"use client";

import { useActionState, useMemo, useState } from "react";
import Link from "next/link";
import { createOrder, type FormActionState } from "@/app/admin/actions";

type PatientOption = {
  id: string;
  patientId: string;
  name: string;
  phone: string;
};

type TestOption = {
  id: string;
  name: string;
  code: string;
  sampleType: string;
  categoryName: string;
  price: number;
};

const initialState: FormActionState = {};

export default function NewOrderForm({
  patients,
  tests,
}: {
  patients: PatientOption[];
  tests: TestOption[];
}) {
  const [state, action, pending] = useActionState(createOrder, initialState);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [discount, setDiscount] = useState(0);
  const [paid, setPaid] = useState(0);
  const subtotal = useMemo(
    () => tests.filter((test) => selectedIds.includes(test.id)).reduce((sum, test) => sum + test.price, 0),
    [selectedIds, tests],
  );
  const discountApplied = Math.min(discount, subtotal);
  const netPayable = Math.max(0, subtotal - discountApplied);
  const paidApplied = Math.min(paid, netPayable);
  const due = Math.max(0, netPayable - paidApplied);

  return (
    <form action={action} className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="rounded-2xl border border-[#e3eceb] bg-white p-6">
        <h2 className="text-lg font-bold text-[#203b40]">Patient and tests</h2>
        {patients.length ? (
          <label className="mt-5 block text-sm font-semibold text-slate-700">
            Patient
            <select name="patientId" required className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3">
              <option value="">Select a patient</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.patientId} · {patient.name} · {patient.phone}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <div className="mt-5 rounded-xl bg-[#f5f9f8] p-4 text-sm text-slate-600">
            Register a patient before creating an order. <Link className="font-bold text-[#337480] underline" href="/admin/patients">Go to patients</Link>
          </div>
        )}

        <fieldset className="mt-7">
          <legend className="mb-3 text-sm font-semibold text-slate-700">Select tests</legend>
          <div className="space-y-2">
            {tests.map((test) => (
              <label key={test.id} className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#e3eceb] px-4 py-3 transition hover:border-[#9fc4c3]">
                <span className="flex items-start gap-3">
                  <input
                    name="testIds"
                    value={test.id}
                    type="checkbox"
                    className="mt-1 accent-[#337480]"
                    onChange={(event) => setSelectedIds((current) => event.target.checked
                      ? [...current, test.id]
                      : current.filter((id) => id !== test.id))}
                  />
                  <span>
                    <strong className="block text-sm text-[#203b40]">{test.name}</strong>
                    <small className="text-slate-500">{test.code} · {test.categoryName} · {test.sampleType}</small>
                  </span>
                </span>
                <strong className="shrink-0 text-sm text-[#285e67]">৳ {test.price.toLocaleString()}</strong>
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <aside className="h-fit rounded-2xl border border-[#e3eceb] bg-white p-6">
        <h2 className="text-lg font-bold text-[#203b40]">Billing</h2>
        <label className="mt-4 block text-sm font-medium text-slate-700">
          Discount (BDT)
          <input name="discount" type="number" min="0" max={subtotal} step="0.01" value={discountApplied} onChange={(event) => setDiscount(Math.max(0, Number(event.target.value) || 0))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
        </label>
        <label className="mt-4 block text-sm font-medium text-slate-700">
          Discount reason
          <input name="discountReason" maxLength={250} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
        </label>
        <label className="mt-4 block text-sm font-medium text-slate-700">
          Initial payment (BDT)
          <input name="paid" type="number" min="0" max={netPayable} step="0.01" value={paidApplied} onChange={(event) => setPaid(Math.max(0, Number(event.target.value) || 0))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
        </label>
        <label className="mt-4 block text-sm font-medium text-slate-700">
          Payment method
          <select name="paymentMethod" defaultValue="CASH" className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5">
            <option value="CASH">Cash</option><option value="BKASH">bKash</option><option value="NAGAD">Nagad</option><option value="BANK_TRANSFER">Bank transfer</option><option value="CARD">Card</option><option value="OTHER">Other</option>
          </select>
        </label>
        <div className="mt-5 space-y-2 border-t border-[#e3eceb] pt-4 text-sm">
          <p className="flex justify-between text-slate-600"><span>Subtotal</span><strong>৳ {subtotal.toLocaleString()}</strong></p>
          <p className="flex justify-between text-slate-600"><span>Discount</span><strong>− ৳ {discountApplied.toLocaleString()}</strong></p>
          <p className="flex justify-between text-slate-600"><span>Paid now</span><strong>৳ {paidApplied.toLocaleString()}</strong></p>
          <p className="flex justify-between border-t border-[#e3eceb] pt-3 font-bold text-[#203b40]"><span>Due</span><strong>৳ {due.toLocaleString()}</strong></p>
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-500">Test prices come from the current catalog. Invoice totals and payments are saved together.</p>
        {state.error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>}
        <button disabled={!patients.length || !tests.length || !selectedIds.length || pending} className="mt-5 w-full rounded-lg bg-[#337480] px-4 py-3 font-bold text-white hover:bg-[#285e67] disabled:cursor-not-allowed disabled:opacity-50">
          {pending ? "Creating order..." : "Create Order & Invoice"}
        </button>
      </aside>
    </form>
  );
}
