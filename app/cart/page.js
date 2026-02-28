'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import PlaceholderMedia from '@/components/common/PlaceholderMedia';
import Link from 'next/link';

/**
 * Cart Page
 * Displays items, manages quantities, and processes order placement.
 */

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
    const { user } = useAuth();
    const [orderStatus, setOrderStatus] = useState('idle'); // idle, processing, success
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [couponError, setCouponError] = useState('');
    const [isValidating, setIsValidating] = useState(false);

    const handleApplyCoupon = async () => {
        if (!couponCode) return;
        setIsValidating(true);
        setCouponError('');
        try {
            const res = await fetch('/api/coupons/validate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: couponCode })
            });
            const result = await res.json();
            if (result.success) {
                setAppliedCoupon(result.data);
                setCouponError('');
            } else {
                setCouponError(result.error);
                setAppliedCoupon(null);
            }
        } catch (err) {
            setCouponError('Error validating coupon');
        } finally {
            setIsValidating(false);
        }
    };

    const calculateTotal = () => {
        if (!appliedCoupon) return cartTotal;
        if (appliedCoupon.discountType === 'percentage') {
            return cartTotal * (1 - appliedCoupon.discountValue / 100);
        } else {
            return Math.max(0, cartTotal - appliedCoupon.discountValue);
        }
    };

    const finalTotal = calculateTotal();
    const discountAmount = cartTotal - finalTotal;

    const handlePlaceOrder = async () => {
        setOrderStatus('processing');

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cart.map(item => ({
                        productId: item._id,
                        name: item.name,
                        price: item.price - (item.discount || 0),
                        quantity: item.quantity
                    })),
                    totalAmount: finalTotal,
                    couponUsed: appliedCoupon ? appliedCoupon.code : null
                })
            });

            if (res.ok) {
                setOrderStatus('success');
                clearCart();
            } else {
                throw new Error('Order failed');
            }
        } catch (err) {
            console.error(err);
            alert('Something went wrong. Please try again.');
            setOrderStatus('idle');
        }
    };

    if (orderStatus === 'success') {
        return (
            <div className="liquid-silver min-h-screen py-32 text-center flex flex-col items-center justify-center px-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-primary text-white flex items-center justify-center mb-10 shadow-2xl liquid-quad"
                >
                    <CheckCircle size={48} />
                </motion.div>
                <h1 className="text-5xl md:text-6xl mb-8 uppercase leading-none italic relative z-10">
                    <span className="coke-typography block">Confirmed.</span>
                </h1>
                <p className="diet-typography text-lg md:text-xl uppercase tracking-[0.4em] mb-12 opacity-60 italic italics">The ritual has been accepted.</p>
                <Link href="/shop" className="chrome-surface px-12 py-5 uppercase text-xs tracking-[0.4em] font-black hover:border-primary transition-all transform hover:scale-105 shadow-xl liquid-quad italic text-foreground">
                    CONTINUE EXPLORATION
                </Link>
            </div>
        );
    }

    const freeGiftThreshold = 1000;
    const progress = Math.min(100, (cartTotal / freeGiftThreshold) * 100);
    const remaining = freeGiftThreshold - cartTotal;

    return (
        <div className="liquid-silver min-h-screen py-32 px-6 overflow-hidden">
            <div className="container-custom">
                {/* Free Gift Banner */}
                {cart.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-16 chrome-surface border border-white/20 p-8 text-center relative overflow-hidden liquid-quad shadow-2xl"
                    >
                        <h2 className="diet-typography text-xs md:text-sm font-bold text-foreground uppercase tracking-widest italic mb-6 leading-tight">
                            {remaining > 0
                                ? `Protocol: ₹${remaining.toFixed(2)} remaining for Free Glow Kit`
                                : "PROTOCOL: FREE GLOW KIT UNLOCKED ✨"}
                        </h2>
                        <div className="h-1 w-full max-w-3xl mx-auto bg-white/10 relative rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute inset-y-0 left-0 bg-primary shadow-[0_0_20px_rgba(254,0,26,0.6)]"
                            />
                        </div>
                    </motion.div>
                )}

                <h1 className="text-5xl md:text-7xl mb-20 uppercase leading-none italic relative z-10">
                    <span className="coke-typography block">Your Haul.</span>
                </h1>

                {cart.length === 0 ? (
                    <div className="text-center py-64 bg-background border-4 border-primary/10 shadow-2xl">
                        <ShoppingBag size={120} className="mx-auto mb-12 text-primary opacity-20" />
                        <p className="text-4xl md:text-6xl font-black text-foreground mb-16 uppercase tracking-[0.2em] italic">Bag is Empty.</p>
                        <Link href="/shop" className="inline-block bg-primary text-background px-24 py-10 uppercase text-lg tracking-[0.4em] font-black hover:bg-brand-oliveDark transition-all transform hover:scale-105">
                            Shop All Now
                        </Link>
                    </div>
                ) : (
                    <div className="max-w-5xl mx-auto flex flex-col gap-16 relative">
                        {/* Cart Items */}
                        <div className="w-full space-y-12">
                            <AnimatePresence>
                                {cart.map((item) => (
                                    <motion.div
                                        key={item._id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="flex flex-col md:flex-row items-center gap-12 p-10 chrome-surface border border-white/40 liquid-quad shadow-2xl group transition-all hover:border-primary/60"
                                    >
                                        <div className="w-48 h-64 flex-shrink-0 relative overflow-hidden liquid-quad border border-white/5 bg-black/20">
                                            <PlaceholderMedia number={4} aspectRatio="aspect-square" className="w-full h-full object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-700" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <h3 className="coke-typography text-2xl md:text-3xl text-foreground tracking-tight mb-2 italic leading-none">{item.name}</h3>
                                            <p className="diet-typography text-lg font-bold text-primary italic">₹{(item.price - (item.discount || 0)).toFixed(2)}</p>

                                            <div className="flex flex-col md:flex-row items-center gap-12">
                                                <div className="flex items-center border border-white/10 bg-white/5 liquid-quad overflow-hidden shadow-inner">
                                                    <button
                                                        onClick={() => updateQuantity(item._id, -1)}
                                                        className="p-5 text-foreground/40 hover:text-primary transition-colors hover:bg-white/5 active:scale-90"
                                                    >
                                                        <Minus size={20} />
                                                    </button>
                                                    <span className="w-16 text-center text-xl font-black text-foreground italic">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item._id, 1)}
                                                        className="p-5 text-foreground/40 hover:text-primary transition-colors hover:bg-white/5 active:scale-90"
                                                    >
                                                        <Plus size={20} />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    className="opacity-20 hover:opacity-100 text-foreground transition-all flex items-center gap-4 uppercase text-[10px] tracking-[0.5em] font-black italic group/trash"
                                                >
                                                    <Trash2 size={20} className="group-hover/trash:scale-125 transition-transform" /> REMOVE RITUAL
                                                </button>
                                            </div>
                                        </div>

                                        <div className="md:text-right flex-shrink-0">
                                            <p className="coke-typography text-3xl md:text-4xl text-foreground italic">₹{((item.price - (item.discount || 0)) * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Order Summary */}
                        <div className="w-full mt-12">
                            <div className="chrome-surface p-12 md:p-16 border border-white/20 overflow-hidden relative liquid-quad">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -mr-32 -mt-32"></div>
                                <h2 className="text-4xl font-black text-foreground uppercase tracking-[-0.05em] mb-16 border-b border-white/10 pb-10 italic">SUMMARY.</h2>
                                <div className="space-y-8 mb-20">
                                    <div className="flex justify-between text-base uppercase font-black tracking-[0.2em] text-foreground/40">
                                        <span>SUBTOTAL</span>
                                        <span className="text-foreground italic">₹{cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-base uppercase font-black tracking-[0.2em] text-foreground/40">
                                        <span>RITUAL SHIPPING</span>
                                        <span className="text-primary italic">COMPLIMENTARY</span>
                                    </div>

                                    {appliedCoupon && (
                                        <div className="flex justify-between text-base uppercase font-black tracking-[0.2em] text-primary italic">
                                            <span>PROMOTION ({appliedCoupon.code})</span>
                                            <span>-₹{discountAmount.toFixed(2)}</span>
                                        </div>
                                    )}

                                    <div className="pt-10 border-t border-white/10">
                                        <div className="flex gap-4 mb-6">
                                            <input
                                                type="text"
                                                placeholder="PROMO CODE"
                                                value={couponCode}
                                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                                className="bg-white/5 border border-white/10 px-6 py-5 text-[10px] font-black tracking-[0.4em] text-foreground outline-none focus:border-primary transition-all flex-grow uppercase italic liquid-quad"
                                            />
                                            <button
                                                onClick={handleApplyCoupon}
                                                disabled={isValidating || !couponCode}
                                                className="bg-foreground text-background px-8 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-primary hover:text-white transition-all disabled:opacity-50 liquid-quad italic"
                                            >
                                                {isValidating ? '...' : 'VERIFY'}
                                            </button>
                                        </div>
                                        {couponError && <p className="text-[10px] text-primary font-black uppercase tracking-widest italic">{couponError}</p>}
                                        {appliedCoupon && <p className="text-[10px] text-primary font-black uppercase tracking-widest italic leading-relaxed">Protocol Verified: {appliedCoupon.discountValue}{appliedCoupon.discountType === 'percentage' ? '%' : '₹'} Deduction.</p>}
                                    </div>

                                    <div className="pt-10 border-t border-white/20">
                                        <div className="flex justify-between items-baseline mb-8">
                                            <span className="diet-typography text-xl font-bold text-foreground uppercase tracking-widest italic">Total</span>
                                            <span className="coke-typography text-4xl text-primary italic">₹{finalTotal.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                {user ? (
                                    <button
                                        onClick={handlePlaceOrder}
                                        disabled={orderStatus === 'processing'}
                                        className={`w-full py-10 px-12 uppercase text-xl md:text-2xl tracking-[0.5em] font-black transition-all transform italic shadow-3xl liquid-quad ${orderStatus === 'processing'
                                            ? 'bg-white/5 text-foreground/20 cursor-not-allowed'
                                            : 'bg-primary text-white hover:bg-black hover:scale-[1.05] active:scale-95'
                                            }`}
                                    >
                                        {orderStatus === 'processing' ? 'TRANSMITTING...' : 'SECURE ORDER'}
                                    </button>
                                ) : (
                                    <Link
                                        href="/login?redirect=/cart"
                                        className="w-full py-10 px-12 uppercase text-xl md:text-2xl tracking-[0.5em] text-center font-black transition-all transform italic bg-black text-white hover:bg-primary hover:scale-[1.05] block shadow-3xl liquid-quad"
                                    >
                                        LOGIN TO SECURE
                                    </Link>
                                )}
                                <p className="mt-12 text-[9px] text-center text-foreground/30 uppercase tracking-[0.4em] leading-relaxed font-black italic">
                                    Secure checkout protocol active. <br /> Membership required for ritual.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
