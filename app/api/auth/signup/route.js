import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

/**
 * Signup API Route
 * Handles new user registration.
 */

export async function POST(request) {
    await dbConnect();
    try {
        const { name, email, password } = await request.json();

        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return Response.json({ success: false, error: 'User already exists' }, { status: 400 });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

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

        return Response.json({
            success: true,
            data: {
                name: user.name,
                email: user.email
            }
        }, { status: 201 });

    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
