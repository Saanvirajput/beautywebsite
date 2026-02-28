import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

/**
 * Orders API Route
 * Handles GET (fetch all) and POST (create new)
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
        const orders = await Order.find({ customerEmail: decoded.email }).sort({ createdAt: -1 });

        return Response.json({ success: true, data: orders });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function POST(request) {
    await dbConnect();
    try {
        const body = await request.json();

        // Attempt to get user from session
        const cookieStore = await cookies();
        const token = cookieStore.get('auth_token')?.value;
        let customerEmail = body.customerEmail;

        if (token) {
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
                customerEmail = decoded.email;
            } catch (err) {
                // Token invalid, fallback to body email if provided
            }
        }

        if (!customerEmail) {
            return Response.json({ success: false, error: 'Customer email is required' }, { status: 400 });
        }

        const order = await Order.create({
            ...body,
            customerEmail
        });

        return Response.json({ success: true, data: order }, { status: 201 });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
