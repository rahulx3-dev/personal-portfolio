import { revalidatePath } from "next/cache";

const PUBLIC_PORTFOLIO_PATHS = [
  "/",
  "/about",
  "/projects",
  "/experience",
  "/now",
  "/contact",
];

export function revalidatePortfolioContent(extraPaths: string[] = []): void {
  const targets = new Set([...PUBLIC_PORTFOLIO_PATHS, ...extraPaths]);
  for (const path of targets) {
    revalidatePath(path);
  }
}
