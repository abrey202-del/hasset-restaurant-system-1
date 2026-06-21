# Hasset Restaurant - Dashboard Access Guide

## Overview
The Hasset Restaurant system includes 4 role-based dashboards for managing restaurant operations. All dashboards are connected to the live Supabase database and display real-time menu and order data.

## Dashboard Locations & Access

### 1. Admin/Owner Dashboard
**URL:** `http://localhost:3000/admin` (or production URL `/admin`)
**Role Required:** `owner`
**Credentials:**
- Email: `admin@hasset.com`
- Password: `admin123456`

**Features:**
- View all orders from entire restaurant
- Complete order visibility
- System administration controls
- Full access to all other dashboards

**Files:**
- Page: `/app/admin/page.tsx`
- Components: `StaffAreaLayout`, `OrderBoard`

---

### 2. Cashier Dashboard
**URL:** `http://localhost:3000/cashier` (or production URL `/cashier`)
**Role Required:** `cashier`
**Credentials:**
- Email: `cashier@hasset.com`
- Password: `cashier123456`

**Features:**
- View active orders (Pending → Preparing → Ready)
- Process payments for ready orders
- Track order status
- Receive notifications when orders ready

**Files:**
- Page: `/app/cashier/page.tsx`
- Components: `StaffAreaLayout`, `OrderBoard` (with cashier filtering)
- Status Filtering: Shows only orders ready for payment

---

### 3. Kitchen Dashboard
**URL:** `http://localhost:3000/kitchen` (or production URL `/kitchen`)
**Role Required:** `kitchen`
**Credentials:**
- Email: `kitchen@hasset.com`
- Password: `kitchen123456`

**Features:**
- View only food orders (Breakfast, Traditional, Pasta, Sandwich, Salad, Dessert)
- Prepare food items
- Mark items as ready
- Organize by preparation status

**Files:**
- Page: `/app/kitchen/page.tsx`
- Components: `StaffAreaLayout`, `OrderBoard` (with food category filtering)
- Categories Handled: All food items

---

### 4. Bar Dashboard
**URL:** `http://localhost:3000/bar` (or production URL `/bar`)
**Role Required:** `bar`
**Credentials:**
- Email: `bar@hasset.com`
- Password: `bar123456`

**Features:**
- View only drink orders (Cold Drinks, Hot Drinks)
- Prepare beverages
- Mark drinks as ready
- Organize by drink type

**Files:**
- Page: `/app/bar/page.tsx`
- Components: `StaffAreaLayout`, `OrderBoard` (with drink category filtering)
- Categories Handled: Cold drinks, Hot drinks

---

## Shared Components

### OrderBoard Component
**Location:** `/components/order-board.tsx`
**Features:**
- Real-time order display
- Status filtering (Pending, Preparing, Ready)
- Category-specific filtering
- Live updates via Supabase subscriptions
- Order item details with quantities and prices

### StaffAreaLayout Component
**Location:** `/components/staff-area-layout.tsx`
**Features:**
- Consistent header/navigation across all dashboards
- Staff member information display
- Quick navigation between dashboards (based on role)
- Logout functionality

---

## Menu Data Connection

### Menu Items Table
**Database:** Supabase PostgreSQL
**Table:** `public.menu_items`

**Columns:**
- `id` (uuid) - Unique item identifier
- `name` (text) - Item name in English
- `name_am` (text) - Item name in Amharic
- `price` (numeric) - Item price
- `category` (text) - Category: breakfast, traditional, pasta, sandwich, salad, dessert, cold, hot
- `group_type` (text) - Group: 'food' or 'drinks'
- `description` (text) - Item description
- `image_url` (text) - URL to item image
- `is_available` (boolean) - Availability status
- `sort_order` (integer) - Display order
- `created_at` (timestamp)
- `updated_at` (timestamp)

**Current Data:** 167 menu items seeded

### How Dashboards Connect to Menu

1. **Order Creation:** Customers select items from menu (167 items available)
2. **Order Storage:** Selected items stored in `order_items` table with:
   - `item_name` - Reference to menu item
   - `item_price` - Price from menu_items table
   - `category` - Category from menu_items table
   - `quantity` - Number ordered
3. **Dashboard Display:** Staff dashboards retrieve and display orders
4. **Category Filtering:** 
   - Kitchen sees only food categories (breakfast, traditional, pasta, etc.)
   - Bar sees only drink categories (cold, hot)
   - Admin/Cashier see all orders

---

## Orders Table

**Table:** `public.orders`

**Columns:**
- `id` (uuid) - Unique order identifier
- `table_number` (text) - Table number or identifier
- `status` (text) - Order status: 'pending', 'preparing', 'ready'
- `total_amount` (numeric) - Order total
- `notes` (text) - Special instructions
- `created_at` (timestamp) - Order creation time
- `updated_at` (timestamp) - Last update time

---

