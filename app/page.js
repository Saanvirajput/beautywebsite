'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, animate, useInView } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import PlaceholderMedia from '@/components/common/PlaceholderMedia';
import ProductCard from '@/components/shop/ProductCard';

function AnimatedCounter({ from = 0, to, formatOptions = {} }) {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    let controls;
    if (inView) {
      controls = animate(from, to, {
        duration: 1,
        ease: "easeOut",
        onUpdate: (latest) => {
          if (nodeRef.current) {
            nodeRef.current.textContent = Intl.NumberFormat("en-US", formatOptions).format(latest);
          }
        }
      });
    }
    return () => controls && controls.stop();
  }, [inView, from, to, formatOptions]);

  return <span ref={nodeRef}>{Intl.NumberFormat("en-US", formatOptions).format(from)}</span>;
}
/**
 * Home Page
 * premium, leisure-focused landing page with Vacation.inc vibes.
 */

export default function Home() {
  const [products, setProducts] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.success) {
          // Taking top 4 for Best Sellers
          setProducts(data.data.slice(0, 4));
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  return (
    <div ref={containerRef} className="relative liquid-silver text-foreground min-h-screen">
      {/* Sharp Metallic Reflections */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-40"></div>
      </div>
      {/* Hero Section - Immersive Entrance */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden px-6 lg:px-20 py-24 pb-32">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 w-full relative z-10 items-center mt-16">

          {/* Left: Video Frame */}
          <motion.div
            style={{ scale, y: y1 }}
            className="relative w-full aspect-[4/5] lg:aspect-square overflow-hidden rounded-[40px] border border-white/60 shadow-[0_40px_100px_rgba(115,34,42,0.15)] liquid-quad"
          >
            <video
              src="/videos/hero-vid.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover grayscale"
            />
            {/* Inner Sheen overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-black/20 mix-blend-overlay pointer-events-none"></div>
          </motion.div>

          {/* Right: Typography */}
          <div className="relative flex flex-col justify-center text-left max-w-2xl pointer-events-auto z-20">
            <motion.span
              initial={{ opacity: 0, letterSpacing: '0em' }} animate={{ opacity: 1, letterSpacing: '0.8em' }} transition={{ delay: 0.3, duration: 1.5, ease: 'easeOut' }}
              className="text-xs md:text-sm uppercase text-primary mb-6 block font-black italic leading-none"
            >
              The Futurism of Beauty
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1.2, ease: 'easeOut' }}
              className="text-6xl md:text-7xl lg:text-[8.5rem] mb-10 uppercase leading-[0.8] tracking-tighter"
            >
              <span className="diet-typography lowercase text-[0.8em] font-normal tracking-tight block text-foreground drop-shadow-sm">Bolder.</span>
              <span className="coke-typography italic block text-primary drop-shadow-[0_10px_40px_rgba(115,34,42,0.2)]">Brighter.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}
              className="mb-14"
            >
              <p className="text-primary text-lg md:text-2xl leading-relaxed font-black italic mb-6">
                Premium care for the Gen Z spirit.
              </p>
              <div className="h-[3px] w-24 bg-primary opacity-50 shadow-sm"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1 }}
              className="flex justify-start"
            >
              <Link href="/shop" className="group relative flex items-center justify-center bg-white/10 backdrop-blur-sm px-16 py-6 rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_20px_40px_rgba(0,0,0,0.1)] border-2 border-primary">
                <span className="relative z-10 text-xs md:text-sm uppercase tracking-[0.4em] font-black italic text-primary group-hover:text-white transition-colors">Begin The Ritual</span>
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Floating Element - Re-positioned inside Hero */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 right-12 hidden lg:block z-30"
        >
          <div className="bg-background/90 backdrop-blur-md p-6 border border-foreground/10 shadow-[0_0_30px_rgba(140,154,60,0.2)]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Star className="text-primary" size={20} fill="currentColor" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-black">Hot Release</p>
                <p className="text-sm font-bold text-foreground tracking-widest">Electric Glow Balm</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-foreground/40 flex flex-col items-center gap-4 z-20 pointer-events-none"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-black italic">Scroll to Discover</span>
          <div className="w-px h-16 bg-gradient-to-b from-foreground/40 to-transparent"></div>
        </motion.div>
      </section>


      {/* Philosophy of Care - Editorial Grid */}
      <section className="py-40 relative overflow-hidden bg-transparent">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-white/10 skew-y-12 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-primary/10 -skew-y-12 blur-[120px]"></div>

        <div className="container-custom px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black mb-6 tracking-tighter leading-none uppercase drop-shadow-sm">
              <span className="coke-typography uppercase text-[0.6em] block mb-4 text-primary tracking-[0.4em] italic leading-none opacity-80">the philosophy of</span>
              <span className="coke-typography italic drop-shadow-[0_10px_30px_rgba(115,34,42,0.2)]">CARE.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                title: "Ethical Science",
                desc: "100% Vegan formulas developed in world-class labs. Performance without compromise.",
                icon: "🧪"
              },
              {
                title: "Artistic Intent",
                desc: "Every shade is a pigment of rebellion. Designed by makeup artists for your daily stage.",
                icon: "🎨"
              },
              {
                title: "Conscious Flow",
                desc: "Sustainability is our pulse. Recyclable glass, clean energy, and honest supply chains.",
                icon: "🌿"
              }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative p-12 bg-white/5 backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.06)] hover:shadow-[0_40px_80px_rgba(254,0,26,0.1)] transition-all duration-500 rounded-[32px] border border-white/20 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent blur-2xl pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="text-4xl mb-8 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 inline-block drop-shadow-sm">{item.icon}</div>
                  <h3 className="text-2xl font-black text-primary mb-6 tracking-tighter italic uppercase">{item.title}</h3>
                  <p className="text-foreground text-base leading-relaxed font-bold tracking-wide">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section - Premium Visual Framing */}
      <section className="py-40 relative overflow-hidden bg-transparent">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[120%] bg-gradient-to-b from-transparent via-primary/5 to-transparent skew-y-6 pointer-events-none"></div>
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 items-center px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10 shadow-[0_40px_100px_rgba(0,0,0,0.1)] rounded-[40px] overflow-hidden border border-white/20">
              <PlaceholderMedia number="2" aspectRatio="aspect-none h-full w-full object-cover" className="filter brightness-[0.95] contrast-[1.05]" />
            </div>
            {/* Soft decorative glow behind the image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/20 blur-3xl z-0 rounded-full pointer-events-none"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-7xl font-black text-foreground mb-12 leading-[0.85] tracking-tighter uppercase">
              <span className="block italic coke-typography mb-2">A New</span>
              <span className="block text-primary drop-shadow-[0_10px_20px_rgba(115,34,42,0.15)] italic coke-typography mb-2">Standard</span>
              <span className="block italic coke-typography">For</span>
              <span className="block text-primary drop-shadow-[0_10px_20px_rgba(115,34,42,0.15)] italic coke-typography">Confidence.</span>
            </h2>
            <div className="relative pl-10 md:pl-16 border-l-[6px] border-primary mb-16">
              <span className="absolute -left-8 -top-6 text-6xl md:text-8xl text-primary font-serif opacity-30">"</span>
              <p className="text-primary leading-relaxed text-xl md:text-2xl lg:text-3xl italic font-bold tracking-tight">
                We bridge the gap between high-performance science and expressive art. Our rituals aren't just routines—they're your daily declaration of self-worth.
              </p>
            </div>
            <Link href="/shop" className="group inline-flex items-center gap-6 text-primary hover:text-foreground transition-colors uppercase text-sm tracking-[0.4em] font-black pointer-events-auto">
              Explore Our Philosophy <ArrowRight size={24} className="group-hover:translate-x-4 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-40 relative mask-blend-top">
        <div className="container-custom px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
            <div>
              <span className="text-lg md:text-2xl uppercase tracking-[0.4em] text-primary mb-8 block font-black border-l-4 border-primary pl-6 hover:pl-10 transition-all italic underline decoration-primary/20">The Gold Standard</span>
              <h2 className="text-4xl md:text-7xl font-black text-foreground tracking-[-0.05em] italic leading-none uppercase">Best <br /> <span className="text-primary">Sellers.</span></h2>
            </div>
            <Link href="/shop" className="text-sm md:text-lg uppercase font-black tracking-[0.4em] text-primary border-b-4 border-primary pb-4 hover:opacity-70 transition-all italic">
              View The Full Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {products.length > 0 ? (
              products.map((product, idx) => (
                <ProductCard key={product._id} product={product} index={idx} />
              ))
            ) : (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-white border border-foreground/10 aspect-[4/5] mb-6 rounded-lg"></div>
                  <div className="h-4 bg-white border border-foreground/10 w-1/2 mb-4 rounded-lg"></div>
                  <div className="h-4 bg-white border border-foreground/10 w-1/4 rounded-lg"></div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* XOXO Bundles Section */}
      <section className="py-40 overflow-hidden relative mask-blend-top">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        <div className="container-custom px-6">
          <div className="text-center mb-32">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-black text-foreground mb-8 tracking-[-0.05em] leading-none italic uppercase"
            >
              XOXO <br /> <span className="text-primary">Bundles.</span>
            </motion.h2>
            <p className="text-primary text-lg md:text-3xl uppercase tracking-[0.6em] font-black italic drop-shadow-sm">The Ultimate Ritual Combinations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "IT GIRL", price: "99", color: "#C08497", description: "The essential starter kit for the modern spotlight." },
              { name: "LOVER GIRL", price: "129", color: "#A67082", description: "Soft, radiant, and undeniably magnetic." },
              { name: "GLOSS BOSS", price: "149", color: "#C08497", description: "High-shine power for the ultimate take-over." }
            ].map((bundle, idx) => (
              <motion.div
                key={bundle.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative glass-panel p-12 border border-white/10 hover:border-primary/40 transition-all cursor-pointer overflow-hidden liquid-quad"
              >
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: bundle.color === '#C08497' ? '#8C9A3C' : '#6B6B60' }}
                ></div>

                <span className="text-xs md:text-sm font-black text-primary uppercase tracking-[0.4em] mb-8 block opacity-60">Bundle ID: 00{idx + 1}</span>
                <h3 className="text-5xl md:text-7xl font-black text-foreground mb-8 tracking-tighter uppercase italic leading-[0.9]">{bundle.name}</h3>
                <p className="text-primary text-xl md:text-2xl mb-12 leading-relaxed">
                  {bundle.description}
                </p>

                <div className="flex justify-between items-center mt-auto">
                  <div className="text-4xl md:text-6xl font-black text-foreground tracking-tighter">₹{bundle.price}</div>
                  <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-all">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-40 relative mask-blend-top shadow-[inset_0_0_100px_rgba(160,21,30,0.05)]">
        <div className="container-custom text-center mb-24 px-6">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-7xl font-black text-foreground mb-6 leading-none italic tracking-tighter"
          >
            The Drop.
          </motion.h2>
          <p className="text-primary text-lg md:text-2xl uppercase tracking-[0.6em] font-black italic">Exclusive Highlights</p>
        </div>

        <div className="container-custom grid grid-cols-2 lg:grid-cols-3 gap-12 md:gap-20 px-6">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: item * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden mb-8 liquid-quad border border-white/20 shadow-xl">
                <PlaceholderMedia number={item + 4} aspectRatio="aspect-[3/4]" className="transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="flex justify-between items-baseline border-b border-primary/20 pb-6">
                <h3 className="font-bold text-xl text-foreground tracking-widest uppercase truncate pr-4 italic">Luxe Glow {item}</h3>
                <span className="text-primary font-black text-lg">₹45.00</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-28 text-center px-6">
          <Link href="/shop" className="inline-block border-2 border-primary text-primary py-6 px-20 uppercase text-xs tracking-[0.3em] font-black hover:bg-primary hover:text-white transition-all transform hover:scale-105 rounded-[12px] glass-panel">
            Explore All
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 relative border-y border-white/10 mask-blend-top">
        <div className="container-custom px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-foreground tracking-tighter italic">Stats that make you trust us.</h2>
            <p className="text-primary text-[10px] uppercase tracking-[0.4em] font-black mt-4 opacity-60 italic">Loved by shoppers across the globe</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="glass-panel p-12 border border-white/10 text-center group hover:border-primary/40 transition-all liquid-quad"
            >
              <div className="text-5xl md:text-6xl font-black text-foreground mb-4 tracking-tighter group-hover:text-primary transition-colors"><AnimatedCounter from={0} to={70000} />+</div>
              <div className="text-primary text-[10px] uppercase tracking-[0.3em] font-black opacity-60">Orders Delivered</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-12 border border-white/10 text-center group hover:border-primary/40 transition-all liquid-quad"
            >
              <div className="text-5xl md:text-6xl font-black text-foreground mb-4 tracking-tighter group-hover:text-brand-oliveDark transition-colors"><AnimatedCounter from={0} to={45000} />+</div>
              <div className="text-primary text-[10px] uppercase tracking-[0.3em] font-black opacity-60">Customer Reviews</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-12 border border-white/10 text-center group hover:border-primary/40 transition-all liquid-quad"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="text-5xl md:text-6xl font-black text-foreground tracking-tighter group-hover:text-primary transition-colors"><AnimatedCounter from={0} to={4.5} formatOptions={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} /></div>
                <div className="text-xl font-black text-primary mt-4">/ 5.0</div>
              </div>
              <div className="w-full h-1 bg-foreground/5 mb-6 relative overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "90%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="absolute inset-0 bg-primary"
                ></motion.div>
              </div>
              <div className="text-primary text-[10px] uppercase tracking-[0.3em] font-black opacity-60">Total Review Rating</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Creators Collective Section */}
      <section className="py-40 overflow-hidden relative mask-blend-top">
        <div className="container-custom px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-7xl font-black text-foreground mb-6 tracking-tight italic">
              The Creator <br /> Collective
            </h2>
            <p className="text-primary text-[10px] uppercase tracking-[0.5em] font-black opacity-60 italic">Real results. Real rituals.</p>
          </div>

          <div className="relative group overflow-hidden">
            {/* Infinite Scroll Container */}
            <motion.div
              className="flex gap-6 w-max"
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8].map((i, index) => (
                <div
                  key={`${i}-${index}`}
                  className="flex-shrink-0 w-[280px] cursor-pointer group/vid"
                >
                  <div className="relative aspect-[9/16] overflow-hidden border border-white/10 liquid-quad">
                    <PlaceholderMedia number={i} aspectRatio="aspect-[9/16]" className="transition-transform duration-[2s] group-hover/vid:scale-110 filter brightness-[0.8] group-hover/vid:brightness-[1]" />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border-2 border-background/60 flex items-center justify-center backdrop-blur-sm group-hover/vid:border-[#fe001a] group-hover/vid:scale-110 transition-all">
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-[#fe001a] border-b-[8px] border-b-transparent ml-1 group-hover/vid:border-l-white"></div>
                      </div>
                    </div>

                    {/* Caption Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-[10px] text-white font-bold tracking-widest uppercase opacity-0 group-hover/vid:opacity-100 transition-opacity drop-shadow-md">
                        View Ritual 00{i}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Decorative Side Fades */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
          </div>
        </div>
      </section>


      {/* Beauty Circle Section */}
      <section className="py-32 relative border-t border-white/10 mask-blend-top">
        <div className="container-custom px-6 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex flex-col items-center lg:items-start">
            <h2 className="text-6xl md:text-8xl font-black text-primary leading-none mb-2 italic">BEAUTY</h2>
            <p className="text-primary text-[10px] uppercase tracking-[0.8em] font-black opacity-60">COLLECTIVE</p>
          </div>

          <div className="max-w-xl text-center lg:text-left">
            <h3 className="text-4xl md:text-7xl font-black text-foreground mb-8 tracking-[-0.05em] italic leading-[0.9] uppercase">Be part of the <br /> Beauty Circle.</h3>
            <p className="text-primary text-lg md:text-xl leading-relaxed mb-12 italic uppercase">
              Join our Community and receive early access to thoughtful new launches and sale previews,
              along with newsletters rooted in honest beauty conversations. A beauty space designed with intention—one
              that continues to grow and evolve with you.
            </p>

            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow glass-panel p-5 text-foreground text-sm focus:border-primary outline-none font-bold placeholder:text-foreground/60 liquid-quad"
                required
              />
              <button type="submit" className="group relative flex items-center justify-center bg-white/10 backdrop-blur-sm px-10 py-5 rounded-none overflow-hidden transition-all hover:scale-105 shadow-lg border-2 border-primary liquid-quad">
                <span className="relative z-10 uppercase text-[11px] tracking-[0.3em] font-black italic text-primary group-hover:text-white transition-colors">Subscribe</span>
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div >
  );
}
