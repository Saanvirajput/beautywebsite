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
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] pointer-events-none rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-oliveDark/10 blur-[150px] pointer-events-none rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="bg-background border border-primary/20 p-12 shadow-[0_20px_80px_rgba(140,154,60,0.1)]">
                    <div className="text-center mb-12">
                        <h1 className="text-6xl font-black text-foreground italic uppercase tracking-tighter mb-4 font-elegant leading-none">Signup.</h1>
                        <p className="text-secondary text-xs uppercase tracking-[0.4em] font-black opacity-60">Join the beauty collective</p>
                    </div>

                    {error && (
                        <div className="bg-[#FF2E93]/10 border border-[#FF2E93]/30 text-[#FF2E93] p-4 text-xs font-bold uppercase tracking-widest mb-8 italic">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-4">
                            <label className="text-xs uppercase tracking-[0.3em] text-brand-oliveDark font-black italic">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-0 top-1/2 -translate-y-1/2 text-primary opacity-30 group-hover:opacity-100 transition-opacity" size={20} />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your Name"
                                    className="w-full bg-transparent border-b border-primary/20 py-5 pl-12 text-foreground outline-none focus:border-primary transition-all font-bold placeholder:text-foreground/10 text-lg"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-xs uppercase tracking-[0.3em] text-brand-oliveDark font-black italic">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 text-primary opacity-30 group-hover:opacity-100 transition-opacity" size={20} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    className="w-full bg-transparent border-b border-primary/20 py-5 pl-12 text-foreground outline-none focus:border-primary transition-all font-bold placeholder:text-foreground/10 text-lg"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-xs uppercase tracking-[0.3em] text-brand-oliveDark font-black italic">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-primary opacity-30 group-hover:opacity-100 transition-opacity" size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-transparent border-b border-primary/20 py-5 pl-12 text-foreground outline-none focus:border-primary transition-all font-bold placeholder:text-foreground/10 text-lg"
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-background py-8 px-10 uppercase text-xs tracking-[0.4em] font-black hover:bg-brand-oliveDark transition-all flex items-center justify-center gap-4 group"
                        >
                            {loading ? 'Designing...' : 'Join Collective'}
                            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-secondary text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 mb-6">Already identified?</p>
                        <Link href="/login" className="text-foreground text-xs uppercase font-black tracking-[0.3em] hover:text-primary transition-colors italic border-b border-primary/20 pb-2">
                            Login Here
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
