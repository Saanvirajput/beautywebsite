'use client';

import { motion } from 'framer-motion';

/**
 * Shiny wavy background — minimal & professional.
 * Three layered SVG sine-waves with a moving highlight shimmer.
 * Uses the site's primary palette at very low opacity.
 */
export default function WavyBackground() {
    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">

            {/* ── Moving shimmer gradient across the whole BG ── */}
            <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2 }}
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)',
                }}
            />

            {/* ── Wave 1 — slow, large, bottom ── */}
            <motion.svg
                viewBox="0 0 1440 200"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 w-full"
                style={{ height: '28vh' }}
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
            >
                <defs>
                    <linearGradient id="wave1Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#7B1113" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#7B1113" stopOpacity="0.01" />
                    </linearGradient>
                </defs>
                <path
                    d="M0,100 C240,40 480,160 720,100 C960,40 1200,160 1440,100 L1440,200 L0,200 Z"
                    fill="url(#wave1Grad)"
                />
            </motion.svg>

            {/* ── Wave 2 — medium speed, mid-page ── */}
            <motion.svg
                viewBox="0 0 1440 200"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 w-full"
                style={{ height: '20vh' }}
                animate={{ y: [0, -10, 0], x: [0, 30, 0] }}
                transition={{ duration: 12, ease: 'easeInOut', repeat: Infinity, delay: 1.5 }}
            >
                <defs>
                    <linearGradient id="wave2Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#7B1113" stopOpacity="0.05" />
                        <stop offset="100%" stopColor="#7B1113" stopOpacity="0.00" />
                    </linearGradient>
                </defs>
                <path
                    d="M0,120 C360,60 720,180 1080,90 C1260,45 1380,130 1440,100 L1440,200 L0,200 Z"
                    fill="url(#wave2Grad)"
                />
            </motion.svg>

            {/* ── Wave 3 — subtle top layer accent ── */}
            <motion.svg
                viewBox="0 0 1440 120"
                preserveAspectRatio="none"
                className="absolute top-0 left-0 w-full"
                style={{ height: '18vh' }}
                animate={{ y: [0, 12, 0], x: [0, -20, 0] }}
                transition={{ duration: 15, ease: 'easeInOut', repeat: Infinity, delay: 3 }}
            >
                <defs>
                    <linearGradient id="wave3Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.00" />
                    </linearGradient>
                </defs>
                <path
                    d="M0,40 C360,80 720,0 1080,60 C1260,90 1380,20 1440,50 L1440,0 L0,0 Z"
                    fill="url(#wave3Grad)"
                />
            </motion.svg>

            {/* ── Radial soft glow — centre highlight ── */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(255,255,255,0.22) 0%, transparent 70%)',
                }}
            />
        </div>
    );
}
