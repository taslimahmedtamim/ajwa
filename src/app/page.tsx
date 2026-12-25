import Link from "next/link";
import PublicNav from "@/components/PublicNav";
import { connection } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getDemoState } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import { Activity, ArrowRight, Clock3, HeartPulse, Microscope, ScanLine, ShieldCheck, Stethoscope, TestTube2 } from "lucide-react";

const services = [
  ["Pathology", "Accurate laboratory investigations", Microscope],
  ["Radiology & Imaging", "Modern diagnostic imaging", HeartPulse],
  ["Health Checkup", "Comprehensive preventive screening", Stethoscope],
  ["Specialized Tests", "Advanced testing and analysis", TestTube2],
] as const;

export const instant = false;

type PopularTest = {
  id: string;
  name: string;
  code: string;
  sampleType: string;
  price: number | Prisma.Decimal;
  category: { name: string };
};

export default async function Home() {
  await connection();
  let popularTests: PopularTest[] = [];
  if (isDemoMode()) {
    popularTests = getDemoState().tests
      .filter((test) => test.available)
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, 20);
  } else {
    try {
      popularTests = await prisma.labTest.findMany({
        where: { available: true },
        include: { category: true },
        orderBy: { name: "asc" },
        take: 20,
      });
    } catch (error) {
      console.error("Could not load homepage test information", error);
    }
  }

  return (
    <div className="overflow-hidden">
      <PublicNav />
      <main>
        <section className="relative bg-[#f5f9f8]">
          <div className="absolute right-[-180px] top-[-220px] h-[500px] w-[500px] rounded-full border-[80px] border-[#eaf3f2]" />
          <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c6deda] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#337480]">
                <span className="h-2 w-2 rounded-full bg-[#62b7ae]" /> Trusted diagnostic care
              </div>
              <h1 className="text-5xl leading-[1.08] font-bold tracking-[-0.04em] text-[#203b40] md:text-7xl">
                Reliable Diagnostic Services, Better Healthcare Decisions.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
                Accurate laboratory investigations and diagnostic support delivered by an experienced, patient-focused team.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/tests" className="group flex items-center gap-3 rounded-full bg-[#337480] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(51,116,128,.2)] hover:bg-[#285e67]">
                  Explore Test Information <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                </Link>
                <Link href="/about" className="rounded-full border border-[#d4e0df] bg-white px-6 py-4 text-sm font-bold text-[#203b40] hover:border-[#337480]">About Our Center</Link>
              </div>
            </div>
            <div className="relative mx-auto flex w-full max-w-[510px] justify-center">
              <div className="absolute inset-14 rounded-full bg-[#c9e1de]/55 blur-3xl" />
              <div className="relative grid aspect-square w-full max-w-[430px] place-items-center overflow-hidden rounded-[2rem] border-[10px] border-white bg-[#eaf3f2] shadow-[0_30px_80px_rgba(32,59,64,.12)]">
                <div className="animate-ajwa-orbit absolute h-[78%] w-[78%] rounded-full border border-dashed border-[#b8d5d1]" />
                <div className="relative grid h-[58%] w-[58%] place-items-center rounded-[2rem] border border-white bg-white shadow-[0_18px_55px_rgba(32,59,64,.10)]">
                  <div className="grid h-24 w-24 place-items-center rounded-[1.75rem] bg-[#337480] text-white">
                    <Activity size={52} strokeWidth={1.6} />
                  </div>
                  <span className="mt-3 text-sm font-bold text-[#285e67]">Diagnostics you can trust</span>
                </div>
                <div className="animate-ajwa-float absolute left-[7%] top-[24%] grid h-16 w-16 place-items-center rounded-2xl border border-white bg-white text-[#337480] shadow-lg">
                  <Microscope size={29} strokeWidth={1.7} />
                </div>
                <div className="animate-ajwa-float-delayed absolute right-[7%] top-[19%] grid h-16 w-16 place-items-center rounded-2xl border border-white bg-white text-[#337480] shadow-lg">
                  <TestTube2 size={29} strokeWidth={1.7} />
                </div>
                <div className="animate-ajwa-float absolute bottom-[15%] right-[8%] grid h-16 w-16 place-items-center rounded-2xl border border-white bg-white text-[#337480] shadow-lg">
                  <ScanLine size={29} strokeWidth={1.7} />
                </div>
              </div>
              <div className="absolute bottom-5 left-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf3f2] text-[#337480]"><ShieldCheck size={22} /></span><div><strong className="block text-sm">Quality Care</strong><small className="text-slate-500">Patient-first service</small></div></div>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#337480]">Test Information</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#203b40] md:text-4xl">Common tests & diagnostics</h2>
              <p className="mt-3 max-w-xl text-slate-600">A quick look at some of the laboratory and imaging services available at our center.</p>
            </div>
            <Link href="/tests" className="flex items-center gap-2 text-sm font-bold text-[#337480] hover:text-[#285e67]">View all tests <ArrowRight size={16} /></Link>
          </div>
          {popularTests.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {popularTests.map((test) => (
                <article key={test.id} className="rounded-2xl border border-[#e3eceb] bg-white p-5 shadow-[0_8px_30px_rgba(32,59,64,.05)] transition hover:-translate-y-1 hover:border-[#c6deda]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-[#eaf3f2] px-3 py-1 text-xs font-bold text-[#337480]">{test.category.name}</span>
                    <span className="text-sm font-bold text-[#285e67]">৳ {Number(test.price).toLocaleString()}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#203b40]">{test.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{test.code} · {test.sampleType}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-2xl border border-dashed border-[#c6deda] p-8 text-center text-slate-500">Test information will appear here when the catalog is available.</p>
          )}
        </section>
        <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#337480]">Our Services</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#203b40]">Complete Diagnostic Support</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([title, detail, Icon]) => (
              <div key={title} className="group rounded-3xl border border-[#e7eeed] bg-white p-7 shadow-[0_12px_40px_rgba(32,59,64,.06)] transition duration-300 hover:-translate-y-1 hover:border-[#c6deda]">
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#eaf3f2] text-[#337480]"><Icon size={26} /></div>
                <h3 className="text-lg font-bold text-[#203b40]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{detail}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-[#285e67] text-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-3 lg:px-8">
            <div><Clock3 className="mb-4 text-[#8ed2c9]" /><strong className="text-lg">Working Hours</strong><p className="mt-2 text-sm leading-6 text-slate-200">Saturday–Thursday<br />8:00 AM – 9:00 PM</p></div>
            <div><Stethoscope className="mb-4 text-[#8ed2c9]" /><strong className="text-lg">Contact</strong><p className="mt-2 text-sm leading-6 text-slate-200">+880 1700-000000<br />info@ajwa.test</p></div>
            <div><ShieldCheck className="mb-4 text-[#8ed2c9]" /><strong className="text-lg">Patient Confidentiality</strong><p className="mt-2 text-sm leading-6 text-slate-200">Your records and report information remain protected.</p></div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-100 px-5 py-8 text-center text-sm text-slate-500">© 2026 Ajwa Diagnostic Center. All rights reserved.</footer>
    </div>
  );
}
