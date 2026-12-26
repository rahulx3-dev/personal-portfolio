import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  getSessionCookieOptions,
  verifyAdminCredentials,
  verifyCsrfOrigin,
} from "@/lib/auth";
import { isAuthConfigured } from "@/lib/env";
import { checkLoginRateLimit } from "@/lib/rate-limit";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export async function POST(request: Request) {
  if (!verifyCsrfOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!isAuthConfigured()) {
    return NextResponse.json(
      { error: "Administrator authentication is not configured on the server." },
      { status: 503 }
    );
  }

  const rateLimit = await checkLoginRateLimit(request);
  if (!rateLimit.configured) {
    return NextResponse.json(
      { error: "Rate limiting service (Upstash Redis) is not configured." },
      { status: 503 }
    );
  }

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid credentials format." },
      { status: 400 }
    );
  }

  const { email, password } = parsed.data;
  const isValid = verifyAdminCredentials(email, password);

  if (!isValid) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  const token = await createSessionToken(email.toLowerCase());
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}
