import { connection } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getDemoState, type DemoCategory } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import TestForm from "@/components/admin/TestForm";

export const instant = false;

type TestRecord = {
  id: string;
  name: string;
  code: string;
  categoryId: string;
  price: number | Prisma.Decimal;
  sampleType: string;
  turnaroundHours: number;
  available: boolean;
};

export default async function TestCatalogAdminPage() {
  await connection();
  let tests: TestRecord[] = [];
  let categories: DemoCategory[] = [];
  if (isDemoMode()) {
    const demo = getDemoState();
    tests = demo.tests;
    categories = demo.categories;
  } else {
    try {
      const [testRows, categoryRows] = await Promise.all([
        prisma.labTest.findMany({ orderBy: { name: "asc" } }),
        prisma.testCategory.findMany({ orderBy: { name: "asc" } }),
      ]);
      tests = testRows;
      categories = categoryRows;
    } catch (error) {
      console.error("Could not load test catalog administration", error);
    }
  }
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-[#203b40]">Test Catalog</h1>
        <p className="text-sm text-slate-500">Add tests or edit names, prices, sample types, and availability.</p>
      </div>
      <details className="mt-5 rounded-xl border border-[#e3eceb] bg-white">
        <summary className="cursor-pointer px-5 py-4 font-bold text-[#337480]">Add a test</summary>
        <div className="border-t border-[#e3eceb] p-4"><TestForm categories={categories} /></div>
      </details>
      <div className="mt-6 grid gap-3">
        {tests.map((test) => (
          <details key={test.id} className="rounded-xl border border-[#e3eceb] bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
              <span><strong className="text-[#203b40]">{test.name}</strong><span className="ml-2 text-sm text-slate-500">{test.code}</span><small className="mt-1 block text-slate-500">{categoryNames.get(test.categoryId) ?? test.categoryId} · {test.sampleType}</small></span>
              <span className="text-right"><strong className="block text-[#285e67]">৳ {Number(test.price).toLocaleString()}</strong><small className={test.available ? "text-emerald-700" : "text-slate-500"}>{test.available ? "Available" : "Unavailable"} · Edit</small></span>
            </summary>
            <div className="border-t border-[#e3eceb] p-4">
              <TestForm
                categories={categories}
                test={{
                  id: test.id,
                  name: test.name,
                  code: test.code,
                  categoryId: test.categoryId,
                  price: Number(test.price),
                  sampleType: test.sampleType,
                  turnaroundHours: test.turnaroundHours,
                  available: test.available,
                }}
              />
            </div>
          </details>
        ))}
      </div>
      {tests.length === 0 && <p className="mt-6 rounded-xl border border-dashed border-[#c6deda] p-8 text-center text-slate-500">No tests in the catalog yet.</p>}
    </div>
  );
}
