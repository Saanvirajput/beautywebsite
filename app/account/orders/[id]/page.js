'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle2, ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function OrderTrackingPage({ params }) {
    const { id } = params;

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
            <p className="text-primary/40 text-[10px] uppercase font-bold tracking-[0.4em] animate-pulse flex items-center gap-4">
                <Loader2 className="animate-spin" size={16} /> Authenticating Ritual Status...
            </p>
        </div>
    );

    if (error || !order) return (
        <div className="bg-background min-h-screen pt-48 flex flex-col items-center justify-center px-6 text-center">
            <AlertCircle size={48} className="text-primary/10 mb-8" />
            <h2 className="text-4xl md:text-6xl font-heading text-primary mb-8 italic">Ritual not found.</h2>
            <p className="text-primary/40 text-[10px] uppercase tracking-[0.3em] mb-12 font-bold">{error || 'Order Protocol Missing'}</p>
            <Link href="/account" className="btn-mrucha px-10 py-4 uppercase text-[10px] tracking-[0.2em] font-bold">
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
            size: 20,
            className: isActive || isPast ? "text-white" : "text-primary/30 group-hover:text-primary transition-colors"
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
        <div className="bg-background min-h-screen pt-48 pb-48 px-6 text-primary">
            <div className="container-custom max-w-4xl mx-auto relative z-10">

                <Link href="/account" className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40 hover:text-primary transition-colors mb-16 group italic">
                    <ChevronLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Back to History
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
                <div className="bg-white border border-primary/5 p-12 md:p-24 shadow-2xl mrucha-bubbly mb-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blush/10 blur-3xl -mr-32 -mt-32 rounded-full"></div>

                    {isCancelled ? (
                        <div className="text-center py-12">
                            <h2 className="text-3xl font-heading text-primary mb-4 italic">Protocol Terminated.</h2>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-primary/40 font-bold">This ritual has been cancelled.</p>
                        </div>
                    ) : (
                        <div className="relative">
                            {/* Track Background */}
                            <div className="absolute left-10 md:left-1/2 top-0 bottom-0 w-[1px] bg-primary/5 md:-translate-x-1/2"></div>

                            {/* Active Track */}
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(currentIndex / (statuses.length - 1)) * 100}%` }}
                                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute left-10 md:left-1/2 top-0 w-[1px] bg-primary md:-translate-x-1/2 origin-top"
                            />

                            <div className="space-y-24 relative">
                                {statuses.map((status, idx) => {
                                    const isPast = idx < currentIndex;
                                    const isActive = idx === currentIndex;
                                    const isFuture = idx > currentIndex;

                                    return (
                                        <div key={status} className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${isFuture ? 'opacity-30' : 'opacity-100'} transition-opacity duration-700`}>
                                            {/* Mobile layout offset */}
                                            <div className="flex-1 md:text-right md:order-1 order-2 pl-24 md:pl-0">
                                                <h3 className={`text-2xl font-heading italic ${isActive ? 'text-primary' : 'text-primary/60'}`}>
                                                    {status}
                                                </h3>
                                                {isActive && <p className="text-[9px] mt-2 text-primary/40 uppercase tracking-[0.2em] font-bold">Phase Active</p>}
                                                {isPast && <p className="text-[9px] mt-2 text-primary/20 uppercase tracking-[0.2em] font-bold">Complete</p>}
                                            </div>

                                            {/* Icon Node */}
                                            <div className="md:order-2 absolute left-0 md:relative md:left-auto flex items-center justify-center">
                                                <motion.div
                                                    initial={false}
                                                    animate={{
                                                        scale: isActive ? 1.2 : 1,
                                                        backgroundColor: isPast || isActive ? '#5b0e2d' : '#ffffff',
                                                        borderColor: isActive ? '#5b0e2d' : 'rgba(91, 14, 45, 0.05)'
                                                    }}
                                                    className={`w-20 h-20 rounded-full border flex items-center justify-center z-10 shadow-lg group transition-colors mrucha-bubbly`}
                                                >
                                                    {getIcon(status, isActive, isPast)}
                                                </motion.div>
                                            </div>

                                            <div className="flex-1 md:order-3">
                                                {isActive && status === 'Pending' && <p className="text-[11px] font-medium text-primary/40 pl-24 md:pl-0 italic">Preparing your ritual parameters...</p>}
                                                {isActive && status === 'Processing' && <p className="text-[11px] font-medium text-primary/40 pl-24 md:pl-0 italic">Crafting with curated care...</p>}
                                                {isActive && status === 'Shipped' && <p className="text-[11px] font-medium text-primary/40 pl-24 md:pl-0 italic">En route to your coordinates...</p>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Order Summary Details */}
                <div className="bg-white p-12 mrucha-bubbly border border-primary/5 shadow-xl">
                    <h3 className="text-xl font-heading text-primary italic mb-10 border-b border-primary/5 pb-6">Manifest.</h3>
                    <div className="space-y-6">
                        {order.items.map(item => (
                            <div key={item._id} className="flex justify-between items-center text-sm font-medium">
                                <span className="text-primary/60">{item.quantity}x <span className="text-primary font-bold ml-2">{item.name}</span></span>
                                <span className="text-primary font-heading italic text-lg">₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="pt-8 border-t border-primary/5 flex justify-between items-center text-2xl font-heading italic text-primary">
                            <span>Total Secured</span>
                            <span>₹{order.totalAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

