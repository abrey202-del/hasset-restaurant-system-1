'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { menuData, GROUPS } from '@/lib/menu-data'

interface OrderItem {
  item_name: string
  item_price: number
  quantity: number
  category: string
}

interface CreateOrderData {
  table_number: string
  total_amount: number
  notes?: string
  items: OrderItem[]
}

export async function createOrder(data: CreateOrderData) {
  const supabase = await createClient()

  // 1. Insert the order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      table_number: data.table_number,
      total_amount: data.total_amount,
      notes: data.notes || null,
    })
    .select()
    .single()

  if (orderError || !order) {
    console.error("Error creating order:", orderError)
    return {
      success: false,
      error: orderError?.message || "Failed to create order",
    }
  }

  // 2. Insert the order items, linked to the order
  const { error: itemsError } = await supabase.from("order_items").insert(
    data.items.map((item) => ({
      order_id: order.id,
      item_name: item.item_name,
      item_price: item.item_price,
      quantity: item.quantity,
      category: item.category,
    }))
  )

  if (itemsError) {
    console.error("Error creating order items:", itemsError)
    // Roll back the order so we don't leave an empty order behind
    await supabase.from("orders").delete().eq("id", order.id)
    return {
      success: false,
      error: itemsError.message || "Failed to save order items",
    }
  }

  revalidatePath("/admin")
  revalidatePath("/kitchen")

  return {
    success: true,
    order,
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
  
  if (error) {
    console.error('Error updating order status:', error)
    return { success: false, error: error.message }
  }
  
  revalidatePath('/admin')
  revalidatePath('/kitchen')
  return { success: true }
}

export async function getOrders() {
  const supabase = await createClient()
  
  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (*)
    `)
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching orders:', error)
    return []
  }
  
  return orders
}

export async function getActiveOrders() {
  const supabase = await createClient()
  
  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (*)
    `)
    .in('status', ['pending', 'preparing', 'ready'])
    .order('created_at', { ascending: true })
  
  if (error) {
    console.error('Error fetching active orders:', error)
    return []
  }
  
  return orders
}

export async function seedMenuItems() {
  const supabase = await createClient()
  
  // Check if menu items already exist
  const { count } = await supabase
    .from('menu_items')
    .select('*', { count: 'exact', head: true })
  
  if (count && count > 0) {
    return { success: true, message: 'Menu items already seeded', count }
  }
  
  // Prepare menu items for insertion
  const menuItems: Array<{
    name: string
    name_am: string | null
    price: number
    category: string
    group_type: 'food' | 'drinks'
    description: string | null
    is_available: boolean
    sort_order: number
  }> = []
  
  let sortOrder = 0
  
  // Map categories to groups
  const categoryToGroup: Record<string, 'food' | 'drinks'> = {}
  GROUPS.forEach(group => {
    group.cats.forEach(cat => {
      categoryToGroup[cat] = group.id as 'food' | 'drinks'
    })
  })
  
  // Flatten menu data into items
  Object.entries(menuData).forEach(([categoryKey, category]) => {
    category.items.forEach(item => {
      menuItems.push({
        name: item.name,
        name_am: null,
        price: item.price,
        category: categoryKey === 'colddrinks' ? 'cold' : categoryKey === 'hotdrinks' ? 'hot' : categoryKey,
        group_type: categoryToGroup[categoryKey] || 'food',
        description: item.desc || null,
        is_available: true,
        sort_order: sortOrder++
      })
    })
  })
  
  // Insert all menu items
  const { error } = await supabase
    .from('menu_items')
    .insert(menuItems)
  
  if (error) {
    console.error('Error seeding menu items:', error)
    return { success: false, error: error.message }
  }
  
  revalidatePath('/menu-management')
  revalidatePath('/')
  return { success: true, message: `Seeded ${menuItems.length} menu items`, count: menuItems.length }
}

