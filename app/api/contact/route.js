import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import ContactInquiry from '@/models/ContactInquiry';

/**
 * POST /api/contact
 * Saves a new contact inquiry to the database.
 */
export async function POST(req) {
    await dbConnect();

    try {
        const body = await req.json();
        const { name, email, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json({ success: false, error: 'Name, email, and message are required.' }, { status: 400 });
        }

        const inquiry = await ContactInquiry.create({
            name,
            email,
            message,
        });

        return NextResponse.json({ success: true, data: inquiry });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
