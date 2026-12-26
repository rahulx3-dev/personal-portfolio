import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { requireAdminSession, verifyCsrfOrigin } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/env";
import { checkAdminMutationRateLimit } from "@/lib/rate-limit";

export async function guardAdminApiRequest(
  request: Request,
  options: { checkCsrf?: boolean; rateLimit?: boolean } = {}
): Promise<NextResponse | null> {
  const { checkCsrf = true, rateLimit = true } = options;

  if (checkCsrf && !verifyCsrfOrigin(request)) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 }
    );
  }

  let session;
  try {
    session = await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (rateLimit) {
    const rl = await checkAdminMutationRateLimit(request, session.email);
    if (!rl.configured) {
      return NextResponse.json(
        { error: "Rate limiting service (Upstash Redis) is unavailable." },
        { status: 503 }
      );
    }
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please slow down." },
        { status: 429 }
      );
    }
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    );
  }

  return null;
}

export async function guardAdminAction(): Promise<void> {
  const session = await requireAdminSession();

  const requestHeaders = await headers();
  const rl = await checkAdminMutationRateLimit(requestHeaders, session.email);
  if (!rl.configured) {
    throw new Error(
      "Rate limiting service (Upstash Redis) is unavailable. Mutation blocked."
    );
  }
  if (!rl.allowed) {
    throw new Error("Rate limit exceeded. Please slow down and try again.");
  }

  if (!isDatabaseConfigured()) {
    throw new Error(
      "DATABASE_URL is not configured. Connect Neon PostgreSQL in .env.local first."
    );
  }
}
