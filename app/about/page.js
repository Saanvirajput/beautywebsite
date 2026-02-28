'use client';

import { motion } from 'framer-motion';
import { Play, Sparkles, Eye, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="liquid-silver min-h-screen pt-40 pb-48 px-6 overflow-hidden text-foreground">
            <div className="container-custom relative z-10">
                {/* Hero Header */}
                <header className="mb-48 text-center relative max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-white/40 blur-[150px] pointer-events-none rounded-full z-0"
                    ></motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-9xl mb-12 uppercase leading-none italic relative z-10 coke-typography text-foreground"
                    >
                        Manifesto.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-primary text-lg md:text-2xl uppercase tracking-[0.8em] font-black relative z-10 coke-typography italic"
                    >
                        Vision Beyond The Surface
                    </motion.p>
                </header>

                {/* The Vision Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-64">
                    {[
                        { icon: <Sparkles size={48} />, title: "Pure Intent", desc: "Crafting rituals that resonate with the modern spirit, blending raw nature with refined science." },
                        { icon: <Eye size={48} />, title: "Clear Vision", desc: "Inspired by the pioneers of digital expression, we build for those who lead with clarity." },
                        { icon: <ShieldCheck size={48} />, title: "Total Trust", desc: "A commitment to absolute transparency in every drop, every formula, and every connection." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="glass-panel p-16 hover:border-primary/40 transition-all group liquid-quad border-white/60 bg-white/5 shadow-[0_30px_60px_rgba(0,0,0,0.05)]"
                        >
                            <div className="text-primary mb-10 group-hover:scale-110 transition-transform duration-500 opacity-80">{item.icon}</div>
                            <h3 className="text-2xl font-black text-foreground uppercase tracking-[-0.05em] italic mb-6 leading-none">
                                <span className="diet-typography lowercase text-[0.6em] block opacity-60 tracking-widest mb-2">The</span>
                                <span className="coke-typography text-primary block">{item.title}.</span>
                            </h3>
                            <p className="text-primary text-base lg:text-lg italic font-bold leading-relaxed group-hover:text-foreground transition-colors">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Story Section - Horizontal Impact */}
                <section className="mb-64">
                    <div className="flex flex-col gap-20">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative w-full"
                        >
                            <div className="relative z-10 aspect-video w-full overflow-hidden rounded-[40px] border border-white/60 shadow-[0_40px_100px_rgba(115,34,42,0.15)] liquid-quad bg-black/5">
                                <video
                                    src="/videos/about-brand.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-contain brightness-95 contrast-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                            </div>
                            <div className="absolute -bottom-10 right-10 w-48 h-48 bg-primary rounded-full flex flex-col items-center justify-center text-white p-6 shadow-2xl z-20 rotate-6 border border-white/20">
                                <span className="text-xs uppercase font-black italic tracking-widest mb-1">EST.</span>
                                <span className="text-4xl font-black coke-typography tracking-tighter">2026</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
                        >
                            <div className="space-y-8">
                                <h2 className="text-6xl lg:text-[8rem] font-black text-foreground uppercase tracking-tighter leading-[0.85] italic coke-typography mb-8">
                                    Founders'<br />
                                    <span className="text-primary drop-shadow-sm">Spark.</span>
                                </h2>
                                <p className="text-primary text-xl lg:text-3xl font-black leading-tight border-l-8 border-primary pl-10 italic">
                                    Inspired by the raw brilliance of <br />
                                    <span className="text-primary tracking-tighter uppercase coke-typography">Mrunu & Anirudh</span>.
                                </p>
                            </div>

                            <div className="space-y-10 lg:pt-8">
                                <p className="text-primary opacity-80 text-lg lg:text-2xl font-bold leading-relaxed tracking-tight border-l-[3px] border-primary/20 pl-10 italic">
                                    This brand is a tribute to creators who transform raw talent into global influence. We saw a gap between high-end performance and personal connection—and we filled it with intention.
                                </p>
                                <p className="text-primary opacity-80 text-lg lg:text-2xl font-bold leading-relaxed tracking-tight border-l-[3px] border-primary/20 pl-10 italic">
                                    Every drop is a result of meticulous strategy meeting unbridled creativity. We are curated legacy of confidence.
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
                    className="relative py-48 px-12 overflow-hidden text-center glass-panel rounded-[60px] border-white/60 bg-white/5"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150%] bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none rotate-12"></div>

                    <h2 className="text-6xl md:text-[10rem] font-black text-foreground uppercase tracking-tighter mb-12 opacity-90 italic coke-typography leading-none relative z-10">
                        Evolution.
                    </h2>
                    <p className="text-primary text-xl md:text-4xl uppercase tracking-[0.4em] font-black relative z-10 max-w-5xl mx-auto italic coke-typography drop-shadow-sm leading-tight">
                        We are not just building a product. We are curating a legacy of confidence.
                    </p>
                </motion.section>
            </div>
        </div>
    );
}
