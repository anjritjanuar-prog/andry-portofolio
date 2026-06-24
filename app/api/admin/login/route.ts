import { NextResponse } from "next/server";
import {
  adminCookieOptions,
  adminSessionCookie,
  createAdminSessionToken,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: unknown };
    const password = String(body.password ?? "");

    if (!verifyAdminPassword(password)) {
      return Response.json({ message: "Password admin salah." }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(adminSessionCookie, createAdminSessionToken(), adminCookieOptions);

    return response;
  } catch {
    return Response.json({ message: "Login request tidak valid." }, { status: 400 });
  }
}
