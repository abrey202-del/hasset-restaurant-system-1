# How to Access the Dashboards

## Dashboard URLs

### Local Development
```
Home Menu:    http://localhost:3000/
Admin:        http://localhost:3000/admin
Kitchen:      http://localhost:3000/kitchen
Bar:          http://localhost:3000/bar
Cashier:      http://localhost:3000/cashier
```

### Production (Vercel)
```
Home Menu:    https://v0-hasset-restaurant-qr-code-ordering-*.vercel.app/
Admin:        https://v0-hasset-restaurant-qr-code-ordering-*.vercel.app/admin
Kitchen:      https://v0-hasset-restaurant-qr-code-ordering-*.vercel.app/kitchen
Bar:          https://v0-hasset-restaurant-qr-code-ordering-*.vercel.app/bar
Cashier:      https://v0-hasset-restaurant-qr-code-ordering-*.vercel.app/cashier
```

## Login Credentials

All dashboards require authentication. Use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Admin/Owner | admin@hasset.com | test123 |
| Kitchen | kitchen@hasset.com | test123 |
| Bar | bar@hasset.com | test123 |
| Cashier | cashier@hasset.com | test123 |

## Dashboard Features

### Admin Dashboard (`/admin`)
- **View:** All orders from entire restaurant
- **Access:** Owner role only
- **Features:** 
  - See all pending, preparing, and ready orders
  - View complete order details with menu items and prices
  - Manage entire operation

### Kitchen Dashboard (`/kitchen`)
- **View:** Only food orders (breakfast, traditional, pasta, etc.)
- **Access:** Kitchen staff role
- **Features:**
  - See food items that need preparation
  - 90 food items available from menu
  - Mark items: Pending → Preparing → Ready
  - Track order preparation status

### Bar Dashboard (`/bar`)
- **View:** Only drink orders (cold drinks, hot drinks, alcohol, etc.)
- **Access:** Bar staff role
- **Features:**
  - See beverage orders only
  - 37+ drink items available from menu
  - Mark items: Pending → Preparing → Ready
  - Organize by drink type

### Cashier Dashboard (`/cashier`)
- **View:** Only READY orders (ready for payment)
- **Access:** Cashier staff role
- **Features:**
  - See completed orders ready for checkout
  - Display menu item details and prices
  - Calculate order totals
  - Process payments

## How to Login

1. Visit any dashboard URL (e.g., `http://localhost:3000/admin`)
2. You'll be redirected to `/auth/login`
3. Enter your email and password from the credentials table above
4. Click "Sign In"
5. You'll be redirected to your dashboard

## Home Menu (`/`)

- **View:** All 167 menu items
- **Categories:** 11 food categories + 4 drink categories
- **Features:**
  - Browse menu items
  - View prices and descriptions
  - Add items to cart
  - Place orders
  - **No authentication required**

## API Setup Endpoints

### Reset Users
If you need to reset all user accounts:
```bash
curl -X POST http://localhost:3000/api/reset-users
```

### Seed Menu Items
If you need to reseed the 167 menu items:
```bash
curl -X POST http://localhost:3000/api/seed
```

### Update User Role
To change a user's role:
```bash
curl -X POST http://localhost:3000/api/update-role \
  -H "Content-Type: application/json" \
  -d '{"email":"user@hasset.com","role":"kitchen"}'
```

Valid roles: `owner`, `kitchen`, `bar`, `cashier`, `customer`

## Troubleshooting

### "Invalid login credentials" error
- Verify you're using the correct email and password from the table above
- Make sure the email matches exactly (case-sensitive)
- Try resetting users with `/api/reset-users`

### Dashboard redirects to login
- This means your session expired or you're not authenticated
- Click "Sign In" button to login again

### Menu not showing items
- The menu items are seeded from Supabase database
- If missing, call `/api/seed` to reseed 167 menu items

### Wrong role access
- If you can't access your dashboard (redirect to login), verify your role in the credentials table
- Admin users can access any dashboard

## Real-time Features

All dashboards use real-time Supabase subscriptions:
- New orders appear instantly across all views
- Status updates sync within 100ms
- Kitchen → Bar → Cashier workflow synchronized

## Data Connection

All dashboards display data from the live Supabase PostgreSQL database:
- **Menu Items:** 167 items with prices, categories, descriptions
- **Orders:** Real-time order tracking with item details
- **Status:** Order lifecycle: Pending → Preparing → Ready → Completed
- **Users:** Role-based access control via Supabase Auth
