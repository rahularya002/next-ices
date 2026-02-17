"use client";

import { motion } from "framer-motion";
import { CheckIcon } from "./check-icon";
import Image from "next/image";

export function About() {
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                        <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-4">
                            About ICES
                        </h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                            Setting the National Standard for <br />
                            <span className="text-[var(--color-action)]">Professional Excellence</span>
                        </h3>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            The Integrated Council for Entrepreneurship and Skilling (ICES) is a
                            premier national body dedicated to bridging the gap between
                            academic education and industry requirements. We empower
                            individuals with verified skills and recognized certifications
                            that open doors to global opportunities.
                        </p>

                        <div className="space-y-4">
                            {[
                                "Government Recognized Certification Framework",
                                "Industry-Aligned Curriculum & Testing",
                                "Global Employment & Entrepreneurship Support",
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckIcon />
                                    <span className="text-slate-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[var(--color-action)]/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[var(--color-primary)]/10 rounded-full blur-3xl" />

                        {/* Main Image */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                            <div className="bg-[url('https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=2532&auto=format&fit=crop')] bg-cover bg-center h-[500px] w-full" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                <div className="text-white">
                                    <p className="font-bold text-2xl">10+ Years</p>
                                    <p className="text-slate-200">of Excellence in Skilling</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Stats Card */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs hidden md:block"
                        >
                            <p className="text-[var(--color-primary)] font-bold text-4xl mb-1">95%</p>
                            <p className="text-slate-600 text-sm font-medium">Placement Success Rate for Certified Candidates</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
