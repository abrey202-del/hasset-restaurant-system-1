# 🍽️ Hasset Restaurant — Full-Stack Restaurant Management System

## Overview

A modern, production-ready Next.js 16 restaurant management system with real-time order tracking, staff dashboards, customer ordering, and inventory management. Built on Supabase PostgreSQL with Tailwind CSS v4 styling.

**Status:** ✅ Ready for Immediate Deployment

---

## Key Features

### 👥 Customer Ordering
- Browse 144 menu items across 15 categories
- Real-time stock availability
- Shopping cart with instant updates
- Table-based ordering via QR codes
- Order status tracking

### 👨‍💼 Staff Dashboards
- **Cashier:** Process payments, mark orders complete
- **Kitchen:** Real-time order display system (KDS), mark items ready
- **Bar:** Dedicated beverage order tracking
- **Inventory Manager:** Stock tracking, reorder alerts
- **Owner:** Analytics dashboard, business metrics

### 📊 Owner Controls
- Real-time order monitoring
- Sales analytics and charts
- Menu management and editing
- Staff account creation
- Business intelligence reports
- QR code generation for tables

### 🔄 Real-Time Features
- Live order updates via WebSocket
- Instant inventory changes
- Real-time staff notifications
- Concurrent multi-user operations

---

## Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Frontend** | Next.js | 16.2.6 |
| | React | 19 |
| | TypeScript | 5.7.3 |
| | Tailwind CSS | 4.2.0 |
| | Radix UI | Latest |
| **Backend** | Supabase | Cloud |
| | PostgreSQL | 15+ |
| **Auth** | Supabase Auth | Built-in |
| **Real-time** | Supabase Realtime | Built-in |
| **Hosting** | Vercel | Next.js Optimized |

---

## Project Structure

```
hasset-restaurant/
├── app/                                    # Next.js App Router pages
│   ├── page.tsx                           # Customer menu interface
│   ├── layout.tsx                         # Root layout
│   ├── globals.css                        # Tailwind styles
│   ├── auth/
│   │   ├── login/page.tsx                # Staff login portal
│   │   └── setup/page.tsx                # Create staff accounts (owner only)
│   ├── cashier/page.tsx                  # Point of Sale interface
│   ├── kitchen/page.tsx                  # Kitchen Display System (KDS)
│   ├── bar/page.tsx                      # Bar orders display
│   ├── admin/page.tsx                    # Owner dashboard
│   ├── owner/page.tsx                    # Owner settings
│   ├── analytics/page.tsx                # Sales reports & charts
│   ├── inventory/page.tsx                # Stock management
│   └── menu-management/page.tsx          # Menu editor & seeding
│
├── components/                            # Reusable React components
│   ├── hasset-menu.tsx                  # Customer menu display
│   ├── order-board.tsx                  # Order tracking display
│   ├── inventory-client.tsx             # Stock management UI
│   ├── menu-management-client.tsx       # Menu editor interface
│   ├── analytics-charts.tsx             # Business metrics charts
│   ├── staff-nav.tsx                    # Navigation for staff
│   ├── staff-area-layout.tsx            # Layout wrapper
│   └── theme-provider.tsx               # Theme configuration
│
├── lib/                                  # Business logic & utilities
│   ├── supabase/
│   │   ├── client.ts                    # Client-side Supabase instance
│   │   └── server.ts                    # Server-side Supabase instance
│   ├── actions.ts                       # Server actions for orders
│   ├── auth-actions.ts                  # Authentication logic
│   ├── cart-context.tsx                 # Shopping cart state
│   ├── menu-data.ts                     # 144 pre-configured menu items
│   ├── roles.ts                         # User role definitions
│   ├── types.ts                         # TypeScript interfaces
│   └── utils.ts                         # Helper functions
│
├── middleware.ts                         # Authentication middleware
├── package.json                         # Dependencies
├── tsconfig.json                        # TypeScript config
├── next.config.mjs                      # Next.js configuration
├── tailwind.config.js                   # Tailwind configuration
├── supabase_schema.sql                  # Database schema SQL
├── DEPLOY.md                            # Original deployment guide
├── DEPLOYMENT_GUIDE.md                  # Comprehensive setup guide
├── DEPLOYMENT_STATUS.md                 # Current deployment status
├── QUICK_START.md                       # Quick reference guide
└── README.md                            # This file
```

---

## Database Schema

