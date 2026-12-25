import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoState, type DemoSettings } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/demo-mode";
import SettingsForm from "@/components/admin/SettingsForm";

export const instant = false;

export default async function SettingsPage() {
  await connection();
  let settings: DemoSettings | null = null;
  if (isDemoMode()) {
    settings = getDemoState().settings;
  } else {
    try {
      settings = await prisma.centerSettings.findUnique({ where: { id: "default" } });
    } catch (error) {
      console.error("Could not load center settings", error);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#203b40]">Center Settings</h1>
      <SettingsForm settings={{
        centerName: settings?.centerName ?? "Ajwa Diagnostic Center",
        phone: settings?.phone ?? "",
        email: settings?.email ?? "",
        address: settings?.address ?? "",
        currency: settings?.currency ?? "BDT",
        timezone: settings?.timezone ?? "Asia/Dhaka",
      }} />
    </div>
  );
}
