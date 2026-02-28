'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Package, MapPin, CreditCard, ChevronRight, ShoppingBag, Clock } from 'lucide-react';
import Link from 'next/link';

export default function AccountPage() {
    const { user, loading, logout } = useAuth();
    const [orders, setOrders] = useState([]);
    const [fetchingOrders, setFetchingOrders] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        name: '',
        phoneNumber: '',
        address: { street: '', city: '', state: '', zipCode: '', country: 'India' }
    });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                phoneNumber: user.phoneNumber || '91+++++++++',
                address: user.address || {
                    street: 'qc 8 kiit university',
                    city: 'bhubaneshwar',
                    state: 'Odisha',
                    zipCode: '751024',
                    country: 'India'
                }
            });
            fetchOrders();
        }
    }, [user]);

    const handleUpdateProfile = async () => {
        setSaving(true);
        try {
            const res = await fetch('/api/auth/profile', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData)
            });
            if (res.ok) {
                const data = await res.json();
                // Update local state instead of doing a hard reload for better UX
                user.name = profileData.name;
                user.phoneNumber = profileData.phoneNumber;
                user.address = profileData.address;
                setIsEditing(false);
            }
        } catch (error) {
            console.error('Error updating profile:', error);
        } finally {
            setSaving(false);
        }
    };

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/orders'); // We'll need to filter this in the API or here
            const data = await res.json();
            if (data.success) {
                // For now, filter by user email if the API returns everything
                const userOrders = data.data.filter(order => order.customerEmail === user.email);
                setOrders(userOrders);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setFetchingOrders(false);
        }
    };

    if (loading) return (
        <div className="bg-background min-h-screen pt-32 flex items-center justify-center">
            <p className="text-primary text-xs uppercase font-black tracking-widest animate-pulse">Synchronizing Identity...</p>
        </div>
    );

    if (!user) return null;

    return (
        <div className="bg-background min-h-screen pt-32 pb-48 px-6">
            <div className="container-custom">
                {/* Header */}
                <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12 border-b border-primary/10 pb-16">
                    <div>
                        <span className="text-xs uppercase tracking-[0.5em] text-brand-oliveDark mb-6 block font-black">Member Profile</span>
                        <h1 className="text-7xl md:text-9xl font-black text-foreground uppercase tracking-tighter italic leading-tight font-elegant">
                            Welcome, <br /> <span className="text-primary">{user.name.split(' ')[0]}.</span>
                        </h1>
                    </div>
                    <div className="flex gap-6">
                        <button onClick={logout} className="text-xs uppercase font-black tracking-[0.4em] text-secondary border-b-2 border-primary/20 pb-2 hover:text-primary hover:border-primary transition-all">
                            Terminate Session
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
                    {/* Main Stats/History */}
                    <div className="lg:col-span-2 space-y-24">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-background p-12 border border-primary/10 hover:border-primary/40 transition-all group rounded-[8px]"
                            >
                                <div className="text-primary/20 mb-8 transition-colors group-hover:text-primary"><Package size={48} /></div>
                                <p className="text-5xl font-black text-foreground italic tracking-tighter mb-2">{orders.length}</p>
                                <p className="text-xs uppercase tracking-[0.3em] text-secondary font-black opacity-60 italic">Orders Placed</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-background p-12 border border-primary/10 hover:border-brand-oliveDark/40 transition-all group rounded-[8px]"
                            >
                                <div className="text-primary/20 mb-8 transition-colors group-hover:text-brand-oliveDark"><Clock size={48} /></div>
                                <p className="text-5xl font-black text-foreground italic tracking-tighter mb-2">Active</p>
                                <p className="text-xs uppercase tracking-[0.3em] text-secondary font-black opacity-60 italic">Subscription Status</p>
                            </motion.div>
                        </div>

                        {/* Recent Orders */}
                        <div>
                            <div className="flex justify-between items-end mb-12">
                                <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic leading-none">Order History.</h2>
                                <span className="text-[10px] uppercase tracking-[0.4em] text-[#00F5D4] font-black italic">Recent Activities</span>
                            </div>

                            {fetchingOrders ? (
                                <div className="space-y-4">
                                    {[1, 2].map(i => <div key={i} className="h-24 bg-[#151020] animate-pulse rounded"></div>)}
                                </div>
                            ) : orders.length > 0 ? (
                                <div className="space-y-6">
                                    {orders.map((order, idx) => (
                                        <motion.div
                                            key={order._id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="bg-background border border-primary/10 p-10 flex flex-col md:flex-row justify-between items-center gap-8 group hover:border-primary/40 rounded-[8px] transition-all shadow-sm"
                                        >
                                            <div className="flex items-center gap-10">
                                                <div className="w-20 h-20 bg-background flex items-center justify-center text-primary italic font-black text-2xl border border-primary/20 group-hover:border-primary transition-all">
                                                    #{idx + 1}
                                                </div>
                                                <div>
                                                    <p className="text-foreground font-black italic tracking-tighter uppercase text-xl mb-1">Order {order._id.slice(-6)}</p>
                                                    <p className="text-xs text-secondary uppercase tracking-[0.2em] font-bold">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="text-center md:text-right">
                                                <p className="text-3xl font-black text-foreground italic tracking-tighter mb-1">₹{order.totalAmount}</p>
                                                <p className="text-xs text-primary uppercase tracking-[0.3em] font-black italic">{order.status || 'Delivered'}</p>
                                            </div>
                                            <Link href={`/account/orders/${order._id}`} className="p-5 border border-primary/10 text-secondary hover:text-primary hover:bg-primary/5 transition-all">
                                                <ChevronRight size={24} />
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-[#151020] p-20 text-center border border-white/5">
                                    <p className="text-[#C7C7D1] text-[10px] uppercase tracking-[0.5em] font-black mb-8 italic opacity-40">No orders found.</p>
                                    <Link href="/shop" className="text-white text-xs font-black uppercase tracking-[0.3em] border-b border-[#FF2E93] pb-2 italic hover:text-[#FF2E93] transition-all">
                                        Start Your Ritual
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar: Profile & Cart Shortcut */}
                    <aside className="space-y-12">
                        {/* Profile Info */}
                        <div className="bg-[#151020] p-10 border border-white/5 relative overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#FF2E93]/5 blur-[50px] rounded-full group-hover:bg-[#FF2E93]/20 transition-all"></div>

                            <div className="flex justify-between items-center mb-12">
                                <h3 className="text-sm font-black text-white uppercase tracking-[0.3em] italic shadow-sm">Identity profile.</h3>
                                {!isEditing && (
                                    <button onClick={() => setIsEditing(true)} className="text-[10px] text-[#00F5D4] font-black uppercase tracking-widest border-b border-[#00F5D4] pb-1 hover:text-white transition-all">Edit</button>
                                )}
                            </div>

                            {isEditing ? (
                                <div className="space-y-8 relative z-10">
                                    <div className="space-y-4">
                                        <label className="text-[9px] uppercase tracking-[0.3em] text-[#7B5CFF] font-black italic">Street Address</label>
                                        <input
                                            value={profileData.address.street}
                                            onChange={e => setProfileData({ ...profileData, address: { ...profileData.address, street: e.target.value } })}
                                            className="w-full bg-[#0B0614] border border-white/10 p-4 text-xs text-white outline-none focus:border-[#FF2E93]"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-4">
                                            <label className="text-[9px] uppercase tracking-[0.3em] text-[#7B5CFF] font-black italic">City</label>
                                            <input
                                                value={profileData.address.city}
                                                onChange={e => setProfileData({ ...profileData, address: { ...profileData.address, city: e.target.value } })}
                                                className="w-full bg-[#0B0614] border border-white/10 p-4 text-xs text-white outline-none focus:border-[#FF2E93]"
                                            />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[9px] uppercase tracking-[0.3em] text-[#7B5CFF] font-black italic">Phone</label>
                                            <input
                                                value={profileData.phoneNumber}
                                                onChange={e => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                                                className="w-full bg-[#0B0614] border border-white/10 p-4 text-xs text-white outline-none focus:border-[#FF2E93]"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex gap-4 pt-4">
                                        <button onClick={handleUpdateProfile} disabled={saving} className="flex-grow py-4 bg-[#FF2E93] text-white text-[10px] font-black uppercase tracking-widest">
                                            {saving ? 'Saving...' : 'Confirm'}
                                        </button>
                                        <button onClick={() => setIsEditing(false)} className="px-6 border border-white/10 text-white text-[10px] uppercase font-black tracking-widest">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-10">
                                    <div className="flex gap-4">
                                        <MapPin className="text-[#7B5CFF]" size={18} />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C7C7D1] opacity-40 font-black mb-1">Base Location</p>
                                            <p className="text-xs text-white font-bold tracking-widest italic leading-relaxed">
                                                {user.address?.street || 'No street provided'}<br />
                                                {user.address?.city || 'No city provided'}, {user.address?.country || 'India'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <Clock className="text-[#7B5CFF]" size={18} />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C7C7D1] opacity-40 font-black mb-1">Contact Link</p>
                                            <p className="text-xs text-white font-bold tracking-widest italic">
                                                {user.phoneNumber || 'Not provided'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                    </aside>
                </div>
            </div>
        </div>
    );
}
