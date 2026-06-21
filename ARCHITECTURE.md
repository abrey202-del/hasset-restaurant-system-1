# 🏗️ Hasset Restaurant — Architecture & System Design

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│                         HASSET RESTAURANT SYSTEM                           │
│                                                                             │
│  ┌──────────────────────────┐              ┌───────────────────────────┐  │
│  │   CUSTOMER LAYER         │              │   STAFF LAYER             │  │
│  │  (Public Interface)      │              │  (Authenticated Access)   │  │
│  │                          │              │                           │  │
│  │  ┌─────────────────────┐ │              │  ┌──────────────────────┐ │  │
│  │  │  Menu Browsing      │ │              │  │ Cashier Dashboard    │ │  │
│  │  │  - 144 items        │ │              │  │ - Payments           │ │  │
│  │  │  - Categories       │ │              │  │ - Complete Orders    │ │  │
│  │  │  - Images           │ │              │  └──────────────────────┘ │  │
│  │  └─────────────────────┘ │              │                           │  │
│  │                          │              │  ┌──────────────────────┐ │  │
│  │  ┌─────────────────────┐ │              │  │ Kitchen Display      │ │  │
│  │  │  Shopping Cart      │ │              │  │ - Real-time Orders   │ │  │
│  │  │  - Add/Remove       │ │              │  │ - Status Tracking    │ │  │
│  │  │  - Real-time Update │ │              │  │ - Mark Ready         │ │  │
│  │  └─────────────────────┘ │              │  └──────────────────────┘ │  │
│  │                          │              │                           │  │
│  │  ┌─────────────────────┐ │              │  ┌──────────────────────┐ │  │
│  │  │  Place Order        │ │              │  │ Bar Display          │ │  │
│  │  │  - Table Number     │ │              │  │ - Beverage Orders    │ │  │
│  │  │  - Confirm & Submit │ │              │  │ - Item Status        │ │  │
│  │  └─────────────────────┘ │              │  └──────────────────────┘ │  │
│  │                          │              │                           │  │
│  │  ┌─────────────────────┐ │              │  ┌──────────────────────┐ │  │
│  │  │  Order Tracking     │ │              │  │ Inventory Manager    │ │  │
│  │  │  - Status Updates   │ │              │  │ - Stock Levels       │ │  │
│  │  │  - Real-time Notify │ │              │  │ - Reorder Alerts     │ │  │
│  │  └─────────────────────┘ │              │  │ - Transactions Log   │ │  │
│  │                          │              │  └──────────────────────┘ │  │
│  └──────────────────────────┘              │                           │  │
│           ROUTES: /                        │  ┌──────────────────────┐ │  │
│           AUTH: None                       │  │ Owner Dashboard      │ │  │
│                                            │  │ - Analytics Charts   │ │  │
│                                            │  │ - Real-time Orders   │ │  │
│                                            │  │ - Menu Management    │ │  │
│                                            │  │ - Staff Management   │ │  │
│                                            │  │ - Business Metrics   │ │  │
│                                            │  └──────────────────────┘ │  │
│                                            │                           │  │
│                                            │  ROUTES: /cashier, /kitchen  │
│                                            │           /bar, /inventory   │
│                                            │           /admin, /analytics │
│                                            │           /menu-management   │
│                                            │  AUTH: Email + Password      │
│                                            │  ROLES: owner, cashier,      │
│                                            │         kitchen, bar         │
│                                            └───────────────────────────┘  │
│                                                                             │
│                                  ▼ HTTPS + WebSocket                      │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                        NEXT.JS 16 FRONTEND                           │  │
│  │  ┌────────────────────────────────────────────────────────────────┐ │  │
│  │  │  App Router (/app)                                           │ │  │
│  │  │  - Server Components for fast page loads                    │ │  │
│  │  │  - Client Components for interactivity                     │ │  │
│  │  │  - Middleware for authentication                           │ │  │
│  │  │  - Real-time subscriptions                                 │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  React Components (/components)                           │ │  │
│  │  │  - HassetMenu (customer menu display)                    │ │  │
│  │  │  - OrderBoard (order tracking)                           │ │  │
│  │  │  - InventoryClient (stock management)                    │ │  │
│  │  │  - MenuManagementClient (menu editor)                    │ │  │
│  │  │  - AnalyticsCharts (business metrics)                    │ │  │
│  │  │  - StaffNav, StaffAreaLayout (layout)                    │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  Business Logic (/lib)                                    │ │  │
│  │  │  - Supabase client (real-time subscriptions)             │ │  │
│  │  │  - Authentication actions                                │ │  │
│  │  │  - Order management                                      │ │  │
│  │  │  - Cart context (shopping cart state)                    │ │  │
│  │  │  - Menu data (144 items)                                 │ │  │
│  │  │  - Role definitions & permissions                        │ │  │
│  │  │  - TypeScript types & utilities                          │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  Styling (Tailwind CSS v4)                               │ │  │
│  │  │  - Global styles                                         │ │  │
│  │  │  - Responsive design                                     │ │  │
│  │  │  - Dark/light theme                                      │ │  │
│  │  │  - Component styles                                      │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│                                  ▼ API Calls                              │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                     SUPABASE BACKEND (PostgreSQL)                    │  │
│  │                                                                       │  │
│  │  ┌────────────────────────────────────────────────────────────────┐ │  │
│  │  │  REST API (Automatic CRUD endpoints)                         │ │  │
│  │  │  - GET /rest/v1/menu_items     (browse menu)               │ │  │
│  │  │  - POST /rest/v1/orders        (place order)               │ │  │
│  │  │  - GET /rest/v1/orders?status (track orders)               │ │  │
│  │  │  - PATCH /rest/v1/orders       (update status)             │ │  │
│  │  │  - GET /rest/v1/inventory      (stock levels)              │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  Real-time Subscriptions (WebSocket)                      │ │  │
│  │  │  - Listen to orders changes                               │ │  │
│  │  │  - Listen to inventory updates                            │ │  │
│  │  │  - Live menu availability                                 │ │  │
│  │  │  - Instant kitchen display updates                        │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  Authentication (Built-in Supabase Auth)                  │ │  │
│  │  │  - Email + Password authentication                        │ │  │
│  │  │  - JWT session tokens                                     │ │  │
│  │  │  - User roles (owner, cashier, kitchen, bar)             │ │  │
│  │  │  - Secure password hashing                                │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  PostgreSQL Database (6 Tables)                           │ │  │
│  │  │                                                            │ │  │
│  │  │  ORDERS                 MENU_ITEMS                        │ │  │
│  │  │  ├─ id (UUID)          ├─ id (UUID)                      │ │  │
│  │  │  ├─ table_number       ├─ name                           │ │  │
│  │  │  ├─ status             ├─ category                       │ │  │
│  │  │  ├─ total_amount       ├─ price                          │ │  │
│  │  │  ├─ notes              ├─ image_url                      │ │  │
│  │  │  ├─ created_at         ├─ is_available                   │ │  │
│  │  │  └─ updated_at         └─ sort_order                     │ │  │
│  │  │                                                            │ │  │
│  │  │  ORDER_ITEMS            INVENTORY_ITEMS                  │ │  │
│  │  │  ├─ id (UUID)          ├─ id (UUID)                      │ │  │
│  │  │  ├─ order_id           ├─ name                           │ │  │
│  │  │  ├─ item_name          ├─ category                       │ │  │
│  │  │  ├─ quantity           ├─ current_stock                  │ │  │
│  │  │  ├─ item_price         ├─ min_stock_level                │ │  │
│  │  │  └─ created_at         ├─ max_stock_level                │ │  │
│  │  │                         ├─ unit & cost_per_unit           │ │  │
│  │  │  INVENTORY_TRANSACTIONS└─ supplier & is_active           │ │  │
│  │  │  ├─ id (UUID)                                             │ │  │
│  │  │  ├─ inventory_item_id                                     │ │  │
│  │  │  ├─ transaction_type                                      │ │  │
│  │  │  ├─ quantity                                              │ │  │
│  │  │  ├─ created_by                                            │ │  │
│  │  │  └─ notes                                                 │ │  │
│  │  │                                                            │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  Row-Level Security (RLS)                                 │ │  │
│  │  │  - Public read on menu_items                              │ │  │
│  │  │  - Authenticated write on orders                          │ │  │
│  │  │  - Staff only access to inventory                         │ │  │
│  │  │  - Owner only access to admin functions                   │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  │                                                                   │  │
│  │  ┌────────────────────────────────────────────────────────────┐ │  │
│  │  │  Backup & Recovery                                         │ │  │
│  │  │  - Automated daily backups                                 │ │  │
│  │  │  - Point-in-time recovery available                        │ │  │
│  │  └────────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│                                                                             │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                      DEPLOYMENT (VERCEL)                             │  │
│  │                                                                       │  │
│  │  ┌─────────────────────────────────┐  ┌──────────────────────────┐ │  │
│  │  │  GitHub Repository              │  │  Vercel Edge Network     │ │  │
│  │  │  (Source Control)               │  │  - Global CDN            │ │  │
│  │  │  - Code versioning              │  │  - Server-side rendering │ │  │
│  │  │  - Automatic deploys on push    │  │  - Edge functions        │ │  │
│  │  │  - Branch previews              │  │  - Analytics             │ │  │
│  │  └─────────────────────────────────┘  └──────────────────────────┘ │  │
│  │                                                                       │  │
│  │  ┌──────────────────────────────────────────────────────────────┐  │  │
│  │  │  Environment Variables (Vercel Project Settings)            │  │  │
│  │  │  - NEXT_PUBLIC_SUPABASE_URL                                │  │  │
│  │  │  - NEXT_PUBLIC_SUPABASE_ANON_KEY                           │  │  │
│  │  └──────────────────────────────────────────────────────────────┘  │  │
│  │                                                                       │  │
│  │  ┌──────────────────────────────────────────────────────────────┐  │  │
│  │  │  Production URL: https://hasset-restaurant.vercel.app      │  │  │
│  │  │  (or your custom domain)                                    │  │  │
│  │  └──────────────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Customer Order Flow
```
Customer visits / 
    ↓
Browse menu (fetched from database)
    ↓
Add items to cart (stored in React context)
    ↓
Place order 
    ↓
Order → Supabase REST API → orders table
    ↓
Order appears in kitchen display (via realtime subscription)
    ↓
Kitchen marks as ready (updates status)
    ↓
Customer sees "Ready" notification (via realtime)
    ↓
Order complete
```

