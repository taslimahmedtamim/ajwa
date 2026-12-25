"use client";

import { useActionState } from "react";
import { createPatient, updatePatient, type FormActionState } from "@/app/admin/actions";

export type PatientFormData = {
  id?: string;
  name?: string;
  gender?: "MALE" | "FEMALE" | "OTHER";
  phone?: string;
  alternatePhone?: string | null;
  address?: string;
  email?: string | null;
  dateOfBirth?: string | null;
  emergencyContact?: string | null;
  notes?: string | null;
};

const initialState: FormActionState = {};

export default function PatientForm({ patient }: { patient?: PatientFormData }) {
  const action = patient ? updatePatient : createPatient;
  const [state, formAction, pending] = useActionState(action, initialState);
  const fieldClass = "mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm";

  return (
    <form action={formAction} className="grid gap-4 rounded-xl border border-[#e3eceb] bg-white p-5 sm:grid-cols-2">
      {patient?.id && <input type="hidden" name="id" value={patient.id} />}
      <label className="text-sm font-semibold text-slate-700">Patient name<input name="name" required minLength={2} maxLength={120} defaultValue={patient?.name ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Phone number<input name="phone" required defaultValue={patient?.phone ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Gender<select name="gender" required defaultValue={patient?.gender ?? ""} className={`${fieldClass} bg-white`}><option value="" disabled>Select gender</option><option value="FEMALE">Female</option><option value="MALE">Male</option><option value="OTHER">Other</option></select></label>
      <label className="text-sm font-semibold text-slate-700">Date of birth<input name="dateOfBirth" type="date" defaultValue={patient?.dateOfBirth ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Alternative phone<input name="alternatePhone" defaultValue={patient?.alternatePhone ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Email<input name="email" type="email" defaultValue={patient?.email ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Address<input name="address" required defaultValue={patient?.address ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Emergency contact<input name="emergencyContact" defaultValue={patient?.emergencyContact ?? ""} className={fieldClass} /></label>
      <label className="text-sm font-semibold text-slate-700">Notes<input name="notes" defaultValue={patient?.notes ?? ""} className={fieldClass} /></label>
      {state.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">{state.error}</p>}
      {state.success && <p role="status" className="rounded-lg bg-[#eaf3f2] px-3 py-2 text-sm text-[#285e67] sm:col-span-2">{state.success}</p>}
      <button disabled={pending} className="w-fit rounded-lg bg-[#337480] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#285e67] disabled:opacity-60 sm:col-span-2">
        {pending ? "Saving..." : patient ? "Save patient changes" : "Register patient"}
      </button>
    </form>
  );
}
