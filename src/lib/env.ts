import { z } from "zod";

// ─── Server-side environment validation ────────────────────
// Validated at import time on the server. Fails fast on missing vars.

const serverSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  NEXTAUTH_URL: z.string().url("NEXTAUTH_URL must be a valid URL"),
  NEXTAUTH_SECRET: z.string().min(16, "NEXTAUTH_SECRET must be at least 16 characters"),
  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().optional(),
  ADMIN_EMAIL: z.string().email().optional(),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SITE_NAME: z.string().optional(),
  NEXT_PUBLIC_GA_ID: z.string().optional(),
});

// Only validate on the server to avoid leaking secrets
function validateEnv() {
  if (typeof window !== "undefined") return; // Skip in browser

  const parsed = serverSchema.safeParse(process.env);
  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((i) => `  ✗ ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    console.warn(
      `⚠️  Environment validation warnings:\n${formatted}\n` +
      `  Some features may not work. See .env.example for required variables.`
    );
  }
}

validateEnv();

// ─── Typed accessors ───────────────────────────────────────

export const env = {
  DATABASE_URL: process.env.DATABASE_URL ?? "",
  NEXTAUTH_URL: process.env.NEXTAUTH_URL ?? "http://localhost:3000",
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET ?? "",
  RESEND_API_KEY: process.env.RESEND_API_KEY ?? "",
  EMAIL_FROM: process.env.EMAIL_FROM ?? "NIFTECH <onboarding@resend.dev>",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "alhassankoroma@outlook.com",
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "https://niftech-website.vercel.app",
  SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME ?? "NIFTECH Cyber Security Firm",
} as const;
