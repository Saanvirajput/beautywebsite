import dbConnect from '@/lib/db';
import Product from '@/models/Product';

/**
 * Products API Route
 * Handles GET (fetch all) and POST (create new)
 */

export async function GET() {
    await dbConnect();
    try {
        const products = await Product.find({}).sort({ createdAt: -1 });
        return Response.json({ success: true, data: products });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function POST(request) {
    await dbConnect();
    try {
        const body = await request.json();
        const product = await Product.create(body);
        return Response.json({ success: true, data: product }, { status: 201 });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
