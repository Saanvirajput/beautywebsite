import mongoose from 'mongoose';

/**
 * Product Model
 * Represents a beauty product in the store.
 */

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name for this product.'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    price: {
        type: Number,
        required: [true, 'Please provide a price for this product.'],
    },
    discount: {
        type: Number,
        default: 0,
    },
    image: {
        type: String,
        default: '1',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
