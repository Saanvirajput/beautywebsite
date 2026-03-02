'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';

import { useSearchParams } from 'next/navigation';

export default function SignupPage() {
    const { signup } = useAuth();
    const searchParams = useSearchParams();
    const redirectTo = searchParams.get('redirect') || '/account';

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const result = await signup(name, email, password, redirectTo);
            if (!result.success) {
                setError(result.error || 'Signup failed. Please check your details.');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-background min-h-screen flex items-center justify-center px-6 pt-32 pb-48 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent-blush/20 blur-[150px] pointer-events-none rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] pointer-events-none rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="bg-white border border-primary/5 p-12 shadow-2xl mrucha-bubbly">
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-heading text-primary mb-4 leading-none italic">Signup.</h1>
                        <p className="text-primary/40 text-xs uppercase tracking-[0.4em] font-semibold">Join the beauty collective</p>
                    </div>

                    {error && (
                        <div className="bg-primary/10 border border-primary/30 text-primary p-4 text-[10px] font-bold uppercase tracking-widest mb-8 mrucha-bubbly">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-4">
                            <label className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-bold ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-0 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your Name"
                                    className="w-full bg-transparent border-b border-primary/10 py-5 pl-10 text-primary outline-none focus:border-primary transition-all font-medium placeholder:text-primary/10 text-lg"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-bold ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    className="w-full bg-transparent border-b border-primary/10 py-5 pl-10 text-primary outline-none focus:border-primary transition-all font-medium placeholder:text-primary/10 text-lg"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-bold ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-transparent border-b border-primary/10 py-5 pl-10 text-primary outline-none focus:border-primary transition-all font-medium placeholder:text-primary/10 text-lg"
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-mrucha w-full flex items-center justify-center gap-4 group disabled:opacity-50"
                        >
                            {loading ? 'Designing...' : 'Join Collective'}
                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-primary/30 text-[10px] uppercase tracking-[0.2em] font-bold mb-6">Already identified?</p>
                        <Link href="/login" className="text-primary text-xs uppercase font-bold tracking-[0.3em] hover:opacity-60 transition-all border-b border-primary/20 pb-2">
                            Login Here
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
