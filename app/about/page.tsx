"use client";

import { motion } from "framer-motion";
import { About } from "@/components/About";
import { Accreditation } from "@/components/Accreditation";

export default function AboutPage() {
    return (
        <main className="pt-20 bg-slate-50 min-h-screen">
            {/* Page Header */}
            <section className="bg-[var(--color-primary)] text-white py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="font-heading text-4xl md:text-5xl font-bold mb-4"
                    >
                        About ICES
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                        className="text-blue-100 max-w-2xl mx-auto text-lg"
                    >
                        Bridging the gap between education and industry through world-class certification.
                    </motion.p>
                </div>
            </section>

            <About />
            <Accreditation />

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-3xl mx-auto text-center">
                        <h3 className="font-heading text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            To create a skilled ecosystem where every individual has access to high-quality,
                            industry-relevant education and certification, enabling them to achieve their
                            full professional potential and contribute to the nation's economic growth.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
