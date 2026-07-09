import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { careerEmail } from "@/lib/email";
import { careerApplicationSchema } from "@/lib/validations";
import { rateLimitGuard } from "@/lib/rate-limit";
import {
  isStorageConfigured,
  uploadDocument,
  validateFile,
  type UploadedDoc,
} from "@/lib/upload";

export const runtime = "nodejs";

const FILE_FIELDS: { field: string; label: string }[] = [
  { field: "resume", label: "CV / Resume" },
  { field: "coverLetterFile", label: "Cover Letter" },
  { field: "certificates", label: "Certificates" },
  { field: "transcript", label: "Transcript" },
  { field: "otherDocuments", label: "Other Documents" },
];

async function handleMultipart(request: Request) {
  const form = await request.formData();

  const fields = {
    name: String(form.get("name") || ""),
    email: String(form.get("email") || ""),
    phone: String(form.get("phone") || "") || undefined,
    position: String(form.get("position") || ""),
    coverLetter: String(form.get("coverLetter") || "") || undefined,
    experience: String(form.get("experience") || "") || undefined,
    education: String(form.get("education") || "") || undefined,
    portfolioUrl: String(form.get("portfolioUrl") || "") || undefined,
  };

  const result = careerApplicationSchema.safeParse(fields);
  if (!result.success) {
    return NextResponse.json(
      { error: result.error.errors[0]?.message || "Invalid input." },
      { status: 400 }
    );
  }

  // Collect files
  const incoming: { file: File; label: string }[] = [];
  for (const { field, label } of FILE_FIELDS) {
    for (const value of form.getAll(field)) {
      if (value instanceof File && value.size > 0) {
        incoming.push({ file: value, label });
      }
    }
  }

  // A CV/Resume is required
  const hasResume = incoming.some((i) => i.label === "CV / Resume");
  if (!hasResume) {
    return NextResponse.json(
      { error: "Please attach your CV / Resume (PDF, DOC, or DOCX)." },
      { status: 400 }
    );
  }

  // Validate all files first
  for (const { file } of incoming) {
    const err = validateFile(file);
    if (err) return NextResponse.json({ error: err }, { status: 400 });
  }

  if (!isStorageConfigured()) {
    return NextResponse.json(
      {
        error:
          "Document uploads are temporarily unavailable. Please email your documents to careers, or try again later.",
      },
      { status: 503 }
    );
  }

  // Upload
  const uploaded: UploadedDoc[] = [];
  for (const { file, label } of incoming) {
    uploaded.push(await uploadDocument(file, label, "career-applications"));
  }

  const resume = uploaded.find((u) => u.label === "CV / Resume");
  const transcript = uploaded.find((u) => u.label === "Transcript");
  const certificates = uploaded.filter((u) => u.label === "Certificates");

  const { name, email, phone, position, coverLetter, experience, education, portfolioUrl } = result.data;

  await prisma.careerApplication.create({
    data: {
      name,
      email,
      phone: phone || null,
      position,
      coverLetter: coverLetter || null,
      resumeUrl: resume?.url || null,
      documents: JSON.stringify(uploaded),
      experience: experience || null,
      education: education || null,
      portfolioUrl: portfolioUrl || null,
      transcriptUrl: transcript?.url || null,
      certificatesUrl: JSON.stringify(certificates),
    },
  });

  await careerEmail({ name, email, position, coverLetter });

  return NextResponse.json(
    {
      success: true,
      message:
        "Your application has been received. We will review it and get back to you soon.",
    },
    { status: 200 }
  );
}

async function handleJson(request: Request) {
  const body = await request.json();
  const result = careerApplicationSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: result.error.errors[0]?.message || "Invalid input." },
      { status: 400 }
    );
  }
  const { name, email, phone, position, coverLetter } = result.data;
  await prisma.careerApplication.create({
    data: { name, email, phone: phone || null, position, coverLetter: coverLetter || null },
  });
  await careerEmail({ name, email, position, coverLetter });
  return NextResponse.json(
    { success: true, message: "Your application has been received. We will review it and get back to you soon." },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  const limited = rateLimitGuard(request, "careers", 3, 60_000);
  if (limited) return limited;

  try {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      return await handleMultipart(request);
    }
    return await handleJson(request);
  } catch (error) {
    console.error("Career application error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
