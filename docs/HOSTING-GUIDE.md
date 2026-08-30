# NIFTECH Website — Hosting Guide

> Send this document to your hosting provider with all technical details needed to deploy the NIFTECH website.

---

## 1. Project Overview

| Field | Value |
|-------|-------|
| **Project Name** | NIFTECH Digital Infrastructure |
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **CSS** | Tailwind CSS 3.4 |
| **Database** | PostgreSQL (via Prisma ORM) |
| **Authentication** | NextAuth.js (credentials + sessions) |
| **Email Service** | Resend API |
| **Total Pages** | 84 static + dynamic pages |
| **Node.js Version** | 18.x or 20.x LTS (required) |

---

## 2. Server Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| **Node.js** | v18.17+ | v20 LTS |
| **RAM** | 1 GB | 2 GB+ |
| **Storage** | 500 MB | 1 GB |
| **CPU** | 1 vCPU | 2 vCPU |
| **Database** | PostgreSQL 14+ | PostgreSQL 15+ |
| **SSL/HTTPS** | Required | Required |
| **OS** | Ubuntu 20.04+ / Any Linux | Ubuntu 22.04 |

### IMPORTANT:
- This is a **Node.js application** — it requires a server that can run Node.js processes
- This is **NOT** a static HTML site and **CANNOT** run on shared PHP hosting
- The server must support **long-running processes** (Node.js server)
- SSL/HTTPS is **mandatory** for authentication to work

---

## 3. Compatible Hosting Types

### ✅ Compatible:
- **VPS** (DigitalOcean, Hetzner, Contabo, Linode, Vultr, AWS EC2)
- **Managed Node.js platforms** (Railway, Render, Fly.io)
- **cPanel with Node.js support** (CloudLinux-based hosts with "Setup Node.js App")
- **Dedicated servers** with root access

### ❌ NOT Compatible:
- Shared PHP hosting (GoDaddy shared, Bluehost shared, Namecheap shared)
- Static site hosting without Node.js (GitHub Pages, Netlify static-only)
- WordPress-only hosting

---

## 4. Installation Steps

```bash
# Step 1: Clone or upload the project files to the server
# (transfer all files from the niftech-website folder)

# Step 2: Navigate to project directory
cd /path/to/niftech-website

# Step 3: Install dependencies
npm install

# Step 4: Set up environment variables (see Section 5)
# Create a file called .env.local with the variables below

# Step 5: Set up the database
npx prisma generate
npx prisma db push

# Step 6: Seed the admin user
npm run db:seed

# Step 7: Build the application
npm run build
# OR: npx next build

# Step 8: Start the production server
npm start
# This starts the server on port 3000
```

---

## 5. Environment Variables

Create a file called `.env.local` in the project root with these values:

```env
# ════════════════════════════════════════════════════════════
# NIFTECH Website — Production Environment Variables
# ════════════════════════════════════════════════════════════

# ── DATABASE (PostgreSQL) ────────────────────────── [REQUIRED]
# Replace with your actual PostgreSQL credentials
DATABASE_URL="postgresql://USERNAME:PASSWORD@HOST:5432/niftech_db?schema=public"

# ── Authentication ───────────────────────────────── [REQUIRED]
# NEXTAUTH_URL must be your actual domain with https
NEXTAUTH_URL="https://yourdomain.com"
# Generate secret with: openssl rand -base64 32
NEXTAUTH_SECRET="GENERATE_A_RANDOM_32_CHARACTER_SECRET_HERE"

# ── Public Site Config ───────────────────────────── [REQUIRED]
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
NEXT_PUBLIC_SITE_NAME="NIFTECH Digital Infrastructure"

# ── Email Service (Resend) ───────────────────────── [OPTIONAL]
# Sign up at https://resend.com for API key
RESEND_API_KEY=""
EMAIL_FROM="NIFTECH <noreply@yourdomain.com>"
ADMIN_EMAIL="alhassankoroma54@gmail.com"

# ── WhatsApp ─────────────────────────────────────── [OPTIONAL]
NEXT_PUBLIC_WHATSAPP_PHONE="+23276646665"

# ── Google Analytics ─────────────────────────────── [OPTIONAL]
NEXT_PUBLIC_GA_ID=""

# ── Google Maps ──────────────────────────────────── [OPTIONAL]
NEXT_PUBLIC_GOOGLE_MAPS_KEY=""
```

