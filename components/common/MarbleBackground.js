'use client';

import { useEffect, useRef } from 'react';

/**
 * Animated liquid marble — 20-octave domain-warped fBm.
 *
 * Each octave moves at a uniquely different speed so every scale
 * of detail has its own visible motion — fine grain races, large
 * swirls drift slowly, mid-scale ripples churn steadily.
 *
 * Rendered at 1/5 native res (blur hides upscaling) so 20 octaves
 * stays smooth at ~60fps.
 */
export default function MarbleBackground({ opacity = 0.5, className = '' }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;
        let t = 0;

        // 1/5 native res — CSS stretches + blur hides pixelation
        const SCALE = 5;

        const handleResize = () => {
            canvas.width = Math.ceil(window.innerWidth / SCALE);
            canvas.height = Math.ceil(window.innerHeight / SCALE);
        };
        window.addEventListener('resize', handleResize);
        handleResize();

        /* ── smooth 2-D value noise ─────────────────────────── */
        const fract = (v) => v - Math.floor(v);

        const hash = (ix, iy) => {
            const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
            return fract(n) * 2 - 1;
        };

        const noise2 = (px, py) => {
            const ix = Math.floor(px), iy = Math.floor(py);
            const fx = fract(px), fy = fract(py);
            // Quintic smoothstep
            const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
            const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
            const a = hash(ix, iy), b = hash(ix + 1, iy);
            const c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
            return a + (b - a) * ux + (c - a) * uy + ((a - b - c + d) * ux * uy);
        };

        /* ── 20-octave fBm with per-octave time speed ─────────
         *  Each octave i has speed = pow(2.5, i) * tScale
         *  → finest grain (i=19) moves ~pow(2.5,19) ≈ 5.6M× faster
         *    than the base wave — extremely visible internal motion.
         */
        const fbm20 = (px, py, tScale) => {
            let val = 0, amp = 0.5, freq = 1.0, norm = 0;
            for (let i = 0; i < 20; i++) {
                // Each octave has a unique independent time offset
                const speed = Math.pow(2.2, i) * tScale;
                // Alternate horizontal / vertical drift per octave
                const tx = t * speed * (i % 2 === 0 ? 0.4 : -0.2);
                const ty = t * speed * (i % 2 === 0 ? -0.2 : 0.4);
                val += noise2(px * freq + tx, py * freq + ty) * amp;
                norm += amp;
                amp *= 0.48;   // slightly less than 0.5 → more high-freq energy
                freq *= 2.1;
            }
            return val / norm;
        };

        /* ── double domain warp ─────────────────────────────── */
        const marble = (nx, ny) => {
            // Layer 1: warp input space
            const q0 = fbm20(nx + 0.0, ny + 0.0, 0.015);
            const q1 = fbm20(nx + 5.2, ny + 1.3, 0.012);

            // Layer 2: warp the warp
            const r0 = fbm20(nx + 4.0 * q0 + 1.7, ny + 4.0 * q1 + 9.2, 0.010);
            const r1 = fbm20(nx + 4.0 * q0 + 8.3, ny + 4.0 * q1 + 2.8, 0.008);

            // Final marble value
            return fbm20(nx + 4.0 * r0, ny + 4.0 * r1, 0.006);
        };

        /* ── color map: pale blush → warm rose ─────────────── */
        const colorAt = (v) => {
            // v ∈ [-1, 1]
            const u = v * 0.5 + 0.5; // → [0, 1]

            // Sharp vein at u≈0.6 (bright white-pink highlight)
            const vein = Math.pow(1 - Math.abs(u - 0.6), 14) * 1.1;
            const w = Math.min(1, u + vein);

            // Pale blush #FFF0F5 → rose #C4607A
            const r = Math.round(255 - w * 59);
            const g = Math.round(240 - w * 144);
            const b = Math.round(245 - w * 123);

            return [
                Math.max(0, Math.min(255, r)),
                Math.max(0, Math.min(255, g)),
                Math.max(0, Math.min(255, b)),
            ];
        };

        /* ── draw loop ──────────────────────────────────────── */
        const draw = () => {
            t += 0.012; // fast global tick → visible macro motion too

            const W = canvas.width, H = canvas.height;
            const img = ctx.createImageData(W, H);
            const d = img.data;

            // Coord scale so pattern covers well
            const sx = 2.8 / W;
            const sy = 2.8 / H;

            for (let y = 0; y < H; y++) {
                for (let x = 0; x < W; x++) {
                    const v = marble(x * sx, y * sy);
                    const [r, g, b] = colorAt(v);
                    const i = (y * W + x) * 4;
                    d[i] = r;
                    d[i + 1] = g;
                    d[i + 2] = b;
                    d[i + 3] = 255;
                }
            }

            ctx.putImageData(img, 0, 0);
            animId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={`fixed inset-0 w-full h-full pointer-events-none ${className}`}
            style={{
                opacity,
                zIndex: -1,
                filter: 'blur(4px)',
                imageRendering: 'auto',
                objectFit: 'cover',
            }}
        />
    );
}
