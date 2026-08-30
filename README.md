# NIFTECH Cyber Security Firm — Website

Production-ready corporate website for **NIFTECH Cyber Security Firm**, a cybersecurity and IT solutions company based in Freetown, Sierra Leone. 60+ pages, 8 interactive system demos, full admin panel, client portal, and 10 validated API endpoints.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router, SSG + SSR) |
| **Language** | TypeScript (strict mode) |
| **Styling** | Tailwind CSS 3.4 + CSS variables + custom design system |
| **Animations** | Framer Motion |
| **Icons** | Lucide React (60+ icons) |
| **Forms** | React Hook Form + Zod validation (all forms) |
| **UI Primitives** | Radix UI (Accordion, Dialog, Dropdown, Tabs, Toast) |
| **ORM / DB** | Prisma 5 + PostgreSQL (Neon / Supabase / Vercel Postgres) |
| **Auth** | NextAuth.js (JWT + Credentials provider) |
| **Email** | Resend (branded HTML templates) |
| **Deployment** | Vercel / Netlify (security headers included) |

---

## Pages (60+)

### Public Pages

| Route | Description |
|---|---|
| `/` | Hero, services overview, stats, testimonials, CTA |
| `/about` | Mission, values, team, founder story |
| `/services` | All services grouped by 6 categories |
| `/services/[slug]` | Individual service detail (dynamic) |
| `/services/category/[slug]` | Services filtered by category |
| `/solutions` | Solution packages for different org types |
| `/industries` | 10 industries with tailored challenges/solutions |
| `/training` | Training programs, academy info, certifications |
| `/case-studies` | Client success stories overview |
| `/case-studies/[slug]` | Individual case study detail |
| `/blog` | Blog with search, category filter, gradient thumbnails |
| `/blog/[slug]` | Full blog post with related articles |
| `/contact` | Contact form with validation + success/error states |
| `/careers` | Open positions + application form |
| `/faq` | Accordion FAQ grouped by category (with JSON-LD) |
| `/packages` | Pricing packages (Starter, Professional, Enterprise) |
| `/resources` | Downloadable guides and resources |
| `/emergency` | 24/7 cyber incident reporting form |
| `/cyber-health-check` | Interactive security assessment quiz |
| `/why-niftech` | Trust pillars, process, commitments |
| `/innovation-lab` | R&D showcase, product pipeline |
| `/demo-center` | Interactive demo hub (8 system demos) |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/cookies` | Cookie notice |

### Demo Center (8 Interactive Dashboards)

| Route | System |
|---|---|
| `/demo-center/school-management` | SchoolFlow — students, classes, attendance, grades, fees |
| `/demo-center/hr-management` | HR Command — employees, payroll, performance, departments |
| `/demo-center/inventory` | StockPulse — products, orders, suppliers, warehouses |
| `/demo-center/business-dashboard` | BizPulse — revenue, projects, team, reports |
| `/demo-center/prison-management` | PrisonOps — inmates, cells, cases, staff, movement |
| `/demo-center/clinic-management` | ClinicSecure — patients, prescriptions, billing, doctors |
| `/demo-center/customer-management` | ClientHub — contacts, deals, pipeline, tasks, analytics |
| `/demo-center/booking-system` | BookIt — bookings, services, clients, staff, settings |

### Authenticated Areas

| Route | Access | Description |
|---|---|---|
| `/auth/login` | Public | Login page |
| `/auth/register` | Public | Registration page |
| `/portal` | Client | Client dashboard |
| `/portal/tickets` | Client | Support tickets |
| `/portal/consultations` | Client | Consultation management |
| `/portal/documents` | Client | Documents hub |
| `/portal/profile` | Client | Profile settings |
| `/admin` | Admin/Editor | Admin dashboard with stats |
| `/admin/contacts` | Admin | Contact submissions |
| `/admin/consultations` | Admin | Consultation requests |
| `/admin/applications` | Admin | Career applications |
| `/admin/newsletter` | Admin | Newsletter subscribers |
| `/admin/tickets` | Admin | Support ticket management |
| `/admin/users` | Admin | User management |
| `/admin/blog` | Admin | Blog post management |
| `/admin/blog/new` | Admin | Blog post editor |

---

## API Routes

| Endpoint | Method | Auth | Validation | Description |
|---|---|---|---|---|
| `/api/contact` | POST | — | Zod | Contact form submission + email |
| `/api/consultation` | POST | — | Zod | Consultation booking + email |
| `/api/newsletter` | POST | — | Zod | Newsletter subscription |
| `/api/careers` | POST | — | Zod | Career application + email |
| `/api/emergency` | POST | — | Zod | Cyber incident report + email |
| `/api/quote` | POST | — | Zod | Quote request + email |
| `/api/health-check` | POST | — | Zod | Security assessment results |
| `/api/auth/[...nextauth]` | * | — | — | NextAuth.js handlers |
| `/api/auth/register` | POST | — | Zod | User registration |
| `/api/admin/stats` | GET | Admin | — | Dashboard statistics |

---

## Getting Started

### Prerequisites

- **Node.js** 18.17+ (LTS recommended)
- **npm** 9+ or **pnpm** 8+
- **PostgreSQL** 14+ (optional — site runs fully with mock data)

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd niftech-website

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local — see Environment Variables section below

# 4. Start the development server
npm run dev
```

