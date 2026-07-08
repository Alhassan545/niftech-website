import { put } from "@vercel/blob";

export const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8 MB

export const ALLOWED_DOCUMENT_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
};

export interface UploadedDoc {
  label: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export function isStorageConfigured(): boolean {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
}

export function validateFile(file: File): string | null {
  if (file.size === 0) return `${file.name} is empty.`;
  if (file.size > MAX_FILE_SIZE) {
    return `${file.name} exceeds the ${Math.round(MAX_FILE_SIZE / (1024 * 1024))}MB limit.`;
  }
  if (!ALLOWED_DOCUMENT_TYPES[file.type]) {
    return `${file.name} has an unsupported file type. Allowed: PDF, DOC, DOCX, PNG, JPG.`;
  }
  return null;
}

/**
 * Uploads a File to Vercel Blob storage under the given prefix.
 * Throws if storage is not configured.
 */
export async function uploadDocument(
  file: File,
  label: string,
  prefix: string
): Promise<UploadedDoc> {
  if (!isStorageConfigured()) {
    throw new Error("File storage is not configured (BLOB_READ_WRITE_TOKEN missing).");
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const key = `${prefix}/${Date.now()}-${safeName}`;
  const blob = await put(key, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: file.type,
  });
  return {
    label,
    name: file.name,
    url: blob.url,
    type: ALLOWED_DOCUMENT_TYPES[file.type] || "file",
    size: file.size,
  };
}
