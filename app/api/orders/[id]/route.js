import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';

/**
 * GET /api/orders/[id]
 * Fetches a single order by ID.
 */
export async function GET(req, { params }) {
    await dbConnect();
    const { id } = params;

    try {
        const order = await Order.findById(id);
        if (!order) {
            return NextResponse.json({ success: false, error: 'Order not found.' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: order });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

/**
 * PUT /api/orders/[id]
 * Updates order status.
 */
export async function PUT(req, { params }) {
    await dbConnect();
    const { id } = params;

    try {
        const body = await req.json();
        const { status } = body;

        const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
        if (!order) {
            return NextResponse.json({ success: false, error: 'Order not found.' }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: order });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
