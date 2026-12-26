export function getEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(getEnv("DATABASE_URL"));
}

export function isBlobConfigured(): boolean {
  return Boolean(getEnv("BLOB_READ_WRITE_TOKEN"));
}

export function isRedisConfigured(): boolean {
  return Boolean(
    getEnv("UPSTASH_REDIS_REST_URL") && getEnv("UPSTASH_REDIS_REST_TOKEN")
  );
}

export function isAuthConfigured(): boolean {
  return Boolean(
    getEnv("AUTH_SECRET") &&
      getEnv("ADMIN_EMAIL") &&
      getEnv("ADMIN_PASSWORD_HASH")
  );
}
