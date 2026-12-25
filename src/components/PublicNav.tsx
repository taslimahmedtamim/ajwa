import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { isDemoMode } from "@/lib/demo-mode";

export default function PublicNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="h-14 w-14 overflow-hidden rounded-xl">
            <Image src="/ajwa-logo.png" alt="Ajwa Diagnostic Center" width={58} height={58} className="h-full w-full object-contain" priority />
          </span>
          <span>
            <strong className="block text-[17px] leading-tight text-[#0b5d72]">Ajwa Diagnostic</strong>
            <small className="mt-1 block text-[10px] font-bold tracking-[0.28em] text-[#62b7ae]">CENTER</small>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 text-[15px] font-semibold text-slate-600 lg:flex">
          <Link className="transition hover:text-[#337480]" href="/">Home</Link>
          <Link className="transition hover:text-[#337480]" href="/about">About Us</Link>
          <Link className="transition hover:text-[#337480]" href="/tests">Test Information</Link>
          <Link className="transition hover:text-[#337480]" href="/doctors">Doctors</Link>
          <Link className="transition hover:text-[#337480]" href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <a href="tel:+8801700000000" className="hidden items-center gap-2 rounded-full border border-[#d4e0df] px-4 py-3 text-sm font-bold text-[#285e67] transition hover:border-[#337480] sm:flex">
            <Phone size={17} /> Call Us
          </a>
          {isDemoMode() && <span className="rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">DEMO · temporary data</span>}
        </div>
      </div>
    </header>
  );
}
