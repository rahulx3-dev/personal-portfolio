import { revalidatePath, revalidateTag } from "next/cache";

const PUBLIC_PORTFOLIO_PATHS = [
  "/",
  "/about",
  "/projects",
  "/experience",
  "/now",
  "/contact",
];

export const PORTFOLIO_CACHE_TAG = "portfolio-cms";

export function revalidatePortfolioContent(extraPaths: string[] = []): void {
  revalidateTag(PORTFOLIO_CACHE_TAG, { expire: 0 });
  const targets = new Set([...PUBLIC_PORTFOLIO_PATHS, ...extraPaths]);
  for (const path of targets) {
    revalidatePath(path);
  }
}
