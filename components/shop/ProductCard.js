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
            <div className="relative overflow-hidden mb-6 bg-bg-soft mrucha-bubbly border border-primary/5 transition-all duration-700">
                <PlaceholderMedia number={index + 1} aspectRatio="aspect-[4/5]" className="group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100" />

                {product.discount > 0 && (
                    <span className="absolute top-4 left-4 bg-accent-blush text-primary text-[10px] px-3 py-1 uppercase tracking-widest font-bold mrucha-bubbly shadow-sm">
                        Sale
                    </span>
                )}

                <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex justify-center items-center bg-white/40 backdrop-blur-md rounded-full hover:bg-white/60 transition-colors border border-primary/5"
                >
                    <Heart size={18} fill={isSaved ? "var(--primary)" : "transparent"} color={isSaved ? "var(--primary)" : "var(--primary)"} className="transition-all" />
                </button>

                <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] bg-accent-blush text-primary py-3 mrucha-bubbly opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 uppercase text-[10px] tracking-[0.2em] font-bold shadow-lg"
                >
                    Add to Bag
                </button>
            </div>

            <div className="text-center space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-primary/40 font-semibold">Mrucha Inspired</p>
                <h3 className="text-xl font-heading text-primary group-hover:text-primary/70 transition-all duration-300">{product.name}</h3>
                <div className="flex justify-center items-center gap-3">
                    {product.discount > 0 ? (
                        <>
                            <span className="text-lg font-bold text-primary">₹{product.price - product.discount}</span>
                            <span className="text-sm text-primary/30 line-through">₹{product.price}</span>
                        </>
                    ) : (
                        <span className="text-lg font-bold text-primary">₹{product.price}</span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