export async function getMenuItems() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_available', true)
    .order('group_type')
    .order('category')
    .order('sort_order')
  
  if (error) {
    console.error('Error fetching menu items:', error)
    return []
  }
  
  return data
}

// ── Customer-facing menu (live, DB-backed) ─────────────────────────
//
// Reshapes the flat menu_items rows into the same
// `Record<categoryKey, { label, icon, color, items }>` structure that
// lib/menu-data.ts exports statically, so the customer menu component
// can render live data (respecting is_available + price edits from
// /menu-management) without changing its rendering logic.
//
// label/icon/color are presentation-only metadata that doesn't exist
// in the DB schema, so we still source those from the static config
// (keyed by category string). Items themselves always come from the DB.

export async function getLiveMenuData() {
  const items = await getMenuItems()

  const grouped: Record<
    string,
    { label: string; icon: string; color: string; items: { name: string; desc: string; price: number }[] }
  > = {}

  // group_type -> ordered list of category keys, built from what's
  // actually in the DB (not the static GROUPS list) so any new
  // category created in /menu-management shows up as a tab/pill
  // automatically instead of silently never rendering.
  const groupCats: Record<string, string[]> = { food: [], drinks: [] }

  for (const row of items) {
    const key = row.category
    if (!grouped[key]) {
      const staticMeta = menuData[key]
      grouped[key] = {
        label: staticMeta?.label || key.charAt(0).toUpperCase() + key.slice(1),
        icon: staticMeta?.icon || "utensils",
        color: staticMeta?.color || "#c39c4b",
        items: [],
      }
      const groupType = row.group_type === "drinks" ? "drinks" : "food"
      if (!groupCats[groupType].includes(key)) {
        groupCats[groupType].push(key)
      }
    }
    grouped[key].items.push({
      name: row.name,
      desc: row.description || "",
      price: Number(row.price),
    })
  }

  return { menuData: grouped, groupCats }
}

// ── Menu management (staff) ──────────────────────────────────────

export async function getAllMenuItems() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .order('group_type')
    .order('category')
    .order('sort_order')

  if (error) {
    console.error('Error fetching menu items:', error)
    return []
  }
  return data
}

export async function toggleMenuItemAvailability(id: string, isAvailable: boolean) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('menu_items')
    .update({ is_available: isAvailable })
    .eq('id', id)

  if (error) return { success: false, error: error.message }
  revalidatePath('/menu-management')
  revalidatePath('/')
  return { success: true }
}

export async function updateMenuItemPrice(id: string, price: number) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('menu_items')
    .update({ price })
    .eq('id', id)

  if (error) return { success: false, error: error.message }
  revalidatePath('/menu-management')
  revalidatePath('/')
  return { success: true }
}

export async function createMenuItem(item: {
  name: string
  price: number
  category: string
  group_type: 'food' | 'drinks'
  description?: string
}) {
  const supabase = await createClient()
  const { error } = await supabase.from('menu_items').insert({
    name: item.name,
    price: item.price,
    category: item.category,
    group_type: item.group_type,
    description: item.description || null,
    is_available: true,
    sort_order: 999,
  })

  if (error) return { success: false, error: error.message }
  revalidatePath('/menu-management')
  revalidatePath('/')
  return { success: true }
}

export async function deleteMenuItem(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('menu_items').delete().eq('id', id)
  if (error) return { success: false, error: error.message }
  revalidatePath('/menu-management')
  revalidatePath('/')
  return { success: true }
}

// ── Inventory ─────────────────────────────────────────────────────

export async function getInventoryItems() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('inventory_items')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching inventory:', error)
    return []
  }
  return data
}

export async function createInventoryItem(item: {
  name: string
  category: 'ingredient' | 'beverage' | 'supply' | 'packaging'
  unit: string
  current_stock: number
  min_stock_level: number
  cost_per_unit: number
  supplier?: string
}) {
  const supabase = await createClient()
  const { error } = await supabase.from('inventory_items').insert(item)
  if (error) return { success: false, error: error.message }
  revalidatePath('/inventory')
  return { success: true }
}

