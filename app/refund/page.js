'use client';

import { motion } from 'framer-motion';

export default function RefundPolicy() {
    return (
        <div className="bg-background min-h-screen py-48 px-6">
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-8xl font-heading text-primary mb-20 italic leading-none">
                        Refund <br /> <span className="italic">Policy.</span>
                    </h1>

                    <div className="space-y-20 text-primary/70 leading-relaxed text-lg font-medium">
                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">01. Eligibility.</h2>
                            <p>To be eligible for a return, your item must be in the same curated condition that you received it, with all original signatures. Due to hygiene reasons, opened beauty rituals are non-returnable.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">02. Initiation.</h2>
                            <p>Contact our concierge within 14 Earth days of delivery. Provide your order signature and photographic evidence of any defects for protocol verification and synchronization.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">03. Inspection.</h2>
                            <p>Once we receive and inspect your return, we will notify you of the approval or rejection of your refund. This ritual typically takes 3-5 standard business cycles.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">04. Processing.</h2>
                            <p>Approved refunds will be processed automatically to your original payment biometric. Depending on your financial node, it may take several cycles to reflect in your balance.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