Open **http://localhost:3000**.

### Available Scripts

```bash
npm run dev          # Development server (hot reload)
npm run build        # Production build (SSG + SSR)
npm run start        # Start production server
npm run lint         # ESLint check
npm run lint:fix     # ESLint auto-fix
npm run type-check   # TypeScript type checking
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:seed      # Seed admin + demo users
npm run db:studio    # Open Prisma Studio GUI
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values.

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | **Yes** | PostgreSQL connection string |
| `NEXTAUTH_URL` | **Yes** | Site URL (http://localhost:3000 for dev) |
| `NEXTAUTH_SECRET` | **Yes** | Generate with `openssl rand -base64 32` |
| `RESEND_API_KEY` | No | Resend email API key (emails skipped if empty) |
| `EMAIL_FROM` | No | Sender email address |
| `ADMIN_EMAIL` | No | Admin notification recipient |
| `NEXT_PUBLIC_SITE_URL` | No | Public site URL |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics ID |
| `NEXT_PUBLIC_WHATSAPP_PHONE` | No | WhatsApp button phone number |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | No | Google Maps embed API key |

---

## Database Setup

The site works without a database (uses mock data from `src/data/`). To enable persistence:

```bash
# 1. Set DATABASE_URL in .env.local to your PostgreSQL instance
# Recommended: Neon (https://neon.tech), Supabase, or Vercel Postgres

# 2. Push the schema
npx prisma db push

# 3. Browse data (optional)
npm run db:studio
```

**Initial account provisioning:** there is no hardcoded seed script. The first
SUPER_ADMIN and ADMIN accounts are created via a one-time, secret-gated
bootstrap endpoint — `POST /api/seed-founder` — using passwords supplied
through the `SEED_FOUNDER_PASSWORD` / `SEED_ADMIN_PASSWORD` environment
variables (see `src/app/api/seed-founder/route.ts`). The endpoint permanently
refuses to run once any `SUPER_ADMIN` exists.

### Database Models (14)

`User`, `Account`, `Session`, `VerificationToken`, `Service`, `BlogPost`, `Testimonial`, `CaseStudy`, `ContactSubmission`, `ConsultationRequest`, `NewsletterSubscriber`, `CareerApplication`, `SupportTicket`, `TicketReply`, `EmergencyReport`, `QuoteRequest`, `HealthCheckSubmission`

All submission models include `status` and `createdAt` indexes for efficient admin queries.

---

## Project Structure

```
niftech-website/
├── prisma/
│   └── schema.prisma           # 14 models, indexed, with relations
├── public/
│   └── images/                 # Static images (logo, team photos)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout — metadata, JSON-LD, fonts
│   │   ├── globals.css         # Design tokens, utilities, animations
│   │   ├── loading.tsx         # Global loading skeleton
│   │   ├── error.tsx           # Global error boundary
│   │   ├── not-found.tsx       # Custom 404 page
│   │   ├── opengraph-image.tsx # Auto-generated OG image
│   │   ├── sitemap.xml/        # Dynamic sitemap
│   │   ├── robots.txt/         # Robots configuration
│   │   ├── api/                # 10 API route handlers
│   │   ├── admin/              # Admin panel (protected)
│   │   ├── portal/             # Client portal (protected)
│   │   ├── auth/               # Login & registration
│   │   ├── demo-center/        # 8 interactive demo pages
│   │   └── [page]/             # All public pages with SEO layouts
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, PublicLayout
│   │   ├── ui/                 # Button, Breadcrumbs, FormStatus, etc.
│   │   ├── sections/           # Page sections (hero, features, etc.)
│   │   ├── demo/               # DemoShell, demo widgets
│   │   ├── admin/              # Admin panel components
│   │   └── portal/             # Portal components
│   ├── data/                   # Mock data (17 files — services, blog, etc.)
│   ├── lib/
│   │   ├── auth.ts             # NextAuth.js configuration
│   │   ├── prisma.ts           # Prisma client singleton
│   │   ├── email.ts            # Resend email service + branded templates
│   │   ├── env.ts              # Runtime environment validation
│   │   ├── validations.ts      # 12 Zod schemas + inferred types
│   │   └── utils.ts            # cn() utility
│   └── types/
│       └── next-auth.d.ts      # NextAuth type extensions
├── .env.example                # All environment variables documented
├── next.config.js              # Image optimization, security headers, bundle opts
├── tailwind.config.ts          # Design system — navy/cyber/neon palette
├── vercel.json                 # Vercel deployment config
├── netlify.toml                # Netlify deployment config
└── package.json
```

---

## Deployment

### Vercel (Recommended)

1. Push repository to **GitHub**
2. Go to [vercel.com/new](https://vercel.com/new) → import repo
3. Vercel auto-detects Next.js — no build config needed
4. Add environment variables from `.env.example`
5. Click **Deploy**

Security headers (HSTS, X-Frame-Options, CSP) are applied automatically via `next.config.js`.

### Netlify

1. Push repository to **GitHub**
2. Go to [app.netlify.com](https://app.netlify.com) → import repo
3. Build command: `npm run build` (auto-detected from `netlify.toml`)
4. Add environment variables
5. Install the `@netlify/plugin-nextjs` plugin (configured in `netlify.toml`)
6. Deploy

### Self-Hosted / Docker

```bash
# Build
npm run build

