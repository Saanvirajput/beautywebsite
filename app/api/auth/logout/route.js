import { cookies } from 'next/headers';

/**
 * Logout API Route
 * Clears the auth cookie.
 */

export async function POST() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete('auth_token');
        return Response.json({ success: true, message: 'Logged out successfully' });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 500 });
    }
}
