import dbConnect from '@/lib/db';
import User from '@/models/User';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

/**
 * Me API Route
 * Returns the currently logged in user profile.
 */

export async function GET() {
    await dbConnect();
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('auth_token')?.value;

        if (!token) {
            return Response.json({ success: false, error: 'Not authenticated' }, { status: 401 });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            return Response.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        return Response.json({ success: true, data: user });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 401 });
    }
}
