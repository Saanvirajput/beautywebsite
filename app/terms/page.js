'use client';

import { motion } from 'framer-motion';

export default function TermsOfService() {
    return (
        <div className="bg-background min-h-screen py-48 px-6">
            <div className="container-custom max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-6xl md:text-[10rem] font-black text-foreground uppercase italic tracking-tighter mb-20 border-b-4 border-primary/20 pb-12 font-elegant leading-none">
                        Terms of <br /> Service.
                    </h1>

                    <div className="space-y-24 text-secondary leading-loose text-2xl uppercase tracking-widest font-black italic">
                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">01. Acceptance</h2>
                            <p className="opacity-80">By accessing our digital ecosystem, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree, you are prohibited from utilizing our beauty protocols.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">02. Use License</h2>
                            <p className="opacity-80">Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">03. Intellectural Property</h2>
                            <p className="opacity-80">All brand signatures, design architectures, and beauty formulations are the exclusive property of our collective. Any unauthorized duplication will result in protocol termination.</p>
                        </section>

                        <section>
                            <h2 className="text-primary text-4xl mb-8 font-elegant not-italic font-black">04. Governing Law</h2>
                            <p className="opacity-80">These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which we operate, without regard to its conflict of law provisions.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
