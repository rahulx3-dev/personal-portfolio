import { del, put } from "@vercel/blob";
import { isBlobConfigured } from "@/lib/env";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

export type MediaKind = "profile" | "project" | "resume" | "icon" | "other";

export interface ValidatedUpload {
  mimeType: "image/jpeg" | "image/png" | "image/webp" | "application/pdf";
  extension: "jpg" | "png" | "webp" | "pdf";
  sizeBytes: number;
  buffer: Buffer;
}

function matchesBytes(buf: Buffer, offset: number, expected: number[]): boolean {
  if (buf.length < offset + expected.length) return false;
  return expected.every((byte, idx) => buf[offset + idx] === byte);
}

export function validateFileContent(
  buffer: Buffer,
  expectedCategory: "image" | "pdf"
): ValidatedUpload {
  if (buffer.length === 0) {
    throw new Error("Uploaded file is empty.");
  }

  // JPEG: FF D8 FF
  if (matchesBytes(buffer, 0, [0xff, 0xd8, 0xff])) {
    if (expectedCategory !== "image") {
      throw new Error("Expected a PDF document.");
    }
    if (buffer.length > MAX_IMAGE_BYTES) {
      throw new Error("Image exceeds maximum allowed size of 5 MB.");
    }
    return {
      mimeType: "image/jpeg",
      extension: "jpg",
      sizeBytes: buffer.length,
      buffer,
    };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (matchesBytes(buffer, 0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    if (expectedCategory !== "image") {
      throw new Error("Expected a PDF document.");
    }
    if (buffer.length > MAX_IMAGE_BYTES) {
      throw new Error("Image exceeds maximum allowed size of 5 MB.");
    }
    return {
      mimeType: "image/png",
      extension: "png",
      sizeBytes: buffer.length,
      buffer,
    };
  }

  // WebP: RIFF....WEBP
  if (
    matchesBytes(buffer, 0, [0x52, 0x49, 0x46, 0x46]) &&
    matchesBytes(buffer, 8, [0x57, 0x45, 0x42, 0x50])
  ) {
    if (expectedCategory !== "image") {
      throw new Error("Expected a PDF document.");
    }
    if (buffer.length > MAX_IMAGE_BYTES) {
      throw new Error("Image exceeds maximum allowed size of 5 MB.");
    }
    return {
      mimeType: "image/webp",
      extension: "webp",
      sizeBytes: buffer.length,
      buffer,
    };
  }

  // PDF: %PDF-
  if (matchesBytes(buffer, 0, [0x25, 0x50, 0x44, 0x46, 0x2d])) {
    if (expectedCategory !== "pdf") {
      throw new Error("Expected an image file (JPEG, PNG, or WebP).");
    }
    if (buffer.length > MAX_PDF_BYTES) {
      throw new Error("PDF exceeds maximum allowed size of 10 MB.");
    }
    return {
      mimeType: "application/pdf",
      extension: "pdf",
      sizeBytes: buffer.length,
      buffer,
    };
  }

  throw new Error(
    "Unsupported or invalid file content. Allowed formats: JPEG, PNG, WebP, or PDF."
  );
}

export function sanitizeFilename(name: string, extension: string): string {
  const base = name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "asset"}.${extension}`;
}

export async function uploadBlobAsset(
  validated: ValidatedUpload,
  originalFilename: string,
  kind: MediaKind
) {
  if (!isBlobConfigured()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured.");
  }

  const safeName = sanitizeFilename(originalFilename, validated.extension);
  const blobPath = `portfolio/${kind}/${safeName}`;

  return put(blobPath, validated.buffer, {
    access: "public",
    addRandomSuffix: true,
    contentType: validated.mimeType,
  });
}

export async function deleteBlobAsset(url: string): Promise<void> {
  if (!isBlobConfigured() || !url) {
    return;
  }
  await del(url);
}
