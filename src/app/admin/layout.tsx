import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/auth";
import { isDemoMode } from "@/lib/demo-mode";
import { LayoutDashboard, Users, ClipboardPlus, ReceiptText, Microscope, BadgeDollarSign, PackagePlus, Settings, Bell, LogOut } from "lucide-react";

export const instant = false;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) return <>{children}</>;
  const links = [
    ["Dashboard", "/admin", LayoutDashboard],
    ["Patients", "/admin/patients", Users],
    ["Create Order", "/admin/orders/new", ClipboardPlus],
    ["Billing & Payments", "/admin/billing", ReceiptText],
    ["Laboratory Reports", "/admin/reports", Microscope],
    ["Test Catalog", "/admin/tests", PackagePlus],
    ["Expenses", "/admin/expenses", BadgeDollarSign],
    ["Settings", "/admin/settings", Settings],
  ] as const;
  return (
    <div className="min-h-screen bg-[#f5f9f8]">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 border-r border-[#e3eceb] bg-white px-4 py-5 lg:block">
        <Link href="/admin" className="flex items-center gap-3 px-2">
          <Image src="/ajwa-logo.png" alt="" width={44} height={44} className="h-11 w-11 rounded-lg object-cover" />
          <span><strong className="block text-[#285e67]">Ajwa Admin</strong><small className="text-[10px] font-semibold tracking-[0.16em] text-[#67939a]">DIAGNOSTIC CENTER</small></span>
        </Link>
        <nav className="mt-8 space-y-1">
          {links.map(([label, href, Icon]) => <Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-[#eaf3f2] hover:text-[#337480]"><Icon size={18} />{label}</Link>)}
        </nav>
        <form action="/api/auth/logout" method="post" className="absolute bottom-5 left-4 right-4"><button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-500 hover:bg-[#eaf3f2] hover:text-[#337480]"><LogOut size={18} /> Sign out</button></form>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#e3eceb] bg-white px-5 lg:px-8">
          <div><p className="text-xs text-[#67939a]">Ajwa Diagnostic Center</p><strong className="text-[#285e67]">Admin Dashboard</strong></div>
          <div className="flex items-center gap-4">{isDemoMode() && <span className="rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">DEMO · changes reset on restart</span>}<Bell size={19} className="text-[#67939a]" /><div className="grid h-9 w-9 place-items-center rounded-full bg-[#337480] text-sm font-bold text-white">{session.name.slice(0, 1)}</div></div>
        </header>
        <main className="p-5 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
