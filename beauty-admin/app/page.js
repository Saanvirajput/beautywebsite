'use client';

import { useState, useEffect } from 'react';
import WavyBackground from '@/components/WavyBackground';
import {
    BarChart3,
    Package,
    ShoppingBag,
    Plus,
    Edit,
    Trash2,
    X,
    LayoutDashboard,
    Box,
    ClipboardList,
    Ticket
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Admin Panel
 * Lightweight dashboard for managing products and viewing orders.
 */

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, products, orders, coupons, insights
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [coupons, setCoupons] = useState([]);
    const [quizStats, setQuizStats] = useState([]);
    const [orderStage, setOrderStage] = useState('confirm'); // confirm, process, deliver
    const [loading, setLoading] = useState(true);

    // Form State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [form, setForm] = useState({ name: '', price: '', discount: 0 });

    // Coupon Form State
    const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
    const [couponForm, setCouponForm] = useState({ code: '', discountType: 'percentage', discountValue: 0 });

    // Confirmation Modal State
    const [confirmModal, setConfirmModal] = useState({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: null
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [prodRes, orderRes, couponRes, quizRes] = await Promise.all([
                fetch('/api/products'),
                fetch('/api/orders'),
                fetch('/api/coupons'),
                fetch('/api/quiz/stats')
            ]);
            const prods = await prodRes.json();
            const ords = await orderRes.json();
            const cups = await couponRes.json();
            const qizs = await quizRes.json();

            if (prods.success) setProducts(prods.data);
            if (ords.success) setOrders(ords.data);
            if (cups.success) setCoupons(cups.data);
            if (qizs.success) setQuizStats(qizs.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCoupon = async (e) => {
        e.preventDefault();
        const res = await fetch('/api/coupons', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(couponForm)
        });

        if (res.ok) {
            setIsCouponModalOpen(false);
            setCouponForm({ code: '', discountType: 'percentage', discountValue: 0 });
            fetchData();
        }
    };

    const handleDeleteCoupon = async (id, code) => {
        setConfirmModal({
            isOpen: true,
            title: 'Decommission Coupon',
            message: `Are you sure you want to permanently erase the coupon protocol "${code}"?`,
            onConfirm: async () => {
                const res = await fetch(`/api/coupons/${id}`, { method: 'DELETE' });
                if (res.ok) fetchData();
                setConfirmModal(prev => ({ ...prev, isOpen: false }));
            }
        });
    };

    const handleCreateOrUpdate = async (e) => {
        e.preventDefault();
        const url = editingProduct ? `/api/products/${editingProduct._id}` : '/api/products';
        const method = editingProduct ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        });

        if (res.ok) {
            setIsModalOpen(false);
            setEditingProduct(null);
            setForm({ name: '', price: '', discount: 0 });
            fetchData();
        }
    };

    const handleDelete = async (id, name) => {
        setConfirmModal({
            isOpen: true,
            title: 'Wipe Item From Inventory',
            message: `Are you sure you want to permanently delete "${name}" from the vault?`,
            onConfirm: async () => {
                const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
                if (res.ok) fetchData();
                setConfirmModal(prev => ({ ...prev, isOpen: false }));
            }
        });
    };

    const openModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setForm({ name: product.name, price: product.price, discount: product.discount, image: product.image });
        } else {
            setEditingProduct(null);
            setForm({ name: '', price: '', discount: 0 });
        }
        setIsModalOpen(true);
    };

    // Stats Calculations
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    // Find Best Seller
    const productQuantities = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            productQuantities[item.name] = (productQuantities[item.name] || 0) + item.quantity;
        });
    });
    const bestSellingProduct = Object.entries(productQuantities).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    const updateOrderStatus = async (id, newStatus) => {
        try {
            const res = await fetch(`/api/orders/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) fetchData();
        } catch (err) {
            console.error("Update status error:", err);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-primary animate-pulse uppercase tracking-[0.5em] text-[10px] font-black">Syncing System...</div>
        </div>
    );

    const filteredOrders = orders.filter(o => {
        if (orderStage === 'confirm') return o.status === 'Pending';
        if (orderStage === 'process') return o.status === 'Processing';
        if (orderStage === 'deliver') return o.status === 'Shipped';
        return true;
    });

    return (
        <div className="min-h-screen flex flex-col md:flex-row relative">
            <WavyBackground />
            {/* Sidebar */}
            <aside className="w-full md:w-72 chrome-surface text-foreground md:h-screen sticky top-0 md:pt-12 z-20 border-r border-white/40">
                <div className="px-10 mb-20">
                    <h1 className="coke-typography text-4xl text-primary leading-none">ADMIN.</h1>
                    <p className="diet-typography text-[10px] text-foreground opacity-40 uppercase tracking-[0.5em] mt-3 font-black">Centralized Logic</p>
                </div>

                <nav className="space-y-2 px-6">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center gap-6 px-8 py-5 uppercase text-[10px] font-black tracking-[0.4em] transition-all border-l-4 italic ${activeTab === 'dashboard' ? 'bg-primary/5 text-primary border-primary' : 'text-foreground/40 border-transparent hover:text-foreground'}`}
                    >
                        <LayoutDashboard size={20} /> Dashboard
                    </button>
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`w-full flex items-center gap-6 px-8 py-5 uppercase text-[10px] font-black tracking-[0.4em] transition-all border-l-4 italic ${activeTab === 'products' ? 'bg-primary/5 text-primary border-primary' : 'text-foreground/40 border-transparent hover:text-foreground'}`}
                    >
                        <Box size={20} /> Inventory
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center gap-6 px-8 py-5 uppercase text-[10px] font-black tracking-[0.4em] transition-all border-l-4 italic ${activeTab === 'orders' ? 'bg-primary/5 text-primary border-primary' : 'text-foreground/40 border-transparent hover:text-foreground'}`}
                    >
                        <ClipboardList size={20} /> Orders
                    </button>
                    <button
                        onClick={() => setActiveTab('coupons')}
                        className={`w-full flex items-center gap-6 px-8 py-5 uppercase text-[10px] font-black tracking-[0.4em] transition-all border-l-4 italic ${activeTab === 'coupons' ? 'bg-primary/5 text-primary border-primary' : 'text-foreground/40 border-transparent hover:text-foreground'}`}
                    >
                        <Ticket size={20} /> Promotions
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-10 md:p-16 overflow-y-auto">
                <header className="mb-16 flex justify-between items-center px-4">
                    <h2 className="coke-typography text-4xl text-foreground leading-none">{activeTab}</h2>
                    <div className="flex gap-6">
                        {activeTab === 'products' && (
                            <button
                                onClick={() => openModal()}
                                className="bg-primary text-background px-10 py-5 text-sm uppercase font-black tracking-[0.4em] flex items-center gap-4 hover:bg-brand-oliveDark transition-all transform hover:scale-105 shadow-[0_20px_40px_rgba(140,154,60,0.2)]"
                            >
                                <Plus size={20} /> New Drop
                            </button>
                        )}
                        {activeTab === 'coupons' && (
                            <button
                                onClick={() => setIsCouponModalOpen(true)}
                                className="bg-accent text-foreground px-10 py-5 text-sm uppercase font-black tracking-[0.4em] flex items-center gap-4 hover:bg-white transition-all transform hover:scale-105 shadow-[0_20px_40px_rgba(199,207,138,0.2)]"
                            >
                                <Plus size={20} /> Create Coupon
                            </button>
                        )}
                    </div>
                </header>

                {activeTab === 'dashboard' && (
                    <div className="space-y-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <StatCard title="Liquidity" value={`₹${totalRevenue.toFixed(0)}`} icon={<BarChart3 />} color="text-primary" />
                            <StatCard title="Batches" value={orders.length} icon={<ShoppingBag />} color="text-primary" />
                            <StatCard title="Inventory" value={products.length} icon={<Box />} color="text-primary" />
                            <StatCard title="Hero Item" value={bestSellingProduct} icon={<StarIcon />} color="text-primary" />
                        </div>

                        {/* Customer Insights Section */}
                        <div className="glass-panel p-12 border border-white/10 shadow-3xl liquid-quad">
                            <h3 className="text-primary text-xs font-black uppercase tracking-[0.4em] mb-12 italic">Skin Profiling Insights</h3>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                                {['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'].map(type => {
                                    const stat = quizStats.find(s => s._id === type);
                                    const percentage = orders.length > 0 ? (stat?.count || 0) / quizStats.reduce((acc, curr) => acc + curr.count, 0) * 100 : 0;
                                    return (
                                        <div key={type} className="bg-white/5 p-8 border border-white/5 liquid-quad">
                                            <p className="text-[10px] uppercase font-black tracking-widest text-foreground/40 mb-4">{type}</p>
                                            <p className="text-4xl font-black italic tracking-tighter text-foreground mb-2">{stat?.count || 0}</p>
                                            <div className="h-1 w-full bg-white/5 overflow-hidden">
                                                <div className="h-full bg-primary" style={{ width: `${percentage}%` }}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div className="glass-panel border border-white/40 overflow-hidden shadow-2xl liquid-quad">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="glass-panel text-[10px] uppercase tracking-[0.5em] text-primary border-b border-primary/20 font-black italic">
                                    <th className="px-10 py-8 italic">Product Item</th>
                                    <th className="px-10 py-8 italic">Base Value</th>
                                    <th className="px-10 py-8 italic">Drop Sale</th>
                                    <th className="px-10 py-8 text-right italic">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-primary/5 text-lg uppercase tracking-widest font-bold">
                                {products.map((product) => (
                                    <tr key={product._id} className="text-foreground hover:bg-white/5 transition-colors group">
                                        <td className="px-10 py-8 italic font-black">{product.name}</td>
                                        <td className="px-10 py-8 text-primary font-black">₹{product.price}</td>
                                        <td className="px-10 py-8">
                                            {product.discount > 0 ? <span className="text-[10px] bg-primary text-black px-4 py-2 font-black shadow-lg shadow-primary/20 italic">-₹{product.discount} OFF</span> : <span className="opacity-10">-</span>}
                                        </td>
                                        <td className="px-10 py-8 text-right space-x-8">
                                            <button onClick={() => openModal(product)} className="text-secondary hover:text-primary transition-colors hover:scale-125 transform"><Edit size={22} /></button>
                                            <button onClick={() => handleDelete(product._id, product.name)} className="text-secondary hover:text-primary transition-colors hover:scale-125 transform"><Trash2 size={22} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className="space-y-10">
                        {/* Order Segregation Tabs */}
                        <div className="flex gap-4 mb-8">
                            {['confirm', 'process', 'deliver'].map((stage) => (
                                <button
                                    key={stage}
                                    onClick={() => setOrderStage(stage)}
                                    className={`px-10 py-4 text-[10px] font-black uppercase tracking-[0.4em] transition-all italic liquid-quad ${orderStage === stage ? 'bg-primary text-black shadow-xl italic' : 'bg-white/5 text-foreground/40 hover:text-foreground border border-white/5'}`}
                                >
                                    {stage === 'confirm' && '1. Confirm Order'}
                                    {stage === 'process' && '2. Order Processed'}
                                    {stage === 'deliver' && '3. Order Delivered'}
                                </button>
                            ))}
                        </div>

                        <div className="glass-panel border border-white/40 overflow-hidden shadow-2xl liquid-quad">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="glass-panel text-[8px] uppercase tracking-[0.4em] text-primary border-b border-primary/10 font-black italic">
                                        <th className="px-8 py-4">Batch ID</th>
                                        <th className="px-8 py-4">Customer</th>
                                        <th className="px-8 py-4">Value</th>
                                        <th className="px-8 py-4">Action Protocol</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-primary/5 font-black text-xs uppercase italic tracking-widest">
                                    {filteredOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="px-10 py-20 text-center text-foreground/20 uppercase tracking-[0.5em] text-xs italic">No orders pending in this phase.</td>
                                        </tr>
                                    ) : (
                                        filteredOrders.map((order) => (
                                            <tr key={order._id} className="text-foreground hover:bg-white/10 transition-colors">
                                                <td className="px-8 py-6 opacity-30 font-mono text-[10px]">#{order._id.toUpperCase()}</td>
                                                <td className="px-8 py-6 flex flex-col">
                                                    <span className="text-[10px] uppercase tracking-widest italic">{order.customerEmail}</span>
                                                    <span className="text-[8px] opacity-40 italic">{order.items.length} Units Payload</span>
                                                </td>
                                                <td className="px-8 py-6 text-primary italic font-black text-xl">₹{order.totalAmount.toFixed(0)}</td>
                                                <td className="px-8 py-6">
                                                    {orderStage === 'confirm' && (
                                                        <button
                                                            onClick={() => updateOrderStatus(order._id, 'Processing')}
                                                            className="bg-primary text-black text-[8px] px-4 py-2 font-black uppercase tracking-widest liquid-quad hover:scale-105 shadow-lg shadow-primary/20 italic"
                                                        >
                                                            Authorize Process
                                                        </button>
                                                    )}
                                                    {orderStage === 'process' && (
                                                        <button
                                                            onClick={() => updateOrderStatus(order._id, 'Shipped')}
                                                            className="bg-primary text-black text-[8px] px-4 py-2 font-black uppercase tracking-widest liquid-quad hover:scale-105 shadow-lg shadow-primary/20 italic"
                                                        >
                                                            Initiate Transit
                                                        </button>
                                                    )}
                                                    {orderStage === 'deliver' && (
                                                        <button
                                                            onClick={() => updateOrderStatus(order._id, 'Delivered')}
                                                            className="bg-primary text-black text-[8px] px-4 py-2 font-black uppercase tracking-widest liquid-quad hover:scale-105 shadow-lg shadow-primary/20 italic"
                                                        >
                                                            Confirm Delivery
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'coupons' && (
                    <div className="glass-panel border border-white/40 overflow-hidden shadow-2xl liquid-quad">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="glass-panel text-[8px] uppercase tracking-[0.4em] text-primary border-b border-primary/10 font-black italic">
                                    <th className="px-8 py-4">Coupon Code</th>
                                    <th className="px-8 py-4">Type</th>
                                    <th className="px-8 py-4">Value</th>
                                    <th className="px-8 py-4">Used</th>
                                    <th className="px-8 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-primary/5 text-[10px] uppercase tracking-widest font-bold">
                                {coupons.map((coupon) => (
                                    <tr key={coupon._id} className="text-foreground hover:bg-white/5 transition-colors">
                                        <td className="px-8 py-6 italic text-primary font-black tracking-widest">{coupon.code}</td>
                                        <td className="px-8 py-6 opacity-60 italic">{coupon.discountType}</td>
                                        <td className="px-8 py-6 text-primary italic font-black">
                                            {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
                                        </td>
                                        <td className="px-8 py-6 opacity-30">{coupon.usedCount}</td>
                                        <td className="px-8 py-6 text-right">
                                            <button onClick={() => handleDeleteCoupon(coupon._id, coupon.code)} className="text-secondary hover:text-primary transition-colors hover:scale-125 transform"><Trash2 size={18} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>

            {/* Product Modal - Redesigned */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="relative w-full max-w-2xl chrome-surface p-12 border border-white/40 shadow-2xl liquid-quad"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-8 right-8 text-secondary hover:text-primary transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <h3 className="coke-typography text-2xl mb-10 text-foreground">
                                {editingProduct ? 'Update Wave' : 'Initialize New Drop'}
                            </h3>

                            <form onSubmit={handleCreateOrUpdate} className="space-y-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary block">Identifier Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        className="w-full bg-background border border-primary/10 p-5 text-foreground text-lg font-bold outline-none focus:border-primary transition-all uppercase tracking-widest italic"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary block">Value (₹)</label>
                                        <input
                                            type="number"
                                            required
                                            value={form.price}
                                            onChange={e => setForm({ ...form, price: e.target.value })}
                                            className="w-full bg-background border border-primary/10 p-5 text-accent text-2xl font-black outline-none focus:border-accent transition-all italic tracking-tighter"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary block">Drop Discount (₹)</label>
                                        <input
                                            type="number"
                                            value={form.discount}
                                            onChange={e => setForm({ ...form, discount: e.target.value })}
                                            className="w-full bg-background border border-primary/10 p-5 text-primary text-2xl font-black outline-none focus:border-primary transition-all italic tracking-tighter"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary text-background py-6 uppercase text-xs tracking-[0.5em] font-black hover:bg-brand-oliveDark transition-all transform hover:scale-[1.02] shadow-sm"
                                >
                                    {editingProduct ? 'Commit Changes' : 'Execute Initial Drop'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
            {/* Coupon Modal */}
            <AnimatePresence>
                {isCouponModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCouponModalOpen(false)}
                            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-lg chrome-surface liquid-quad p-12 border border-accent/20 shadow-xl"
                        >
                            <h3 className="text-3xl font-black tracking-tighter mb-10 italic text-foreground text-center">Generate Protocol</h3>

                            <form onSubmit={handleCreateCoupon} className="space-y-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary block text-center">Coupon Identification</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="E.G. BEAUTY20"
                                        value={couponForm.code}
                                        onChange={e => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
                                        className="w-full bg-background border border-primary/10 p-5 text-foreground text-center text-xl font-black outline-none focus:border-primary transition-all tracking-[0.2em]"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary block">Logic Type</label>
                                        <select
                                            value={couponForm.discountType}
                                            onChange={e => setCouponForm({ ...couponForm, discountType: e.target.value })}
                                            className="w-full bg-white border border-primary/10 p-4 text-foreground text-[10px] font-black outline-none focus:border-primary transition-all uppercase chrome-surface"
                                        >
                                            <option value="percentage">Percentage %</option>
                                            <option value="fixed">Fixed ₹</option>
                                        </select>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase tracking-[0.4em] font-black text-primary block">Value</label>
                                        <input
                                            type="number"
                                            required
                                            value={couponForm.discountValue}
                                            onChange={e => setCouponForm({ ...couponForm, discountValue: e.target.value })}
                                            className="w-full bg-background border border-primary/10 p-4 text-accent text-xl font-black outline-none focus:border-accent transition-all"
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="w-full bg-accent text-background py-5 uppercase text-[10px] tracking-[0.5em] font-black hover:bg-primary transition-all transform hover:scale-[1.02]">
                                    Issue Coupon
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
            {/* Confirmation Modal */}
            <AnimatePresence>
                {confirmModal.isOpen && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-md chrome-surface liquid-quad p-12 border border-primary/20 shadow-xl text-center"
                        >
                            <div className="w-20 h-20 bg-primary/10 text-primary rounded-sm flex items-center justify-center mx-auto mb-8 border border-primary/20">
                                <Trash2 size={32} />
                            </div>

                            <h3 className="text-2xl font-black tracking-tighter mb-4 italic text-foreground">{confirmModal.title}</h3>
                            <p className="text-secondary text-[10px] uppercase tracking-[0.2em] mb-12 leading-relaxed opacity-60">
                                {confirmModal.message}
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                                    className="py-5 uppercase text-[10px] font-black tracking-[0.4em] text-secondary hover:text-foreground transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmModal.onConfirm}
                                    className="bg-primary text-background py-5 uppercase text-[10px] font-black tracking-[0.4em] hover:bg-brand-oliveDark transition-all shadow-sm"
                                >
                                    Confirm
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

const StatCard = ({ title, value, icon, color }) => (
    <div className="glass-panel p-12 border border-white/10 shadow-3xl liquid-quad group transition-all hover:border-primary/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/20 transition-colors"></div>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-10 border-2 border-primary/10 transition-transform group-hover:scale-110 bg-white/5 ${color} shadow-lg shadow-primary/5 liquid-quad`}>
            {icon}
        </div>
        <p className="text-[10px] uppercase tracking-[0.5em] font-black text-foreground/40 mb-4 italic">{title}</p>
        <p className="text-4xl md:text-5xl font-black text-foreground italic tracking-[-0.05em] uppercase leading-none drop-shadow-sm">{value}</p>
    </div>
);

const StarIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);
