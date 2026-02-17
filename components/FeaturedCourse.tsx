"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Check, Clock, Calendar, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function FeaturedCourse() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="order-2 lg:order-1 relative"
                    >
                        <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl relative">
                            <div className="bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center w-full h-full" />
                            <div className="absolute inset-0 bg-black/20" />

                            {/* Badge */}
                            <div className="absolute top-4 left-4 bg-[var(--color-action)] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                                Bestseller
                            </div>
                        </div>

                        {/* Info Cards Overlay */}
                        <div className="flex gap-4 absolute -bottom-6 left-6 right-6">
                            <div className="flex-1 bg-white p-4 rounded-xl shadow-lg border border-slate-100 flex items-center gap-3">
                                <div className="bg-blue-50 p-2 rounded-lg text-[var(--color-primary)]">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-bold uppercase">Duration</p>
                                    <p className="font-bold text-slate-800">6 Months</p>
                                </div>
                            </div>
                            <div className="flex-1 bg-white p-4 rounded-xl shadow-lg border border-slate-100 flex items-center gap-3">
                                <div className="bg-blue-50 p-2 rounded-lg text-[var(--color-primary)]">
                                    <Users size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-bold uppercase">Enrolled</p>
                                    <p className="font-bold text-slate-800">12,000+</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="order-1 lg:order-2"
                    >
                        <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-4">
                            Featured Certification
                        </h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            PG Diploma in Entrepreneurship & Business Management
                        </h3>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            A comprehensive program designed for aspiring entrepreneurs and business leaders.
                            Master the art of business strategy, financial planning, and leadership with
                            real-world case studies and mentorship.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                            {[
                                "Strategic Business Planning",
                                "Financial Management",
                                "Marketing & Branding",
                                "Leadership & HR",
                                "Start-up Legal Compliance",
                                "Product Development"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <div className="bg-green-100 p-1 rounded-full text-green-600">
                                        <Check size={14} strokeWidth={3} />
                                    </div>
                                    <span className="text-slate-700 font-medium text-sm">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-4">
                            <Link href="/courses">
                                <Button size="lg" glow>View Syllabus</Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" size="lg">Download Brochure</Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
