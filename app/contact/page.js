'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

/**
 * Contact Us Page
 * Simple form for user inquiries.
 */

export default function ContactPage() {
    const [formState, setFormState] = useState({
        name: 'Saanvi Rajput',
        email: 'trial@gmail',
        message: 'just a sample website made by saanvi rajput'
    });
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formState),
            });

            if (res.ok) {
                setSubmitted(true);
                setFormState({ name: '', email: '', message: '' }); // Clear form
            } else {
                console.error('Failed to submit inquiry');
            }
        } catch (error) {
            console.error('Error submitting inquiry:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="liquid-silver min-h-screen py-48 px-6">
            <div className="container-custom relative z-10">
                <header className="mb-24 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-7xl md:text-[12rem] font-black text-foreground mb-12 uppercase tracking-[-0.05em] italic leading-none"
                    >
                        Connect.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-primary text-sm md:text-xl uppercase tracking-[0.4em] font-black italic"
                    >
                        We are here for your modern rituals
                    </motion.p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-16"
                    >
                        <div>
                            <h2 className="text-sm md:text-lg font-black text-brand-oliveDark uppercase tracking-[0.5em] mb-8 italic">Studio Base</h2>
                            <p className="flex items-start gap-6 text-foreground text-2xl md:text-3xl leading-relaxed font-black">
                                <MapPin size={32} className="text-primary flex-shrink-0 mt-1" />
                                qc 8 kiit university bhubaneshwar
                            </p>
                        </div>

                        <div>
                            <h2 className="text-sm md:text-lg font-black text-brand-oliveDark uppercase tracking-[0.5em] mb-8 italic">Direct Line</h2>
                            <p className="flex items-center gap-6 text-foreground text-2xl md:text-3xl leading-relaxed font-black">
                                <Phone size={30} className="text-primary flex-shrink-0" />
                                91+++++++++
                            </p>
                        </div>

                        <div>
                            <h2 className="text-sm md:text-lg font-black text-brand-oliveDark uppercase tracking-[0.5em] mb-8 italic">Digital Concierge</h2>
                            <p className="flex items-center gap-6 text-primary text-2xl md:text-3xl leading-relaxed font-black italic">
                                <Mail size={30} className="text-primary flex-shrink-0" />
                                samplesite@beauty
                            </p>
                        </div>

                        <div className="pt-16 border-t-2 border-primary/20">
                            <p className="text-sm uppercase tracking-[0.4em] font-black text-primary mb-6">Response Protocol</p>
                            <p className="text-foreground/70 text-lg md:text-xl font-bold leading-relaxed">Our team syncs with inquiries within <span className="text-primary">24-48 hours</span>. High-priority response guaranteed.</p>
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-panel p-16 border border-white/10 shadow-2xl liquid-quad"
                    >
                        {submitted ? (
                            <div className="text-center py-20">
                                <div className="w-24 h-24 bg-[#FF2E93]/10 text-[#FF2E93] rounded-sm flex items-center justify-center mx-auto mb-10 shadow-[0_0_30px_rgba(255,46,147,0.2)]">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-4xl font-black text-foreground uppercase tracking-tighter mb-4 italic">Transmitted.</h3>
                                <p className="text-secondary text-sm mb-12 italic">Your signal has been received. Sit tight.</p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="text-xs uppercase font-black tracking-[0.3em] text-primary border-b-2 border-primary pb-2 hover:opacity-70 transition-all"
                                >
                                    Send Another Signal
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-12">
                                <div className="space-y-6">
                                    <label className="text-sm uppercase tracking-[0.5em] font-black text-brand-oliveDark block italic">Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-background border-2 border-primary/20 p-8 text-foreground text-2xl focus:border-primary transition-all outline-none font-black italic placeholder:text-foreground/10 shadow-inner liquid-quad"
                                        placeholder="Saanvi Rajput"
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-6">
                                    <label className="text-sm uppercase tracking-[0.5em] font-black text-brand-oliveDark block italic">Digital Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-background border-2 border-primary/20 p-8 text-foreground text-2xl focus:border-primary transition-all outline-none font-black italic placeholder:text-foreground/10 shadow-inner liquid-quad"
                                        placeholder="trial@gmail"
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-6">
                                    <label className="text-sm uppercase tracking-[0.5em] font-black text-brand-oliveDark block italic">Inquiry Stream</label>
                                    <textarea
                                        rows="5"
                                        required
                                        className="w-full bg-background border-2 border-primary/20 p-8 text-foreground text-2xl focus:border-primary transition-all outline-none resize-none font-black italic placeholder:text-foreground/10 shadow-inner liquid-quad"
                                        placeholder="just a sample website made by saanvi rajput"
                                        value={formState.message}
                                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full bg-primary text-white py-10 uppercase text-lg tracking-[0.5em] font-black italic transition-all shadow-xl liquid-quad ${isSubmitting ? 'opacity-70 cursor-wait' : 'hover:scale-[1.02]'}`}
                                >
                                    {isSubmitting ? 'Transmitting...' : 'Transmit Inquiry'}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
