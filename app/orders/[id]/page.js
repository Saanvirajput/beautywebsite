'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle2, Clock, MapPin, ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function OrderTrackingPage() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const res = await fetch(`/api/orders/${id}`);
                const data = await res.json();
                if (data.success) {
                    setOrder(data.data);
                }
            } catch (error) {
                console.error("Error fetching order:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    const steps = [
        { label: 'Pending', icon: <Package size={20} />, active: ['Pending', 'Processing', 'Shipped', 'Delivered'] },
        { label: 'Processing', icon: <Loader2 size={20} />, active: ['Processing', 'Shipped', 'Delivered'] },
        { label: 'Shipped', icon: <Truck size={20} />, active: ['Shipped', 'Delivered'] },
        { label: 'Delivered', icon: <CheckCircle2 size={20} />, active: ['Delivered'] }
    ];

    if (loading) return (
        <div className="bg-background min-h-screen pt-48 flex items-center justify-center">
            <p className="text-primary/40 text-[10px] uppercase font-bold tracking-[0.4em] animate-pulse flex items-center gap-4">
                <Loader2 className="animate-spin" size={16} /> Authenticating Ritual Status...
            </p>
        </div>
    );

    if (!order) return (
        <div className="bg-background min-h-screen pt-48 flex flex-col items-center justify-center px-6 text-center">
            <AlertCircle size={48} className="text-primary/10 mb-8" />
            <h2 className="text-4xl md:text-6xl font-heading text-primary mb-8 italic">Ritual not found.</h2>
            <p className="text-primary/40 text-[10px] uppercase tracking-[0.3em] mb-12 font-bold">The order batch identifier could not be syncronized.</p>
            <Link href="/shop" className="btn-mrucha px-10 py-4 uppercase text-[10px] tracking-[0.2em] font-bold">
                Return to Catalog
            </Link>
        </div>
    );

    const currentStepIdx = steps.findIndex(s => s.active.includes(order.status));

    return (
        <div className="bg-background min-h-screen pt-48 pb-48 px-6 text-primary border-t border-primary/5">
            <div className="container-custom max-w-4xl mx-auto relative z-10">
                <Link href="/" className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40 hover:text-primary transition-colors mb-16 group italic">
                    <ChevronLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Back to Home
                </Link>

                <header className="mb-20">
                    <h1 className="text-5xl md:text-7xl font-heading text-primary mb-6 italic leading-none">
                        Live <span className="italic">Track.</span>
                    </h1>
                    <div className="flex flex-col md:flex-row gap-4 md:items-center text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40 italic">
                        <span>Identifier: <span className="text-primary font-bold">{order._id.slice(-8)}</span></span>
                        <span className="hidden md:block text-primary/10">•</span>
                        <span>Ritual Commenced {new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                </header>

                {/* Tracking UI */}
                <div className="bg-white border border-primary/5 p-12 md:p-16 mb-16 shadow-2xl mrucha-bubbly relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blush/10 blur-3xl -mr-32 -mt-32 rounded-full"></div>

                    <div className="relative flex justify-between items-start mb-4">
                        <div className="absolute top-10 left-0 w-full h-[1px] bg-primary/5 z-0">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(currentStepIdx / (steps.length - 1)) * 100}%` }}
                                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full bg-primary"
                            />
                        </div>

                        {steps.map((step, i) => {
                            const isActive = i <= currentStepIdx;
                            const isCurrent = i === currentStepIdx;
                            return (
                                <div key={i} className={`relative z-10 flex flex-col items-center gap-6 ${i > currentStepIdx ? 'opacity-30' : 'opacity-100'} transition-opacity duration-700`}>
                                    <motion.div
                                        animate={{ scale: isCurrent ? 1.1 : 1 }}
                                        className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 mrucha-bubbly border ${isActive ? 'bg-primary text-white border-primary shadow-lg' : 'bg-white border-primary/5 text-primary/20'}`}
                                    >
                                        {step.icon}
                                    </motion.div>
                                    <p className={`text-[9px] font-bold uppercase tracking-[0.2em] italic ${isActive ? 'text-primary' : 'text-primary/20'}`}>{step.label}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Items Section */}
                    <div className="bg-white p-12 mrucha-bubbly border border-primary/5 shadow-xl">
                        <h3 className="text-xl font-heading text-primary italic mb-10 border-b border-primary/5 pb-6">Manifest.</h3>
                        <div className="space-y-6">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex justify-between items-center bg-bg-soft/5 p-6 mrucha-bubbly border border-primary/5">
                                    <div className="flex items-center gap-6">
                                        <div className="w-10 h-10 bg-accent-blush/20 flex items-center justify-center text-primary font-heading italic rounded-full text-lg">!</div>
                                        <div>
                                            <p className="text-sm font-bold text-primary uppercase tracking-tight italic">{item.name}</p>
                                            <p className="text-[10px] text-primary/40 font-bold uppercase tracking-[0.1em]">Quantity: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="text-primary font-heading italic text-lg">₹{item.price}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 pt-8 border-t border-primary/5 flex justify-between items-center px-4">
                            <p className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.3em]">Total Secured</p>
                            <p className="text-3xl font-heading text-primary italic">₹{order.totalAmount}</p>
                        </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="space-y-12">
                        <div className="bg-white p-12 mrucha-bubbly border border-primary/5 shadow-xl">
                            <h3 className="text-xl font-heading text-primary italic mb-10 border-b border-primary/5 pb-6">Coordinates.</h3>
                            <div className="flex items-start gap-6 text-primary font-medium leading-relaxed">
                                <MapPin className="text-primary/20 flex-shrink-0 mt-1" size={24} />
                                <div className="space-y-2">
                                    <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-primary">Secure Delivery Point</p>
                                    <p className="text-primary font-medium">{order.customerEmail}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-12 mrucha-bubbly border border-primary/5 shadow-xl bg-accent-blush/5">
                            <h3 className="text-xl font-heading text-primary italic mb-8">Concierge.</h3>
                            <p className="text-primary/60 text-sm font-medium mb-10 leading-relaxed">
                                Our Mrucha Guide is available to synchronize your ritual. Reach out for high-priority support.
                            </p>
                            <Link href="/contact" className="btn-mrucha px-10 py-4 uppercase text-[10px] tracking-[0.2em] font-bold">
                                Access Protocol
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
