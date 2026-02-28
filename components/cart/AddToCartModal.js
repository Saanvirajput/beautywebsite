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
                            className="w-full max-w-lg chrome-surface border border-primary/20 shadow-[0_40px_100px_rgba(254,0,26,0.3)] overflow-hidden liquid-quad pointer-events-auto"
                        >
                            <div className="p-8 md:p-12">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="coke-typography text-xl md:text-2xl text-foreground uppercase italic leading-none">Added to Bag!</h3>
                                    <button onClick={closeModal} className="text-[#C7C7D1] hover:text-white transition-colors">
                                        <X size={24} strokeWidth={3} />
                                    </button>
                                </div>

                                {/* Added Item */}
                                <div className="flex gap-8 items-center mb-10 glass-panel p-6 border border-white/5 relative overflow-hidden group liquid-quad">
                                    <div className="w-24 h-24 flex-shrink-0 relative overflow-hidden liquid-quad">
                                        <PlaceholderMedia number="1" aspectRatio="aspect-square" className="brightness-90 group-hover:brightness-100 transition-all" />
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className="coke-typography text-lg md:text-xl text-foreground uppercase mb-1 italic leading-none">{lastAddedItem?.name}</h4>
                                        <p className="diet-typography text-lg font-bold text-primary italic">₹{lastAddedItem?.price}</p>
                                        <p className="diet-typography text-[10px] mt-2 font-normal tracking-widest uppercase opacity-40 italic">Qty: 1</p>
                                    </div>
                                </div>

                                {/* Free Gift Progress */}
                                <div className="mb-10 p-6 bg-primary/5 border border-primary/20 relative liquid-quad">
                                    <p className="diet-typography text-xs font-bold uppercase tracking-widest mb-4 italic text-center">
                                        {remaining > 0
                                            ? `Protocol: ₹${remaining.toFixed(2)} to unlock Free Gift`
                                            : "Protocol: Free Gift Unlocked! ✨"}
                                    </p>
                                    <div className="h-[4px] w-full bg-white/10 relative overflow-hidden rounded-full">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${progress}%` }}
                                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                            className="absolute inset-y-0 left-0 bg-primary shadow-[0_0_20px_var(--primary)]"
                                        />
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="grid grid-cols-2 gap-4 mb-10">
                                    <Link
                                        href="/cart"
                                        onClick={closeModal}
                                        className="flex items-center justify-center py-4 bg-transparent border border-white/20 text-foreground text-[10px] uppercase tracking-[0.3em] font-black hover:border-primary transition-all italic liquid-quad"
                                    >
                                        View Bag ({cartCount})
                                    </Link>
                                    <Link
                                        href="/checkout"
                                        onClick={closeModal}
                                        className="flex items-center justify-center py-4 bg-primary text-white text-[10px] uppercase tracking-[0.3em] font-black hover:bg-black transition-all italic shadow-xl liquid-quad"
                                    >
                                        Checkout Now
                                    </Link>
                                </div>

                                {/* Recommendations */}
                                <div className="border-t border-white/5 pt-8">
                                    <h5 className="diet-typography text-[10px] font-bold uppercase tracking-[0.4em] mb-8 italic text-primary">Discover More</h5>
                                    <div className="grid grid-cols-2 gap-6">
                                        {[2, 3].map((i) => (
                                            <div key={i} className="group relative">
                                                <div className="aspect-[3/4] chrome-surface mb-3 border border-white/10 overflow-hidden relative liquid-quad">
                                                    <PlaceholderMedia number={i} aspectRatio="aspect-[3/4]" className="group-hover:scale-110 transition-transform duration-[2s] brightness-75 group-hover:brightness-100" />
                                                    <button className="absolute inset-x-0 bottom-0 py-2 bg-primary text-white text-[8px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                                                        + QUICK ADD
                                                    </button>
                                                </div>
                                                <p className="coke-typography text-[9px] text-foreground uppercase tracking-widest leading-tight truncate italic">Serum V.0{i}</p>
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
