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
        <div className="liquid-silver min-h-screen pt-48 pb-48">
            <div className="container-custom px-6 relative z-10">
                <header className="mb-28 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-[10rem] font-black text-foreground mb-12 uppercase tracking-[-0.05em] leading-none italic"
                    >
                        The Drop.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-primary text-sm md:text-2xl uppercase tracking-[0.4em] font-black italic"
                    >
                        Every essential for the modern spirit
                    </motion.p>
                </header>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="w-12 h-12 border-2 border-primary/10 border-t-primary rounded-full animate-spin"></div>
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-32 glass-panel liquid-quad border-white/10 max-w-2xl mx-auto">
                        <p className="text-foreground font-black text-3xl mb-6 uppercase tracking-[-0.05em] italic">No Drops Yet.</p>
                        <p className="text-foreground/40 text-sm uppercase tracking-widest italic">We're curating the next wave. Stay ready.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-20">
                        {products.map((product, idx) => (
                            <ProductCard key={product._id} product={product} index={idx} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
