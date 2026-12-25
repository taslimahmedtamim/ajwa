/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { getDemoState } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import { connection } from "next/server";
import ExpenseForm from "@/components/admin/ExpenseForm";
export const instant = false;
export default async function ExpensesPage() {
  await connection();
  let expenses: any[] = [];
  if (isDemoMode()) {
    expenses = getDemoState().expenses;
  } else {
    try { expenses = await prisma.expense.findMany({ orderBy: { date: "desc" }, take: 100 }); } catch (error) { console.error(error); }
  }
  return <div><h1 className="text-2xl font-bold text-[#203b40]">Expenses</h1><p className="mt-1 text-sm text-slate-500">Record and review operating expenses.</p><details className="mt-5 rounded-xl border border-[#e3eceb] bg-white"><summary className="cursor-pointer px-5 py-4 font-bold text-[#337480]">Add expense</summary><div className="border-t border-[#e3eceb] p-4"><ExpenseForm /></div></details><div className="mt-6 grid gap-3">{expenses.map(e => <div key={e.id} className="flex justify-between rounded-xl border border-[#e3eceb] bg-white p-5"><div><strong>{e.title}</strong><p className="text-sm text-slate-500">{e.category} · {e.date.toLocaleDateString()}</p></div><strong>৳ {Number(e.amount).toLocaleString()}</strong></div>)}</div>{!expenses.length && <p className="mt-6 rounded-xl border border-[#e3eceb] bg-white p-8 text-center text-slate-500">No expenses recorded.</p>}</div>;
}
