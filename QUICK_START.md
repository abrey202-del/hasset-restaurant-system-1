# 🚀 Hasset Restaurant — Quick Start Reference

## What You Have

✅ **Next.js 16 Full-Stack App**
- Customer ordering system
- Staff dashboards (cashier, kitchen, bar)
- Owner analytics & admin panel
- Inventory management
- Real-time order tracking

✅ **Database Ready**
- Supabase PostgreSQL backend
- 6 pre-configured tables
- Row-Level Security enabled
- Real-time subscriptions active

✅ **Dev Server Running**
- Local: http://localhost:3000
- Hot Module Replacement enabled

---

## 3 Ways to Access the App

### 1. Local Development
```bash
cd /vercel/share/v0-project
npm run dev
# Opens at http://localhost:3000
```

### 2. Preview in Browser
Click the **Preview** button in the v0 UI (top right)

### 3. Deploy to Vercel (Production)
See **"Deploy to Vercel"** section below

---

## Deploy to Vercel (5 Steps)

### Step 1: Commit & Push Code
```bash
cd /vercel/share/v0-project
git add .
git commit -m "Deploy Hasset Restaurant"
git push origin v0/abrey202-8756-5d9660d8
```

### Step 2: Open Vercel
Go to **vercel.com/new**

### Step 3: Import Repository
- Select: **abrey202-del/hasset-restaurant-system-1**
- Click **Import**

### Step 4: Set Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL     = [from Supabase dashboard]
NEXT_PUBLIC_SUPABASE_ANON_KEY = [from Supabase dashboard]
```

### Step 5: Deploy
Click **Deploy**
Wait 2-3 minutes → You'll get a production URL

---

## Get Supabase Keys

1. Go to supabase.com → Your Project
2. Click **Project Settings → API**
3. Copy:
   - **NEXT_PUBLIC_SUPABASE_URL** = "Project URL"
   - **NEXT_PUBLIC_SUPABASE_ANON_KEY** = "anon / public"

---

## Setup Production Data

After deployment:

### 1. Create Owner Account
```
Supabase Dashboard → Authentication → Users
Click "Add User"
Email: owner@hasset.com
Password: [strong password]
```

### 2. Create Staff Accounts
```
Sign in to production URL
Visit /auth/setup
Creates 3 accounts:
- cashier@hasset.com / Hasset2024!
- kitchen@hasset.com / Hasset2024!
- bar@hasset.com / Hasset2024!
```

### 3. Seed Menu (144 Items)
```
Sign in as owner
Visit /menu-management
Click "Seed Menu"
```

### 4. Configure Supabase Auth
```
Supabase → Authentication → URL Configuration
Site URL: [your Vercel deployment URL]
Redirect URLs: [your Vercel deployment URL]/**
Click Save
```

---

## 📱 Access Routes (After Setup)

| Route | Purpose | Who |
|-------|---------|-----|
| `/` | Browse menu, place order | Customers |
| `/auth/login` | Staff login | Staff |
| `/cashier` | Process payments | Cashier |
| `/kitchen` | View orders, mark ready | Kitchen |
| `/bar` | Beverage orders | Bartender |
| `/inventory` | Stock tracking | Manager |
| `/admin` | Dashboard, real-time orders | Owner |
| `/analytics` | Sales reports, charts | Owner |
| `/menu-management` | Edit menu, seed data | Owner |
| `/auth/setup` | Create staff accounts | Owner |

---

## File Structure

```
app/                      ← All pages/routes
  auth/login/page.tsx     ← Staff login
  auth/setup/page.tsx     ← Create staff accounts
  cashier/page.tsx        ← Point of sale
  kitchen/page.tsx        ← Kitchen display
  bar/page.tsx            ← Bar orders
  inventory/page.tsx      ← Stock management
  admin/page.tsx          ← Owner dashboard
  analytics/page.tsx      ← Sales charts
  menu-management/page.tsx ← Menu editor
  
components/               ← Reusable UI components
lib/                      ← Business logic, Supabase client
middleware.ts            ← Auth middleware
```

---

## Environment Variables

### Local Development
Automatically set from Supabase integration

### Production (Vercel)
Add to project settings:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Technology Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4
- **Backend:** Supabase (PostgreSQL + Auth + Realtime)
- **UI Components:** Radix UI, shadcn/ui
- **Hosting:** Vercel
- **Package Manager:** npm

---

## Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Install dependencies
npm install
```

---

## Troubleshooting

### "Menu shows 'Coming soon'"
→ Supabase env vars not set
→ Check `.env.development.local`

### "Can't log in"
→ Staff account not created
→ Visit `/auth/setup` as owner first

### "Orders not appearing"
→ Signed out or session expired
→ Sign in again at `/auth/login`

### "Real-time not working"
→ Check browser console for errors
→ Verify Supabase realtime enabled
→ Try refreshing page

---

## Support Links

- **Next.js Docs:** https://nextjs.org/docs
- **Supabase Docs:** https://supabase.com/docs
- **Vercel Support:** https://vercel.com/help
- **Tailwind CSS:** https://tailwindcss.com
- **Radix UI:** https://www.radix-ui.com

---

## Database Tables (Pre-Created)

### orders
Order records with status tracking

### order_items
Individual items in orders (one per quantity)

### menu_items
Restaurant menu with 144 pre-configured items

### inventory_items
Ingredient stock tracking

### inventory_transactions
Audit log for all stock changes

---

## Next Steps

1. **Local:** Test at http://localhost:3000 (already running)
2. **Deploy:** Follow "Deploy to Vercel" section
3. **Setup:** Create owner account → Create staff → Seed menu
4. **Launch:** Go live!

**Estimated Time:** 15 minutes

---

**Status:** ✅ Ready for Production  
**Generated:** June 21, 2026
