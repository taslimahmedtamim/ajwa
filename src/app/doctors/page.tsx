/* eslint-disable @typescript-eslint/no-explicit-any */
import PublicNav from "@/components/PublicNav";
import { prisma } from "@/lib/prisma";
import { getDemoState } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import { connection } from "next/server";
export const instant = false;
export default async function DoctorsPage() {
  await connection();
  let doctors: any[] = [];
  if (isDemoMode()) {
    doctors = getDemoState().doctors;
  } else {
    try { doctors = await prisma.doctor.findMany({ where: { active: true }, orderBy: { name: "asc" } }); } catch (error) { console.error(error); }
  }
  return <div><PublicNav /><main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-16"><h1 className="text-4xl font-bold text-[#203b40]">Doctors & Specialists</h1><div className="mt-8 grid gap-5 md:grid-cols-3">{doctors.length ? doctors.map(d => <article key={d.id} className="rounded-2xl border border-[#e7eeed] bg-white p-6"><h2 className="text-xl font-bold text-[#203b40]">{d.name}</h2><p className="mt-2 font-semibold text-[#337480]">{d.specialty}</p><p className="mt-3 text-sm text-slate-600">{d.qualification}</p><p className="mt-4 text-sm text-slate-500">{d.schedule}</p></article>) : <p className="text-slate-500">No active doctor profiles are available.</p>}</div></main></div>;
}
