import { NextResponse } from "next/server";
import { getFullCmsExport } from "@/lib/admin-data";
import { guardAdminApiRequest } from "@/lib/admin-guard";

export async function GET(request: Request) {
  const blocked = await guardAdminApiRequest(request, {
    checkCsrf: false,
    rateLimit: true,
  });
  if (blocked) return blocked;

  const data = await getFullCmsExport();
  return new NextResponse(JSON.stringify(data, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="portfolio-cms-backup.json"',
    },
  });
}
