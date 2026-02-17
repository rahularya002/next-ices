"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, Award, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-50">
            {/* Background Image with Zoom Effect */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="relative w-full h-full"
                >
                    {/* Using a placeholder if image not available, but user requested professional imagery.
              I'll use a solid color/gradient overlay for now as I can't generate the image right here for the 'src'.
              Ideally, this would be a real image. I will use a placeholder or pattern for now.
           */}
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10 grayscale-[20%]" />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white" />
                </motion.div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)] border border-blue-100"
                >
                    <ShieldCheck size={14} /> Official Certification Body
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                    className="max-w-4xl font-heading font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-slate-900 mb-6"
                >
                    Empowering India’s Future Through <span className="text-[var(--color-primary)]">Skills & Excellence</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                    className="max-w-2xl text-lg md:text-xl text-slate-600 mb-10 leading-relaxed"
                >
                    The National Council for vocational training, entrepreneurship development, and professional certification. Join over 500,000 certified professionals efficiently advancing their careers.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                >
                    <Link href="/courses" className="w-full sm:w-auto">
                        <Button size="lg" glow className="w-full group">
                            Find a Course <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                    <Link href="/contact" className="w-full sm:w-auto">
                        <Button variant="outline" size="lg" className="w-full">
                            Verify Certificate
                        </Button>
                    </Link>
                </motion.div>

                {/* Floating Elements (Badges) */}
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute top-10 left-[10%] hidden lg:flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100"
                >
                    <Award className="text-yellow-500 h-5 w-5" />
                    <span className="text-xs font-bold text-slate-700">ISO 9001:2015 Certified</span>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute bottom-20 right-[15%] hidden lg:flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100"
                >
                    <Users className="text-[var(--color-action)] h-5 w-5" />
                    <span className="text-xs font-bold text-slate-700">500k+ Alumni</span>
                </motion.div>

            </div>
        </section>
    );
}
