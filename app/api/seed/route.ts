import { createClient } from '@supabase/supabase-js'
import { menuData, GROUPS } from '@/lib/menu-data'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Use service role key to bypass RLS
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Check if menu items already exist
    const { count } = await supabase
      .from('menu_items')
      .select('*', { count: 'exact', head: true })

    if (count && count > 0) {
      return NextResponse.json({
        success: true,
        message: 'Menu items already seeded',
        count
      })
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
      return NextResponse.json({
        success: false,
        error: error.message
      }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: `Seeded ${menuItems.length} menu items`,
      count: menuItems.length
    })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json(
      { success: false, error: 'Seed failed' },
      { status: 500 }
    )
  }
}
