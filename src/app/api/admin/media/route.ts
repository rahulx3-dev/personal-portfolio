import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { mediaAssets } from "@/db/schema";
import { guardAdminApiRequest } from "@/lib/admin-guard";
import { revalidatePortfolioContent } from "@/lib/cache";
import { isBlobConfigured } from "@/lib/env";
import {
  deleteBlobAsset,
  type MediaKind,
  uploadBlobAsset,
  validateFileContent,
} from "@/lib/media";

const ALLOWED_KINDS = new Set<MediaKind>([
  "profile",
  "project",
  "resume",
  "icon",
  "other",
]);

export async function POST(request: Request) {
  const blocked = await guardAdminApiRequest(request);
  if (blocked) return blocked;

  if (!isBlobConfigured()) {
    return NextResponse.json(
      { error: "BLOB_READ_WRITE_TOKEN is not configured." },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid multipart form data." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File is required." }, { status: 400 });
  }

  const rawKind = String(formData.get("kind") || "other");
  const kind: MediaKind = ALLOWED_KINDS.has(rawKind as MediaKind)
    ? (rawKind as MediaKind)
    : "other";
  const altText = String(formData.get("altText") || "").trim().slice(0, 300);
  const replaceAssetId = String(formData.get("replaceAssetId") || "").trim();

  const expectedCategory = kind === "resume" ? "pdf" : "image";
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  let validated;
  try {
    validated = validateFileContent(buffer, expectedCategory);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Invalid file." },
      { status: 400 }
    );
  }

  try {
    const blob = await uploadBlobAsset(validated, file.name, kind);
    const db = getDb();

    if (replaceAssetId) {
      const existing = await db
        .select()
        .from(mediaAssets)
        .where(eq(mediaAssets.id, replaceAssetId));

      if (existing[0]) {
        const [updated] = await db
          .update(mediaAssets)
          .set({
            url: blob.url,
            pathname: blob.pathname,
            filename: file.name,
            mimeType: validated.mimeType,
            sizeBytes: validated.sizeBytes,
            altText: altText || existing[0].altText,
            kind,
          })
          .where(eq(mediaAssets.id, replaceAssetId))
          .returning();

        await deleteBlobAsset(existing[0].url);
        revalidatePortfolioContent(["/admin/media"]);
        return NextResponse.json({ asset: updated });
      }
    }

    const [created] = await db
      .insert(mediaAssets)
      .values({
        url: blob.url,
        pathname: blob.pathname,
        filename: file.name,
        mimeType: validated.mimeType,
        sizeBytes: validated.sizeBytes,
        altText,
        kind,
      })
      .returning();

    revalidatePortfolioContent(["/admin/media"]);
    return NextResponse.json({ asset: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to upload media asset.",
      },
      { status: 500 }
    );
  }
}
