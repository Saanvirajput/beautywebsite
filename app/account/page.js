'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Package, MapPin, CreditCard, ChevronRight, ShoppingBag, Clock, Phone } from 'lucide-react';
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
        <div className="bg-background min-h-screen pt-48 flex items-center justify-center">
            <p className="text-primary/40 text-[10px] uppercase font-bold tracking-[0.4em] animate-pulse">Synchronizing Identity...</p>
        </div>
    );

    if (!user) return null;

    return (
        <div className="bg-background min-h-screen pt-48 pb-48 px-6 text-primary">
            <div className="container-custom">
                {/* Header */}
                <header className="mb-32 flex flex-col md:flex-row justify-between items-end gap-12 border-b border-primary/5 pb-20">
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.4em] text-primary/40 mb-6 block font-bold">Member Profile</span>
                        <h1 className="text-6xl md:text-9xl font-heading text-primary leading-none italic">
                            Welcome, <br /> <span className="italic">{user.name.split(' ')[0]}.</span>
                        </h1>
                    </div>
                    <div className="flex gap-6">
                        <button onClick={logout} className="text-[10px] uppercase font-bold tracking-[0.3em] text-primary/40 border-b border-primary/10 pb-2 hover:text-primary hover:border-primary transition-all">
                            Terminate Session
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
                    {/* Main Stats/History */}
                    <div className="lg:col-span-2 space-y-24">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white p-12 border border-primary/5 hover:shadow-xl transition-all group mrucha-bubbly shadow-sm"
                            >
                                <div className="text-primary/10 mb-8 transition-colors group-hover:text-primary/30"><Package size={40} /></div>
                                <p className="text-6xl font-heading text-primary mb-2">{orders.length}</p>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-primary/40 font-bold italic">Orders Placed</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white p-12 border border-primary/5 hover:shadow-xl transition-all group mrucha-bubbly shadow-sm"
                            >
                                <div className="text-primary/10 mb-8 transition-colors group-hover:text-primary/30"><Clock size={40} /></div>
                                <p className="text-6xl font-heading text-primary mb-2 italic">Active</p>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-primary/40 font-bold italic">Subscription Status</p>
                            </motion.div>
                        </div>

                        {/* Recent Orders */}
                        <div>
                            <div className="flex justify-between items-end mb-12">
                                <h2 className="text-3xl font-heading text-primary italic leading-none">Order History.</h2>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-primary/30 font-bold italic">Recent Activities</span>
                            </div>

                            {fetchingOrders ? (
                                <div className="space-y-6">
                                    {[1, 2].map(i => <div key={i} className="h-24 bg-bg-soft/10 animate-pulse mrucha-bubbly"></div>)}
                                </div>
                            ) : orders.length > 0 ? (
                                <div className="space-y-6">
                                    {orders.map((order, idx) => (
                                        <motion.div
                                            key={order._id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="bg-white border border-primary/5 p-10 flex flex-col md:flex-row justify-between items-center gap-8 group hover:shadow-lg mrucha-bubbly transition-all shadow-sm"
                                        >
                                            <div className="flex items-center gap-10">
                                                <div className="w-16 h-16 bg-bg-soft/10 rounded-full flex items-center justify-center text-primary/40 font-heading italic text-xl border border-primary/5 group-hover:border-primary/20 transition-all">
                                                    {idx + 1}
                                                </div>
                                                <div>
                                                    <p className="text-primary font-heading text-xl mb-1 italic">Order {order._id.slice(-6)}</p>
                                                    <p className="text-[10px] text-primary/40 uppercase tracking-[0.2em] font-bold">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="text-center md:text-right">
                                                <p className="text-3xl font-heading text-primary mb-1 italic">₹{order.totalAmount}</p>
                                                <p className="text-[9px] text-primary/40 uppercase tracking-[0.3em] font-bold">{order.status || 'Delivered'}</p>
                                            </div>
                                            <Link href={`/account/orders/${order._id}`} className="p-4 bg-bg-soft/10 text-primary/30 hover:text-primary hover:bg-bg-soft/30 transition-all rounded-full">
                                                <ChevronRight size={20} />
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-bg-soft/5 p-20 text-center border border-primary/5 mrucha-bubbly">
                                    <p className="text-primary/30 text-[10px] uppercase tracking-[0.4em] font-bold mb-8 italic">No orders found.</p>
                                    <Link href="/shop" className="text-primary text-[10px] font-bold uppercase tracking-[0.2em] border-b border-primary/20 pb-1 hover:border-primary transition-all">
                                        Start Your Ritual
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar: Profile */}
                    <aside className="space-y-12">
                        <div className="bg-white p-12 border border-primary/5 mrucha-bubbly shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blush/20 blur-[60px] rounded-full group-hover:bg-accent-blush/40 transition-all"></div>

                            <div className="flex justify-between items-center mb-16 relative z-10">
                                <h3 className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.3em]">Identity profile.</h3>
                                {!isEditing && (
                                    <button onClick={() => setIsEditing(true)} className="text-[10px] text-primary font-bold uppercase tracking-widest border-b border-primary/20 pb-1 hover:border-primary transition-all">Edit</button>
                                )}
                            </div>

                            {isEditing ? (
                                <div className="space-y-8 relative z-10">
                                    <div className="space-y-4">
                                        <label className="text-[9px] uppercase tracking-[0.3em] text-primary/40 font-bold ml-1">Street Address</label>
                                        <input
                                            value={profileData.address.street}
                                            onChange={e => setProfileData({ ...profileData, address: { ...profileData.address, street: e.target.value } })}
                                            className="w-full bg-white border border-primary/10 p-4 text-xs text-primary outline-none focus:border-primary mrucha-bubbly transition-all"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-4">
                                            <label className="text-[9px] uppercase tracking-[0.3em] text-primary/40 font-bold ml-1">City</label>
                                            <input
                                                value={profileData.address.city}
                                                onChange={e => setProfileData({ ...profileData, address: { ...profileData.address, city: e.target.value } })}
                                                className="w-full bg-white border border-primary/10 p-4 text-xs text-primary outline-none focus:border-primary mrucha-bubbly transition-all"
                                            />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[9px] uppercase tracking-[0.3em] text-primary/40 font-bold ml-1">Phone</label>
                                            <input
                                                value={profileData.phoneNumber}
                                                onChange={e => setProfileData({ ...profileData, phoneNumber: e.target.value })}
                                                className="w-full bg-white border border-primary/10 p-4 text-xs text-primary outline-none focus:border-primary mrucha-bubbly transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex gap-4 pt-6">
                                        <button onClick={handleUpdateProfile} disabled={saving} className="btn-mrucha flex-grow text-xs py-4">
                                            {saving ? 'Saving...' : 'Confirm'}
                                        </button>
                                        <button onClick={() => setIsEditing(false)} className="px-6 border border-primary/10 text-primary/40 text-[9px] uppercase font-bold tracking-widest mrucha-bubbly hover:text-primary hover:border-primary transition-all">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-12 relative z-10">
                                    <div className="flex gap-6">
                                        <MapPin className="text-primary/20 shrink-0" size={24} />
                                        <div>
                                            <p className="text-[9px] uppercase tracking-[0.2em] text-primary/30 font-bold mb-2">Base Location</p>
                                            <p className="text-sm text-primary font-medium leading-relaxed italic">
                                                {user.address?.street || 'No street provided'}<br />
                                                {user.address?.city || 'No city provided'}, {user.address?.country || 'India'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-6">
                                        <Phone className="text-primary/20 shrink-0" size={24} />
                                        <div>
                                            <p className="text-[9px] uppercase tracking-[0.2em] text-primary/30 font-bold mb-2">Contact Link</p>
                                            <p className="text-sm text-primary font-medium leading-relaxed italic">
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
