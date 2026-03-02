'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  motion, useScroll, useTransform, animate,
  useInView, useSpring, useMotionValue, AnimatePresence
} from 'framer-motion';
import { ArrowRight, Star, ArrowUpRight } from 'lucide-react';
import PlaceholderMedia from '@/components/common/PlaceholderMedia';
import ProductCard from '@/components/shop/ProductCard';
import WavyBackground from '@/components/common/WavyBackground';

/* ─── Animated Counter ──────────────────────────────────── */
function AnimatedCounter({ from = 0, to, formatOptions = {} }) {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: '-50px' });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(from, to, {
      duration: 2.5, ease: 'easeOut',
      onUpdate: (v) => {
        if (nodeRef.current)
          nodeRef.current.textContent = Intl.NumberFormat('en-US', formatOptions).format(v);
      }
    });
    return () => controls.stop();
  }, [inView, from, to, formatOptions]);
  return <span ref={nodeRef}>{Intl.NumberFormat('en-US', formatOptions).format(from)}</span>;
}

/* ─── Word-split Reveal (awsmd signature) ─────────────── */
function SplitReveal({ text, className = '', delay = 0, tag = 'h2' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const words = text.split(' ');
  const Tag = motion[tag] || motion.div;
  return (
    <Tag ref={ref} className={className} style={{ overflow: 'hidden' }}
      aria-label={text}>
      {words.map((word, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.3em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '110%', opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.75, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ─── Marquee Row ─────────────────────────────────────── */
const MARQUEE_ITEMS = [
  'Elevated Rituals', 'Ethical Science', 'Artistic Intent',
  'Pure Confidence', 'Luxury Care', 'Modern Beauty',
  'Curated Drops', 'Skin Intelligence',
];

function MarqueeRow({ direction = 1, speed = 30, dark = false }) {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="flex overflow-hidden whitespace-nowrap select-none">
      <motion.div
        animate={{ x: direction > 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
        className="flex gap-12 pr-12"
      >
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className={`text-2xl md:text-4xl font-heading tracking-tight ${i % 3 === 0
              ? (dark ? 'text-white italic' : 'text-primary italic')
              : (dark ? 'text-white/20' : 'text-primary/15')}`}>
              {item}
            </span>
            <span className={`text-3xl ${dark ? 'text-white/10' : 'text-primary/10'}`}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─── 3D Tilt Card Wrapper ────────────────────────────── */
function TiltCard({ children, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Scroll Progress Bar ─────────────────────────────── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[200]"
    />
  );
}

/* ─── Main Page ─────────────────────────────────────── */
export default function Home() {
  const [products, setProducts] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(d => { if (d.success) setProducts(d.data.slice(0, 4)); })
      .catch(console.error);
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -120]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <div ref={containerRef} className="relative bg-background text-primary min-h-screen">

      {/* ──────── Scroll Progress Bar ──────── */}
      <ScrollProgress />

      {/* ──────── Wavy Shine Background ──────── */}
      <WavyBackground />

      {/* ──────── Fixed Background Grain ──────── */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")', backgroundRepeat: 'repeat', backgroundSize: '256px 256px' }}
      />

      {/* ──────── HERO ──────── */}
      <section className="relative h-screen flex flex-col overflow-hidden">

        {/* ── Full-bleed video background ── */}
        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <video
            src="/videos/hero-vid.mp4"
            autoPlay loop muted playsInline
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          {/* Gradient veil — strong at bottom and left, clear at centre-right */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#d0d8ec]/85 via-[#d0d8ec]/30 to-[#d0d8ec]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#d0d8ec]/60 via-transparent to-transparent" />
        </motion.div>

        {/* ── Big centred headline — top ── */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 flex-none pt-20 md:pt-24 px-8 md:px-16 pointer-events-none select-none text-right"
        >
          <div className="text-[clamp(4rem,13vw,11rem)] leading-[0.82] tracking-[-0.03em] text-primary font-normal">
            <SplitReveal text="Elevated" tag="div" className="block font-heading" delay={0.3} />
            <SplitReveal text="Rituals." tag="div" className="italic block" delay={0.45} />
          </div>

          {/* Eyebrow moved here — below rituals */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="flex items-center justify-end gap-3 mt-6"
          >
            <span className="text-[10px] uppercase tracking-[0.45em] text-primary/60 font-bold">The Science of Sophistication</span>
            <div className="w-8 h-px bg-primary/40" />
          </motion.div>
        </motion.div>

        {/* ── Floating glass content panel — bottom-left ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ opacity: heroOpacity }}
          className="absolute bottom-16 left-8 md:left-16 z-20 max-w-sm"
        >
          <div className="bg-white/40 backdrop-blur-2xl border border-white/70 shadow-2xl mrucha-bubbly p-8 md:p-10">
            <p className="text-primary/75 text-sm md:text-base leading-relaxed mb-8">
              Luxury skincare crafted for the bold. High‑performance formulas that meet minimalist design.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link href="/shop"
                className="bg-primary text-white px-6 py-3.5 text-[10px] uppercase tracking-[0.35em] font-bold mrucha-bubbly hover:bg-white hover:text-primary border border-primary transition-all shadow-lg flex items-center justify-center gap-2 group"
              >
                Shop Now <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/quiz"
                className="bg-white/60 backdrop-blur-md text-primary px-6 py-3.5 text-[10px] uppercase tracking-[0.35em] font-bold mrucha-bubbly border border-primary/20 hover:border-primary transition-all flex items-center justify-center gap-2"
              >
                Skin Quiz →
              </Link>
            </div>

            {/* Stat row */}
            <div className="flex gap-6 pt-6 border-t border-primary/10">
              {[['70K+', 'Orders'], ['4.8★', 'Rating'], ['100%', 'Vegan']].map(([v, l]) => (
                <div key={l} className="text-center">
                  <div className="text-primary font-heading text-xl leading-none mb-0.5">{v}</div>
                  <div className="text-primary/40 text-[9px] uppercase tracking-widest font-bold">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Floating "New In" badge — bottom-right ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 0 }}
          animate={{ opacity: 1, scale: 1, y: [0, -14, 0], rotate: [0, 1.2, 0] }}
          transition={{ opacity: { delay: 1.1, duration: 0.9 }, scale: { delay: 1.1, duration: 0.9 }, y: { delay: 1.5, duration: 6, repeat: Infinity, ease: 'easeInOut' }, rotate: { delay: 1.5, duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
          className="absolute bottom-20 right-10 z-20 hidden md:block"
        >
          <div className="bg-white/80 backdrop-blur-2xl border border-white/70 shadow-2xl mrucha-bubbly p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blush to-primary/20 flex items-center justify-center flex-shrink-0">
              <Star className="text-primary" size={20} fill="currentColor" />
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.4em] text-primary/40 font-bold mb-0.5">New In</p>
              <p className="text-base font-heading text-primary">Velvet Lip Melts</p>
            </div>
          </div>
        </motion.div>

        {/* ── Scroll cue — centre-bottom ── */}
        <motion.div
          animate={{ y: [0, 10, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none"
        >
          <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
          <span className="text-[9px] uppercase tracking-[0.5em] text-primary/40 font-bold">Scroll</span>
        </motion.div>
      </section>

      {/* ──────── Marquee #1 (after hero) ──────── */}
      <div className="py-12 border-y border-primary/5 overflow-hidden">
        <MarqueeRow direction={1} speed={28} />
      </div>
      <div className="py-10 overflow-hidden bg-primary">
        <MarqueeRow direction={-1} speed={22} dark />
      </div>

      {/* ──────── Philosophy of Care ──────── */}
      <section className="py-40 relative overflow-hidden bg-bg-soft/30">
        <div className="container-custom px-6 relative z-10">
          <div className="text-center mb-24">
            <SplitReveal text="The Philosophy of Care" className="text-4xl md:text-6xl font-heading text-primary mb-6" delay={0} />
            <div className="h-[1px] w-24 bg-primary/20 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { title: 'Ethical Science', desc: '100% Vegan formulas developed in world-class labs. Performance without compromise.', icon: '🧪' },
              { title: 'Artistic Intent', desc: 'Every shade is a pigment of rebellion. Designed by makeup artists for your daily stage.', icon: '🎨' },
              { title: 'Conscious Flow', desc: 'Sustainability is our pulse. Recyclable glass, clean energy, and honest supply chains.', icon: '🌿' }
            ].map((item, idx) => (
              <TiltCard key={item.title}>
                <motion.div
                  initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: idx * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true, margin: '-50px' }}
                  className="group relative p-12 bg-white mrucha-bubbly border border-primary/5 hover:border-primary/20 transition-all duration-500 shadow-sm hover:shadow-2xl overflow-hidden"
                >
                  {/* Hover fill from bottom */}
                  <motion.div
                    className="absolute inset-0 bg-primary origin-bottom rounded-[24px]"
                    initial={{ scaleY: 0 }} whileHover={{ scaleY: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'bottom' }}
                  />
                  <div className="relative z-10 group-hover:[color:white] transition-colors duration-300">
                    <div className="text-4xl mb-8 transform group-hover:scale-110 transition-transform duration-500 inline-block">{item.icon}</div>
                    <h3 className="text-2xl font-heading text-primary group-hover:text-white mb-6 transition-colors duration-300">{item.title}</h3>
                    <p className="text-primary/70 group-hover:text-white/80 text-base leading-relaxed transition-colors duration-300">{item.desc}</p>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── Intro — "A New Standard" ──────── */}
      <section className="py-40 relative overflow-hidden bg-transparent">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[120%] bg-gradient-to-b from-transparent via-primary/5 to-transparent skew-y-6 pointer-events-none" />
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 items-center px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-100px' }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10 shadow-[0_40px_100px_rgba(0,0,0,0.1)] rounded-[40px] overflow-hidden border border-white/20">
              <PlaceholderMedia number="2" aspectRatio="aspect-none h-full w-full object-cover" className="filter brightness-[0.95] contrast-[1.05]" />
            </div>
          </motion.div>

          <div className="max-w-2xl">
            <SplitReveal text="A New Standard For Confidence." className="text-4xl md:text-6xl font-heading text-primary mb-12 leading-tight" delay={0.1} />
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }} viewport={{ once: true }}
              className="relative pl-10 md:pl-16 border-l-[3px] border-primary mb-16"
            >
              <p className="text-primary/80 leading-relaxed text-lg md:text-xl italic">
                We bridge the gap between high-performance science and expressive art. Our rituals aren't just routines—they're your daily declaration of self-worth.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }} viewport={{ once: true }}
            >
              <Link href="/shop" className="group inline-flex items-center gap-4 text-primary border-b border-primary/20 pb-2 hover:border-primary transition-all uppercase text-sm tracking-[0.3em] font-bold">
                Explore Our Philosophy <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──────── Best Sellers ──────── */}
      <section className="py-40 relative overflow-hidden">
        {/* Drifting background watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <motion.span
            animate={{ x: ['0%', '-8%', '0%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[18vw] font-heading text-primary/[0.025] leading-none whitespace-nowrap tracking-tight"
          >
            BEST SELLERS
          </motion.span>
        </div>

        <div className="container-custom px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
            <div>
              <motion.span
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }} viewport={{ once: true }}
                className="text-xs md:text-sm uppercase tracking-[0.3em] text-primary/60 mb-6 block font-semibold"
              >Curated Perfection</motion.span>
              <SplitReveal text="Best Sellers." className="text-4xl md:text-7xl font-heading text-primary" delay={0.1} />
            </div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}>
              <Link href="/shop" className="text-sm uppercase font-bold tracking-[0.2em] text-primary border-b border-primary pb-2 hover:opacity-70 transition-all">
                View All
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {products.length > 0 ? products.map((product, idx) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 50, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: idx * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} index={idx} />
              </motion.div>
            )) : [1, 2, 3, 4].map(i => (
              <div key={i} className="animate-pulse">
                <div className="bg-bg-soft mrucha-bubbly aspect-[4/5] mb-6" />
                <div className="h-4 bg-bg-soft w-1/2 mb-4 mx-auto" />
                <div className="h-4 bg-bg-soft w-1/4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── Marquee #3 (between sections) ──────── */}
      <div className="py-10 border-y border-primary/5 overflow-hidden">
        <MarqueeRow direction={1} speed={20} />
      </div>

      {/* ──────── XOXO Bundles ──────── */}
      <section className="py-40 overflow-hidden relative border-b border-primary/5 bg-bg-soft/10">
        <div className="container-custom px-6 text-center">
          <div className="mb-32">
            <SplitReveal text="XOXO Bundles." className="text-4xl md:text-7xl font-heading text-primary mb-6" delay={0} />
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
              className="text-primary/60 text-sm md:text-base uppercase tracking-[0.3em] font-semibold"
            >The Ultimate Ritual Combinations</motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            {[
              { name: 'IT GIRL', price: '99', description: 'The essential starter kit for the modern spotlight.' },
              { name: 'LOVER GIRL', price: '129', description: 'Soft, radiant, and undeniably magnetic.' },
              { name: 'GLOSS BOSS', price: '149', description: 'High-shine power for the ultimate take-over.' }
            ].map((bundle, idx) => (
              <TiltCard key={bundle.name}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{ delay: idx * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="group relative bg-white p-12 mrucha-bubbly border border-primary/5 hover:border-primary/20 transition-all cursor-pointer overflow-hidden shadow-sm hover:shadow-2xl"
                >
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent-blush blur-3xl opacity-30 group-hover:opacity-60 transition-opacity" />
                  <span className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em] mb-8 block">Collection {idx + 1}</span>
                  <h3 className="text-4xl font-heading text-primary mb-6">{bundle.name}</h3>
                  <p className="text-primary/70 text-base mb-12 leading-relaxed">{bundle.description}</p>
                  <div className="flex justify-between items-center mt-auto">
                    <div className="text-3xl font-bold text-primary">₹{bundle.price}</div>
                    <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── Stats (dark bg) ──────── */}
      <section className="py-32 relative bg-primary text-white overflow-hidden">
        {/* Animated circles */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.12, 0.05] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 14, repeat: Infinity, delay: 2 }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-accent-blush rounded-full -translate-x-1/2 translate-y-1/2"
        />
        <div className="container-custom px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
            {[
              { to: 70000, suffix: '+', label: 'Orders Delivered', opts: {} },
              { to: 45000, suffix: '+', label: 'Customer Reviews', opts: {} },
              { to: 4.5, suffix: '', label: 'Total Rating / 5.0', opts: { minimumFractionDigits: 1, maximumFractionDigits: 1 } },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.8 }} viewport={{ once: true }}
                className="text-center group"
              >
                <div className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter">
                  <AnimatedCounter from={0} to={stat.to} formatOptions={stat.opts} />{stat.suffix}
                </div>
                <div className="text-white/50 text-[10px] uppercase tracking-[0.3em] font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── Featured Drop ──────── */}
      <section className="py-40 relative">
        <div className="container-custom text-center mb-24 px-6">
          <SplitReveal text="The Drop." className="text-4xl md:text-7xl font-heading text-primary mb-6" delay={0} />
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}
            className="text-primary/60 text-xs md:text-sm uppercase tracking-[0.4em] font-semibold"
          >Exclusive Highlights</motion.p>
        </div>

        <div className="container-custom grid grid-cols-2 lg:grid-cols-3 gap-12 md:gap-20 px-6">
          {[1, 2, 3].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: i * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group cursor-pointer text-center"
            >
              <div className="relative overflow-hidden mb-8 mrucha-bubbly border border-primary/5 bg-bg-soft">
                <motion.div
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PlaceholderMedia number={item + 4} aspectRatio="aspect-[3/4]" />
                </motion.div>
                {/* Overlay on hover */}
                <motion.div
                  className="absolute inset-0 bg-primary/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <span className="text-white text-xs font-bold uppercase tracking-[0.3em]">Quick View</span>
                </motion.div>
              </div>
              <h3 className="font-heading text-xl text-primary mb-2">Luxe Glow {item}</h3>
              <span className="text-primary/60 font-bold">₹45.00</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-28 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }} viewport={{ once: true }}
          >
            <Link href="/shop" className="btn-mrucha inline-flex items-center gap-4 group">
              Explore All <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ──────── Beauty Circle ──────── */}
      <section className="py-40 relative bg-bg-soft/20">
        <div className="container-custom px-6 flex flex-col lg:flex-row items-center justify-between gap-24">
          <div className="max-w-xl text-center lg:text-left">
            <SplitReveal text="Be part of the Circle." className="text-4xl md:text-7xl font-heading text-primary mb-8 leading-none" delay={0} />
            <motion.p
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }} viewport={{ once: true }}
              className="text-primary/70 text-lg leading-relaxed mb-12"
            >
              Join our community for early access to new launches, sale previews, and honest beauty conversations.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }} viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <input
                type="email" placeholder="Enter your email"
                className="flex-grow bg-white border border-primary/10 mrucha-bubbly p-5 text-primary text-sm focus:border-primary/40 outline-none transition-all"
                required
              />
              <button type="submit" className="btn-mrucha bg-primary text-white hover:bg-primary/90 hover:border-primary/90">Join Now</button>
            </motion.form>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true }}
            className="relative w-full lg:w-1/3 aspect-square mrucha-bubbly overflow-hidden shadow-2xl"
          >
            <PlaceholderMedia number="8" aspectRatio="aspect-none h-full w-full object-cover" />
          </motion.div>
        </div>
      </section>

    </div>
  );
}
