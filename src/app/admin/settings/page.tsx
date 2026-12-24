import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
export const instant = false;
export default async function SettingsPage() {
  await connection();
  let settings = null;
  try { settings = await prisma.centerSettings.findUnique({ where: { id: "default" } }); } catch (error) { console.error(error); }
  return <div><h1 className="text-2xl font-bold text-[#203b40]">Center Settings</h1><form className="mt-6 grid max-w-3xl gap-4 rounded-xl border border-[#e3eceb] bg-white p-6 md:grid-cols-2"><label className="text-sm font-bold">Center Name<input className="mt-2 w-full rounded-lg border px-4 py-3" defaultValue={settings?.centerName ?? "Ajwa Diagnostic Center"} /></label><label className="text-sm font-bold">Phone<input className="mt-2 w-full rounded-lg border px-4 py-3" defaultValue={settings?.phone ?? ""} /></label><label className="text-sm font-bold md:col-span-2">Address<textarea className="mt-2 w-full rounded-lg border px-4 py-3" defaultValue={settings?.address ?? ""} /></label><label className="text-sm font-bold">Currency<input className="mt-2 w-full rounded-lg border px-4 py-3" defaultValue={settings?.currency ?? "BDT"} /></label><label className="text-sm font-bold">Timezone<input className="mt-2 w-full rounded-lg border px-4 py-3" defaultValue={settings?.timezone ?? "Asia/Dhaka"} /></label><button type="button" className="w-fit rounded-lg bg-[#337480] px-5 py-3 font-bold text-white">Save Settings</button></form></div>;
}
