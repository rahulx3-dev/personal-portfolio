import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { getEnv, isAuthConfigured } from "@/lib/env";

export const ADMIN_SESSION_COOKIE = "admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

export interface AdminSession {
  email: string;
  iat?: number;
  exp?: number;
}

function getAuthSecretBytes(): Uint8Array {
  const secret = getEnv("AUTH_SECRET");
  if (!secret || secret.length < 32) {
    throw new Error(
      "AUTH_SECRET environment variable must be configured (minimum 32 characters)."
    );
  }
  return new TextEncoder().encode(secret);
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) {
    return false;
  }

  try {
    const derived = scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) {
      return false;
    }
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function verifyAdminCredentials(
  email: string,
  password: string
): boolean {
  if (!isAuthConfigured()) {
    return false;
  }

  const adminEmail = getEnv("ADMIN_EMAIL")!;
  const adminPasswordHash = getEnv("ADMIN_PASSWORD_HASH")!;

  const normalizedInput = email.trim().toLowerCase();
  const normalizedAdmin = adminEmail.trim().toLowerCase();

  const emailBuf = Buffer.from(normalizedInput, "utf8");
  const adminBuf = Buffer.from(normalizedAdmin, "utf8");

  const emailMatches =
    emailBuf.length === adminBuf.length && timingSafeEqual(emailBuf, adminBuf);
  const passwordMatches = verifyPassword(password, adminPasswordHash);

  return emailMatches && passwordMatches;
}

export async function createSessionToken(email: string): Promise<string> {
  const secret = getAuthSecretBytes();
  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secret);
}

export async function verifySessionToken(
  token: string
): Promise<AdminSession | null> {
  try {
    const secret = getAuthSecretBytes();
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });

    const adminEmail = getEnv("ADMIN_EMAIL");
    if (
      typeof payload.email !== "string" ||
      !adminEmail ||
      payload.email.toLowerCase() !== adminEmail.toLowerCase()
    ) {
      return null;
    }

    return {
      email: payload.email,
      iat: payload.iat,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isAuthConfigured()) {
    return null;
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }

  return verifySessionToken(token);
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Unauthorized: Valid administrator session required.");
  }
  return session;
}

export function verifyCsrfOrigin(request: Request): boolean {
  const host = request.headers.get("host");
  if (!host) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  return false;
}