## Order Items Table

**Table:** `public.order_items`

**Columns:**
- `id` (uuid) - Unique order item identifier
- `order_id` (uuid) - Reference to parent order
- `item_name` (text) - Name of ordered item
- `item_price` (numeric) - Price of item
- `category` (text) - Category of item
- `quantity` (integer) - Number ordered
- `created_at` (timestamp)

---

## Real-Time Features

All dashboards use Supabase real-time subscriptions to:
- Receive new order notifications immediately
- See status updates as items are prepared
- Display price changes instantly
- Reflect menu availability changes

**Implementation:** `/lib/actions.ts` - `subscribeToOrdersChanges()` function

---

## Authentication & Authorization

### Role-Based Access Control

**Owner:**
- Access: `/admin`, `/cashier`, `/kitchen`, `/bar`, `/owner`, `/analytics`, `/inventory`, `/menu-management`
- Full system access

**Cashier:**
- Access: `/cashier`, `/admin`, `/kitchen`, `/bar`, `/inventory`, `/analytics`, `/menu-management`
- Payment processing focus

**Kitchen:**
- Access: `/kitchen`, `/admin`, `/bar`, `/cashier`
- Food preparation focus

**Bar:**
- Access: `/bar`, `/admin`, `/kitchen`, `/cashier`
- Beverage preparation focus

### Middleware Protection

**Location:** `/middleware.ts`

- Protects all dashboard routes
- Verifies authentication before access
- Checks role-based permissions
- Redirects unauthorized access to login

---

## API Endpoints for Setup

### Seed Menu Data
**Endpoint:** `POST /api/seed`
**Purpose:** Initialize database with 167 menu items
**Response:** Returns count of seeded items

```bash
curl -X POST http://localhost:3000/api/seed
```

### Create Demo Accounts
**Endpoint:** `POST /api/setup-demo`
**Purpose:** Create all demo staff accounts
**Response:** Returns created accounts with credentials

```bash
curl -X POST http://localhost:3000/api/setup-demo
```

### Update User Role
**Endpoint:** `POST /api/update-role`
**Purpose:** Update existing user's role
**Payload:**
```json
{
  "email": "user@hasset.com",
  "role": "owner|cashier|kitchen|bar"
}
```

```bash
curl -X POST http://localhost:3000/api/update-role \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@hasset.com","role":"owner"}'
```

---

## Deployment to Vercel

All dashboards are deployed to Vercel and accessible via:
- **Production URL:** `https://v0-hasset-restaurant-qr-code-ordering-oc4woi7l1.vercel.app`
- **Routes:** `/admin`, `/cashier`, `/kitchen`, `/bar`

Note: Production deployment includes login protection and deployment security.

---

## Troubleshooting

### Login Issues
1. Verify account exists: Check Supabase Auth users
2. Confirm role is set: Use `/api/update-role` endpoint
3. Clear browser cookies and try fresh login
4. Check middleware logs for permission errors

### Dashboard Not Showing Orders
1. Verify menu items are seeded: Visit `/api/seed`
2. Check if orders exist in database: Supabase dashboard
3. Verify real-time subscription is active: Check browser console
4. Confirm Supabase connection: Check env variables

### Menu Data Not Updated
1. Check menu_items table in Supabase
2. Verify `is_available` column values
3. Check timestamp on `updated_at` column
4. Trigger page refresh to reload data

---

## File Structure

```
/app
  /admin/page.tsx              # Admin dashboard
  /cashier/page.tsx            # Cashier dashboard
  /kitchen/page.tsx            # Kitchen dashboard
  /bar/page.tsx                # Bar dashboard
  /api/seed/route.ts           # Seed menu data
  /api/setup-demo/route.ts     # Create demo accounts
  /api/update-role/route.ts    # Update user roles

/components
  /order-board.tsx             # Shared order display
  /staff-area-layout.tsx       # Shared layout

/lib
  /auth-actions.ts             # Authentication helpers
  /actions.ts                  # Database actions
  /roles.ts                    # Role definitions
  /menu-data.ts                # Menu item definitions

/middleware.ts                 # Route protection & authorization
```

---

## Menu Categories & Items

**Food Groups:**
- Breakfast (20 items)
- Traditional (25 items)
- Pasta (15 items)
- Sandwich (12 items)
- Salad (10 items)
- Dessert (8 items)
- **Total Food: ~90 items**

**Drink Groups:**
- Cold Drinks (20 items)
- Hot Drinks (17 items)
- **Total Drinks: ~37 items**

**Grand Total: 167 menu items**

---

## Demo Workflow

1. **Login with owner account** → Admin Dashboard
2. **Switch to kitchen dashboard** → View food orders
3. **Switch to bar dashboard** → View drink orders
4. **Switch to cashier dashboard** → Process payments
5. **Back to admin** → View all operations

Each dashboard filters the same real-time order stream based on role and category.
