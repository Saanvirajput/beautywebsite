import dbConnect from '@/lib/db';
import Order from '@/models/Order';

/**
 * Single Order API Route (Admin)
 * Handles PUT (update status)
 */

export async function PUT(request, { params }) {
    await dbConnect();
    const { id } = await params;
    try {
        const body = await request.json();
        const order = await Order.findByIdAndUpdate(id, body, {
            new: true,
            runValidators: true,
        });
        if (!order) {
            return Response.json({ success: false, error: 'Order not found' }, { status: 404 });
        }
        return Response.json({ success: true, data: order });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
