import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient, RoleName, Gender, PaymentMethod } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const permissions = [
    ["patients.manage", "Manage patients"],
    ["orders.manage", "Manage test orders"],
    ["billing.manage", "Manage billing and payments"],
    ["reports.manage", "Manage laboratory reports"],
    ["catalog.manage", "Manage test catalog"],
    ["staff.manage", "Manage staff"],
    ["expenses.manage", "Manage expenses"],
    ["reports.view", "View financial reports"],
    ["settings.manage", "Manage center settings"],
  ] as const;

  for (const [key, label] of permissions) {
    await prisma.permission.upsert({ where: { key }, update: { label }, create: { key, label } });
  }

  for (const name of Object.values(RoleName)) {
    await prisma.role.upsert({ where: { name }, update: {}, create: { name } });
  }

  const superAdmin = await prisma.role.findUnique({ where: { name: "SUPER_ADMIN" } });
  if (superAdmin) {
    await prisma.role.update({
      where: { id: superAdmin.id },
      data: { permissions: { set: await prisma.permission.findMany() } },
    });
  }

  await prisma.centerSettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default" },
  });

  const adminPassword = await bcrypt.hash("Admin@123", 12);
  await prisma.user.upsert({
    where: { email: "admin@ajwa.test" },
    update: {},
    create: {
      name: "Demo Super Admin",
      email: "admin@ajwa.test",
      passwordHash: adminPassword,
      roleId: superAdmin!.id,
    },
  });

  const categories = [
    "Hematology", "Biochemistry", "Clinical Pathology", "Immunology",
    "Serology", "Microbiology", "Hormone Tests", "Diabetes Tests",
    "Liver Function Tests", "Kidney Function Tests", "Lipid Profile",
    "Thyroid Profile", "Cardiac Markers", "Urine Tests", "Stool Tests",
    "Radiology and Imaging", "Other Diagnostic Services",
  ];
  for (const name of categories) {
    await prisma.testCategory.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const categoryByName = new Map(
    (await prisma.testCategory.findMany()).map((category) => [category.name, category.id]),
  );

  const demoTests = [
    { code: "CBC", name: "Complete Blood Count (CBC)", category: "Hematology", price: 800, sampleType: "Whole blood", turnaroundHours: 24 },
    { code: "BGR", name: "Blood Group & Rh Typing", category: "Hematology", price: 500, sampleType: "Whole blood", turnaroundHours: 12 },
    { code: "FBS", name: "Fasting Blood Sugar", category: "Diabetes Tests", price: 300, sampleType: "Blood serum", turnaroundHours: 12 },
    { code: "HBA1C", name: "HbA1c", category: "Diabetes Tests", price: 1000, sampleType: "Whole blood", turnaroundHours: 24 },
    { code: "LIPID", name: "Lipid Profile", category: "Lipid Profile", price: 1200, sampleType: "Blood serum", turnaroundHours: 24 },
    { code: "LFT", name: "Liver Function Test", category: "Liver Function Tests", price: 1500, sampleType: "Blood serum", turnaroundHours: 24 },
    { code: "KFT", name: "Kidney Function Test", category: "Kidney Function Tests", price: 1500, sampleType: "Blood serum", turnaroundHours: 24 },
    { code: "URE", name: "Urine R/E", category: "Urine Tests", price: 400, sampleType: "Urine", turnaroundHours: 12 },
    { code: "XRCH", name: "X-Ray Chest P/A View", category: "Radiology and Imaging", price: 700, sampleType: "Imaging", turnaroundHours: 12 },
    { code: "USGWA", name: "Ultrasound Whole Abdomen", category: "Radiology and Imaging", price: 1800, sampleType: "Imaging", turnaroundHours: 24 },
    { code: "ECG", name: "Electrocardiogram (ECG)", category: "Other Diagnostic Services", price: 500, sampleType: "Non-invasive", turnaroundHours: 2 },
    { code: "TSH", name: "Thyroid Stimulating Hormone", category: "Thyroid Profile", price: 900, sampleType: "Blood serum", turnaroundHours: 24 },
  ];
  for (const test of demoTests) {
    const categoryId = categoryByName.get(test.category);
    if (!categoryId) throw new Error(`Missing seed category: ${test.category}`);
    await prisma.labTest.upsert({
      where: { code: test.code },
      update: {
        name: test.name,
        categoryId,
        price: test.price,
        sampleType: test.sampleType,
        turnaroundHours: test.turnaroundHours,
        available: true,
      },
      create: {
        code: test.code,
        name: test.name,
        categoryId,
        price: test.price,
        sampleType: test.sampleType,
        turnaroundHours: test.turnaroundHours,
        preparation: "Follow staff instructions before sample collection.",
      },
    });
  }

  const patient = await prisma.patient.upsert({
    where: { patientId: "ADC-1001" },
    update: {},
    create: {
      patientId: "ADC-1001",
      name: "Demo Patient",
      gender: Gender.MALE,
      phone: "01700000000",
      address: "Demo address",
      dateOfBirth: new Date("1995-01-01"),
    },
  });

  await prisma.doctor.upsert({
    where: { id: "demo-doctor" },
    update: {},
    create: {
      id: "demo-doctor",
      name: "Dr. Ahmed Rahman",
      qualification: "MBBS, FCPS",
      specialty: "Internal Medicine",
      schedule: "Sat-Thu, 5:00 PM - 8:00 PM",
      consultationInfo: "Appointment recommended",
    },
  });

  console.log("Seed complete. Demo login: admin@ajwa.test / Admin@123");
  console.log(`Demo patient ID: ${patient.patientId}`);
  void PaymentMethod.CASH;
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
