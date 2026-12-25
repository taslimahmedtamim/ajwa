import { connection } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getDemoState, type DemoInvoice } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import PaymentForm from "@/components/admin/PaymentForm";

export const instant = false;

type InvoiceRecord = Prisma.InvoiceGetPayload<{
  include: {
    order: {
      include: {
        patient: true;
        payments: { orderBy: { createdAt: "desc" } };
      };
    };
  };
}> | DemoInvoice;

export default async function BillingPage() {
  await connection();
  let invoices: InvoiceRecord[] = [];
  if (isDemoMode()) {
    invoices = getDemoState().invoices;
  } else {
    try {
      invoices = await prisma.invoice.findMany({
        include: { order: { include: { patient: true, payments: { orderBy: { createdAt: "desc" } } } } },
        orderBy: { createdAt: "desc" },
        take: 100,
      });
    } catch (error) {
      console.error("Could not load invoices", error);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#203b40]">Billing & Invoices</h1>
      <p className="mt-1 text-sm text-slate-500">Review invoices and record additional payments.</p>
      <div className="mt-6 space-y-4">
        {invoices.map((invoice) => (
          <article key={invoice.id} className="rounded-xl border border-[#e3eceb] bg-white p-5">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="font-bold text-[#337480]">{invoice.invoiceNumber}</p>
                <p className="mt-1 text-sm font-semibold text-[#203b40]">{invoice.order.patient.name} · {invoice.order.patient.patientId}</p>
                <p className="mt-1 text-sm text-slate-500">Order {invoice.order.orderId} · {invoice.status}</p>
              </div>
              <dl className="grid grid-cols-3 gap-5 text-sm sm:text-right">
                <div><dt className="text-slate-500">Net</dt><dd className="mt-1 font-bold">৳ {Number(invoice.netPayable).toLocaleString()}</dd></div>
                <div><dt className="text-slate-500">Paid</dt><dd className="mt-1 font-bold">৳ {Number(invoice.paidAmount).toLocaleString()}</dd></div>
                <div><dt className="text-slate-500">Due</dt><dd className="mt-1 font-bold text-[#a64b3c]">৳ {Number(invoice.dueAmount).toLocaleString()}</dd></div>
              </dl>
            </div>
            {invoice.order.payments.length > 0 && (
              <details className="mt-4 border-t border-[#e3eceb] pt-3">
                <summary className="cursor-pointer text-sm font-semibold text-[#337480]">Payment history ({invoice.order.payments.length})</summary>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {invoice.order.payments.map((payment) => <li key={payment.id} className="flex justify-between"><span>{payment.method} · {payment.createdAt.toLocaleString()}</span><strong>৳ {Number(payment.amount).toLocaleString()}</strong></li>)}
                </ul>
              </details>
            )}
            {Number(invoice.dueAmount) > 0 && (
              <div className="mt-4 border-t border-[#e3eceb] pt-4">
                <PaymentForm orderId={invoice.orderId} due={Number(invoice.dueAmount)} />
              </div>
            )}
          </article>
        ))}
      </div>
      {invoices.length === 0 && <p className="mt-6 rounded-xl border border-[#e3eceb] bg-white p-8 text-center text-slate-500">No invoices found.</p>}
    </div>
  );
}
