"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const benefits = [
    {
        title: "National Recognition",
        description: "Certificates valued by employers across the country.",
    },
    {
        title: "Expert Faculty",
        description: "Learn from industry veterans and subject matter experts.",
    },
    {
        title: "Placement Assistance",
        description: "Dedicated support to help you land your dream job.",
    },
    {
        title: "Flexible Learning",
        description: "Online, offline, and hybrid modes to suit your schedule.",
    },
    {
        title: "Lifetime Validity",
        description: "Credentials that stay with you throughout your career.",
    },
    {
        title: "Affordable Fees",
        description: "Quality education made accessible for everyone.",
    },
];

export function Benefits() {
    return (
        <section className="py-24 bg-[var(--color-primary)] text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-action)]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                        <h2 className="text-[var(--color-action)] font-bold tracking-wide uppercase text-sm mb-4">
                            Why Choose ICES?
                        </h2>
                        <h3 className="font-heading text-3xl md:text-5xl font-bold mb-6 leading-tight">
                            Invest in a Future <br />
                            That Pays You Back
                        </h3>
                        <p className="text-blue-100 text-lg leading-relaxed mb-10 max-w-lg">
                            We go beyond just certification. We build careers, foster entrepreneurship,
                            and create a skilled workforce ready for tomorrow.
                        </p>
                        {/* Stats */}
                        <div className="flex gap-12 border-t border-white/10 pt-10">
                            <div>
                                <p className="text-4xl font-bold mb-1">50+</p>
                                <p className="text-blue-200 text-sm">Partner Institutions</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold mb-1">200+</p>
                                <p className="text-blue-200 text-sm">Courses Offered</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.1 }}
                                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/15 transition-colors"
                            >
                                <CheckCircle2 className="text-[var(--color-action)] mb-4 h-8 w-8" />
                                <h4 className="text-xl font-bold mb-2 font-heading">{benefit.title}</h4>
                                <p className="text-blue-100 text-sm leading-relaxed">{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
