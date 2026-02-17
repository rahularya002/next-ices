"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTA() {
    return (
        <section className="py-24 bg-[var(--color-primary)] relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />
            <div className="absolute -left-20 -top-20 w-96 h-96 bg-[var(--color-action)]/20 rounded-full blur-3xl" />
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                    <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        Ready to Accelerate Your Career?
                    </h2>
                    <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                        Join thousands of professionals who have transformed their lives with ICES certification.
                        Start your journey today.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/courses#register" className="w-full sm:w-auto">
                            <Button size="lg" glow className="w-full bg-white text-[var(--color-primary)] hover:bg-slate-100">
                                Get Started <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="/contact" className="w-full sm:w-auto">
                            <Button variant="outline" size="lg" className="w-full border-white text-white hover:bg-white hover:text-[var(--color-primary)]">
                                Contact Support
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