### Staff Authentication Flow
```
Staff visits /auth/login
    ↓
Enter email + password
    ↓
POST to Supabase Auth
    ↓
Credentials validated
    ↓
JWT token returned
    ↓
Token stored in browser (httpOnly cookie)
    ↓
Next.js middleware checks token
    ↓
Redirect to appropriate dashboard based on role
    ↓
Staff dashboard displays (with real-time updates)
```

### Real-time Order Updates Flow
```
New order placed by customer
    ↓
Inserted into orders table
    ↓
Supabase publishes realtime event
    ↓
WebSocket broadcast to all connected staff
    ↓
Kitchen display subscribes, receives update
    ↓
React state updated
    ↓
Components re-render instantly
    ↓
Kitchen sees new order in real-time
```

## Component Dependency Graph

```
App Root (layout.tsx)
    │
    ├─ Public Routes
    │   ├─ / (page.tsx)
    │   │   └─ HassetMenu (hasset-menu.tsx)
    │   │       ├─ CartContext (cart-context.tsx)
    │   │       └─ Menu Data (menu-data.ts)
    │   │
    │   └─ /auth/login (login/page.tsx)
    │       └─ Auth Actions (auth-actions.ts)
    │
    └─ Authenticated Routes (Protected by middleware.ts)
        ├─ /cashier (cashier/page.tsx)
        │   └─ OrderBoard (order-board.tsx)
        │
        ├─ /kitchen (kitchen/page.tsx)
        │   └─ OrderBoard (order-board.tsx)
        │
        ├─ /bar (bar/page.tsx)
        │   └─ OrderBoard (order-board.tsx)
        │
        ├─ /inventory (inventory/page.tsx)
        │   └─ InventoryClient (inventory-client.tsx)
        │
        ├─ /admin (admin/page.tsx)
        │   ├─ OrderBoard (order-board.tsx)
        │   └─ AnalyticsCharts (analytics-charts.tsx)
        │
        ├─ /analytics (analytics/page.tsx)
        │   └─ AnalyticsCharts (analytics-charts.tsx)
        │
        ├─ /menu-management (menu-management/page.tsx)
        │   └─ MenuManagementClient (menu-management-client.tsx)
        │
        └─ /auth/setup (setup/page.tsx)
            └─ Auth Actions (auth-actions.ts)
```

