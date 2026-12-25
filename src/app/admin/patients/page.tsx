import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoState, type DemoPatient } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import PatientForm from "@/components/admin/PatientForm";

export const instant = false;

export default async function PatientsPage() {
  await connection();
  let patients: DemoPatient[] = [];
  if (isDemoMode()) {
    patients = getDemoState().patients;
  } else {
    try {
      patients = await prisma.patient.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    } catch (error) {
      console.error("Could not load patients", error);
    }
  }

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-[#203b40]">Patients</h1>
        <p className="text-sm text-slate-500">Register patients and update their details.</p>
      </div>
      <details className="mt-5 rounded-xl border border-[#e3eceb] bg-white">
        <summary className="cursor-pointer px-5 py-4 font-bold text-[#337480]">Register patient</summary>
        <div className="border-t border-[#e3eceb] p-4"><PatientForm /></div>
      </details>

      <div className="mt-6 overflow-x-auto rounded-xl border border-[#e3eceb] bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#f5f9f8] text-slate-500">
            <tr><th className="px-5 py-3">Patient ID</th><th>Name</th><th>Phone</th><th>Registered</th><th>Update</th></tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="border-t border-[#e3eceb] align-top">
                <td className="px-5 py-4 font-bold text-[#337480]">{patient.patientId}</td>
                <td className="py-4 font-medium">{patient.name}</td>
                <td className="py-4">{patient.phone}</td>
                <td className="py-4">{patient.createdAt.toLocaleDateString()}</td>
                <td className="py-3 pr-4">
                  <details>
                    <summary className="cursor-pointer py-1 font-semibold text-[#337480]">Edit</summary>
                    <div className="absolute right-8 z-10 mt-2 w-[min(680px,90vw)] rounded-xl border border-[#e3eceb] bg-white p-3 shadow-xl">
                      <PatientForm patient={{
                        id: patient.id,
                        name: patient.name,
                        gender: patient.gender,
                        phone: patient.phone,
                        alternatePhone: patient.alternatePhone,
                        address: patient.address,
                        email: patient.email,
                        dateOfBirth: patient.dateOfBirth?.toISOString().slice(0, 10) ?? "",
                        emergencyContact: patient.emergencyContact,
                        notes: patient.notes,
                      }} />
                    </div>
                  </details>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {patients.length === 0 && <p className="p-8 text-center text-slate-500">No patient records found yet.</p>}
      </div>
    </div>
  );
}
