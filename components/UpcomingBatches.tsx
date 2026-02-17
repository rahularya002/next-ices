"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Card } from "./ui/card";
import Link from "next/link";

const batches = [
    {
        course: "Certificate in Digital Marketing",
        startDate: "March 15, 2026",
        mode: "Online (Live)",
        time: "Weekend, 10 AM - 1 PM",
        seats: "Limited",
    },
    {
        course: "Advanced Data Analytics",
        startDate: "April 01, 2026",
        mode: "Hybrid (Delhi Campus)",
        time: "Weekdays, 6 PM - 8 PM",
        seats: "Filling Fast",
    },
    {
        course: "Financial Modeling Expert",
        startDate: "April 10, 2026",
        mode: "Online (Self-Paced)",
        time: "Flexible",
        seats: "Open",
    },
];

export function UpcomingBatches() {
    return (
        <section id="batches" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                        <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-3">
                            Schedule
                        </h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900">
                            Upcoming Batches
                        </h3>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                    >
                        <Link href="/courses">
                            <Button variant="outline">View Full Calendar</Button>
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {batches.map((batch, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.1 }}
                        >
                            <Card className="h-full border-l-4 border-l-[var(--color-action)]">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-blue-50 text-[var(--color-primary)] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                        {batch.mode.split(" ")[0]}
                                    </div>
                                    <span className="text-xs font-bold text-red-500">{batch.seats}</span>
                                </div>

                                <h4 className="text-xl font-bold text-slate-900 mb-6 min-h-[56px]">
                                    {batch.course}
                                </h4>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Calendar size={18} className="text-[var(--color-primary)]" />
                                        <span className="text-sm font-medium">{batch.startDate}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Clock size={18} className="text-[var(--color-primary)]" />
                                        <span className="text-sm font-medium">{batch.time}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <MapPin size={18} className="text-[var(--color-primary)]" />
                                        <span className="text-sm font-medium">{batch.mode}</span>
                                    </div>
                                </div>

                                <Link href="/courses#register" className="block w-full">
                                    <Button className="w-full" variant="outline" size="sm">Register Now</Button>
                                </Link>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
