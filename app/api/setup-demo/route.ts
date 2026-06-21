import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Create demo staff accounts
    const staffAccounts = [
      {
        email: 'admin@hasset.com',
        password: 'admin123456',
        role: 'owner'
      },
      {
        email: 'cashier@hasset.com',
        password: 'cashier123456',
        role: 'cashier'
      },
      {
        email: 'kitchen@hasset.com',
        password: 'kitchen123456',
        role: 'kitchen'
      },
      {
        email: 'bar@hasset.com',
        password: 'bar123456',
        role: 'bar'
      }
    ]

    const createdAccounts = []

    for (const account of staffAccounts) {
      // Check if user already exists
      const { data: existingUser } = await supabase.auth.admin.listUsers()
      const userExists = existingUser?.users?.some(u => u.email === account.email)

      if (!userExists) {
        // Create user
        const { data, error } = await supabase.auth.admin.createUser({
          email: account.email,
          password: account.password,
          email_confirm: true
        })

        if (error) {
          console.error(`Error creating user ${account.email}:`, error)
        } else {
          // Store role in app metadata (required by middleware)
          await supabase.auth.admin.updateUserById(data.user!.id, {
            app_metadata: { role: account.role }
          })

          createdAccounts.push({
            email: account.email,
            password: account.password,
            role: account.role,
            userId: data.user?.id
          })
        }
      } else {
        createdAccounts.push({
          email: account.email,
          password: account.password,
          role: account.role,
          status: 'already exists'
        })
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Demo accounts setup complete',
      accounts: createdAccounts
    })
  } catch (error) {
    console.error('Setup error:', error)
    return NextResponse.json(
      { success: false, error: 'Setup failed' },
      { status: 500 }
    )
  }
}
