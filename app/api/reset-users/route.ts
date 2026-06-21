import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Get all users
    const { data: users } = await supabase.auth.admin.listUsers()

    if (!users?.users) {
      return NextResponse.json({ success: false, error: 'No users found' }, { status: 404 })
    }

    // Delete all users
    for (const user of users.users) {
      await supabase.auth.admin.deleteUser(user.id)
    }

    // Create demo staff accounts with simpler passwords
    const staffAccounts = [
      { email: 'admin@hasset.com', password: 'test123', role: 'owner' },
      { email: 'cashier@hasset.com', password: 'test123', role: 'cashier' },
      { email: 'kitchen@hasset.com', password: 'test123', role: 'kitchen' },
      { email: 'bar@hasset.com', password: 'test123', role: 'bar' }
    ]

    const createdAccounts = []

    for (const account of staffAccounts) {
      const { data, error } = await supabase.auth.admin.createUser({
        email: account.email,
        password: account.password,
        email_confirm: true,
        app_metadata: { role: account.role }
      })

      if (!error && data.user) {
        createdAccounts.push({
          email: account.email,
          password: account.password,
          role: account.role
        })
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Users reset and created',
      accounts: createdAccounts
    })
  } catch (error) {
    console.error('Reset error:', error)
    return NextResponse.json(
      { success: false, error: 'Reset failed' },
      { status: 500 }
    )
  }
}
