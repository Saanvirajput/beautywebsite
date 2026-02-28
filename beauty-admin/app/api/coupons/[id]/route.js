import dbConnect from '@/lib/db';
import Coupon from '@/models/Coupon';

/**
 * Single Coupon API Route (Admin)
 * Handles DELETE (remove protocol)
 */

export async function DELETE(request, { params }) {
    await dbConnect();
    const { id } = await params;
    try {
        const deletedCoupon = await Coupon.deleteOne({ _id: id });
        if (!deletedCoupon) {
            return Response.json({ success: false, error: 'Coupon not found' }, { status: 404 });
        }
        return Response.json({ success: true, data: {} });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
