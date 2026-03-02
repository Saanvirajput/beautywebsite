'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle, ArrowRight } from 'lucide-react';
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
            <div className="bg-background min-h-screen py-32 text-center flex flex-col items-center justify-center px-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-primary text-white flex items-center justify-center mb-10 shadow-xl mrucha-bubbly"
                >
                    <CheckCircle size={40} />
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-heading text-primary mb-8 leading-none italic">
                    Confirmed.
                </h1>
                <p className="text-primary/60 text-lg md:text-xl font-normal mb-12 italic">The ritual has been accepted.</p>
                <Link href="/shop" className="btn-mrucha px-12 py-5 uppercase text-xs tracking-[0.3em] font-bold">
                    CONTINUE EXPLORATION
                </Link>
            </div>
        );
    }

    const freeGiftThreshold = 1000;
    const progress = Math.min(100, (cartTotal / freeGiftThreshold) * 100);
    const remaining = freeGiftThreshold - cartTotal;

    return (
        <div className="bg-background min-h-screen py-32 px-6 overflow-hidden text-primary">
            <div className="container-custom">

                <div className="mb-20 pt-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs md:text-sm uppercase tracking-[0.4em] text-primary/60 mb-6 block font-semibold"
                    >
                        Your Selection
                    </motion.span>
                    <h1 className="text-5xl md:text-7xl font-heading text-primary mb-2 leading-none italic">
                        Your <span className="italic">Bag.</span>
                    </h1>
                    <div className="h-[1px] w-24 bg-primary/10"></div>
                </div>

                {cart.length === 0 ? (
                    <div className="text-center py-40 border border-primary/5 mrucha-bubbly bg-bg-soft/10">
                        <ShoppingBag size={80} className="mx-auto mb-8 text-primary/10" />
                        <p className="text-3xl font-heading text-primary mb-12 italic">Bag is Empty.</p>
                        <Link href="/shop" className="btn-mrucha inline-flex items-center gap-4 group">
                            Shop All <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>
                ) : (
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 relative">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-8">
                            <AnimatePresence>
                                {cart.map((item) => (
                                    <motion.div
                                        key={item._id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="flex flex-col md:flex-row items-center gap-8 p-8 bg-white border border-primary/5 mrucha-bubbly shadow-sm group transition-all hover:shadow-md"
                                    >
                                        <div className="w-32 h-40 flex-shrink-0 relative overflow-hidden mrucha-bubbly bg-bg-soft/20">
                                            <PlaceholderMedia number={4} aspectRatio="aspect-square" className="w-full h-full object-cover brightness-95" />
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <h3 className="font-heading text-2xl text-primary tracking-tight mb-1 italic">{item.name}</h3>
                                            <p className="text-base font-bold text-primary italic mb-4">₹{(item.price - (item.discount || 0)).toFixed(2)}</p>

                                            <div className="flex flex-col md:flex-row items-center gap-8">
                                                <div className="flex items-center border border-primary/10 bg-bg-soft/5 mrucha-bubbly overflow-hidden shadow-sm">
                                                    <button
                                                        onClick={() => updateQuantity(item._id, -1)}
                                                        className="p-3 text-primary/40 hover:text-primary transition-colors hover:bg-primary/5"
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <span className="w-10 text-center text-sm font-bold text-primary">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item._id, 1)}
                                                        className="p-3 text-primary/40 hover:text-primary transition-colors hover:bg-primary/5"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    className="text-primary/30 hover:text-primary transition-all flex items-center gap-2 uppercase text-[9px] tracking-[0.3em] font-bold group/trash"
                                                >
                                                    <Trash2 size={16} className="group-hover/trash:scale-110 transition-transform" /> Remove
                                                </button>
                                            </div>
                                        </div>

                                        <div className="md:text-right flex-shrink-0 ml-auto">
                                            <p className="text-2xl font-heading text-primary italic">₹{((item.price - (item.discount || 0)) * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white p-12 border border-primary/5 mrucha-bubbly shadow-xl sticky top-32">
                                <h2 className="text-2xl font-heading text-primary mb-12 border-b border-primary/10 pb-6 italic">Summary.</h2>
                                <div className="space-y-6 mb-12">
                                    <div className="flex justify-between text-xs uppercase font-bold tracking-[0.2em] text-primary/40">
                                        <span>Subtotal</span>
                                        <span className="text-primary italic">₹{cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-xs uppercase font-bold tracking-[0.2em] text-primary/40">
                                        <span>Ritual Shipping</span>
                                        <span className="text-primary italic font-bold">Complimentary</span>
                                    </div>

                                    {appliedCoupon && (
                                        <div className="flex justify-between text-xs uppercase font-bold tracking-[0.2em] text-primary italic">
                                            <span>Promotion ({appliedCoupon.code})</span>
                                            <span>-₹{discountAmount.toFixed(2)}</span>
                                        </div>
                                    )}

                                    <div className="pt-6 border-t border-primary/5">
                                        <div className="flex gap-2 mb-4">
                                            <input
                                                type="text"
                                                placeholder="PROMO CODE"
                                                value={couponCode}
                                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                                className="bg-bg-soft/20 border border-primary/10 px-4 py-3 text-[10px] font-bold tracking-[0.2em] text-primary outline-none focus:border-primary transition-all flex-grow uppercase mrucha-bubbly"
                                            />
                                            <button
                                                onClick={handleApplyCoupon}
                                                disabled={isValidating || !couponCode}
                                                className="bg-primary text-white px-6 py-3 min-w-[80px] text-[10px] font-bold uppercase tracking-[0.1em] hover:bg-primary/80 border border-primary transition-all disabled:opacity-50 mrucha-bubbly flex-shrink-0"
                                            >
                                                {isValidating ? '...' : 'Verify'}
                                            </button>
                                        </div>
                                        {couponError && <p className="text-[10px] text-primary font-bold uppercase tracking-widest italic">{couponError}</p>}
                                        {appliedCoupon && <p className="text-[10px] text-primary font-bold uppercase tracking-widest italic leading-relaxed">Protocol Verified: {appliedCoupon.discountValue}{appliedCoupon.discountType === 'percentage' ? '%' : '₹'} Deduction.</p>}
                                    </div>

                                    <div className="pt-6 border-t border-primary/10">
                                        <div className="flex justify-between items-baseline mb-8">
                                            <span className="text-sm font-bold text-primary/40 uppercase tracking-widest">Total</span>
                                            <span className="text-4xl font-heading text-primary italic">₹{finalTotal.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                {user ? (
                                    <button
                                        onClick={handlePlaceOrder}
                                        disabled={orderStatus === 'processing'}
                                        className="btn-mrucha w-full flex items-center justify-center disabled:opacity-50"
                                    >
                                        {orderStatus === 'processing' ? 'TRANSMITTING...' : 'Place Order'}
                                    </button>
                                ) : (
                                    <Link
                                        href="/login?redirect=/cart"
                                        className="btn-mrucha w-full text-center block text-xs"
                                    >
                                        Login to Checkout
                                    </Link>
                                )}
                                <p className="mt-8 text-[9px] text-center text-primary/20 uppercase tracking-[0.3em] font-bold">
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
