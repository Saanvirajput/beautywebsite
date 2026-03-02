'use client';

/**
 * Aurora Background — Aceternity-style.
 * Pure CSS blobs with blur + mix-blend-screen over the site's
 * blue-silver-pink Diet Coke palette.
 */
export default function AuroraBackground({ children, className = '' }) {
    return (
        <div className={`relative min-h-screen w-full overflow-hidden ${className}`}>

            {/* ── Base gradient (the "sky") ── */}
            <div
                className="fixed inset-0 -z-20"
                style={{
                    background: 'linear-gradient(135deg, #c8d8f0 0%, #e8eeff 45%, #f4e8f4 75%, #f0d8ec 100%)',
                }}
            />

            {/* ── Aurora layer ── */}
            <div
                aria-hidden
                className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
                style={{ filter: 'blur(60px) saturate(1.4)' }}
            >
                {/* Blue blob — upper-left */}
                <div className="aurora-blob aurora-blue" />
                {/* Pink blob — lower-right */}
                <div className="aurora-blob aurora-pink" />
                {/* Lavender blob — upper-right */}
                <div className="aurora-blob aurora-lavender" />
                {/* White-silver streak — centre */}
                <div className="aurora-blob aurora-silver" />
                {/* Accent teal-blue — lower-left */}
                <div className="aurora-blob aurora-teal" />
            </div>

            {/* Content slot */}
            {children}
        </div>
    );
}
