'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle2, Clock, MapPin, ChevronLeft } from 'lucide-react';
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
        { label: 'Pending', icon: <Clock size={20} />, active: ['Pending', 'Processing', 'Shipped', 'Delivered'] },
        { label: 'Processing', icon: <Package size={20} />, active: ['Processing', 'Shipped', 'Delivered'] },
        { label: 'Shipped', icon: <Truck size={20} />, active: ['Shipped', 'Delivered'] },
        { label: 'Delivered', icon: <CheckCircle2 size={20} />, active: ['Delivered'] }
    ];

    if (loading) return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-primary animate-pulse text-xs font-black uppercase tracking-[0.5em]">Establishing Connection...</div>
        </div>
    );

    if (!order) return (
        <div className="min-h-screen liquid-silver flex items-center justify-center p-6">
            <div className="text-center glass-panel p-16 liquid-quad">
                <h1 className="text-4xl font-black text-foreground uppercase tracking-tight italic mb-6">Trace Lost.</h1>
                <p className="text-foreground/40 text-sm uppercase mb-12 italic">The order batch ID could not be identified.</p>
                <Link href="/shop" className="text-primary font-black uppercase tracking-widest text-xs border-b border-primary pb-2">Return to Catalog</Link>
            </div>
        </div>
    );

    const currentStepIdx = steps.findIndex(s => s.active.includes(order.status));

    return (
        <div className="liquid-silver min-h-screen pt-48 pb-48 px-6">
            <div className="container-custom max-w-4xl mx-auto relative z-10">
                <Link href="/" className="inline-flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-widest mb-12 hover:translate-x-[-10px] transition-transform">
                    <ChevronLeft size={16} /> Dashboard
                </Link>

                <header className="mb-20">
                    <h1 className="text-6xl md:text-8xl font-black text-foreground uppercase tracking-[-0.05em] mb-4 italic leading-none">
                        Track <br /> <span className="text-primary italic">Status.</span>
                    </h1>
                    <p className="text-foreground/40 text-[10px] uppercase font-black tracking-[0.4em] italic flex items-center gap-4">
                        Batch ID: <span className="text-foreground opacity-100 font-mono">#{order._id.toUpperCase()}</span>
                    </p>
                </header>

                {/* Progress Visual */}
                <div className="glass-panel p-12 md:p-16 mb-12 border border-white/10 liquid-quad shadow-3xl">
                    <div className="relative flex justify-between items-start mb-12">
                        <div className="absolute top-10 left-0 w-full h-1 bg-white/5 z-0">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(currentStepIdx / (steps.length - 1)) * 100}%` }}
                                className="h-full bg-primary shadow-[0_0_20px_var(--primary)]"
                            />
                        </div>

                        {steps.map((step, i) => {
                            const isActive = i <= currentStepIdx;
                            return (
                                <div key={i} className="relative z-10 flex flex-col items-center gap-6">
                                    <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 liquid-quad ${isActive ? 'bg-primary text-white shadow-[0_0_30px_rgba(254,0,26,0.4)] scale-110' : 'bg-background border-2 border-primary/10 text-primary/20'}`}>
                                        {step.icon}
                                    </div>
                                    <p className={`text-[10px] font-black uppercase tracking-widest italic ${isActive ? 'text-primary' : 'text-foreground/20'}`}>{step.label}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Items Section */}
                    <div className="glass-panel p-12 border border-white/10 liquid-quad">
                        <h3 className="text-primary text-xs font-black uppercase tracking-[0.4em] mb-10 italic">Batch Contents</h3>
                        <div className="space-y-8">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex justify-between items-center bg-white/5 p-6 liquid-quad">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary font-black italic rounded-sm">!</div>
                                        <div>
                                            <p className="text-sm font-black text-foreground uppercase tracking-tight italic">{item.name}</p>
                                            <p className="text-[10px] text-foreground/40 font-black uppercase italic">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="text-primary font-black italic">₹{item.price}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center px-4">
                            <p className="text-xs font-black text-foreground/40 uppercase tracking-widest italic">Total Value</p>
                            <p className="text-3xl font-black text-foreground italic tracking-[-0.05em]">₹{order.totalAmount}</p>
                        </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="space-y-12">
                        <div className="glass-panel p-12 border border-white/10 liquid-quad">
                            <h3 className="text-primary text-xs font-black uppercase tracking-[0.4em] mb-10 italic">Destination</h3>
                            <div className="flex items-start gap-6 text-foreground font-black italic leading-relaxed">
                                <MapPin className="text-primary flex-shrink-0" size={24} />
                                <p className="uppercase text-sm tracking-widest">
                                    Secure Delivery Point <br />
                                    <span className="opacity-40">{order.customerEmail}</span>
                                </p>
                            </div>
                        </div>

                        <div className="glass-panel p-12 border border-white/10 liquid-quad bg-primary/5">
                            <h3 className="text-primary text-xs font-black uppercase tracking-[0.4em] mb-8 italic">Support</h3>
                            <p className="text-foreground/60 text-sm font-bold italic mb-8 leading-relaxed">
                                Our AI Beauty Guide is available 24/7 if you have questions regarding your ritual batch.
                            </p>
                            <Link href="/contact" className="inline-block bg-primary text-white text-[10px] px-8 py-4 font-black uppercase tracking-widest liquid-quad transition-all hover:scale-105">
                                Reach Protocol
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
