"use client";

import { motion } from "framer-motion";

export function Accreditation() {
    const partners = [
        "Ministry of Skill Development",
        "National NSDC Partner",
        "Startup India",
        "Make in India",
        "ISO Certified",
        "Digital India",
    ];

    return (
        <section className="py-10 bg-white border-b border-slate-100">
            <div className="container mx-auto px-4 md:px-6">
                <p className="text-center text-sm font-medium text-slate-400 uppercase tracking-widest mb-8">
                    Recognized & Accredited By
                </p>
                <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Ideally these would be logos. Using text placeholders for now styled as logos. */}
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-lg font-bold text-slate-700 hover:text-[var(--color-primary)] transition-colors cursor-default"
                        >
                            {partner}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