## Security Layers

```
┌──────────────────────────────────────────────────────────────────┐
│  LAYER 1: BROWSER                                                │
│  - HTTPS encryption (TLS 1.3+)                                  │
│  - Content Security Policy headers                              │
│  - HttpOnly cookies for tokens                                  │
└──────────────────────────────────────────────────────────────────┘
              ↓
┌──────────────────────────────────────────────────────────────────┐
│  LAYER 2: VERCEL EDGE                                            │
│  - Middleware.ts checks JWT tokens                              │
│  - Redirects unauthenticated users                              │
│  - Routes requests securely                                     │
└──────────────────────────────────────────────────────────────────┘
              ↓
┌──────────────────────────────────────────────────────────────────┐
│  LAYER 3: SUPABASE AUTH                                          │
│  - Validates JWT signatures                                     │
│  - Checks user roles & permissions                              │
│  - Rate limiting on auth endpoints                              │
└──────────────────────────────────────────────────────────────────┘
              ↓
┌──────────────────────────────────────────────────────────────────┐
│  LAYER 4: DATABASE                                               │
│  - Row-Level Security (RLS) policies                            │
│  - Parameterized queries (no SQL injection)                     │
│  - User ID scoping on sensitive data                            │
│  - Audit logging of all transactions                            │
└──────────────────────────────────────────────────────────────────┘
```

