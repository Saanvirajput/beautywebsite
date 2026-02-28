import dbConnect from '@/lib/db';
import Product from '@/models/Product';

/**
 * Single Product API Route
 * Handles PUT (update) and DELETE (remove)
 */

export async function PUT(request, { params }) {
    await dbConnect();
    const { id } = await params;
    try {
        const body = await request.json();
        const product = await Product.findByIdAndUpdate(id, body, {
            new: true,
            runValidators: true,
        });
        if (!product) {
            return Response.json({ success: false, error: 'Product not found' }, { status: 404 });
        }
        return Response.json({ success: true, data: product });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function DELETE(request, { params }) {
    await dbConnect();
    const { id } = await params;
    try {
        const deletedProduct = await Product.deleteOne({ _id: id });
        if (!deletedProduct) {
            return Response.json({ success: false, error: 'Product not found' }, { status: 404 });
        }
        return Response.json({ success: true, data: {} });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
