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
                    <h1 className="text-6xl md:text-[10rem] font-black text-foreground uppercase italic tracking-tighter mb-20 border-b-4 border-primary/20 pb-12 font-elegant leading-none">
                        Shipping <br /> Policy.
                    </h1>

                    <div className="space-y-24 text-secondary leading-loose text-2xl uppercase tracking-widest font-black italic">
                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">01. Processing Time</h2>
                            <p className="opacity-80">All orders are processed within 1-2 terrestrial business cycles. High-demand drops may require additional calibration time. You will receive a tracking link via encrypted communication once dispatched.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">02. Delivery Nodes</h2>
                            <p className="opacity-80">We provide global logistics coverage to most developed sectors. Estimated delivery times vary by cluster, typically ranging from 3 to 10 shipping cycles.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">03. Ritual Shipping</h2>
                            <p className="opacity-80">Complimentary ritual shipping is active for all orders above the specified threshold. Standard protocol fees apply to micro-orders below the free-tier limit.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">04. Lost Transmissions</h2>
                            <p className="opacity-80">In the rare event of a failed delivery mission, please contact our support collective immediately. We will initiate a tracking scan and provide resolution protocols if the package is confirmed lost.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
