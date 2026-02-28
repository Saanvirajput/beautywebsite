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
            <div className="min-h-screen flex items-center justify-center liquid-silver px-6">
                <div className="text-center">
                    <h1 className="text-5xl md:text-6xl mb-8 uppercase leading-none italic relative z-10">
                        <span className="coke-typography block">Vanish.</span>
                    </h1>
                    <p className="diet-typography text-xs md:text-sm uppercase tracking-[0.4em] mb-12 opacity-80 italic">Your wishlist is currently a void.</p>
                    <Link href="/shop" className="chrome-surface inline-flex items-center gap-4 px-12 py-5 uppercase text-[10px] tracking-[0.4em] font-black hover:border-primary transition-all transform hover:scale-105 shadow-xl liquid-quad text-foreground italic">
                        EXPLORE THE DROP <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="liquid-silver min-h-screen py-32">
            <div className="container-custom px-6 relative z-10">
                <div className="mb-24 pt-20">
                    <h1 className="text-5xl md:text-6xl mb-8 uppercase leading-none italic relative z-10">
                        <span className="coke-typography block">Saved.</span>
                    </h1>
                    <p className="diet-typography text-xs md:text-sm uppercase tracking-[0.4em] text-primary italic font-black">{wishlist.length} Rituals in preservation</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24">
                    {wishlist.map((item, index) => (
                        <motion.div
                            key={item._id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="group flex flex-col"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden mb-10 chrome-surface liquid-quad shadow-2xl group-hover:border-primary transition-all duration-700">
                                <PlaceholderMedia number={index + 1} aspectRatio="aspect-square" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] brightness-90 group-hover:brightness-110" />
                                <div className="absolute inset-x-0 bottom-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-sm">
                                    <button
                                        onClick={() => moveToCart(item)}
                                        className="w-full chrome-surface py-4 uppercase text-[10px] font-black tracking-widest flex items-center justify-center gap-3 hover:border-primary transition-colors liquid-quad text-foreground italic"
                                    >
                                        <ShoppingBag size={16} /> INITIATE RITUAL
                                    </button>
                                </div>
                            </div>

                            <div className="flex-grow flex flex-col mb-10 px-4 text-center">
                                <h3 className="coke-typography text-xl md:text-2xl text-foreground tracking-tight mb-2 italic leading-tight">{item.name}</h3>
                                <p className="diet-typography text-lg font-bold text-primary italic">₹{item.price - (item.discount || 0)}</p>
                            </div>

                            <div className="flex gap-4 px-4 pb-4">
                                <button
                                    onClick={() => removeFromWishlist(item._id)}
                                    className="flex-grow flex items-center justify-center gap-4 border border-white/20 text-foreground/40 py-6 hover:border-primary hover:text-primary transition-all text-[10px] uppercase font-black tracking-[0.4em] italic liquid-quad"
                                >
                                    <Trash2 size={16} /> DELETE
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

