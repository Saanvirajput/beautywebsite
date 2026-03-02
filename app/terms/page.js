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
                    <h1 className="text-5xl md:text-8xl font-heading text-primary mb-20 italic leading-none">
                        Terms of <br /> <span className="italic">Service.</span>
                    </h1>

                    <div className="space-y-20 text-primary/70 leading-relaxed text-lg font-medium">
                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">01. Acceptance.</h2>
                            <p>By accessing our digital ecosystem, you agree to be bound by these Terms of Service. If you do not agree, you are prohibited from utilizing our curated beauty protocols.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">02. License.</h2>
                            <p>Permission is granted to temporarily sync one copy of the materials for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">03. Property.</h2>
                            <p>All brand signatures, design architectures, and beauty formulations are the exclusive property of Mrucha. Any unauthorized duplication will result in signal termination.</p>
                        </section>

                        <section className="bg-white p-10 mrucha-bubbly border border-primary/5 shadow-sm">
                            <h2 className="text-primary text-2xl mb-6 font-heading italic">04. Governing.</h2>
                            <p>These terms are governed by and construed in accordance with the laws of the jurisdiction in which we operate, ensuring global alignment with our standards.</p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
