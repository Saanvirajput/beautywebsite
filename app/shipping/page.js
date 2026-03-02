'use client';

import { motion } from 'framer-motion';

export default function ShippingPolicy() {
    return (
        <div className="bg-background min-h-screen py-48 px-6">
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-5xl md:text-8xl font-heading text-primary mb-20 italic leading-none">
                        Shipping <br /> <span className="italic">Policy.</span>
                    </h1>

                    <div className="space-y-20 text-primary/70 leading-relaxed text-lg font-medium">
                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">01. Cycles.</h2>
                            <p>All orders are processed within 1-2 terrestrial business cycles. High-demand drops may require additional calibration. You will receive a tracking link via encrypted communication once dispatched.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">02. Logistics.</h2>
                            <p>We provide global logistics coverage to most developed sectors. Estimated delivery times vary by cluster, typically ranging from 3 to 10 shipping cycles for your ritual to arrive.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">03. Ritual Shipping.</h2>
                            <p>Complimentary ritual shipping is active for all orders above the specified threshold. Standard logistics fees apply to micro-orders below the specified limit.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">04. Lost Signals.</h2>
                            <p>In the rare event of a failed delivery mission, contact our concierge immediately. We will initiate a tracking scan and provide resolution protocols if the package is confirmed lost.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
