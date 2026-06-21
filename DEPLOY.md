# Hasset Restaurant — Deployment Guide

## Quick Overview

This is a full-stack Next.js 16 app backed by Supabase (PostgreSQL + Realtime + Auth).  
Deployment takes about 15 minutes from a fresh start.

**Stack:** Next.js 16 · TypeScript · Tailwind CSS v4 · Supabase · Vercel  
**Package manager:** pnpm

---

## Step 1 — Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in (free tier is fine).
2. Click **New project**, give it a name (e.g. `hasset-restaurant`), set a database password.
3. Wait ~2 minutes for provisioning.

---

## Step 2 — Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor → New Query**.
2. Paste the entire contents of `supabase_schema.sql` into the editor.
3. Click **Run**.

This creates all 5 tables (`orders`, `order_items`, `menu_items`, `inventory_items`, `inventory_transactions`), the `updated_at` trigger, all Row-Level Security policies, and registers the Realtime publication.

---

## Step 3 — Get Your API Keys

In the Supabase dashboard go to **Project Settings → API**. You need:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | "Project URL" (e.g. `https://xxxx.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | "anon / public" key |

---

## Step 4 — Local Development

```bash
# 1. Install dependencies
pnpm install

# 2. Create your local env file
cp .env.local.example .env.local
# Then open .env.local and fill in your two Supabase values

# 3. Start the dev server
pnpm dev
# Opens at http://localhost:3000
```

---

## Step 5 — First-Time Setup (do this once)

After the dev server is running:

1. **Create the owner account** — go to your Supabase dashboard → **Authentication → Users → Add User**. Use a strong password. This is the account you'll use for everything admin.

2. **Create staff accounts** — sign in to the app as the owner, then visit `http://localhost:3000/auth/setup`. This creates:
   - `cashier@hasset.com` / `Hasset2024!`
   - `kitchen@hasset.com` / `Hasset2024!`
   - `bar@hasset.com` / `Hasset2024!`
   
   > ⚠️ Have each staff member change their password on first login.

3. **Seed the menu** — go to `http://localhost:3000/menu-management` and click the **"Seed Menu"** button. This populates the `menu_items` table from the built-in catalogue (144 items across 15 categories).

---

## Step 6 — Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repo.
3. Under **Environment Variables**, add both:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**. Vercel auto-detects Next.js — no build config needed.

After deploy:
- Copy your Vercel deployment URL (e.g. `https://hasset-restaurant.vercel.app`)
- In Supabase → **Authentication → URL Configuration**, add it to:
  - **Site URL**: `https://hasset-restaurant.vercel.app`
  - **Redirect URLs**: `https://hasset-restaurant.vercel.app/**`

Every `git push` to `main` triggers an automatic redeploy.

---

## Step 7 — Post-Deployment Checklist

| Task | How | Done? |
|---|---|---|
| Run `supabase_schema.sql` | Supabase SQL Editor | ☐ |
| Set environment variables | Vercel project settings | ☐ |
| Create owner account | Supabase Auth → Add User | ☐ |
| Create staff accounts | Sign in → `/auth/setup` | ☐ |
| Seed menu items | `/menu-management` → Seed Menu | ☐ |
| Add Vercel URL to Supabase Auth | Supabase → Auth → URL Configuration | ☐ |
| Test customer order flow | Open `/` in browser, place order | ☐ |
| Verify order appears in `/admin` | Real-time check | ☐ |
| Test Kitchen + Bar displays | Open `/kitchen` and `/bar` | ☐ |
| Test staff login/logout | All 8 staff routes | ☐ |
| Print and laminate QR codes | `/admin` → QR Modal | ☐ |

---

## Adding Real Photos

The app ships with rich gradient placeholders so it looks great immediately. When you have real photos:

1. Create `public/images/` in the project root.
2. Add your images: `hasset-logo.jpg`, `food-1.jpg` through `food-7.jpg`.
3. In `lib/menu-data.ts`, uncomment/update the image paths at the top of the file (instructions are in the comments there).

---

## Staff Accounts & Access

| Email | Role | Pages |
|---|---|---|
| `cashier@hasset.com` | Cashier | Cashier, Admin, Kitchen, Bar, Inventory, Analytics |
| `kitchen@hasset.com` | Kitchen Staff | Kitchen, Admin, Bar, Cashier |
| `bar@hasset.com` | Bartender | Bar, Admin, Kitchen, Cashier |
| *(owner)* | Owner | All pages including Owner Dashboard |

---

## Page Quick-Reference

| URL | Purpose | Access |
|---|---|---|
| `/` | Customer menu (QR ordering) | Public |
| `/admin` | Order management hub | Staff |
| `/cashier` | Cashier station | Staff |
| `/kitchen` | Kitchen display | Staff |
| `/bar` | Bar display | Staff |
| `/owner` | Owner dashboard | Staff |
| `/analytics` | Business analytics | Staff |
| `/inventory` | Inventory management | Staff |
| `/menu-management` | Menu CRUD | Staff |
| `/auth/login` | Staff login | Public |
| `/auth/setup` | Create default staff accounts (run once) | Owner |

---

## Troubleshooting

**"Invalid API key" error on startup**  
→ Check your `.env.local` values match exactly what Supabase shows under Project Settings → API.

**Orders not appearing in real time**  
→ Verify `orders` and `order_items` are in the Realtime publication. Re-run `supabase_schema.sql` if needed (it uses `CREATE TABLE IF NOT EXISTS` so it's safe to re-run).

**Staff can't log in after deploy**  
→ Make sure your Vercel URL is in Supabase → Auth → URL Configuration → Redirect URLs.

**"relation does not exist" database error**  
→ The schema hasn't been run yet. Go to Supabase SQL Editor and run `supabase_schema.sql`.
