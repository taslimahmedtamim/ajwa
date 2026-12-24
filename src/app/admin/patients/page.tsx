/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
export const instant = false;
export default async function PatientsPage() {
  await connection();
  let patients: any[] = [];
  try { patients = await prisma.patient.findMany({ orderBy: { createdAt: "desc" }, take: 100 }); } catch (error) { console.error(error); }
  return <div><div className="flex justify-between"><div><h1 className="text-2xl font-bold text-[#203b40]">Patients</h1><p className="text-sm text-slate-500">Registered patient profiles</p></div><button className="rounded-lg bg-[#337480] px-4 py-2.5 text-sm font-bold text-white">Register Patient</button></div><div className="mt-6 overflow-hidden rounded-xl border border-[#e3eceb] bg-white"><table className="w-full text-left text-sm"><thead className="bg-[#f5f9f8] text-slate-500"><tr><th className="px-5 py-3">Patient ID</th><th>Name</th><th>Phone</th><th>Registered</th></tr></thead><tbody>{patients.map(p => <tr key={p.id} className="border-t border-[#e3eceb]"><td className="px-5 py-4 font-bold text-[#337480]">{p.patientId}</td><td>{p.name}</td><td>{p.phone}</td><td>{p.createdAt.toLocaleDateString()}</td></tr>)}</tbody></table>{patients.length === 0 && <p className="p-8 text-center text-slate-500">No patient records found.</p>}</div></div>;
}
