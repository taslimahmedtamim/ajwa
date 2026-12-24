/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
export const instant = false;
export default async function ExpensesPage() {
  await connection();
  let expenses: any[] = [];
  try { expenses = await prisma.expense.findMany({ orderBy: { date: "desc" }, take: 100 }); } catch (error) { console.error(error); }
  return <div><div className="flex justify-between"><h1 className="text-2xl font-bold text-[#203b40]">Expenses</h1><button className="rounded-lg bg-[#337480] px-4 py-2.5 text-sm font-bold text-white">Add Expense</button></div><div className="mt-6 grid gap-3">{expenses.map(e => <div key={e.id} className="flex justify-between rounded-xl border border-[#e3eceb] bg-white p-5"><div><strong>{e.title}</strong><p className="text-sm text-slate-500">{e.category}</p></div><strong>৳ {Number(e.amount).toLocaleString()}</strong></div>)}</div>{!expenses.length && <p className="mt-6 rounded-xl border border-[#e3eceb] bg-white p-8 text-center text-slate-500">No expenses recorded.</p>}</div>;
}
