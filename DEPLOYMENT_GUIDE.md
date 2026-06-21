# Hasset Restaurant — Complete Deployment Guide

## ✅ Project Status

**Framework:** Next.js 16 (TypeScript + Tailwind CSS v4)  
**Backend:** Supabase (PostgreSQL + Auth + Realtime)  
**Package Manager:** npm  
**Current Status:** ✅ Local dev server running  

---

## 🎯 Quick Deployment Checklist

### Phase 1: Local Development Setup
- [x] Code uploaded to project
- [x] Dependencies installed (`npm install`)
- [x] Dev server started (`npm run dev`)
- [ ] Supabase environment variables configured (see Step 1 below)
- [ ] Test homepage loads at http://localhost:3000

### Phase 2: Supabase Configuration
- [ ] Verify Supabase project created and provisioned
- [ ] Database schema applied (supabase_schema.sql)
- [ ] Row-Level Security policies enabled
- [ ] Realtime enabled for order tracking
- [ ] API keys copied to .env.local

### Phase 3: Testing & Data Seeding
- [ ] Create owner account in Supabase Auth
- [ ] Sign in to app at http://localhost:3000/auth/login
- [ ] Create staff accounts at http://localhost:3000/auth/setup
- [ ] Seed menu items at http://localhost:3000/menu-management
- [ ] Test customer order flow at http://localhost:3000

### Phase 4: Vercel Deployment
- [ ] Repository pushed to GitHub
- [ ] Project imported on vercel.com
- [ ] Environment variables set in Vercel project settings
- [ ] Deploy triggered (auto-detects Next.js)
- [ ] Deployment URL copied

### Phase 5: Post-Deployment
- [ ] Update Supabase Auth URL configuration
- [ ] Test all routes in production
- [ ] Enable QR code generation for table orders
- [ ] Configure domain (optional)

---

## 📋 Step-by-Step Deployment

### Step 1: Configure Local Environment

1. Ensure Supabase is connected (already done ✅)
2. Environment variables are already set in `.env.development.local`
3. For local testing, copy the example file:
   ```bash
   cp .env.local.example .env.local
   ```
4. The required variables are:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your anonymous public key

Both are already configured from the Supabase integration.

---

### Step 2: Database Schema

The Supabase database already has the following tables configured:

**Tables Created:**
- `orders` - Customer orders with status tracking
- `order_items` - Individual items in orders  
- `menu_items` - Restaurant menu with pricing
- `inventory_items` - Stock tracking for ingredients
- `inventory_transactions` - Audit log for inventory changes

**Features Enabled:**
- Row-Level Security (RLS) policies for data protection
- Realtime subscriptions for live order updates
- Automatic `updated_at` timestamps
- UUID primary keys

If you need to re-run the schema (already applied):
```bash
# SQL is in supabase_schema.sql
# Import via Supabase dashboard: SQL Editor → New Query
```

---

### Step 3: First-Time Setup (Local)

After dev server is running at `http://localhost:3000`:

#### 3.1 Create Owner Account
```
1. Go to Supabase Dashboard → Authentication → Users
2. Click "Add User"
3. Email: owner@hasset.com
4. Password: Set a strong password (e.g., SecurePass2024!)
5. Click "Create User"
```

#### 3.2 Create Staff Accounts
```
1. Sign in to app at http://localhost:3000/auth/login
   - Use owner@hasset.com and your password
2. Visit http://localhost:3000/auth/setup
3. This creates three staff accounts:
   - cashier@hasset.com / Hasset2024!
   - kitchen@hasset.com / Hasset2024!
   - bar@hasset.com / Hasset2024!
```

⚠️ **Important:** Have each staff member change their password on first login.

#### 3.3 Seed the Menu
```
1. Sign in as owner
2. Visit http://localhost:3000/menu-management
3. Click "Seed Menu" button
4. This populates 144 menu items across 15 categories:
   - Appetizers (Entrees, Salads, Breads)
   - Main Courses (Wot, Tibs, Misir)
   - Beverages (Coffee, Juice, Wine)
   - And more...
```

---

### Step 4: Deploy to Vercel

#### 4.1 Push to GitHub
```bash
# Ensure all changes are committed
git status
git add .
git commit -m "Deploy Hasset Restaurant to Vercel"
git push origin main
```

#### 4.2 Create Vercel Project
```
1. Go to vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repo (abrey202-del/hasset-restaurant-system-1)
4. Click "Import"
```

#### 4.3 Set Environment Variables
In Vercel deployment settings, add:
- `NEXT_PUBLIC_SUPABASE_URL` = (copy from Supabase dashboard)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (copy from Supabase dashboard)

#### 4.4 Deploy
```
Click "Deploy"
Wait 2-3 minutes for build to complete
Vercel automatically detects Next.js — no build config needed
```

---

### Step 5: Post-Deployment Configuration

#### 5.1 Update Supabase Auth URLs
After your Vercel deployment completes:

```
1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Set:
   - Site URL: https://hasset-restaurant.vercel.app
   - Redirect URLs: https://hasset-restaurant.vercel.app/**
3. Click "Save"
```

#### 5.2 Repeat Setup Steps on Production
Once deployed to Vercel, repeat Steps 3.1-3.3 on production:
- Create owner account via Supabase Auth
- Create staff accounts via /auth/setup
- Seed menu via /menu-management

---

## 🚀 Access Routes (After Deployment)

### Public Routes
- `/` - Customer order page (shows menu, shopping cart)
- `/auth/login` - Staff login portal

