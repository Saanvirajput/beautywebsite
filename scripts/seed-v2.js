const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("Please define the MONGODB_URI environment variable inside .env.local");
    process.exit(1);
}

const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,
    discount: Number,
    image: String,
    createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const sampleProducts = [
    {
        name: "Velvet Matte Lipstick",
        price: 699,
        discount: 0,
        image: "1",
    },
    {
        name: "Glow Serum",
        price: 1299,
        discount: 0,
        image: "2",
    },
    {
        name: "Hydrating Lip Oil",
        price: 899,
        discount: 0,
        image: "3",
    },
    {
        name: "Soft Blush Tint",
        price: 999,
        discount: 0,
        image: "1",
    }
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB");

        await Product.deleteMany({});
        console.log("Cleared existing products");

        await Product.insertMany(sampleProducts);
        console.log("Inserted sample products");

        await mongoose.disconnect();
        console.log("Disconnected");
    } catch (err) {
        console.error("Seed failed:", err);
    }
}

seed();
