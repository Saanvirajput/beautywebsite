'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { X, CheckCircle2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import PlaceholderMedia from '@/components/common/PlaceholderMedia';

/**
 * AddToCartModal
 * Premium popup shown when an item is added to the cart.
 */
const AddToCartModal = () => {
    const { isModalOpen, lastAddedItem, closeModal, cartCount, cartTotal } = useCart();

    const freeGiftThreshold = 1000;
    const progress = Math.min(100, (cartTotal / freeGiftThreshold) * 100);
    const remaining = freeGiftThreshold - cartTotal;

    if (!lastAddedItem && isModalOpen) return null;

    return (
        <AnimatePresence>
            {isModalOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[99]"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 flex items-center justify-center z-[100] px-6 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="w-full max-w-lg bg-white border border-primary/5 shadow-2xl overflow-hidden mrucha-bubbly pointer-events-auto"
                        >
                            <div className="p-8 md:p-12 relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blush/10 blur-3xl -mr-16 -mt-16 rounded-full"></div>

                                {/* Header */}
                                <div className="flex items-center justify-between mb-8 relative z-10">
                                    <h3 className="text-2xl md:text-3xl font-heading text-primary italic leading-none">Added to <span className="italic">Ritual.</span></h3>
                                    <button onClick={closeModal} className="text-primary/20 hover:text-primary transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                {/* Added Item */}
                                <div className="flex gap-8 items-center mb-10 bg-bg-soft/5 p-6 border border-primary/5 relative overflow-hidden group mrucha-bubbly">
                                    <div className="w-24 h-24 flex-shrink-0 relative overflow-hidden mrucha-bubbly border border-primary/5">
                                        <PlaceholderMedia number="1" aspectRatio="aspect-square" className="group-hover:scale-110 transition-transform duration-[2s]" />
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="text-lg md:text-xl font-heading text-primary mb-1 italic leading-none">{lastAddedItem?.name}</h4>
                                        <p className="text-primary/60 font-bold text-lg">₹{lastAddedItem?.price}</p>
                                        <p className="text-[10px] mt-2 font-bold tracking-[0.2em] uppercase text-primary/30">Quantity: 1</p>
                                    </div>
                                </div>

                                {/* Complimentary Gift Progress */}
                                <div className="mb-10 p-6 bg-accent-blush/5 border border-primary/5 relative mrucha-bubbly">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-4 text-center text-primary/60">
                                        {remaining > 0
                                            ? `Secure ₹${remaining.toFixed(2)} more for a Complimentary Gift`
                                            : "Complimentary Gift Unlocked ✨"}
                                    </p>
                                    <div className="h-[2px] w-full bg-primary/5 relative overflow-hidden rounded-full">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${progress}%` }}
                                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                            className="absolute inset-y-0 left-0 bg-primary"
                                        />
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="grid grid-cols-2 gap-4 mb-10">
                                    <Link
                                        href="/cart"
                                        onClick={closeModal}
                                        className="flex items-center justify-center py-4 bg-white border border-primary/10 text-primary text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-bg-soft transition-all mrucha-bubbly"
                                    >
                                        View Bag ({cartCount})
                                    </Link>
                                    <Link
                                        href="/checkout"
                                        onClick={closeModal}
                                        className="btn-mrucha flex items-center justify-center py-4 text-[10px] uppercase tracking-[0.2em] font-bold"
                                    >
                                        Checkout Now
                                    </Link>
                                </div>

                                {/* Recommendations */}
                                <div className="border-t border-primary/5 pt-8">
                                    <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8 text-primary/40">Synchronize With</h5>
                                    <div className="grid grid-cols-2 gap-6">
                                        {[2, 3].map((i) => (
                                            <div key={i} className="group relative">
                                                <div className="aspect-[3/4] bg-bg-soft/5 mb-4 border border-primary/5 overflow-hidden relative mrucha-bubbly">
                                                    <PlaceholderMedia number={i} aspectRatio="aspect-[3/4]" className="group-hover:scale-110 transition-transform duration-[2s] brightness-95 group-hover:brightness-100" />
                                                    <button className="absolute inset-x-0 bottom-0 py-3 bg-primary text-white text-[8px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                                                        + QUICK ADD
                                                    </button>
                                                </div>
                                                <p className="text-[9px] font-bold text-primary uppercase tracking-[0.1em] leading-tight truncate">Radiant Glow V.0{i}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default AddToCartModal;
