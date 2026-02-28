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
            <nav className="chrome-surface h-20 px-8 md:px-20 flex items-center justify-between border-b border-white/40 shadow-2xl">
                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Logo */}
                <Link href="/" className="text-4xl font-black tracking-[-0.08em] text-primary flex-shrink-0 italic uppercase">
                    BEAUTY
                </Link>

                <div className="hidden md:flex items-center space-x-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            href={link.path}
                            className={`text-[11px] uppercase tracking-[0.3em] font-black italic transition-all hover:text-primary ${pathname === link.path ? 'text-primary scale-110' : 'text-primary/70'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right Side Icons */}
                <div className="flex items-center gap-6">
                    {/* Wishlist Icon */}
                    <Link href="/wishlist" className="relative p-2 text-foreground hover:text-primary hover:scale-110 transition-transform">
                        <Heart size={24} />
                        {wishlistCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-black">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* Cart Icon */}
                    <Link href="/cart" className="relative p-2 text-foreground hover:text-primary hover:scale-110 transition-transform">
                        <ShoppingBag size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-black">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* User Icon */}
                    <div className="flex items-center gap-6 ml-2 pl-6 border-l border-white/10">
                        {user ? (
                            <div className="flex items-center gap-6">
                                <Link href="/account" className={`p-2 hover:text-primary transition-transform ${pathname === '/account' ? 'text-primary' : 'text-foreground'}`}>
                                    <UserIcon size={24} />
                                </Link>
                                <button onClick={logout} className="p-2 text-foreground/40 hover:text-primary transition-colors" title="Logout">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className={`p-2 hover:text-primary transition-transform ${pathname === '/login' ? 'text-primary' : 'text-foreground'}`}>
                                <UserIcon size={24} />
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="md:hidden absolute top-24 left-0 w-full glass-panel liquid-quad p-8 flex flex-col space-y-6 z-40"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`text-sm uppercase tracking-widest ${pathname === link.path ? 'font-bold text-primary' : 'text-foreground/60'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        {/* Mobile User Section */}
                        <div className="pt-6 border-t border-white/5 flex flex-col gap-6">
                            {user ? (
                                <>
                                    <Link href="/account" onClick={() => setIsMobileMenuOpen(false)} className="text-sm uppercase tracking-widest text-foreground">Account</Link>
                                    <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="text-sm uppercase tracking-widest text-primary text-left">Logout</button>
                                </>
                            ) : (
                                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-sm uppercase tracking-widest text-primary">Login</Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
