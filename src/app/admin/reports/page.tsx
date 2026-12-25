/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { getDemoState } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import { connection } from "next/server";
export const instant = false;
export default async function ReportsPage() {
  await connection();
  let reports: any[] = [];
  if (isDemoMode()) {
    reports = getDemoState().reports;
  } else {
    try { reports = await prisma.labReport.findMany({ include: { order: { include: { patient: true } }, orderItem: { include: { test: true } } }, orderBy: { updatedAt: "desc" }, take: 100 }); } catch (error) { console.error(error); }
  }
  return <div><h1 className="text-2xl font-bold">Laboratory Reports</h1><div className="mt-6 grid gap-4">{reports.map(r => <article key={r.id} className="flex items-center justify-between rounded-xl border bg-white p-5"><div><strong>{r.orderItem.test.name}</strong><p className="mt-1 text-sm text-slate-500">{r.order.patient.name} · {r.order.orderId}</p></div><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">{r.status.replaceAll("_", " ")}</span></article>)}</div>{!reports.length && <p className="mt-6 rounded-xl border bg-white p-8 text-center text-slate-500">No laboratory reports found.</p>}</div>;
}