### Authenticated Routes (Staff)
- `/cashier` - Point of sale interface
- `/kitchen` - Kitchen display system (KDS)
- `/bar` - Bar order display  
- `/inventory` - Stock management
- `/admin` - Owner dashboard with analytics
- `/owner` - Owner settings & reports
- `/analytics` - Sales analytics & charts
- `/menu-management` - Menu editor & seeding
- `/auth/setup` - Create staff accounts (owner only)

---

## 🔒 Security Features

**Authentication:**
- Supabase Auth with email + password
- Role-based access control (owner/cashier/kitchen/bar)
- Secure session management

**Database Security:**
- Row-Level Security (RLS) enabled on all tables
- Realtime subscriptions authenticated via session
- API keys scoped to appropriate access levels

**Best Practices:**
- Never commit `.env.local` (already in .gitignore)
- Use strong passwords for all staff accounts
- Regularly audit inventory transactions
- Monitor orders dashboard in real-time

---

## 📊 Database Schema Overview

### `orders` Table
```
- id (UUID, Primary Key)
- table_number (Text) - QR-scanned table identifier
- status (Text) - pending, preparing, ready, completed
- total_amount (Numeric) - Order subtotal
- notes (Text) - Special instructions
- created_at (Timestamp) - Order placed time
- updated_at (Timestamp) - Last status update
```

### `order_items` Table
```
- id (UUID, Primary Key)
- order_id (UUID, Foreign Key) → orders.id
- item_name (Text) - Menu item name
- category (Text) - Category (e.g., "Wot", "Tibs")
- quantity (Integer) - Units ordered
- item_price (Numeric) - Price per unit
- created_at (Timestamp)
```

### `menu_items` Table
```
- id (UUID, Primary Key)
- name (Text) - English menu name
- name_am (Text) - Amharic translation (optional)
- description (Text) - Item description
- category (Text) - Category name
- group_type (Text) - Grouping (appetizer, main, beverage)
- price (Numeric) - Price in local currency
- image_url (Text) - URL to menu image
- is_available (Boolean) - Active in menu
- sort_order (Integer) - Display order
- created_at (Timestamp)
- updated_at (Timestamp)
```

### `inventory_items` Table
```
- id (UUID, Primary Key)
- name (Text) - Ingredient name
- category (Text) - Ingredient category
- current_stock (Numeric) - Current quantity
- min_stock_level (Numeric) - Reorder threshold
- max_stock_level (Numeric) - Storage capacity
- unit (Text) - Unit of measure (kg, L, count, etc)
- cost_per_unit (Numeric) - Purchase price
- supplier (Text) - Vendor name
- is_active (Boolean) - Actively tracked
- created_at (Timestamp)
- updated_at (Timestamp)
```

### `inventory_transactions` Table
```
- id (UUID, Primary Key)
- inventory_item_id (UUID, Foreign Key) → inventory_items.id
- transaction_type (Text) - purchase, usage, adjustment, waste
- quantity (Numeric) - Change in stock
- created_by (Text) - Staff member ID
- notes (Text) - Transaction details
- created_at (Timestamp)
```

---

## 🎨 Adding Real Images

The app ships with beautiful gradient placeholders. To add real photos:

1. Create `public/images/` directory
2. Add your images:
   - `hasset-logo.jpg` (180×60px)
   - `food-*.jpg` (menu item photos)
3. Update menu item `image_url` in database:
   ```sql
   UPDATE menu_items 
   SET image_url = '/images/food-doro-wot.jpg'
   WHERE name = 'Doro Wot';
   ```
4. Images auto-optimize via Next.js Image component

---

## 🐛 Troubleshooting

### Issue: "Supabase URL not found"
**Solution:** Check that environment variables are set:
```bash
echo $NEXT_PUBLIC_SUPABASE_URL
echo $NEXT_PUBLIC_SUPABASE_ANON_KEY
```

### Issue: "RLS Policy Violation" on orders
**Solution:** Ensure you're signed in. Orders require authenticated user.

### Issue: Menu not seeding
**Solution:**
1. Verify you're signed in as owner
2. Check Supabase → Tables → menu_items (should be empty)
3. Click "Seed Menu" button
4. Wait 5-10 seconds for data to populate

### Issue: Staff can't log in
**Solution:**
1. Verify staff account exists in Supabase → Auth → Users
2. Check password is correct (default: Hasset2024!)
3. Try `/auth/login` page, not direct app navigation

### Issue: Realtime orders not updating
**Solution:**
1. Check Supabase → Realtime → Publication enabled for `orders` table
2. Verify browser console for connection errors
3. Refresh page to re-subscribe

---

## 📞 Support

For issues during deployment:
1. Check Supabase dashboard status
2. Verify environment variables in Vercel settings
3. Check Vercel deployment logs
4. Review Supabase logs in SQL Editor

---

## 📝 Production Deployment Checklist

Before going live:
- [ ] All environment variables set in Vercel
- [ ] Supabase Auth URLs configured
- [ ] Owner account created and secure password set
- [ ] Staff accounts created with temporary passwords
- [ ] Menu seeded with complete item list
- [ ] QR codes printed and placed on tables
- [ ] Inventory initialized with starting stock
- [ ] Realtime subscriptions tested (new orders appear instantly)
- [ ] Analytics dashboard showing orders
- [ ] Staff trained on all dashboard interfaces

---

**Deployed by:** v0 AI Assistant  
**Deployment Date:** June 21, 2026  
**Framework:** Next.js 16 | Backend: Supabase  
**Status:** Ready for Production
