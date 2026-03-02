'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/shop/ProductCard';
import { motion } from 'framer-motion';

/**
 * Shop All Page
 * Fetches and displays products from the MongoDB database.
 */

export default function ShopPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/products');
                const data = await res.json();
                if (data.success) {
                    setProducts(data.data);
                }
            } catch (err) {
                console.error("Error fetching products:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="bg-background min-h-screen pt-48 pb-48">
            <div className="container-custom px-6 relative z-10">
                <header className="mb-32 text-center max-w-4xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs md:text-sm uppercase tracking-[0.3em] text-primary/60 mb-6 block font-semibold"
                    >
                        The Full Collective
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-8xl font-heading text-primary mb-12 leading-none"
                    >
                        The <span className="italic px-4">Drop.</span>
                    </motion.h1>
                    <div className="h-[1px] w-24 bg-primary/20 mx-auto mb-10"></div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-primary/70 text-base md:text-xl leading-relaxed max-w-2xl mx-auto"
                    >
                        Every essential for the modern ritual. Crafted with clinical precision and artistic intent.
                    </motion.p>
                </header>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="w-12 h-12 border-2 border-primary/5 border-t-primary rounded-full animate-spin"></div>
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-40 bg-bg-soft/20 mrucha-bubbly border border-primary/5 max-w-2xl mx-auto">
                        <p className="text-primary font-heading text-3xl mb-6">No Drops Yet.</p>
                        <p className="text-primary/40 text-sm uppercase tracking-widest font-semibold">We're curating the next wave. Stay ready.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-24">
                        {products.map((product, idx) => (
                            <ProductCard key={product._id} product={product} index={idx} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
