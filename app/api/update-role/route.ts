import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { email, role } = await request.json()

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Get user by email
    const { data: users } = await supabase.auth.admin.listUsers()
    const user = users?.users?.find(u => u.email === email)

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    // Update user role in app_metadata (required by middleware)
    const { data, error } = await supabase.auth.admin.updateUserById(user.id, {
      app_metadata: { role }
    })

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `Updated ${email} to role: ${role}`,
      user: { email: data.user?.email, role }
    })
  } catch (error) {
    console.error('Update role error:', error)
    return NextResponse.json(
      { success: false, error: 'Update failed' },
      { status: 500 }
    )
  }
}
