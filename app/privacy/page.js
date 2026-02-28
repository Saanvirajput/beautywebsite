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
                    <h1 className="text-6xl md:text-[10rem] font-black text-foreground uppercase italic tracking-tighter mb-20 border-b-4 border-primary/20 pb-12 font-elegant leading-none">
                        Privacy <br /> Policy.
                    </h1>

                    <div className="space-y-24 text-secondary leading-loose text-2xl uppercase tracking-widest font-black italic">
                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">01. Data Collection</h2>
                            <p className="opacity-80">We collect information to provide better services to all our users. This includes basics like your email address for order notifications and advanced logistics data for global delivery.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">02. Protocol Security</h2>
                            <p className="opacity-80">All data is processed through industry-standard encryption protocols. Your financial details are never stored on our central servers, ensuring maximum theoretical safety.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">03. Cookie Architecture</h2>
                            <p className="opacity-80">We use cookies to optimize your browsing ritual. These small files allow us to remember your preferences and provide a seamless, ultra-fast experience across our digital ecosystem.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">04. Your Rights</h2>
                            <p className="opacity-80">You have the absolute right to access, modify, or delete your personal signature from our database at any time. Contact our support collective to initiate a data purge ritual.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
