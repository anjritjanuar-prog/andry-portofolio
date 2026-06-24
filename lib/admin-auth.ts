import crypto from "node:crypto";
import { cookies } from "next/headers";

export const adminSessionCookie = "a26_admin_session";

const fallbackPassword = "andry-admin-2026";
const fallbackSecret = "change-this-a26-admin-secret";
const sessionMaxAge = 60 * 60 * 8;

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || fallbackPassword;
}

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || fallbackSecret;
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function sign(value: string) {
  return crypto.createHmac("sha256", getSessionSecret()).update(value).digest("base64url");
}

export function verifyAdminPassword(password: string) {
  return safeEqual(password, getAdminPassword());
}

export function createAdminSessionToken() {
  const payload = JSON.stringify({
    exp: Date.now() + sessionMaxAge * 1000,
    nonce: crypto.randomBytes(16).toString("base64url"),
  });
  const encodedPayload = Buffer.from(payload).toString("base64url");

  return `${encodedPayload}.${sign(encodedPayload)}`;
}

export function verifyAdminSessionToken(token?: string) {
  if (!token) {
    return false;
  }

  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature || !safeEqual(signature, sign(encodedPayload))) {
    return false;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as {
      exp?: number;
    };

    return typeof payload.exp === "number" && payload.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return verifyAdminSessionToken(cookieStore.get(adminSessionCookie)?.value);
}

export const adminCookieOptions = {
  httpOnly: true,
  maxAge: sessionMaxAge,
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export function isUsingFallbackAdminPassword() {
  return !process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET;
}
