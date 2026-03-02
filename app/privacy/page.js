'use client';

import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
    return (
        <div className="bg-background min-h-screen py-48 px-6">
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-8xl font-heading text-primary mb-20 italic leading-none">
                        Privacy <br /> <span className="italic">Policy.</span>
                    </h1>

                    <div className="space-y-20 text-primary/70 leading-relaxed text-lg font-medium">
                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">01. Collection.</h2>
                            <p>We collect essential information to refine your ritual experience. This includes digital signatures like email addresses for order synchronization and logistics parameters for global delivery.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">02. Security.</h2>
                            <p>All data is synchronized through secure encryption protocols. Your financial identifiers are never stored on our central nodes, ensuring maximum theoretical safety for your digital presence.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">03. Cookies.</h2>
                            <p>We use subtle data markers to optimize your browsing ritual. These allow us to remember your curated preferences and provide a seamless, high-performance experience across our digital ecosystem.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">04. Rights.</h2>
                            <p>You have the absolute right to access, modify, or delete your personal signature from our database at any time. Reach out to our concierge to initiate a data synchronization ritual.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
