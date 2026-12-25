"use server";

import { Gender, PaymentMethod, Prisma, ReportStatus, RoleName } from "@prisma/client";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { isDemoMode } from "@/lib/demo-mode";
import {
  createDemoExpense,
  createDemoOrder,
  createDemoPatient,
  recordDemoPayment,
  saveDemoSettings,
  saveDemoTest,
  updateDemoPatient,
} from "@/lib/demo-store";
import { prisma } from "@/lib/prisma";

export type FormActionState = {
  error?: string;
  success?: string;
};

async function requireStaff(allowedRoles: RoleName[]): Promise<{ id: string }> {
  const session = await getSession();
  if (!session) throw new Error("Please sign in again.");
  if (isDemoMode()) {
    if (session.id !== "demo-admin" || !allowedRoles.includes(RoleName.SUPER_ADMIN)) {
      throw new Error("You do not have permission to perform this action.");
    }
    return { id: session.id };
  }
  const user = await prisma.user.findUnique({
    where: { id: session.id },
    include: { role: true },
  });
  if (!user?.active || !allowedRoles.includes(user.role.name)) {
    throw new Error("You do not have permission to perform this action.");
  }
  return { id: user.id };
}

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function identifier(prefix: string) {
  const day = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  return `${prefix}-${day}-${randomUUID().slice(0, 6).toUpperCase()}`;
}

