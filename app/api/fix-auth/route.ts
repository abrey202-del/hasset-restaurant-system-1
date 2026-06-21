import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Create profiles table if it doesn't exist
    const { error: createTableError } = await supabase.rpc('create_profiles_table', {})
      .catch(() => ({ error: null }))

    // Get all users and create profiles for them
    const { data: users, error: getUsersError } = await supabase.auth.admin.listUsers()

    if (getUsersError) {
      return NextResponse.json({ success: false, error: getUsersError.message }, { status: 500 })
    }

    // Create profiles for users if they don't exist
    for (const user of users.users) {
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (!existingProfile) {
        // Determine role based on email
        let role = 'customer'
        if (user.email?.includes('admin')) role = 'owner'
        else if (user.email?.includes('kitchen')) role = 'kitchen'
        else if (user.email?.includes('bar')) role = 'bar'
        else if (user.email?.includes('cashier')) role = 'cashier'

        await supabase
          .from('profiles')
          .insert({
            id: user.id,
            email: user.email,
            role: role,
            updated_at: new Date().toISOString()
          })
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Auth setup complete',
      usersProcessed: users.users.length
    })
  } catch (error) {
    console.error('Auth fix error:', error)
    return NextResponse.json(
      { success: false, error: 'Setup failed' },
      { status: 500 }
    )
  }
}
