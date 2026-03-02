'use client';

import { motion } from 'framer-motion';
import { useWishlist } from '@/context/WishlistContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import PlaceholderMedia from '@/components/common/PlaceholderMedia';

export default function WishlistPage() {
    const { wishlist, removeFromWishlist, moveToCart } = useWishlist();

    if (wishlist.length === 0) {
        return (
            <div className="bg-background min-h-screen pt-48 pb-48 px-6">
                <div className="container-custom max-w-4xl mx-auto relative z-10 text-center">
                    <div className="w-24 h-24 bg-accent-blush/30 rounded-full flex items-center justify-center mx-auto mb-12 shadow-sm">
                        <ShoppingBag className="text-primary" size={40} />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-heading text-primary mb-8 leading-none italic">
                        Vanish.
                    </h1>
                    <p className="text-primary/60 text-lg md:text-xl font-normal mb-16 max-w-2xl mx-auto leading-relaxed">
                        Your wishlist is currently a void. Curate your next beauty ritual.
                    </p>
                    <Link href="/shop" className="btn-mrucha inline-flex items-center gap-4 group">
                        EXPLORE THE DROP <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-background min-h-screen py-32">
            <div className="container-custom px-6 relative z-10">
                <div className="mb-24 pt-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs md:text-sm uppercase tracking-[0.4em] text-primary/60 mb-6 block font-semibold"
                    >
                        Your Selection
                    </motion.span>
                    <h1 className="text-5xl md:text-7xl font-heading text-primary mb-8 leading-none italic">
                        Saved.
                    </h1>
                    <p className="text-primary/70 text-base md:text-xl font-normal italic">{wishlist.length} Rituals in preservation</p>
                    <div className="h-[1px] w-24 bg-primary/10 mt-8"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                    {wishlist.map((item, index) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="group flex flex-col"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden mb-8 mrucha-bubbly shadow-sm border border-primary/5 bg-bg-soft/20 group-hover:shadow-xl transition-all duration-700">
                                <PlaceholderMedia number={index + 1} aspectRatio="aspect-square" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] brightness-95 group-hover:brightness-100" />
                                <div className="absolute inset-x-0 bottom-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/60 backdrop-blur-md">
                                    <button
                                        onClick={() => moveToCart(item)}
                                        className="w-full btn-mrucha py-4 flex items-center justify-center gap-3 transition-colors text-xs"
                                    >
                                        <ShoppingBag size={14} /> Add to Bag
                                    </button>
                                </div>
                            </div>

                            <div className="flex-grow flex flex-col mb-8 text-center">
                                <h3 className="font-heading text-2xl text-primary tracking-tight mb-2 italic leading-tight">{item.name}</h3>
                                <p className="text-lg font-bold text-primary italic">₹{item.price - (item.discount || 0)}</p>
                            </div>

                            <div className="flex gap-4 px-4 pb-4">
                                <button
                                    onClick={() => removeFromWishlist(item._id)}
                                    className="flex-grow flex items-center justify-center gap-4 bg-bg-soft/10 text-primary/40 py-5 hover:bg-primary/5 hover:text-primary transition-all text-[10px] uppercase font-bold tracking-[0.3em] mrucha-bubbly border border-primary/5"
                                >
                                    <Trash2 size={14} /> Remove
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
