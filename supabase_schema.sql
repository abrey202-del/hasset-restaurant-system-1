-- ============================================================
-- Hasset Restaurant – Supabase Database Schema
-- Run this in your Supabase project's SQL Editor
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- 1. ORDERS
-- ─────────────────────────────────────────────────────────────
create table if not exists orders (
  id              uuid primary key default gen_random_uuid(),
  table_number    text not null,
  status          text not null default 'pending'
                    check (status in ('pending','preparing','ready','served','cancelled')),
  total_amount    numeric(10,2) not null default 0,
  notes           text,
  customer_notified boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- auto-update updated_at on every row change
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger orders_set_updated_at
  before update on orders
  for each row execute procedure set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- 2. ORDER ITEMS
-- ─────────────────────────────────────────────────────────────
create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  item_name   text not null,
  item_price  numeric(10,2) not null,
  quantity    integer not null default 1 check (quantity > 0),
  category    text not null,
  created_at  timestamptz not null default now()
);

create index if not exists order_items_order_id_idx on order_items(order_id);

-- ─────────────────────────────────────────────────────────────
-- 3. MENU ITEMS
-- ─────────────────────────────────────────────────────────────
create table if not exists menu_items (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  name_am     text,                         -- Amharic name (optional)
  price       numeric(10,2) not null,
  category    text not null,               -- e.g. 'breakfast', 'traditional', 'juice'
  group_type  text not null default 'food'
                check (group_type in ('food','drinks')),
  description text,
  image_url   text,
  is_available boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger menu_items_set_updated_at
  before update on menu_items
  for each row execute procedure set_updated_at();

create index if not exists menu_items_category_idx on menu_items(category);
create index if not exists menu_items_group_type_idx on menu_items(group_type);
create index if not exists menu_items_available_idx on menu_items(is_available);

-- ─────────────────────────────────────────────────────────────
-- 4. INVENTORY ITEMS
-- ─────────────────────────────────────────────────────────────
create table if not exists inventory_items (
  id                uuid primary key default gen_random_uuid(),
  name              text not null,
  category          text not null default 'ingredient'
                      check (category in ('ingredient','beverage','supply','packaging')),
  unit              text not null default 'kg',   -- e.g. kg, pcs, L, box
  current_stock     numeric(12,3) not null default 0,
  min_stock_level   numeric(12,3) not null default 0,
  max_stock_level   numeric(12,3),
  cost_per_unit     numeric(10,2) not null default 0,
  supplier          text,
  is_active         boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create trigger inventory_items_set_updated_at
  before update on inventory_items
  for each row execute procedure set_updated_at();

create index if not exists inventory_items_category_idx on inventory_items(category);
create index if not exists inventory_items_active_idx on inventory_items(is_active);

-- ─────────────────────────────────────────────────────────────
-- 5. INVENTORY TRANSACTIONS  (audit log for stock movements)
-- ─────────────────────────────────────────────────────────────
create table if not exists inventory_transactions (
  id                    uuid primary key default gen_random_uuid(),
  inventory_item_id     uuid not null references inventory_items(id) on delete cascade,
  transaction_type      text not null
                          check (transaction_type in ('in','out','adjustment','waste')),
  quantity              numeric(12,3) not null,
  notes                 text,
  created_at            timestamptz not null default now()
);

create index if not exists inv_txn_item_id_idx on inventory_transactions(inventory_item_id);
create index if not exists inv_txn_created_at_idx on inventory_transactions(created_at desc);

-- ─────────────────────────────────────────────────────────────
-- 6. ROW-LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────────────────────────
-- Enable RLS on all tables
alter table orders               enable row level security;
alter table order_items          enable row level security;
alter table menu_items           enable row level security;
alter table inventory_items      enable row level security;
alter table inventory_transactions enable row level security;

-- ── orders ────────────────────────────────────────────────────
-- Anyone (including unauthenticated customers) can INSERT orders
create policy "public can create orders"
  on orders for insert
  to anon, authenticated
  with check (true);

-- Only authenticated staff can read/update orders
create policy "staff can read orders"
  on orders for select
  to authenticated
  using (true);

create policy "staff can update orders"
  on orders for update
  to authenticated
  using (true)
  with check (true);

-- ── order_items ───────────────────────────────────────────────
create policy "public can create order_items"
  on order_items for insert
  to anon, authenticated
  with check (true);

create policy "staff can read order_items"
  on order_items for select
  to authenticated
  using (true);

-- ── menu_items ────────────────────────────────────────────────
-- Everyone can read the menu (customers browsing the QR menu)
create policy "public can read menu_items"
  on menu_items for select
  to anon, authenticated
  using (true);

-- Only authenticated staff can modify the menu
create policy "staff can manage menu_items"
  on menu_items for all
  to authenticated
  using (true)
  with check (true);

-- ── inventory_items ───────────────────────────────────────────
create policy "staff can manage inventory_items"
  on inventory_items for all
  to authenticated
  using (true)
  with check (true);

-- ── inventory_transactions ────────────────────────────────────
create policy "staff can manage inventory_transactions"
  on inventory_transactions for all
  to authenticated
  using (true)
  with check (true);

-- ─────────────────────────────────────────────────────────────
-- 7. REALTIME  (enable broadcasting for live dashboards)
-- ─────────────────────────────────────────────────────────────
-- Run in Supabase Dashboard → Database → Replication, or via SQL:
alter publication supabase_realtime add table orders;
alter publication supabase_realtime add table order_items;
alter publication supabase_realtime add table inventory_items;