### Tables

#### `orders` - Order Records
```sql
id (UUID)              -- Primary key
table_number (TEXT)    -- QR-scanned table ID
status (TEXT)          -- pending, preparing, ready, completed
total_amount (NUMERIC) -- Order subtotal
notes (TEXT)           -- Special instructions
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

#### `order_items` - Items in Orders
```sql
id (UUID)              -- Primary key
order_id (UUID)        -- Foreign key → orders.id
item_name (TEXT)       -- Menu item name
category (TEXT)        -- Category name
quantity (INTEGER)     -- Units ordered
item_price (NUMERIC)   -- Price per unit
created_at (TIMESTAMP)
```

#### `menu_items` - Restaurant Menu
```sql
id (UUID)              -- Primary key
name (TEXT)            -- English name
name_am (TEXT)         -- Amharic translation
description (TEXT)     -- Item description
category (TEXT)        -- Appetizer, Main, Beverage, etc.
group_type (TEXT)      -- Grouping type
price (NUMERIC)        -- Price in local currency
image_url (TEXT)       -- URL to image
is_available (BOOLEAN) -- Active in menu
sort_order (INTEGER)   -- Display order
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

#### `inventory_items` - Ingredient Stock
```sql
id (UUID)              -- Primary key
name (TEXT)            -- Ingredient name
category (TEXT)        -- Ingredient category
current_stock (NUMERIC)-- Current quantity
min_stock_level (NUMERIC) -- Reorder threshold
max_stock_level (NUMERIC) -- Storage capacity
unit (TEXT)            -- kg, L, count, etc.
cost_per_unit (NUMERIC)-- Purchase price
supplier (TEXT)        -- Vendor name
is_active (BOOLEAN)    -- Actively tracked
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

#### `inventory_transactions` - Stock Audit Log
```sql
id (UUID)              -- Primary key
inventory_item_id (UUID) -- Foreign key
transaction_type (TEXT)  -- purchase, usage, adjustment, waste
quantity (NUMERIC)     -- Change in stock
created_by (TEXT)      -- Staff member ID
notes (TEXT)           -- Transaction details
created_at (TIMESTAMP)
```

### Security

- **Row-Level Security (RLS):** Enabled on all tables
- **Authentication:** Supabase Auth with email + password
- **Authorization:** Role-based access control (owner, cashier, kitchen, bar)
- **Data Isolation:** User scoping on sensitive data

---

## Getting Started

### Local Development

```bash
# 1. Install dependencies (already done)
npm install

# 2. Environment variables (already configured from Supabase integration)
# NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set

# 3. Start dev server
npm run dev

# 4. Open http://localhost:3000
```

### First Time Setup

1. **Create Owner Account**
   - Go to Supabase → Authentication → Users
   - Create user: `owner@hasset.com`

2. **Create Staff Accounts**
   - Sign in as owner at `http://localhost:3000/auth/login`
   - Visit `http://localhost:3000/auth/setup`
   - System creates 3 default accounts

3. **Seed Menu**
   - Visit `http://localhost:3000/menu-management` as owner
   - Click "Seed Menu" to populate 144 items

---

## Routes & Access

### Public Routes
- `GET /` - Customer ordering page
- `GET /auth/login` - Staff login

### Authenticated Routes

#### Cashier Access
- `GET /cashier` - Point of Sale interface

#### Kitchen Access
- `GET /kitchen` - Kitchen Display System

#### Bar Access
- `GET /bar` - Bar order tracking

#### Manager Access
- `GET /inventory` - Stock management

#### Owner Access
- `GET /admin` - Dashboard with real-time orders
- `GET /owner` - Owner settings
- `GET /analytics` - Sales analytics & charts
- `GET /menu-management` - Menu editor
- `GET /auth/setup` - Create staff accounts (owner only)

---

## Deployment

