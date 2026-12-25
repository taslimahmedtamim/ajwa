/* eslint-disable @typescript-eslint/no-explicit-any */
import PublicNav from "@/components/PublicNav";
import { prisma } from "@/lib/prisma";
import { getDemoState } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import { connection } from "next/server";

export const instant = false;


export default async function TestsPage() {
  await connection();
  let tests: any[] = [];
  if (isDemoMode()) {
    tests = getDemoState().tests.filter((test) => test.available);
  } else {
    try {
      tests = await prisma.labTest.findMany({
        where: { available: true },
        include: { category: true },
        orderBy: { name: "asc" },
      });
    } catch (error) {
      console.error("Could not load test catalog", error);
    }
  }

  return (
    <div>
      <PublicNav />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-[#337480]">Laboratory</p>
          <h1 className="mt-2 text-4xl font-bold">Test Catalog</h1>
        </div>
        {tests.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            No test catalog available. Configure the database and run the seed script.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => (
              <article key={test.id} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-[#eaf3f2] px-3 py-1 text-xs font-bold text-[#337480]">{test.category.name}</span>
                  <strong className="text-lg">৳ {Number(test.price).toLocaleString()}</strong>
                </div>
                <h2 className="mt-5 text-xl font-bold">{test.name}</h2>
                <p className="mt-1 text-sm text-slate-500">Code: {test.code}</p>
                <div className="mt-5 grid gap-2 text-sm text-slate-600">
                  <p><strong>Sample:</strong> {test.sampleType}</p>
                  <p><strong>Report:</strong> Within {test.turnaroundHours} hours</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
