'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import PlaceholderMedia from '@/components/common/PlaceholderMedia';

/**
 * ProductCard Component
 * Displays individual product details with an "Add to Cart" button.
 */

const ProductCard = ({ product, index }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const isSaved = isInWishlist(product._id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group"
        >
            <div className="relative overflow-hidden mb-6 glass-panel border border-white/10 liquid-quad shadow-lg group-hover:shadow-2xl transition-all duration-700">
                <PlaceholderMedia number={index + 1} aspectRatio="aspect-[4/5]" className="group-hover:scale-110 transition-transform duration-700 brightness-95 group-hover:brightness-105" />

                {product.discount > 0 && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-[9px] px-3 py-1 uppercase tracking-widest font-black shadow-lg rounded-full">
                        DROP SALE
                    </span>
                )}

                <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex justify-center items-center bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 transition-colors shadow-lg border border-white/20"
                >
                    <Heart size={18} fill={isSaved ? "var(--primary)" : "transparent"} color={isSaved ? "var(--primary)" : "#ffffff"} className="transition-all" />
                </button>

                <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[80%] bg-primary text-white py-4 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 uppercase text-[11px] tracking-[0.3em] font-black italic shadow-xl"
                >
                    Add to Bag
                </button>
            </div>

            <div className="space-y-2">
                <div className="space-y-4">
                    <h3 className="text-xl font-black text-foreground mb-4 group-hover:text-primary transition-all duration-300 tracking-[-0.05em] uppercase italic underline decoration-primary/10 underline-offset-4">{product.name}</h3>
                    <div className="flex items-center gap-4">
                        {product.discount > 0 ? (
                            <>
                                <span className="text-3xl font-black text-primary tracking-[-0.05em] italic">₹{product.price - product.discount}</span>
                                <span className="text-lg text-foreground/40 line-through tracking-tight italic">₹{product.price}</span>
                            </>
                        ) : (
                            <span className="text-3xl font-black text-primary tracking-[-0.05em] italic">₹{product.price}</span>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
