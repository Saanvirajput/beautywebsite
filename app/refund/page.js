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
                    <h1 className="text-6xl md:text-[10rem] font-black text-foreground uppercase italic tracking-tighter mb-20 border-b-4 border-primary/20 pb-12 font-elegant leading-none">
                        Refund <br /> Policy.
                    </h1>

                    <div className="space-y-24 text-secondary leading-loose text-2xl uppercase tracking-widest font-black italic">
                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">01. Eligibility</h2>
                            <p className="opacity-80">To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. Due to hygiene reasons, opened beauty products are non-ritualized.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">02. Initiation</h2>
                            <p className="opacity-80">Contact our support collective within 14 Earth days of delivery. Provide your order signature and photographic evidence of any defects for protocol verification.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">03. Inspection Ritual</h2>
                            <p className="opacity-80">Once we receive and inspect your return, we will notify you of the approval or rejection of your refund. This process typically takes 3-5 standard business cycles.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">04. Credit Processing</h2>
                            <p className="opacity-80">Approved refunds will be processed automatically to your original payment biometric. Depending on your financial node, it may take several cycles to reflect in your balance.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
