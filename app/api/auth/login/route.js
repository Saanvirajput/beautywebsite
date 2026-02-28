import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

/**
 * Login API Route
 * Handles user authentication.
 */

export async function POST(request) {
    await dbConnect();
    try {
        const { email, password } = await request.json();

        // Find user and include password field
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return Response.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return Response.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
        }

        // Create JWT token
        const token = jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET || 'fallback_secret', {
            expiresIn: '7d',
        });

        // Set cookie
        const cookieStore = await cookies();
        cookieStore.set('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });

        // Remove password from memory before sending to frontend
        const userObj = user.toObject();
        delete userObj.password;

        return Response.json({
            success: true,
            data: userObj
        });

    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
