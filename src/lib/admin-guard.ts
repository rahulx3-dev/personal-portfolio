import { NextResponse } from "next/server";
import { requireAdminSession, verifyCsrfOrigin } from "@/lib/auth";
import { isDatabaseConfigured, isRedisConfigured } from "@/lib/env";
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

  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (rateLimit && isRedisConfigured()) {
    const rl = await checkAdminMutationRateLimit(request);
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
  await requireAdminSession();
  if (!isDatabaseConfigured()) {
    throw new Error(
      "DATABASE_URL is not configured. Connect Neon PostgreSQL in .env.local first."
    );
  }
}
