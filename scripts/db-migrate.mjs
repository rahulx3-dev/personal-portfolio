import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const envPath = resolve(process.cwd(), ".env.local");

if (!existsSync(envPath)) {
  console.error("Error: .env.local not found. Cannot run db:migrate safely.");
  process.exit(1);
}

// Clear any pre-existing shell DATABASE_URL so .env.local always takes precedence
delete process.env.DATABASE_URL;
delete process.env.DATABASE_URL_UNPOOLED;

process.loadEnvFile(envPath);

if (!process.env.DATABASE_URL?.trim()) {
  console.error("Error: DATABASE_URL is not set in .env.local.");
  process.exit(1);
}

const drizzleBin = resolve(process.cwd(), "node_modules", "drizzle-kit", "bin.cjs");

const result = spawnSync(process.execPath, [drizzleBin, "migrate"], {
  stdio: "inherit",
  env: process.env,
});

process.exit(result.status ?? 1);
