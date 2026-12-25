import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoState } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import NewOrderForm from "@/components/admin/NewOrderForm";

export const instant = false;

type PatientRecord = { id: string; patientId: string; name: string; phone: string };
type TestRecord = {
  id: string;
  name: string;
  code: string;
  sampleType: string;
  price: number;
  category: { name: string };
};

export default async function NewOrderPage() {
  await connection();
  let patients: PatientRecord[] = [];
  let tests: TestRecord[] = [];
  if (isDemoMode()) {
    const demo = getDemoState();
    patients = demo.patients;
    tests = demo.tests
      .filter((test) => test.available)
      .map((test) => ({ ...test, price: Number(test.price) }));
  } else {
    try {
      const [patientRows, testRows] = await Promise.all([
        prisma.patient.findMany({
          select: { id: true, patientId: true, name: true, phone: true },
          orderBy: { name: "asc" },
        }),
        prisma.labTest.findMany({
          where: { available: true },
          select: {
            id: true,
            name: true,
            code: true,
            sampleType: true,
            price: true,
            category: { select: { name: true } },
          },
          orderBy: { name: "asc" },
        }),
      ]);
      patients = patientRows;
      tests = testRows.map((test) => ({ ...test, price: Number(test.price) }));
    } catch (error) {
      console.error("Could not load order form data", error);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#203b40]">Create New Test Order</h1>
      <p className="mt-1 text-sm text-slate-500">Select a patient and tests to create an order and invoice.</p>
      <NewOrderForm
        patients={patients}
        tests={tests.map((test) => ({
          id: test.id,
          name: test.name,
          code: test.code,
          sampleType: test.sampleType,
          categoryName: test.category.name,
          price: test.price,
        }))}
      />
    </div>
  );
}
