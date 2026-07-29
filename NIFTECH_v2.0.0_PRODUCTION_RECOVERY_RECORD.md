# NIFTECH Website — Production Recovery Record

**Snapshot date/time:** 2026-07-29 02:2x AM (UTC+08:00)

## Project Identity

| Field | Value |
|---|---|
| Project name | `niftech-website` |
| Repository | `Alhassankoroma54/niftech-website` |
| Branch | `master` |
| Release tag | `v2.0.0` |
| Release commit SHA | `a3e4fe720e9033105cc7b3f00b3bd7807c463d63` |
| Official domain | https://www.niftechsl.com |
| Redirect domain | https://niftechsl.com (308 → www) |
| Vercel project ID | `prj_aib9xoHpvbpwY3SUuIM5On6W3BzI` |
| Vercel org/team | `alhassan-koromas-projects` (team ID `team_FDVQ2bMIPgoU76PgmHcPhxhz`) |
| Production deployment URL | https://niftech-website-9ribgcbbt-alhassan-koromas-projects.vercel.app |

## Build Configuration

| Field | Value |
|---|---|
| Framework | Next.js 14.2.35 (App Router) |
| Build command | `prisma generate && next build` (via `npm run build`) |
| Install command | `npm install` (runs `postinstall: prisma generate`) |
| Node.js version | 24.x (Vercel project setting) |
| Package manager | npm |
| Lockfile | `package-lock.json` |
| ORM | Prisma 5.14/5.22, MongoDB provider |

## Required Environment Variables (names only — no values)

| Name | Purpose |
|---|---|
| `MONGODB_URI` | Prisma MongoDB connection string |
| `NEXTAUTH_URL` | NextAuth base URL |
| `NEXTAUTH_SECRET` | NextAuth JWT/session secret |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (client-exposed) |
| `ADMIN_EMAIL` | Admin notification email |
| `RESEND_API_KEY` | Resend transactional email API key |
| `SEED_SECRET` | Guard for admin/founder seeding endpoints |
| `SEED_ADMIN_PASSWORD` | Seed script — initial admin password |
| `SEED_FOUNDER_PASSWORD` | Seed script — initial founder password |

> Note: The Vercel project also contains legacy/unused PostgreSQL/Neon variables (`DATABASE_URL`, `POSTGRES_*`, `PG*`, `NEON_PROJECT_ID`) left over from a prior architecture. They are not read by the current codebase (Prisma schema only references `MONGODB_URI`) and were intentionally left untouched (no deletions performed).

## Backup Artifacts

| Artifact | Location | Notes |
|---|---|---|
| Git-tracked source archive | `NIFTECH_Website_v2.0.0_Git_Source.zip` | Produced via `git archive` from tag `v2.0.0` |
| Full clean source archive | `NIFTECH_Website_v2.0.0_Source_2026-07-28.zip` | Excludes `node_modules`, `.next`, `.git`, `.vercel`, env files, logs, `*.db` |
| Checksums | `NIFTECH_Website_v2.0.0_SHA256.txt` | SHA-256 for both zip files |
| Encrypted env backup | `NIFTECH_v2.0.0_PRODUCTION_ENV_BACKUP.7z` | AES-256, encrypted headers (`-mhe=on`), password held only by the user |

All artifacts stored in: `C:\Users\alhas\OneDrive\Desktop\NIFTECH_BACKUPS\` (outside the Git repository).

## GitHub Release

GitHub CLI (`gh`) was not installed/authenticated on this machine. The release was **not** created automatically. See manual instructions below.

## Recovery Instructions

1. **Clone the repository**
   ```
   git clone https://github.com/Alhassankoroma54/niftech-website.git
   cd niftech-website
   ```
2. **Check out the release tag**
   ```
   git checkout v2.0.0
   ```
3. **Install dependencies**
   ```
   npm install
   ```
4. **Restore environment variables securely**
   - Decrypt `NIFTECH_v2.0.0_PRODUCTION_ENV_BACKUP.7z` (password known only to the account owner) into `.env` or `.env.production.local`.
   - Never commit this file. Confirm `git check-ignore .env.production.local` returns success before proceeding.
5. **Link to the existing Vercel project**
   ```
   npx vercel link --yes --project niftech-website
   ```
6. **Run a local build to verify**
   ```
   npm run build
   ```
7. **Deploy to production only after verification**
   ```
   npx vercel --prod
   ```
   Only run this if the current production deployment is broken/lost. Do not redeploy routinely.

## Verification Performed At Snapshot Time

- `https://www.niftechsl.com` → 200
- `https://www.niftechsl.com/about` → 200 (Board of Directors, Strategic Leadership, Team sections present)
- `https://www.niftechsl.com/contact` → 200
- `https://www.niftechsl.com/auth/login` → 200
- `/admin`, `/portal` → 307 (correctly redirect unauthenticated users)
- Security headers present: `Content-Security-Policy`, `Strict-Transport-Security`, `Permissions-Policy`, `Referrer-Policy`
