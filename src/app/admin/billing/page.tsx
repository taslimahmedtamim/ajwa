/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
export const instant = false;
export default async function BillingPage() {
  await connection();
  let invoices: any[] = [];
  try { invoices = await prisma.invoice.findMany({ include: { order: { include: { patient: true } } }, orderBy: { createdAt: "desc" }, take: 100 }); } catch (error) { console.error(error); }
  return <div><h1 className="text-2xl font-bold">Billing & Invoices</h1><div className="mt-6 overflow-hidden rounded-xl border bg-white"><table className="w-full text-sm"><thead className="bg-slate-50 text-left text-slate-500"><tr><th className="px-5 py-3">Invoice</th><th>Patient</th><th>Net Payable</th><th>Due</th><th>Status</th></tr></thead><tbody>{invoices.map(i => <tr key={i.id} className="border-t"><td className="px-5 py-4 font-bold">{i.invoiceNumber}</td><td>{i.order.patient.name}</td><td>৳ {Number(i.netPayable).toLocaleString()}</td><td>৳ {Number(i.dueAmount).toLocaleString()}</td><td>{i.status}</td></tr>)}</tbody></table>{!invoices.length && <p className="p-8 text-center text-slate-500">No invoices found.</p>}</div></div>;
}