### How to generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```
Or use: https://generate-secret.vercel.app/32

---

## 6. Database Setup

### Option A: Use a managed PostgreSQL service (recommended)
- **Neon** (https://neon.tech) — free tier available
- **Supabase** (https://supabase.com) — free tier available
- **Railway** (https://railway.app)
- **AWS RDS** / **DigitalOcean Managed Databases**

### Option B: Install PostgreSQL on the same server
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo -u postgres createuser niftech_user --pwprompt
sudo -u postgres createdb niftech_db --owner=niftech_user
```

Then your DATABASE_URL would be:
```
postgresql://niftech_user:YOUR_PASSWORD@localhost:5432/niftech_db?schema=public
```

### Database Tables (14 tables, auto-created by Prisma):
- User, Account, Session, VerificationToken
- Service, BlogPost, Testimonial, CaseStudy
- ContactSubmission, ConsultationRequest, NewsletterSubscriber
- CareerApplication, SupportTicket, TicketReply
- EmergencyReport, QuoteRequest, HealthCheckSubmission

---

## 7. Running in Production

### Option A: Using PM2 (recommended for VPS)
```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start npm --name "niftech" -- start

# Save PM2 process list (auto-restart on reboot)
pm2 save
pm2 startup

# Monitor
pm2 status
pm2 logs niftech
```

### Option B: Using systemd service
Create `/etc/systemd/system/niftech.service`:
```ini
[Unit]
Description=NIFTECH Website
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/niftech-website
ExecStart=/usr/bin/npm start
Restart=on-failure
Environment=NODE_ENV=production
Environment=PORT=3000

[Install]
WantedBy=multi-user.target
```

Then:
```bash
sudo systemctl enable niftech
sudo systemctl start niftech
```

---

## 8. Reverse Proxy (Nginx)

The app runs on port 3000. Use Nginx to proxy your domain to it:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### SSL with Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## 9. Admin Panel Access

After deployment:

| URL | Purpose |
|-----|---------|
| `https://yourdomain.com/admin` | Admin dashboard (manage content, view submissions) |
| `https://yourdomain.com/portal` | Client portal (tickets, consultations) |
| `https://yourdomain.com/auth/login` | Login page |
| `https://yourdomain.com/auth/register` | Registration page |

### Initial Admin Provisioning
There is no hardcoded seed script. Create the founder SUPER_ADMIN and general
ADMIN account by calling the one-time bootstrap endpoint:

```
POST /api/seed-founder
Header: x-seed-secret: <SEED_SECRET>
```

Set `SEED_SECRET`, `SEED_FOUNDER_PASSWORD`, and `SEED_ADMIN_PASSWORD` in your
deployment environment variables before calling this endpoint. It permanently
refuses to run once any `SUPER_ADMIN` account exists — see
`src/app/api/seed-founder/route.ts`. Change the password immediately after
first login.

---

## 10. Domain & DNS Configuration

Point your domain's DNS to the server IP:

| Type | Name | Value |
|------|------|-------|
| A | @ | YOUR_SERVER_IP |
| A | www | YOUR_SERVER_IP |
| CNAME | www | yourdomain.com |

---

## 11. Post-Deployment Checklist

- [ ] Database connected and tables created
- [ ] Admin user seeded
- [ ] SSL certificate installed
- [ ] Domain pointing to server
- [ ] Site loads at https://yourdomain.com
- [ ] Admin panel accessible at /admin
- [ ] Contact form submissions work
- [ ] WhatsApp button appears
- [ ] Email notifications sending (if Resend configured)

---

## 12. Maintenance Commands

```bash
# Update the site (after code changes)
cd /path/to/niftech-website
git pull origin main
npm install
npx prisma db push
npm run build
pm2 restart niftech

# View logs
pm2 logs niftech

# View database
npx prisma studio
# (opens at http://localhost:5555)

# Backup database
pg_dump -U niftech_user niftech_db > backup_$(date +%Y%m%d).sql
```

---

## 13. Contact for Support

- **Owner:** Engr. Alhassan Koroma
- **Email:** alhassankoroma54@gmail.com
- **Phone:** +23276646665 / +212617227085 / +8615527569035

---

*Document generated for NIFTECH Digital Infrastructure website hosting.*