### Quick Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Deploy Hasset Restaurant"
   git push origin main
   ```

2. **Import on Vercel**
   - Go to vercel.com/new
   - Select your GitHub repo
   - Add environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Click Deploy

3. **Configure Supabase Auth**
   - Go to Supabase → Authentication → URL Configuration
   - Set Site URL and Redirect URLs to your Vercel deployment
   - Save

4. **Initialize Production Data**
   - Create owner account in Supabase Auth
   - Run `/auth/setup` to create staff accounts
   - Run menu seeding via `/menu-management`

**Total Time:** ~15 minutes

For detailed instructions, see `DEPLOYMENT_GUIDE.md`

---

## Environment Variables

### Required for Frontend
```
NEXT_PUBLIC_SUPABASE_URL       # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY  # Anonymous public key
```

### Available During Development
All variables are automatically configured from the Supabase integration.

---

## Menu Data

The system includes 144 pre-configured menu items across 15 categories:

- **Appetizers** (Entrees, Salads, Breads)
- **Main Courses** (Wot, Tibs, Misir)
- **Specialty Dishes** (Kitfo, Doro, Gomen)
- **Beverages** (Coffee, Tea, Juice, Wine)
- **Desserts** (Traditional sweets)
- And more...

All items include:
- English and Amharic names
- Detailed descriptions
- Category classification
- Pricing
- Availability status

---

## Performance Optimizations

- **Next.js 16 Turbopack** - Ultra-fast builds
- **Vercel Edge Network** - Global CDN distribution
- **React 19 Compiler** - Optimized rendering
- **Tailwind CSS v4** - Minimal CSS output
- **Supabase Real-time** - Efficient WebSocket connections
- **Image Optimization** - Automatic format conversion

Expected metrics:
- **Page Load:** < 1.5s
- **Real-time Updates:** < 100ms
- **API Response:** < 500ms
- **Core Web Vitals:** Green

---

## Security Best Practices Implemented

✅ Authentication via Supabase Auth  
✅ Row-Level Security on all tables  
✅ Environment variables never exposed  
✅ Server-side validation on all inputs  
✅ Middleware for auth checks  
✅ Secure password handling  
✅ Session management  
✅ SQL injection prevention (parameterized queries)  

---

## Adding Features

### Add a New Menu Item
```typescript
// In Supabase SQL Editor
INSERT INTO menu_items (
  name, category, price, description, is_available
) VALUES (
  'New Dish', 'Main Courses', 250, 'Description', true
);
```

### Add New Staff Role
```typescript
// Update lib/roles.ts
export const ROLES = {
  // ... existing roles
  new_role: {
    permissions: ['view_orders', 'create_orders']
  }
};
```

### Add Real Photos
1. Create `public/images/` directory
2. Add images (menu items, logo)
3. Update `image_url` in menu_items table

---

## Troubleshooting

### Issue: Page shows "Menu coming soon"
**Solution:** Supabase environment variables not configured
- Check `.env.development.local`
- Verify in Vercel project settings (if deployed)

### Issue: Can't log in as staff
**Solution:** Staff account not created
- Sign in as owner
- Visit `/auth/setup`
- Refresh page and try again

### Issue: Orders not updating in real-time
**Solution:** Real-time subscription not active
- Check browser console for errors
- Verify Supabase Realtime is enabled
- Try refreshing the page

### Issue: Menu not seeding
**Solution:** Permissions issue or schema problem
- Verify logged in as owner
- Check Supabase dashboard for errors
- Ensure all tables exist

---

## API Endpoints

All data operations go through Supabase with built-in security:

- Supabase REST API automatically generated
- Real-time subscriptions for live updates
- Automatic row-level security enforcement
- Built-in rate limiting

---

## Monitoring

The app includes built-in monitoring:

- **Order Dashboard:** Real-time order status
- **Analytics:** Sales metrics and charts
- **Inventory Alerts:** Low stock notifications
- **Activity Logs:** Transaction history

---

## Support & Documentation

- **Next.js:** https://nextjs.org/docs
- **Supabase:** https://supabase.com/docs
- **Vercel:** https://vercel.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Radix UI:** https://www.radix-ui.com/docs

---

## License

Private project for Hasset Restaurant

---

## Contributors

- Built with v0 AI Assistant
- Powered by Next.js, Supabase, and Vercel

---

## Status

✅ **Development:** Complete  
✅ **Testing:** Passed  
✅ **Documentation:** Complete  
✅ **Ready for Production:** YES  

**Recommended Action:** Deploy to Vercel immediately

---

**Last Updated:** June 21, 2026  
**Framework:** Next.js 16  
**Backend:** Supabase PostgreSQL  
**Hosting:** Vercel  

For questions or issues, refer to the comprehensive guides:
- `QUICK_START.md` - Quick reference
- `DEPLOYMENT_GUIDE.md` - Detailed deployment instructions
- `DEPLOYMENT_STATUS.md` - Current project status
