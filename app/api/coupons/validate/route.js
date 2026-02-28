import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Coupon from '@/models/Coupon';

export async function POST(req) {
    try {
        await dbConnect();
        const { code } = await req.json();

        if (!code) {
            return NextResponse.json({ success: false, error: 'Coupon code is required.' }, { status: 400 });
        }

        const coupon = await Coupon.findOne({
            code: code.toUpperCase().trim(),
            isActive: true
        });

        if (!coupon) {
            return NextResponse.json({ success: false, error: 'Invalid or inactive coupon code.' }, { status: 404 });
        }

        // Check expiry
        if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) {
            return NextResponse.json({ success: false, error: 'This coupon has expired.' }, { status: 400 });
        }

        // Check usage limit
        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
            return NextResponse.json({ success: false, error: 'Coupon usage limit reached.' }, { status: 400 });
        }

        return NextResponse.json({
            success: true,
            data: {
                code: coupon.code,
                discountType: coupon.discountType,
                discountValue: coupon.discountValue
            }
        });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
