import dbConnect from '@/lib/db';
import User from '@/models/User';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

/**
 * Profile API Route
 * Handles PATCH (update profile info)
 */

export async function PATCH(request) {
    await dbConnect();
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('auth_token')?.value;

        if (!token) {
            return Response.json({ success: false, error: 'Not authenticated' }, { status: 401 });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
        const body = await request.json();

        // Prevent updating email/password through this generic route for security
        delete body.email;
        delete body.password;

        const user = await User.findByIdAndUpdate(
            decoded.userId,
            { $set: body },
            { new: true, runValidators: true }
        );

        if (!user) {
            return Response.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        return Response.json({ success: true, data: user });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