const adminRoles = [RoleName.SUPER_ADMIN, RoleName.ADMIN];
const orderRoles = [...adminRoles, RoleName.RECEPTIONIST];
const patientSchema = z.object({
  name: z.string().trim().min(2).max(120),
  gender: z.nativeEnum(Gender),
  phone: z.string().trim().min(5).max(30),
  alternatePhone: z.string().trim().max(30).optional(),
  address: z.string().trim().min(2).max(500),
  email: z.union([z.string().trim().email(), z.literal("")]).optional(),
  dateOfBirth: z.union([z.literal(""), z.iso.date()]).optional(),
  emergencyContact: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export async function createPatient(
  _previous: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  let user;
  try {
    user = await requireStaff(orderRoles);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Permission denied." };
  }

  const parsed = patientSchema.safeParse({
    name: text(formData, "name"),
    gender: text(formData, "gender"),
    phone: text(formData, "phone"),
    alternatePhone: text(formData, "alternatePhone"),
    address: text(formData, "address"),
    email: text(formData, "email"),
    dateOfBirth: text(formData, "dateOfBirth"),
    emergencyContact: text(formData, "emergencyContact"),
    notes: text(formData, "notes"),
  });
  if (!parsed.success) return { error: "Enter a valid name, gender, phone number, and address." };

  if (isDemoMode()) {
    createDemoPatient(parsed.data);
    revalidatePath("/admin/patients");
    revalidatePath("/admin/orders/new");
    return { success: `Patient ${parsed.data.name} was registered in this demo.` };
  }

  try {
    const patientId = identifier("ADC");
    await prisma.patient.create({
      data: {
        patientId,
        name: parsed.data.name,
        gender: parsed.data.gender,
        phone: parsed.data.phone,
        alternatePhone: parsed.data.alternatePhone || null,
        address: parsed.data.address,
        email: parsed.data.email || null,
        dateOfBirth: parsed.data.dateOfBirth ? new Date(parsed.data.dateOfBirth) : null,
        emergencyContact: parsed.data.emergencyContact || null,
        notes: parsed.data.notes || null,
      },
    });
    await prisma.auditLog.create({
      data: { userId: user.id, action: "PATIENT_CREATED", entity: "Patient", entityId: patientId },
    });
  } catch (error) {
    console.error("Patient registration failed", error);
    return { error: "Could not register patient. Check the details and try again." };
  }

  revalidatePath("/admin/patients");
  revalidatePath("/admin/orders/new");
  return { success: `Patient ${parsed.data.name} was registered.` };
}

export async function updatePatient(
  _previous: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  let user;
  try {
    user = await requireStaff(orderRoles);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Permission denied." };
  }
  const id = text(formData, "id");
  const parsed = patientSchema.safeParse({
    name: text(formData, "name"),
    gender: text(formData, "gender"),
    phone: text(formData, "phone"),
    alternatePhone: text(formData, "alternatePhone"),
    address: text(formData, "address"),
    email: text(formData, "email"),
    dateOfBirth: text(formData, "dateOfBirth"),
    emergencyContact: text(formData, "emergencyContact"),
    notes: text(formData, "notes"),
  });
  if (!id || !parsed.success) return { error: "Check the patient details and try again." };
  if (isDemoMode()) {
    try {
      updateDemoPatient(id, parsed.data);
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Could not update patient information." };
    }
    revalidatePath("/admin/patients");
    return { success: "Patient information updated in this demo." };
  }
  try {
    await prisma.patient.update({
      where: { id },
      data: {
        name: parsed.data.name,
        gender: parsed.data.gender,
        phone: parsed.data.phone,
        alternatePhone: parsed.data.alternatePhone || null,
        address: parsed.data.address,
        email: parsed.data.email || null,
        dateOfBirth: parsed.data.dateOfBirth ? new Date(parsed.data.dateOfBirth) : null,
        emergencyContact: parsed.data.emergencyContact || null,
        notes: parsed.data.notes || null,
      },
    });
    await prisma.auditLog.create({
      data: { userId: user.id, action: "PATIENT_UPDATED", entity: "Patient", entityId: id },
    });
  } catch (error) {
    console.error("Patient update failed", error);
    return { error: "Could not update patient information." };
  }
  revalidatePath("/admin/patients");
  return { success: "Patient information updated." };
}

export async function createOrder(
  _previous: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  let user;
  try {
    user = await requireStaff(orderRoles);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Permission denied." };
  }

  const patientId = text(formData, "patientId");
  const testIds = [...new Set(formData.getAll("testIds").map(String).filter(Boolean))];
  const discount = Number(formData.get("discount") ?? 0);
  const discountReason = text(formData, "discountReason");
  const paid = Number(formData.get("paid") ?? 0);
  const method = text(formData, "paymentMethod") || PaymentMethod.CASH;
  const parsed = z.object({
    patientId: z.string().min(1),
    testIds: z.array(z.string()).min(1),
    discount: z.number().finite().min(0),
    discountReason: z.string().max(250),
    paid: z.number().finite().min(0),
    paymentMethod: z.nativeEnum(PaymentMethod),
  }).safeParse({ patientId, testIds, discount, discountReason, paid, paymentMethod: method });
  if (!parsed.success) return { error: "Choose a patient and at least one test. Enter valid payment and discount amounts." };

  if (isDemoMode()) {
    try {
      createDemoOrder({ ...parsed.data, registeredById: user.id });
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Could not create the order." };
    }
    revalidatePath("/admin");
    revalidatePath("/admin/patients");
    revalidatePath("/admin/billing");
    revalidatePath("/admin/reports");
    redirect("/admin/billing?created=1");
  }

  try {
    await prisma.$transaction(async (tx) => {
      const [patient, tests, settings] = await Promise.all([
        tx.patient.findUnique({ where: { id: patientId } }),
        tx.labTest.findMany({ where: { id: { in: testIds }, available: true } }),
        tx.centerSettings.findUnique({ where: { id: "default" } }),
      ]);
      if (!patient) throw new Error("Selected patient could not be found.");
      if (tests.length !== testIds.length) throw new Error("One or more selected tests are unavailable.");

      const subtotal = tests.reduce((total, test) => total + Number(test.price), 0);
      if (discount > subtotal) throw new Error("Discount cannot exceed the test subtotal.");
      const netPayable = subtotal - discount;
      if (paid > netPayable) throw new Error("Payment cannot exceed the amount due.");

      const orderId = identifier(settings?.orderPrefix || "LAB");
      const invoiceNumber = identifier(settings?.invoicePrefix || "INV");
      const dueAmount = netPayable - paid;
      const paymentStatus = paid === 0
        ? "UNPAID"
        : dueAmount === 0
          ? "PAID"
          : "PARTIAL";

      const order = await tx.testOrder.create({
        data: {
          orderId,
          patientId: patient.id,
          registeredById: user.id,
          subtotal: new Prisma.Decimal(subtotal),
          discount: new Prisma.Decimal(discount),
          additional: new Prisma.Decimal(0),
          netPayable: new Prisma.Decimal(netPayable),
          paidAmount: new Prisma.Decimal(paid),
          dueAmount: new Prisma.Decimal(dueAmount),
          paymentStatus,
        },
      });

      const invoiceItems = [];
      for (const test of tests) {
        const item = await tx.testOrderItem.create({
          data: {
            orderId: order.id,
            testId: test.id,
            testName: test.name,
            testCode: test.code,
            unitPrice: test.price,
          },
        });
        await tx.labReport.create({
          data: {
            orderId: order.id,
            orderItemId: item.id,
            status: ReportStatus.SAMPLE_COLLECTION_PENDING,
            statusHistory: {
              create: {
                status: ReportStatus.SAMPLE_COLLECTION_PENDING,
                changedById: user.id,
                note: "Order registered",
              },
            },
          },
        });
        invoiceItems.push({
          testName: test.name,
          testCode: test.code,
          unitPrice: test.price,
          quantity: 1,
          lineTotal: test.price,
        });
      }

      await tx.invoice.create({
        data: {
          invoiceNumber,
          orderId: order.id,
          subtotal: new Prisma.Decimal(subtotal),
          discount: new Prisma.Decimal(discount),
          additional: new Prisma.Decimal(0),
          netPayable: new Prisma.Decimal(netPayable),
          paidAmount: new Prisma.Decimal(paid),
          dueAmount: new Prisma.Decimal(dueAmount),
          status: paymentStatus,
          items: { create: invoiceItems },
        },
      });
      if (paid > 0) {
        await tx.payment.create({
          data: {
            orderId: order.id,
            amount: new Prisma.Decimal(paid),
            method: parsed.data.paymentMethod,
            receivedById: user.id,
          },
        });
      }
      if (discount > 0) {
        await tx.discount.create({
          data: {
            orderId: order.id,
            amount: new Prisma.Decimal(discount),
            reason: discountReason || "Discount applied at registration",
            appliedById: user.id,
          },
        });
      }
      await tx.auditLog.create({
        data: {
          userId: user.id,
          action: "ORDER_CREATED",
          entity: "TestOrder",
          entityId: order.id,
          details: { orderId, invoiceNumber, subtotal, discount, paid, dueAmount },
        },
      });
    });
  } catch (error) {
    console.error("Test order creation failed", error);
    return { error: error instanceof Error ? error.message : "Could not create the order." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/patients");
  revalidatePath("/admin/billing");
  revalidatePath("/admin/reports");
  redirect("/admin/billing?created=1");
}

export async function saveTest(
  _previous: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  let user;
  try {
    user = await requireStaff(adminRoles);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Permission denied." };
  }
  const parsed = z.object({
    id: z.string().optional(),
    name: z.string().trim().min(2).max(150),
    code: z.string().trim().min(2).max(30).toUpperCase(),
    categoryId: z.string().min(1),
    price: z.coerce.number().finite().min(0),
    sampleType: z.string().trim().min(2).max(100),
    turnaroundHours: z.coerce.number().int().min(1).max(8760),
  }).safeParse({
    id: text(formData, "id") || undefined,
    name: text(formData, "name"),
    code: text(formData, "code"),
    categoryId: text(formData, "categoryId"),
    price: text(formData, "price"),
    sampleType: text(formData, "sampleType"),
    turnaroundHours: text(formData, "turnaroundHours"),
  });
  if (!parsed.success) return { error: "Complete all required test fields with valid values." };

  if (isDemoMode()) {
    try {
      saveDemoTest({
        ...parsed.data,
        available: parsed.data.id ? formData.get("available") === "on" : true,
      });
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Could not save this test." };
    }
    revalidatePath("/admin/tests");
    revalidatePath("/admin/orders/new");
    revalidatePath("/tests");
    revalidatePath("/");
    return { success: "Test information saved in this demo." };
  }

  try {
    const { id, ...data } = parsed.data;
    if (id) {
      await prisma.labTest.update({
        where: { id },
        data: { ...data, available: formData.get("available") === "on" },
      });
      await prisma.auditLog.create({
        data: { userId: user.id, action: "TEST_UPDATED", entity: "LabTest", entityId: id },
      });
    } else {
      const test = await prisma.labTest.create({ data });
      await prisma.auditLog.create({
        data: { userId: user.id, action: "TEST_CREATED", entity: "LabTest", entityId: test.id },
      });
    }
  } catch (error) {
    console.error("Test catalog save failed", error);
    return { error: "Could not save this test. The test code may already be in use." };
  }
  revalidatePath("/admin/tests");
  revalidatePath("/admin/orders/new");
  revalidatePath("/tests");
  revalidatePath("/");
  return { success: "Test information saved." };
}

export async function saveSettings(
  _previous: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  let user;
  try {
    user = await requireStaff(adminRoles);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Permission denied." };
  }
  const parsed = z.object({
    centerName: z.string().trim().min(2).max(150),
    phone: z.string().trim().max(100),
    email: z.union([z.string().trim().email(), z.literal("")]),
    address: z.string().trim().max(500),
    currency: z.string().trim().min(3).max(5),
    timezone: z.string().trim().min(3).max(80),
  }).safeParse({
    centerName: text(formData, "centerName"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    address: text(formData, "address"),
    currency: text(formData, "currency"),
    timezone: text(formData, "timezone"),
  });
  if (!parsed.success) return { error: "Check the center details and try again." };
  if (isDemoMode()) {
    saveDemoSettings(parsed.data);
    revalidatePath("/admin/settings");
    revalidatePath("/");
    return { success: "Center settings saved in this demo." };
  }
  try {
    await prisma.centerSettings.upsert({
      where: { id: "default" },
      create: { id: "default", ...parsed.data },
      update: parsed.data,
    });
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: "CENTER_SETTINGS_UPDATED",
        entity: "CenterSettings",
        entityId: "default",
      },
    });
  } catch (error) {
    console.error("Center settings update failed", error);
    return { error: "Could not save center settings." };
  }
  revalidatePath("/admin/settings");
  revalidatePath("/");
  return { success: "Center settings saved." };
}

export async function createExpense(
  _previous: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  let user;
  try {
    user = await requireStaff([RoleName.SUPER_ADMIN, RoleName.ADMIN, RoleName.ACCOUNTANT]);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Permission denied." };
  }
  const parsed = z.object({
    title: z.string().trim().min(2).max(150),
    category: z.string().trim().min(2).max(100),
    amount: z.coerce.number().finite().positive(),
    date: z.union([z.literal(""), z.iso.date()]).optional(),
    paymentMethod: z.nativeEnum(PaymentMethod),
    description: z.string().trim().max(500).optional(),
  }).safeParse({
    title: text(formData, "title"),
    category: text(formData, "category"),
    amount: text(formData, "amount"),
    date: text(formData, "date"),
    paymentMethod: text(formData, "paymentMethod"),
    description: text(formData, "description"),
  });
  if (!parsed.success) return { error: "Enter a title, category, positive amount, and payment method." };
  if (isDemoMode()) {
    createDemoExpense(parsed.data);
    revalidatePath("/admin/expenses");
    return { success: "Expense recorded in this demo." };
  }
  try {
    const expense = await prisma.expense.create({
      data: {
        ...parsed.data,
        amount: new Prisma.Decimal(parsed.data.amount),
        date: parsed.data.date ? new Date(parsed.data.date) : new Date(),
        description: parsed.data.description || null,
        addedById: user.id,
      },
    });
    await prisma.auditLog.create({
      data: { userId: user.id, action: "EXPENSE_CREATED", entity: "Expense", entityId: expense.id },
    });
  } catch (error) {
    console.error("Expense creation failed", error);
    return { error: "Could not save this expense." };
  }
  revalidatePath("/admin/expenses");
  return { success: "Expense recorded." };
}

export async function recordPayment(
  _previous: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  let user;
  try {
    user = await requireStaff([
      RoleName.SUPER_ADMIN,
      RoleName.ADMIN,
      RoleName.RECEPTIONIST,
      RoleName.ACCOUNTANT,
    ]);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Permission denied." };
  }
  const parsed = z.object({
    orderId: z.string().min(1),
    amount: z.coerce.number().finite().positive(),
    method: z.nativeEnum(PaymentMethod),
  }).safeParse({
    orderId: text(formData, "orderId"),
    amount: text(formData, "amount"),
    method: text(formData, "method"),
  });
  if (!parsed.success) return { error: "Enter a valid payment amount and method." };

  if (isDemoMode()) {
    try {
      recordDemoPayment(parsed.data);
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Could not record payment." };
    }
    revalidatePath("/admin");
    revalidatePath("/admin/billing");
    return { success: "Payment recorded in this demo." };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const order = await tx.testOrder.findUnique({
        where: { id: parsed.data.orderId },
        include: { invoice: true },
      });
      if (!order) throw new Error("Order not found.");
      const amount = new Prisma.Decimal(parsed.data.amount);
      if (amount.greaterThan(order.dueAmount)) throw new Error("Payment cannot exceed the outstanding due.");
      const paidAmount = order.paidAmount.add(amount);
      const dueAmount = order.netPayable.sub(paidAmount);
      const status = dueAmount.isZero() ? "PAID" : "PARTIAL";
      await tx.payment.create({
        data: {
          orderId: order.id,
          amount,
          method: parsed.data.method,
          receivedById: user.id,
        },
      });
      await tx.testOrder.update({
        where: { id: order.id },
        data: { paidAmount, dueAmount, paymentStatus: status },
      });
      if (order.invoice) {
        await tx.invoice.update({
          where: { id: order.invoice.id },
          data: { paidAmount, dueAmount, status },
        });
      }
      await tx.auditLog.create({
        data: {
          userId: user.id,
          action: "PAYMENT_RECEIVED",
          entity: "TestOrder",
          entityId: order.id,
          details: { amount: parsed.data.amount, method: parsed.data.method },
        },
      });
    });
  } catch (error) {
    console.error("Payment recording failed", error);
    return { error: error instanceof Error ? error.message : "Could not record payment." };
  }
  revalidatePath("/admin");
  revalidatePath("/admin/billing");
  return { success: "Payment recorded." };
}
