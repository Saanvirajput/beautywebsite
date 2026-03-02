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
        <div className="bg-background min-h-screen py-48 px-6 text-primary">
            <div className="container-custom relative z-10">
                <header className="mb-32 text-center max-w-4xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs md:text-sm uppercase tracking-[0.4em] text-primary/60 mb-8 block font-semibold"
                    >
                        Get In Touch
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-[10rem] font-heading text-primary mb-12 leading-none italic"
                    >
                        Connect.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-primary/70 text-base md:text-xl font-normal leading-relaxed max-w-2xl mx-auto"
                    >
                        We are here for your modern rituals. Reach out for consultations, inquiries, or just to say hello.
                    </motion.p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-16"
                    >
                        <div className="space-y-4">
                            <h2 className="text-[10px] uppercase tracking-[0.4em] text-primary/40 font-bold block">Studio Base</h2>
                            <div className="flex items-start gap-6 text-primary text-xl md:text-2xl font-medium leading-relaxed">
                                <MapPin size={28} className="text-primary/20 flex-shrink-0 mt-1" />
                                <span>qc 8 kiit university <br /> bhubaneshwar</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-[10px] uppercase tracking-[0.4em] text-primary/40 font-bold block">Direct Line</h2>
                            <div className="flex items-center gap-6 text-primary text-xl md:text-2xl font-medium leading-relaxed">
                                <Phone size={28} className="text-primary/20 flex-shrink-0" />
                                91+++++++++
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-[10px] uppercase tracking-[0.4em] text-primary/40 font-bold block">Digital Concierge</h2>
                            <div className="flex items-center gap-6 text-primary text-xl md:text-2xl font-medium leading-relaxed italic border-b border-primary/10 pb-1">
                                <Mail size={28} className="text-primary/20 flex-shrink-0" />
                                samplesite@beauty
                            </div>
                        </div>

                        <div className="pt-16 border-t border-primary/10">
                            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/40 mb-4">Response Protocol</p>
                            <p className="text-primary/70 text-lg font-normal leading-relaxed">Our team syncs with inquiries within <span className="text-primary font-bold">24-48 hours</span>. High-priority response guaranteed.</p>
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-16 border border-primary/5 shadow-2xl mrucha-bubbly"
                    >
                        {submitted ? (
                            <div className="text-center py-20">
                                <div className="w-24 h-24 bg-accent-blush/30 text-primary rounded-full flex items-center justify-center mx-auto mb-10 shadow-sm mrucha-bubbly">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-4xl font-heading text-primary mb-4 italic">Transmitted.</h3>
                                <p className="text-primary/60 text-sm mb-12">Your signal has been received. Sit tight.</p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="text-[10px] uppercase font-bold tracking-[0.3em] text-primary border-b border-primary/20 pb-2 hover:opacity-60 transition-all"
                                >
                                    Send Another Signal
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-12">
                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/40 block ml-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-white border border-primary/10 p-6 text-primary text-lg focus:border-primary transition-all outline-none font-medium mrucha-bubbly"
                                        placeholder="Saanvi Rajput"
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/40 block ml-1">Digital Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-white border border-primary/10 p-6 text-primary text-lg focus:border-primary transition-all outline-none font-medium mrucha-bubbly"
                                        placeholder="trial@gmail"
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary/40 block ml-1">Inquiry Stream</label>
                                    <textarea
                                        rows="5"
                                        required
                                        className="w-full bg-white border border-primary/10 p-6 text-primary text-lg focus:border-primary transition-all outline-none resize-none font-medium mrucha-bubbly"
                                        placeholder="Tell us about your ritual..."
                                        value={formState.message}
                                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`btn-mrucha w-full flex items-center justify-center ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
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
