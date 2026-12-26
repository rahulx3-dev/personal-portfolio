import { eq, or } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import {
  experienceItems,
  mediaAssets,
  projects,
  siteProfile,
} from "@/db/schema";
import { guardAdminApiRequest } from "@/lib/admin-guard";
import { revalidatePortfolioContent } from "@/lib/cache";
import { deleteBlobAsset } from "@/lib/media";

const updateAltSchema = z.object({
  altText: z.string().trim().max(300),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const blocked = await guardAdminApiRequest(request);
  if (blocked) return blocked;

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = updateAltSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid alt text." }, { status: 400 });
  }

  const db = getDb();
  const [updated] = await db
    .update(mediaAssets)
    .set({ altText: parsed.data.altText })
    .where(eq(mediaAssets.id, id))
    .returning();

  if (!updated) {
    return NextResponse.json(
      { error: "Media asset not found." },
      { status: 404 }
    );
  }

  revalidatePortfolioContent(["/admin/media"]);
  return NextResponse.json({ asset: updated });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const blocked = await guardAdminApiRequest(request);
  if (blocked) return blocked;

  const { id } = await context.params;
  const db = getDb();
  const existing = await db
    .select()
    .from(mediaAssets)
    .where(eq(mediaAssets.id, id));

  if (!existing[0]) {
    return NextResponse.json(
      { error: "Media asset not found." },
      { status: 404 }
    );
  }

  const [profileRefs, projectRows, experienceRefs] = await Promise.all([
    db
      .select({
        profileMediaId: siteProfile.profileMediaId,
        resumeMediaId: siteProfile.resumeMediaId,
      })
      .from(siteProfile)
      .where(
        or(
          eq(siteProfile.profileMediaId, id),
          eq(siteProfile.resumeMediaId, id)
        )
      ),
    db
      .select({
        title: projects.title,
        coverMediaId: projects.coverMediaId,
        galleryMediaIds: projects.galleryMediaIds,
      })
      .from(projects),
    db
      .select({ title: experienceItems.title })
      .from(experienceItems)
      .where(eq(experienceItems.attachmentMediaId, id)),
  ]);

  const referencedBy: string[] = [];
  if (profileRefs[0]?.profileMediaId === id) {
    referencedBy.push("Site Profile (Profile Photo)");
  }
  if (profileRefs[0]?.resumeMediaId === id) {
    referencedBy.push("Site Profile (Resume PDF)");
  }
  for (const proj of projectRows) {
    if (
      proj.coverMediaId === id ||
      (Array.isArray(proj.galleryMediaIds) && proj.galleryMediaIds.includes(id))
    ) {
      referencedBy.push(`Project "${proj.title}"`);
    }
  }
  for (const exp of experienceRefs) {
    referencedBy.push(`Experience "${exp.title}"`);
  }

  if (referencedBy.length > 0) {
    return NextResponse.json(
      {
        error: `Cannot delete media asset because it is still referenced by: ${referencedBy.join(", ")}. Detach or replace it first.`,
      },
      { status: 409 }
    );
  }

  try {
    await db.delete(mediaAssets).where(eq(mediaAssets.id, id));
    await deleteBlobAsset(existing[0].url);
    revalidatePortfolioContent(["/admin/media"]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to delete media asset.",
      },
      { status: 500 }
    );
  }
}
