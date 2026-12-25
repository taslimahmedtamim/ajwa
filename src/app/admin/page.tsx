/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getDemoState } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import { connection } from "next/server";

export const instant = false;
import { Users, ClipboardList, Microscope, CircleDollarSign, Clock3, CheckCircle2 } from "lucide-react";


export default async function AdminDashboard() {
  await connection();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let stats: any[] = [0, 0, 0, 0, { _sum: { amount: null } }, { _sum: { dueAmount: null } }];
  if (isDemoMode()) {
    const demo = getDemoState();
    stats = [
      demo.patients.length,
      demo.orders.length,
      demo.reports.filter((report) => report.status === "REPORT_PENDING").length,
      demo.reports.filter((report) => report.status === "REPORT_READY").length,
      {
        _sum: {
          amount: demo.orders
            .flatMap((order) => order.payments)
            .filter((payment) => payment.createdAt >= today)
            .reduce((total, payment) => total + payment.amount, 0),
        },
      },
      { _sum: { dueAmount: demo.orders.reduce((total, order) => total + order.dueAmount, 0) } },
    ];
  } else {
    try {
      stats = await Promise.all([
        prisma.patient.count(),
        prisma.testOrder.count(),
        prisma.labReport.count({ where: { status: "REPORT_PENDING" } }),
        prisma.labReport.count({ where: { status: "REPORT_READY" } }),
        prisma.payment.aggregate({ _sum: { amount: true }, where: { createdAt: { gte: today } } }),
        prisma.testOrder.aggregate({ _sum: { dueAmount: true } }),
      ]);
    } catch (error) {
      console.error("Could not load dashboard statistics", error);
    }
  }
  const cards = [
    ["Total Patients", stats[0], Users],
    ["Total Test Orders", stats[1], ClipboardList],
    ["Pending Reports", stats[2], Clock3],
    ["Reports Ready", stats[3], CheckCircle2],
    ["Today's Collections", `৳ ${Number(stats[4]._sum.amount ?? 0).toLocaleString()}`, CircleDollarSign],
    ["Outstanding Dues", `৳ ${Number(stats[5]._sum.dueAmount ?? 0).toLocaleString()}`, Microscope],
  ] as const;
  return (
    <div>
      <div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold text-[#203b40]">Dashboard Overview</h1><p className="mt-1 text-sm text-slate-500">{isDemoMode() ? "Interactive sample data · resets when the server restarts" : "Live operational summary"}</p></div><Link href="/admin/orders/new" className="rounded-lg bg-[#337480] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#285e67]">New Test Order</Link></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cards.map(([label, value, Icon]) => <div key={label} className="rounded-xl border border-[#e3eceb] bg-white p-5"><div className="flex items-center justify-between"><div><p className="text-sm text-slate-500">{label}</p><strong className="mt-2 block text-2xl">{value as React.ReactNode}</strong></div><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf3f2] text-[#337480]"><Icon size={21} /></span></div></div>)}</div>
    </div>
  );
}
