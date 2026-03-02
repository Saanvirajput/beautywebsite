'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, User as UserIcon, LogOut, Heart } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';

/**
 * Navbar Component
 * Navigation bar with cart count and responsive mobile menu.
 */

const Navbar = () => {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const { wishlist } = useWishlist();
    const wishlistCount = wishlist.length;

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop All', path: '/shop' },
        { name: 'Quiz', path: '/quiz' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header className="fixed top-0 left-0 z-50 w-full">
            <nav className="bg-white/80 backdrop-blur-md h-20 px-8 md:px-20 flex items-center justify-between border-b border-primary/5 shadow-sm">
                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-primary"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Logo */}
                <Link href="/" className="text-3xl font-heading text-primary flex-shrink-0 tracking-tight">
                    BEAUTY
                </Link>

                <div className="hidden md:flex items-center space-x-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            href={link.path}
                            className={`text-[11px] uppercase tracking-[0.3em] font-semibold transition-all hover:text-primary/60 px-2 ${pathname === link.path ? 'text-primary' : 'text-primary'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right Side Icons */}
                <div className="flex items-center gap-6">
                    {/* Wishlist Icon */}
                    <Link href="/wishlist" className="relative p-2 text-primary hover:opacity-60 transition-opacity">
                        <Heart size={22} strokeWidth={1.5} />
                        {wishlistCount > 0 && (
                            <span className="absolute top-0 right-0 bg-primary text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* Cart Icon */}
                    <Link href="/cart" className="relative p-2 text-primary hover:opacity-60 transition-opacity">
                        <ShoppingBag size={22} strokeWidth={1.5} />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 bg-primary text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* User Icon */}
                    <div className="flex items-center gap-4 ml-2 pl-6 border-l border-primary/5">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link href="/account" className={`p-2 hover:text-primary transition-transform ${pathname === '/account' ? 'text-primary' : 'text-primary'}`}>
                                    <UserIcon size={22} strokeWidth={1.5} />
                                </Link>
                                <button onClick={logout} className="p-2 text-primary/30 hover:text-primary transition-colors" title="Logout">
                                    <LogOut size={18} strokeWidth={1.5} />
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className={`p-2 hover:text-primary transition-transform ${pathname === '/login' ? 'text-primary' : 'text-primary'}`}>
                                <UserIcon size={22} strokeWidth={1.5} />
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden absolute top-24 left-4 right-4 bg-white/95 backdrop-blur-xl mrucha-bubbly border border-primary/10 p-8 flex flex-col space-y-6 z-40 shadow-2xl"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`text-xs uppercase tracking-[0.2em] ${pathname === link.path ? 'font-bold text-primary' : 'text-primary/60'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        {/* Mobile User Section */}
                        <div className="pt-6 border-t border-primary/5 flex flex-col gap-6">
                            {user ? (
                                <>
                                    <Link href="/account" onClick={() => setIsMobileMenuOpen(false)} className="text-xs uppercase tracking-[0.2em] text-primary">Account</Link>
                                    <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="text-xs uppercase tracking-[0.2em] text-primary/40 text-left">Logout</button>
                                </>
                            ) : (
                                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-xs uppercase tracking-[0.2em] text-primary">Login</Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
