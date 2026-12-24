/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
export const instant = false;
export default async function TestCatalogAdminPage() {
  await connection();
  let tests: any[] = [];
  try { tests = await prisma.labTest.findMany({ include: { category: true }, orderBy: { name: "asc" } }); } catch (error) { console.error(error); }
  return <div><div className="flex justify-between"><h1 className="text-2xl font-bold text-[#203b40]">Test Catalog</h1><button className="rounded-lg bg-[#337480] px-4 py-2.5 text-sm font-bold text-white">Add Test</button></div><div className="mt-6 overflow-hidden rounded-xl border border-[#e3eceb] bg-white">{tests.map(t => <div key={t.id} className="flex items-center justify-between border-b border-[#e3eceb] px-5 py-4 last:border-0"><div><strong>{t.name}</strong><p className="text-sm text-slate-500">{t.code} · {t.category.name}</p></div><strong>৳ {Number(t.price).toLocaleString()}</strong></div>)}</div></div>;
}
