import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demo-mode";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

function responseWithSession(token: string) {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("ajwa_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    if (isDemoMode()) {
      if (email !== "admin@ajwa.test" || password !== "Admin@123") {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }
      const token = await createSession({
        id: "demo-admin",
        name: "Demo Administrator",
        email,
        role: "SUPER_ADMIN",
      });
      return responseWithSession(token);
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { role: true },
    });
    if (!user || !user.active || !(await bcrypt.compare(password, user.passwordHash))) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = await createSession({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role.name,
    });
    return responseWithSession(token);
  } catch (error) {
    console.error("Login failed", error);
    return NextResponse.json({ error: "Unable to sign in" }, { status: 500 });
  }
}
