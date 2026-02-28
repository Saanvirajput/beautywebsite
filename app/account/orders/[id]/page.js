'use client';

import { useEffect, useState, use } from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle2, ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function OrderTrackingPage({ params }) {
    // React 19 / Next 15 unwrapping
    const resolvedParams = use(params);
    const { id } = resolvedParams;

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const res = await fetch(`/api/orders/${id}`);
                const data = await res.json();
                if (data.success) {
                    setOrder(data.data);
                } else {
                    setError(data.error || 'Failed to fetch order');
                }
            } catch (err) {
                setError('Network error getting order status');
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    if (loading) return (
        <div className="bg-background min-h-screen pt-48 flex items-center justify-center">
            <p className="text-primary text-xs uppercase font-black tracking-widest animate-pulse flex items-center gap-4">
                <Loader2 className="animate-spin" /> Locating Protocol...
            </p>
        </div>
    );

    if (error || !order) return (
        <div className="bg-background min-h-screen pt-48 flex flex-col items-center justify-center px-6 text-center">
            <AlertCircle size={64} className="text-primary opacity-20 mb-8" />
            <p className="text-foreground text-2xl uppercase tracking-widest font-black italic mb-8">Signal Lost.</p>
            <p className="text-secondary text-xs tracking-[0.4em] uppercase mb-12">{error || 'Order not found'}</p>
            <Link href="/account" className="bg-primary text-white px-12 py-5 text-[10px] uppercase font-black tracking-[0.4em] transform hover:scale-105 transition-all">
                Return to Base
            </Link>
        </div>
    );

    const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered'];

    // Determine current progression index. If cancelled, we halt.
    const isCancelled = order.status === 'Cancelled';
    const currentIndex = isCancelled ? 0 : statuses.indexOf(order.status);

    const getIcon = (status, isActive, isPast) => {
        const props = {
            size: 24,
            className: isActive || isPast ? "text-white" : "text-primary/40 group-hover:text-primary transition-colors"
        };
        switch (status) {
            case 'Pending': return <Package {...props} />;
            case 'Processing': return <Loader2 {...props} className={isActive ? "animate-spin text-white" : props.className} />;
            case 'Shipped': return <Truck {...props} />;
            case 'Delivered': return <CheckCircle2 {...props} />;
            default: return <Package {...props} />;
        }
    };

    return (
        <div className="liquid-silver min-h-screen pt-48 pb-48 px-6 text-foreground">
            <div className="container-custom max-w-4xl mx-auto relative z-10">

                <Link href="/account" className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-secondary hover:text-primary transition-colors mb-16 group italic">
                    <ChevronLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Back to History
                </Link>

                <header className="mb-20">
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic leading-none mb-4">
                        <span className="coke-typography">Live Track.</span>
                    </h1>
                    <div className="flex flex-col md:flex-row gap-4 md:items-center text-sm uppercase tracking-[0.3em] font-bold text-foreground/60 italic">
                        <span>Order No. <span className="text-primary">{order._id}</span></span>
                        <span className="hidden md:block text-primary/30">•</span>
                        <span>Placed {new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                </header>

                {/* Tracking UI */}
                <div className="chrome-surface border border-white/20 p-12 md:p-24 shadow-2xl liquid-quad mb-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl -mr-32 -mt-32 rounded-full"></div>

                    {isCancelled ? (
                        <div className="text-center py-12">
                            <h2 className="text-4xl font-black text-primary uppercase tracking-tighter italic mb-4">Protocol Terminated.</h2>
                            <p className="text-xs uppercase tracking-[0.4em] text-secondary">This order has been cancelled.</p>
                        </div>
                    ) : (
                        <div className="relative">
                            {/* Track Background */}
                            <div className="absolute left-10 md:left-1/2 top-0 bottom-0 w-1 bg-white/5 md:-translate-x-1/2"></div>

                            {/* Active Track */}
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(currentIndex / (statuses.length - 1)) * 100}%` }}
                                transition={{ duration: 1, ease: 'easeInOut' }}
                                className="absolute left-10 md:left-1/2 top-0 w-1 bg-primary md:-translate-x-1/2 origin-top shadow-[0_0_15px_rgba(254,0,26,0.6)]"
                            />

                            <div className="space-y-24 relative">
                                {statuses.map((status, idx) => {
                                    const isPast = idx < currentIndex;
                                    const isActive = idx === currentIndex;
                                    const isFuture = idx > currentIndex;

                                    return (
                                        <div key={status} className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${isFuture ? 'opacity-40' : 'opacity-100'} transition-opacity duration-500`}>
                                            {/* Mobile layout offset */}
                                            <div className="flex-1 md:text-right md:order-1 order-2 pl-24 md:pl-0">
                                                <h3 className={`text-2xl font-black uppercase tracking-widest italic ${isActive ? 'text-primary' : 'text-foreground'}`}>
                                                    {status}
                                                </h3>
                                                {isActive && <p className="text-[10px] mt-2 text-secondary uppercase tracking-[0.3em] font-bold">Current Phase Active</p>}
                                                {isPast && <p className="text-[10px] mt-2 text-foreground/40 uppercase tracking-[0.3em] font-bold">Phase Complete</p>}
                                            </div>

                                            {/* Icon Node */}
                                            <div className="md:order-2 absolute left-0 md:relative md:left-auto flex items-center justify-center">
                                                <motion.div
                                                    initial={false}
                                                    animate={{
                                                        scale: isActive ? 1.2 : 1,
                                                        backgroundColor: isPast || isActive ? '#fe001a' : '#0a0a0a',
                                                        borderColor: isActive ? '#fe001a' : 'rgba(255,255,255,0.1)'
                                                    }}
                                                    className={`w-20 h-20 rounded-full border-4 flex items-center justify-center z-10 shadow-xl group transition-colors`}
                                                >
                                                    {getIcon(status, isActive, isPast)}
                                                </motion.div>
                                            </div>

                                            <div className="flex-1 md:order-3">
                                                {/* Description placeholder, can add timestamps if schema supports it */}
                                                {isActive && status === 'Pending' && <p className="text-xs uppercase tracking-[0.2em] font-bold text-foreground/60 pl-24 md:pl-0 italic">Awaiting transmission...</p>}
                                                {isActive && status === 'Processing' && <p className="text-xs uppercase tracking-[0.2em] font-bold text-foreground/60 pl-24 md:pl-0 italic">Compiling ritual parameters...</p>}
                                                {isActive && status === 'Shipped' && <p className="text-xs uppercase tracking-[0.2em] font-bold text-foreground/60 pl-24 md:pl-0 italic">In transit to coordinates...</p>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Order Summary Details */}
                <div className="glass-panel p-10 liquid-quad border border-white/10">
                    <h3 className="text-xl font-black uppercase tracking-widest italic mb-8 border-b border-white/10 pb-4">Manifest</h3>
                    <div className="space-y-6">
                        {order.items.map(item => (
                            <div key={item._id} className="flex justify-between items-center text-sm font-bold uppercase tracking-widest">
                                <span>{item.quantity}x <span className="text-secondary italic ml-2">{item.name}</span></span>
                                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="pt-6 border-t border-primary/20 flex justify-between items-center text-lg font-black uppercase tracking-widest italic text-primary">
                            <span>Total Secured</span>
                            <span>₹{order.totalAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

