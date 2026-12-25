import {
  Gender,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  ReportStatus,
} from "@prisma/client";
import { randomUUID } from "node:crypto";

export type DemoCategory = {
  id: string;
  name: string;
};

export type DemoTest = {
  id: string;
  name: string;
  code: string;
  categoryId: string;
  category: DemoCategory;
  price: number;
  sampleType: string;
  turnaroundHours: number;
  available: boolean;
};

export type DemoPatient = {
  id: string;
  patientId: string;
  name: string;
  dateOfBirth: Date | null;
  gender: Gender;
  phone: string;
  alternatePhone: string | null;
  address: string;
  email: string | null;
  emergencyContact: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type DemoPayment = {
  id: string;
  amount: number;
  method: PaymentMethod;
  createdAt: Date;
};

export type DemoOrder = {
  id: string;
  orderId: string;
  patientId: string;
  patient: DemoPatient;
  status: OrderStatus;
  registeredById: string;
  subtotal: number;
  discount: number;
  additional: number;
  netPayable: number;
  paidAmount: number;
  dueAmount: number;
  paymentStatus: PaymentStatus;
  discountReason: string | null;
  payments: DemoPayment[];
  createdAt: Date;
};

export type DemoInvoice = {
  id: string;
  invoiceNumber: string;
  orderId: string;
  subtotal: number;
  discount: number;
  additional: number;
  netPayable: number;
  paidAmount: number;
  dueAmount: number;
  status: PaymentStatus;
  createdAt: Date;
  order: DemoOrder;
};

export type DemoReport = {
  id: string;
  status: ReportStatus;
  updatedAt: Date;
  order: DemoOrder;
  orderItem: { test: DemoTest };
};

export type DemoExpense = {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: Date;
  paymentMethod: PaymentMethod;
  description: string | null;
};

export type DemoSettings = {
  centerName: string;
  phone: string;
  email: string;
  address: string;
  currency: string;
  timezone: string;
};

export type DemoDoctor = {
  id: string;
  name: string;
  qualification: string;
  specialty: string;
  schedule: string;
};

type DemoState = {
  categories: DemoCategory[];
  tests: DemoTest[];
  patients: DemoPatient[];
  orders: DemoOrder[];
  invoices: DemoInvoice[];
  reports: DemoReport[];
  expenses: DemoExpense[];
  settings: DemoSettings;
  doctors: DemoDoctor[];
};

type PatientInput = {
  name: string;
  gender: Gender;
  phone: string;
  alternatePhone?: string;
  address: string;
  email?: string;
  dateOfBirth?: string;
  emergencyContact?: string;
  notes?: string;
};

function dateDaysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

function createDemoState(): DemoState {
  const categories: DemoCategory[] = [
    { id: "category-hematology", name: "Hematology" },
    { id: "category-diabetes", name: "Diabetes Tests" },
    { id: "category-biochemistry", name: "Biochemistry" },
    { id: "category-imaging", name: "Radiology and Imaging" },
    { id: "category-thyroid", name: "Thyroid Profile" },
  ];
  const categoryByName = new Map(categories.map((category) => [category.name, category]));
  const tests: DemoTest[] = [
    { id: "test-cbc", code: "CBC", name: "Complete Blood Count (CBC)", categoryId: "category-hematology", category: categoryByName.get("Hematology")!, price: 800, sampleType: "Whole blood", turnaroundHours: 24, available: true },
    { id: "test-bgr", code: "BGR", name: "Blood Group & Rh Typing", categoryId: "category-hematology", category: categoryByName.get("Hematology")!, price: 500, sampleType: "Whole blood", turnaroundHours: 12, available: true },
    { id: "test-fbs", code: "FBS", name: "Fasting Blood Sugar", categoryId: "category-diabetes", category: categoryByName.get("Diabetes Tests")!, price: 300, sampleType: "Blood serum", turnaroundHours: 12, available: true },
    { id: "test-hba1c", code: "HBA1C", name: "HbA1c", categoryId: "category-diabetes", category: categoryByName.get("Diabetes Tests")!, price: 1000, sampleType: "Whole blood", turnaroundHours: 24, available: true },
    { id: "test-lipid", code: "LIPID", name: "Lipid Profile", categoryId: "category-biochemistry", category: categoryByName.get("Biochemistry")!, price: 1200, sampleType: "Blood serum", turnaroundHours: 24, available: true },
    { id: "test-xray", code: "XRCH", name: "X-Ray Chest P/A View", categoryId: "category-imaging", category: categoryByName.get("Radiology and Imaging")!, price: 700, sampleType: "Imaging", turnaroundHours: 12, available: true },
    { id: "test-tsh", code: "TSH", name: "Thyroid Stimulating Hormone", categoryId: "category-thyroid", category: categoryByName.get("Thyroid Profile")!, price: 900, sampleType: "Blood serum", turnaroundHours: 24, available: true },
  ];

  const patients: DemoPatient[] = [
    {
      id: "demo-patient-1001",
      patientId: "ADC-1001",
      name: "Amina Rahman",
      dateOfBirth: new Date("1992-04-18"),
      gender: Gender.FEMALE,
      phone: "01700001001",
      alternatePhone: null,
      address: "Dhanmondi, Dhaka",
      email: "amina@example.test",
      emergencyContact: "01700002001",
      notes: null,
      createdAt: dateDaysAgo(1),
      updatedAt: dateDaysAgo(1),
    },
    {
      id: "demo-patient-1002",
      patientId: "ADC-1002",
      name: "Tanvir Hasan",
      dateOfBirth: new Date("1987-09-03"),
      gender: Gender.MALE,
      phone: "01700001002",
      alternatePhone: null,
      address: "Mirpur, Dhaka",
      email: null,
      emergencyContact: null,
      notes: null,
      createdAt: dateDaysAgo(2),
      updatedAt: dateDaysAgo(2),
    },
    {
      id: "demo-patient-1003",
      patientId: "ADC-1003",
      name: "Nusrat Jahan",
      dateOfBirth: new Date("2001-01-27"),
      gender: Gender.FEMALE,
      phone: "01700001003",
      alternatePhone: "01800001003",
      address: "Uttara, Dhaka",
      email: "nusrat@example.test",
      emergencyContact: null,
      notes: null,
      createdAt: dateDaysAgo(5),
      updatedAt: dateDaysAgo(5),
    },
  ];

  const orders: DemoOrder[] = [
    {
      id: "demo-order-2001",
      orderId: "LAB-20261224-2001",
      patientId: patients[0].id,
      patient: patients[0],
      status: OrderStatus.IN_PROGRESS,
      registeredById: "demo-admin",
      subtotal: 1100,
      discount: 100,
      additional: 0,
      netPayable: 1000,
      paidAmount: 500,
      dueAmount: 500,
      paymentStatus: PaymentStatus.PARTIAL,
      discountReason: "Demo discount",
      payments: [{ id: "demo-payment-3001", amount: 500, method: PaymentMethod.BKASH, createdAt: new Date() }],
      createdAt: dateDaysAgo(1),
    },
    {
      id: "demo-order-2002",
      orderId: "LAB-20261223-2002",
      patientId: patients[1].id,
      patient: patients[1],
      status: OrderStatus.COMPLETED,
      registeredById: "demo-admin",
      subtotal: 1900,
      discount: 0,
      additional: 0,
      netPayable: 1900,
      paidAmount: 1900,
      dueAmount: 0,
      paymentStatus: PaymentStatus.PAID,
      discountReason: null,
      payments: [{ id: "demo-payment-3002", amount: 1900, method: PaymentMethod.CASH, createdAt: dateDaysAgo(2) }],
      createdAt: dateDaysAgo(2),
    },
  ];

  const invoices: DemoInvoice[] = orders.map((order, index) => ({
    id: `demo-invoice-${index + 1}`,
    invoiceNumber: `INV-2026122${4 - index}-${index + 1}001`,
    orderId: order.id,
    subtotal: order.subtotal,
    discount: order.discount,
    additional: order.additional,
    netPayable: order.netPayable,
    paidAmount: order.paidAmount,
    dueAmount: order.dueAmount,
    status: order.paymentStatus,
    createdAt: order.createdAt,
    order,
  }));

  const reports: DemoReport[] = [
    { id: "demo-report-4001", status: ReportStatus.PROCESSING, updatedAt: dateDaysAgo(1), order: orders[0], orderItem: { test: tests[0] } },
    { id: "demo-report-4002", status: ReportStatus.REPORT_PENDING, updatedAt: dateDaysAgo(1), order: orders[0], orderItem: { test: tests[2] } },
    { id: "demo-report-4003", status: ReportStatus.REPORT_READY, updatedAt: dateDaysAgo(2), order: orders[1], orderItem: { test: tests[5] } },
  ];

  return {
    categories,
    tests,
    patients,
    orders,
    invoices,
    reports,
    expenses: [
      { id: "demo-expense-5001", title: "Laboratory supplies", category: "Supplies", amount: 4500, date: dateDaysAgo(1), paymentMethod: PaymentMethod.CASH, description: "Demo expense" },
      { id: "demo-expense-5002", title: "Electricity bill", category: "Utilities", amount: 6200, date: dateDaysAgo(4), paymentMethod: PaymentMethod.BANK_TRANSFER, description: null },
    ],
    settings: {
      centerName: "Ajwa Diagnostic Center",
      phone: "+880 1700-000000",
      email: "info@ajwa.test",
      address: "Dhanmondi, Dhaka",
      currency: "BDT",
      timezone: "Asia/Dhaka",
    },
    doctors: [
      { id: "demo-doctor-1", name: "Dr. Ahmed Rahman", qualification: "MBBS, FCPS", specialty: "Internal Medicine", schedule: "Sat-Thu, 5:00 PM - 8:00 PM" },
      { id: "demo-doctor-2", name: "Dr. Farzana Islam", qualification: "MBBS, MD", specialty: "Pathology", schedule: "Sun-Wed, 4:00 PM - 7:00 PM" },
      { id: "demo-doctor-3", name: "Dr. Mahmud Karim", qualification: "MBBS, DMRD", specialty: "Radiology", schedule: "Sat-Tue, 6:00 PM - 9:00 PM" },
    ],
  };
}

const globalForDemo = globalThis as typeof globalThis & { ajwaDemoState?: DemoState };

export function getDemoState() {
  globalForDemo.ajwaDemoState ??= createDemoState();
  return globalForDemo.ajwaDemoState;
}

function makeId(prefix: string) {
  return `${prefix}-${randomUUID()}`;
}

function makeReference(prefix: string) {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  return `${prefix}-${date}-${randomUUID().slice(0, 6).toUpperCase()}`;
}

export function createDemoPatient(input: PatientInput) {
  const now = new Date();
  const patient: DemoPatient = {
    id: makeId("patient"),
    patientId: makeReference("ADC"),
    name: input.name,
    gender: input.gender,
    phone: input.phone,
    alternatePhone: input.alternatePhone || null,
    address: input.address,
    email: input.email || null,
    dateOfBirth: input.dateOfBirth ? new Date(input.dateOfBirth) : null,
    emergencyContact: input.emergencyContact || null,
    notes: input.notes || null,
    createdAt: now,
    updatedAt: now,
  };
  getDemoState().patients.unshift(patient);
  return patient;
}

export function updateDemoPatient(id: string, input: PatientInput) {
  const patient = getDemoState().patients.find((entry) => entry.id === id);
  if (!patient) throw new Error("Patient not found.");
  Object.assign(patient, {
    name: input.name,
    gender: input.gender,
    phone: input.phone,
    alternatePhone: input.alternatePhone || null,
    address: input.address,
    email: input.email || null,
    dateOfBirth: input.dateOfBirth ? new Date(input.dateOfBirth) : null,
    emergencyContact: input.emergencyContact || null,
    notes: input.notes || null,
    updatedAt: new Date(),
  });
  return patient;
}

export function createDemoOrder(input: {
  patientId: string;
  testIds: string[];
  discount: number;
  discountReason: string;
  paid: number;
  paymentMethod: PaymentMethod;
  registeredById: string;
}) {
  const state = getDemoState();
  const patient = state.patients.find((entry) => entry.id === input.patientId);
  const tests = state.tests.filter((entry) => entry.available && input.testIds.includes(entry.id));
  if (!patient) throw new Error("Selected patient could not be found.");
  if (!input.testIds.length || tests.length !== input.testIds.length) {
    throw new Error("One or more selected tests are unavailable.");
  }

  const subtotal = Math.round(tests.reduce((total, test) => total + test.price, 0) * 100) / 100;
  const discount = Math.round(input.discount * 100) / 100;
  if (discount > subtotal) throw new Error("Discount cannot exceed the test subtotal.");
  const netPayable = Math.round((subtotal - discount) * 100) / 100;
  if (input.paid > netPayable) throw new Error("Payment cannot exceed the amount due.");
  const paid = Math.round(input.paid * 100) / 100;
  const due = Math.round((netPayable - paid) * 100) / 100;
  const now = new Date();
  const orderId = makeReference("LAB");
  const order: DemoOrder = {
    id: makeId("order"),
    orderId,
    patientId: patient.id,
    patient,
    status: OrderStatus.PENDING,
    registeredById: input.registeredById,
    subtotal,
    discount,
    additional: 0,
    netPayable,
    paidAmount: paid,
    dueAmount: due,
    paymentStatus: paid === 0 ? PaymentStatus.UNPAID : due === 0 ? PaymentStatus.PAID : PaymentStatus.PARTIAL,
    discountReason: input.discountReason || null,
    payments: paid > 0 ? [{ id: makeId("payment"), amount: paid, method: input.paymentMethod, createdAt: now }] : [],
    createdAt: now,
  };
  state.orders.unshift(order);
  state.invoices.unshift({
    id: makeId("invoice"),
    invoiceNumber: makeReference("INV"),
    orderId: order.id,
    subtotal,
    discount,
    additional: 0,
    netPayable,
    paidAmount: paid,
    dueAmount: due,
    status: order.paymentStatus,
    createdAt: now,
    order,
  });
  for (const test of tests) {
    state.reports.unshift({
      id: makeId("report"),
      status: ReportStatus.SAMPLE_COLLECTION_PENDING,
      updatedAt: now,
      order,
      orderItem: { test },
    });
  }
  return order;
}

export function saveDemoTest(input: {
  id?: string;
  name: string;
  code: string;
  categoryId: string;
  price: number;
  sampleType: string;
  turnaroundHours: number;
  available: boolean;
}) {
  const state = getDemoState();
  const category = state.categories.find((entry) => entry.id === input.categoryId);
  if (!category) throw new Error("Choose a valid test category.");
  const duplicate = state.tests.find((entry) => entry.code === input.code && entry.id !== input.id);
  if (duplicate) throw new Error("A test with that code already exists.");

  if (input.id) {
    const test = state.tests.find((entry) => entry.id === input.id);
    if (!test) throw new Error("Test not found.");
    Object.assign(test, { ...input, category });
    return test;
  }

  const test: DemoTest = { ...input, id: makeId("test"), category };
  state.tests.push(test);
  return test;
}

export function saveDemoSettings(settings: DemoSettings) {
  Object.assign(getDemoState().settings, settings);
}

export function createDemoExpense(input: {
  title: string;
  category: string;
  amount: number;
  date?: string;
  paymentMethod: PaymentMethod;
  description?: string;
}) {
  getDemoState().expenses.unshift({
    id: makeId("expense"),
    ...input,
    date: input.date ? new Date(input.date) : new Date(),
    description: input.description || null,
  });
}

export function recordDemoPayment(input: {
  orderId: string;
  amount: number;
  method: PaymentMethod;
}) {
  const state = getDemoState();
  const order = state.orders.find((entry) => entry.id === input.orderId);
  if (!order) throw new Error("Order not found.");
  if (input.amount > order.dueAmount) throw new Error("Payment cannot exceed the outstanding due.");

  const amount = Math.round(input.amount * 100) / 100;
  order.payments.unshift({
    id: makeId("payment"),
    amount,
    method: input.method,
    createdAt: new Date(),
  });
  order.paidAmount = Math.round((order.paidAmount + amount) * 100) / 100;
  order.dueAmount = Math.round((order.netPayable - order.paidAmount) * 100) / 100;
  order.paymentStatus = order.dueAmount === 0 ? PaymentStatus.PAID : PaymentStatus.PARTIAL;

  const invoice = state.invoices.find((entry) => entry.orderId === order.id);
  if (invoice) {
    invoice.paidAmount = order.paidAmount;
    invoice.dueAmount = order.dueAmount;
    invoice.status = order.paymentStatus;
  }
}