# Start production server
npm start
# → Runs on port 3000 by default

# Or use PM2 for process management
npx pm2 start npm --name "niftech" -- start
```

---

## Design System

| Token | Value |
|---|---|
| **Navy** | `#050b14` → `#eef2ff` (10 shades) |
| **Cyber** | `#164e63` → `#ecfeff` (9 shades) |
| **Neon** | Blue `#00d4ff`, Green `#00ff88`, Purple `#a855f7` |
| **Font** | Inter (variable, Google Fonts) |
| **Radius** | 0.5rem base, component-specific overrides |
| **Animations** | fade-in, slide-up, glow, float, shimmer |

### CSS Utilities

- `.premium-card` / `.premium-card-dark` — elevated card styles
- `.input-field` / `.input-field-error` — form input styling
- `.section-hero` — gradient hero backgrounds
- `.enterprise-card` — corporate card variant
- `.gradient-text` — cyber gradient text
- `.glass-effect` — frosted glass panels

---

## Security

- **HSTS** with preload enabled
- **X-Frame-Options: DENY** — clickjacking protection
- **X-Content-Type-Options: nosniff** — MIME sniffing protection
- **Strict Referrer-Policy**
- **Permissions-Policy** — camera, mic, geo disabled
- **Zod validation** on all public API routes
- **bcrypt** password hashing (12 rounds)
- **JWT sessions** with role-based access control
- **CSRF protection** via NextAuth.js
- **No `X-Powered-By` header** exposed
- **`poweredByHeader: false`** in Next.js config

---

## Accessibility

- Skip-to-main-content link
- Semantic HTML landmarks (`<main>`, `<nav>`, `<footer>`)
- `:focus-visible` outlines on all interactive elements
- `prefers-reduced-motion` respected (animations disabled)
- `aria-label` and `role` attributes on dynamic content
- Color contrast ratios meet WCAG 2.1 AA guidelines
- Screen-reader-only content via `.sr-only` utility

---

## Scaling Roadmap

- **CMS**: Migrate `src/data/` to Sanity or Strapi for non-technical content editing
- **i18n**: Add Krio / French translations via `next-intl`
- **Payments**: Stripe / Paystack integration for packages
- **Booking**: Cal.com widget for consultation scheduling
- **Support**: Zendesk / Freshdesk API for ticket escalation
- **CI/CD**: GitHub Actions for lint + type-check + build on PR
- **Monitoring**: Sentry error tracking + Vercel Analytics
- **CDN**: Move large images to Cloudinary or Vercel Blob

---

## License

All rights reserved. © NIFTECH Cyber Security Firm.