export async function adjustStock(
  inventoryItemId: string,
  quantity: number,
  type: 'in' | 'out' | 'adjustment' | 'waste',
  notes?: string
) {
  const supabase = await createClient()

  const { data: item, error: fetchError } = await supabase
    .from('inventory_items')
    .select('current_stock')
    .eq('id', inventoryItemId)
    .single()

  if (fetchError || !item) {
    return { success: false, error: fetchError?.message || 'Item not found' }
  }

  const delta = type === 'out' || type === 'waste' ? -Math.abs(quantity) : Math.abs(quantity)
  const newStock = type === 'adjustment' ? quantity : Number(item.current_stock) + delta

  const { error: updateError } = await supabase
    .from('inventory_items')
    .update({ current_stock: newStock })
    .eq('id', inventoryItemId)

  if (updateError) return { success: false, error: updateError.message }

  await supabase.from('inventory_transactions').insert({
    inventory_item_id: inventoryItemId,
    transaction_type: type,
    quantity,
    notes: notes || null,
  })

  revalidatePath('/inventory')
  return { success: true }
}

export async function deleteInventoryItem(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('inventory_items').update({ is_active: false }).eq('id', id)
  if (error) return { success: false, error: error.message }
  revalidatePath('/inventory')
  return { success: true }
}

// ── Analytics ─────────────────────────────────────────────────────

export async function getAnalyticsSummary(daysBack = 30) {
  const supabase = await createClient()
  const since = new Date()
  since.setDate(since.getDate() - daysBack)

  const { data: orders, error } = await supabase
    .from('orders')
    .select('id, total_amount, status, created_at, order_items(item_name, item_price, quantity, category)')
    .gte('created_at', since.toISOString())
    .neq('status', 'cancelled')
    .order('created_at', { ascending: true })

  if (error) {
    console.error('Error fetching analytics:', error)
    return null
  }

  const revenueByDay: Record<string, number> = {}
  const itemCounts: Record<string, number> = {}
  const categoryRevenue: Record<string, number> = {}
  let totalRevenue = 0

  for (const order of orders) {
    const day = order.created_at.slice(0, 10)
    revenueByDay[day] = (revenueByDay[day] || 0) + Number(order.total_amount)
    totalRevenue += Number(order.total_amount)

    for (const item of order.order_items || []) {
      itemCounts[item.item_name] = (itemCounts[item.item_name] || 0) + item.quantity
      categoryRevenue[item.category] =
        (categoryRevenue[item.category] || 0) + item.item_price * item.quantity
    }
  }

  const topItems = Object.entries(itemCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }))

  const revenueTimeline = Object.entries(revenueByDay)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, revenue]) => ({ date, revenue }))

  const categoryBreakdown = Object.entries(categoryRevenue).map(([category, revenue]) => ({
    category,
    revenue,
  }))

  return {
    totalRevenue,
    totalOrders: orders.length,
    avgOrderValue: orders.length ? totalRevenue / orders.length : 0,
    topItems,
    revenueTimeline,
    categoryBreakdown,
  }
}

// ── Owner dashboard ───────────────────────────────────────────────

export async function getOwnerOverview() {
  const supabase = await createClient()
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  const { data: todayOrders } = await supabase
    .from('orders')
    .select('total_amount, status')
    .gte('created_at', todayStart.toISOString())
    .neq('status', 'cancelled')

  const { data: activeInventory } = await supabase
    .from('inventory_items')
    .select('current_stock, min_stock_level')
    .eq('is_active', true)

  const lowStockCount = (activeInventory || []).filter(
    (i) => Number(i.current_stock) < Number(i.min_stock_level)
  ).length

  const revenueToday = (todayOrders || []).reduce((s, o) => s + Number(o.total_amount), 0)
  const ordersToday = (todayOrders || []).length

  return {
    revenueToday,
    ordersToday,
    lowStockCount,
  }
}
