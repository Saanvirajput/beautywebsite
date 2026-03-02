'use client';

import { motion } from 'framer-motion';
import { Play, Sparkles, Eye, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="bg-background min-h-screen pt-48 pb-48 px-6 overflow-hidden text-primary">
            <div className="container-custom relative z-10">
                {/* Hero Header */}
                <header className="mb-48 text-center relative max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-accent-blush/20 blur-[150px] pointer-events-none rounded-full z-0"
                    ></motion.div>

                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs md:text-sm uppercase tracking-[0.4em] text-primary/60 mb-8 block font-semibold relative z-10"
                    >
                        Our Philosophy
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-[8rem] font-heading text-primary mb-12 leading-none relative z-10"
                    >
                        Manifesto.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-primary/70 text-base md:text-xl font-normal relative z-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        A tribute to clinical precision and artistic intent. We curate rituals for those who lead with clarity.
                    </motion.p>
                </header>

                {/* The Vision Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-64">
                    {[
                        { icon: <Sparkles size={40} />, title: "Pure Intent", desc: "Crafting rituals that resonate with the modern spirit, blending raw nature with refined science." },
                        { icon: <Eye size={40} />, title: "Clear Vision", desc: "Inspired by the pioneers of digital expression, we build for those who lead with clarity." },
                        { icon: <ShieldCheck size={40} />, title: "Total Trust", desc: "A commitment to absolute transparency in every drop, every formula, and every connection." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-white p-16 hover:shadow-xl transition-all group mrucha-bubbly border border-primary/5 shadow-sm"
                        >
                            <div className="text-primary mb-10 group-hover:scale-110 transition-transform duration-500 opacity-80">{item.icon}</div>
                            <h3 className="text-2xl font-heading text-primary mb-6">
                                {item.title}.
                            </h3>
                            <p className="text-primary/70 text-base leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Story Section - Horizontal Impact */}
                <section className="mb-64">
                    <div className="flex flex-col gap-24">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative w-full"
                        >
                            <div className="relative z-10 aspect-video w-full overflow-hidden mrucha-bubbly border border-primary/5 shadow-2xl bg-bg-soft/10">
                                <video
                                    src="/videos/about-brand.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover brightness-95"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent pointer-events-none"></div>
                            </div>
                            <div className="absolute -bottom-10 right-10 w-48 h-48 bg-primary rounded-full flex flex-col items-center justify-center text-white p-6 shadow-2xl z-20 mrucha-bubbly border border-white/20">
                                <span className="text-[10px] uppercase font-bold tracking-[0.2em] mb-1">EST.</span>
                                <span className="text-4xl font-heading tracking-tight">2026</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start"
                        >
                            <div className="space-y-8">
                                <h2 className="text-6xl lg:text-[7rem] font-heading text-primary leading-tight mb-8">
                                    Founders'<br />
                                    <span className="italic">Spark.</span>
                                </h2>
                                <div className="h-[2px] w-24 bg-primary/20 mb-8"></div>
                                <p className="text-primary text-xl lg:text-3xl font-medium leading-tight">
                                    Inspired by the raw brilliance of creators who transform talent into legacy.
                                </p>
                            </div>

                            <div className="space-y-12 lg:pt-8 text-primary/70">
                                <p className="text-lg lg:text-2xl font-normal leading-relaxed tracking-tight border-l-2 border-primary/10 pl-10">
                                    This brand is a tribute to creators who transform raw talent into global influence. We saw a gap between high-end performance and personal connection—and we filled it with intention.
                                </p>
                                <p className="text-lg lg:text-2xl font-normal leading-relaxed tracking-tight border-l-2 border-primary/10 pl-10">
                                    Every drop is a result of meticulous strategy meeting unbridled creativity. We are a curated legacy of confidence.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Evolution Banner */}
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative py-48 px-12 overflow-hidden text-center mrucha-bubbly border border-primary/5 bg-accent-blush/10"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150%] bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>

                    <h2 className="text-6xl md:text-9xl font-heading text-primary mb-12 opacity-90 leading-none relative z-10">
                        Evolution.
                    </h2>
                    <p className="text-primary/80 text-xl md:text-3xl font-normal relative z-10 max-w-4xl mx-auto leading-relaxed italic">
                        "We are not just building a product. We are curating a legacy of confidence."
                    </p>
                </motion.section>
            </div>
        </div>
    );
}
