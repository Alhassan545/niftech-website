# NIFTECH Website — Handover Guide

**Website URL:** https://niftech-website.vercel.app

---

## 1. Admin Panel (Day-to-Day Management)

- **Login:** https://niftech-website.vercel.app/auth/login
- **Email:** alhassankoroma@outlook.com
- **Password:** Niftech@Admin2025 (CHANGE THIS AFTER FIRST LOGIN)
- **Admin Dashboard:** https://niftech-website.vercel.app/admin

### What you can do from the admin panel:
- View and respond to **contact form submissions**
- Manage **consultation requests**
- Review **career applications**
- Manage **newsletter subscribers**
- Handle **support tickets**
- Create and edit **blog posts**
- Manage **users** and their roles

---

## 2. Vercel (Hosting & Deployment)

- **Dashboard:** https://vercel.com/alhassan-koromas-projects/niftech-website
- **Login:** https://vercel.com (use your authorized account)
- **What you can do:** Redeploy, add custom domain, manage environment variables, view logs

### How to redeploy after making code changes:
```bash
cd "C:\Users\alhas\OneDrive\Desktop\NIFTECH CYBER SECURITY FIRM WEB SITE\niftech-website"
npx vercel deploy --prod --yes
```

### Environment Variables (already set):
- `DATABASE_URL` — PostgreSQL connection string (Neon)
- `NEXTAUTH_SECRET` — Authentication secret
- `NEXTAUTH_URL` — https://niftech-website.vercel.app
- `ADMIN_EMAIL` — alhassankoroma@outlook.com
- `RESEND_API_KEY` — Email notification API key

---

## 3. Neon (Database)

- **Dashboard:** https://console.neon.tech
- **Login:** Use the account you authorized with neonctl
- **Project:** niftech
- **What you can do:** View all submissions, run SQL queries, export data, manage tables

### Database Tables:
| Table | Purpose |
|-------|---------|
| User | Admin & client accounts |
| ContactSubmission | Contact form entries |
| ConsultationRequest | Consultation bookings |
| QuoteRequest | Service quote requests |
| EmergencyReport | Emergency incident reports |
| NewsletterSubscriber | Email subscribers |
| CareerApplication | Job applications |
| HealthCheckSubmission | Security assessment results |
| BlogPost | Blog articles |
| SupportTicket | Client support tickets |
| TicketReply | Replies to tickets |
| Testimonial | Client testimonials |
| CaseStudy | Case study content |
| Service | Service listings |

---

## 4. Resend (Email Notifications)

- **Dashboard:** https://resend.com
- **Login:** Use the account you created for the API key
- **What you can do:** View sent emails, check delivery status, manage API keys
- **Free tier:** 3,000 emails/month

### Email notifications are sent for:
- New contact form submissions
- Quote requests
- Consultation requests
- Emergency reports (marked urgent)
- Newsletter signups
- Career applications

All notifications go to: **alhassankoroma@outlook.com**

---

## 5. Source Code

- **Location:** `C:\Users\alhas\OneDrive\Desktop\NIFTECH CYBER SECURITY FIRM WEB SITE\niftech-website`
- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS 3.4 + custom design system
- **Database ORM:** Prisma 5 (PostgreSQL)
- **Authentication:** NextAuth.js (JWT + role-based)
- **Email:** Resend (branded HTML templates)
- **Pages:** 67+ (including 8 interactive demo dashboards, 7 new conversion/trust pages)
- **API Endpoints:** 10 (all Zod-validated)

### Key folders:
```
src/
├── app/           → 67+ pages, 10 API routes, admin, portal, demo-center
├── components/    → layout/, ui/, sections/, demo/, admin/, portal/
├── data/          → 21 data files (services, blog, demos, team, downloads, hero-slides, use-cases, etc.)
├── lib/           → auth, prisma, email, validations, env, utils
├── types/         → NextAuth type extensions
prisma/
├── schema.prisma  → 14 indexed models with relations
├── seed-admin.js  → Admin + demo user seeder
public/
├── images/        → Logo, team photos, industry illustrations
```

### New Pages (Upgrade Phase):
| Page | URL Path | Purpose |
|------|----------|---------|
| Book Consultation | `/consultation` | Enhanced consultation booking form |
| Request a Demo | `/request-demo` | Demo request form (linked to demo center) |
| How We Work | `/how-we-work` | Full 10-step visual process timeline |
| Trust Center | `/trust-center` | Security commitments & integrity statement |
| Our Team | `/team` | Team page with departments & skills |
| Downloads | `/downloads` | Company profile, brochures, checklists |
| Use Cases | `/use-cases` | Client success stories & outcomes |

### Homepage Upgrade:
- **Hero Slider** — 4 cinematic slides with auto-transition (7s), full-screen Unsplash backgrounds
- **NIFTECH Labs** — Innovation hub preview section with 4 R&D highlights
- **Use Cases Preview** — Top 3 use cases with challenge/outcome cards
- **FAQ Preview** — Accordion with top 5 FAQs
- **Download CTA** — Strip linking to company downloads
- **Enhanced CTAs** — All bottom CTAs link to `/consultation` + `/request-demo`

### Conversion CTA Overhaul:
All conversion CTAs across the site now route to `/consultation` or `/request-demo` instead of `/contact`:
- Services page, solutions page, packages page, training page
- Industries page, why-niftech page, case-studies page, innovation-lab page
- Demo center page + all 8 demo sub-pages (demo-shell component)
- Digital solutions showcase component
- Cyber health check results page, resources page, FAQ page
- Contact page sidebar now includes Consultation + Demo quick-access cards
- Services/[slug] and services/category/[slug] dynamic pages

### Common tasks:
- **Edit homepage:** `src/app/page.tsx`
- **Edit about page:** `src/app/about/page.tsx`
- **Edit services:** `src/data/services.ts` + `src/data/service-categories.ts`
- **Edit blog posts:** `src/data/blog-posts.ts`
- **Edit demo pages:** `src/app/demo-center/[slug]/page.tsx`
- **Change email templates:** `src/lib/email.ts`
- **Modify database schema:** `prisma/schema.prisma` (run `npx prisma db push` after changes)
- **Edit team:** `src/data/team.ts`
- **Edit downloads:** `src/data/downloads.ts`
- **Edit hero slides:** `src/data/hero-slides.ts`
- **Edit use cases:** `src/data/use-cases.ts`
- **Add new pages:** Create folder in `src/app/`, add `page.tsx` + `layout.tsx` with metadata

---

## 6. Demo Center (8 Interactive Dashboards)

Each demo has a sidebar, dashboard cards, data tables, charts, activity feeds, and a bottom CTA.

| Demo | URL Path |
|------|----------|
| SchoolFlow | `/demo-center/school-management` |
| HR Command | `/demo-center/hr-management` |
| StockPulse | `/demo-center/inventory` |
| BizPulse | `/demo-center/business-dashboard` |
| PrisonOps | `/demo-center/prison-management` |
| ClinicSecure | `/demo-center/clinic-management` |
| ClientHub | `/demo-center/customer-management` |
| BookIt | `/demo-center/booking-system` |

---

## Security Notes

1. Change the admin password after first login
2. Never share API keys or database URLs publicly
3. The `.env` and `.env.local` files contain secrets — never commit them to Git
4. Regularly check Neon dashboard for unusual database activity
5. Security headers (HSTS, X-Frame-Options, etc.) are set in `next.config.js`
6. All public API routes have Zod validation to prevent malformed submissions