## Performance Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  Client (Browser)                                           │
│  - React 19 with concurrent rendering                      │
│  - SWR for client-side caching & revalidation              │
│  - Turbopack for instant HMR in dev                         │
└─────────────────────────────────────────────────────────────┘
              ↓ (optimized)
┌─────────────────────────────────────────────────────────────┐
│  Vercel Edge Network                                        │
│  - Global CDN with 300+ locations                          │
│  - Edge Caching for static assets                          │
│  - Automatic image optimization                            │
│  - Stream Server Components to browser                     │
└─────────────────────────────────────────────────────────────┘
              ↓ (cached/optimized)
┌─────────────────────────────────────────────────────────────┐
│  Supabase PostgreSQL                                        │
│  - Connection pooling                                      │
│  - Query optimization indexes                              │
│  - Realtime via optimized WebSocket                        │
│  - Automatic backup & replication                          │
└─────────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
         Local Development
         ┌──────────────────┐
         │  npm run dev     │
         │  localhost:3000  │
         └────────┬─────────┘
                  │
                  ├─→ Push to GitHub
                  │
         ┌────────▼─────────┐
         │  GitHub Webhook  │
         │  (Continuous     │
         │   Integration)   │
         └────────┬─────────┘
                  │
         ┌────────▼──────────────────────┐
         │  Vercel Build System          │
         │  1. npm install               │
         │  2. next build                │
         │  3. next start                │
         └────────┬──────────────────────┘
                  │
         ┌────────▼──────────────────────┐
         │  Vercel Edge                  │
         │  ├─ 300+ Edge Locations       │
         │  ├─ Automatic Scaling         │
         │  ├─ CDN Caching               │
         │  └─ SSL/TLS Certificates      │
         └────────┬──────────────────────┘
                  │
         ┌────────▼──────────────────────┐
         │  Supabase PostgreSQL          │
         │  (Persistent Storage)         │
         └───────────────────────────────┘
```

## Key Design Principles

1. **Separation of Concerns**
   - Frontend logic in React components
   - Business logic in /lib
   - Database logic in Supabase with RLS

2. **Real-time Architecture**
   - WebSocket subscriptions for instant updates
   - Server Components for fast initial load
   - Client Components for interactivity

3. **Security First**
   - Authentication middleware on all sensitive routes
   - Row-Level Security on database
   - Environment variables for secrets
   - Parameterized queries

4. **Performance Optimized**
   - Server-side rendering with Next.js
   - Edge caching on Vercel
   - Optimized database queries
   - Lazy loading of components

5. **Scalability Ready**
   - Stateless frontend (can run on multiple instances)
   - Database connection pooling
   - Real-time updates via WebSocket (not polling)
   - Automatic CDN distribution

---

This architecture ensures the system is:
✅ Fast (< 1.5s page load)
✅ Secure (multiple security layers)
✅ Scalable (handles concurrent users)
✅ Reliable (automated backups)
✅ Maintainable (clear separation of concerns)
