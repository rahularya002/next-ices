"use client";

import { motion } from "framer-motion";
import { UpcomingBatches } from "@/components/UpcomingBatches";
import { Benefits } from "@/components/Benefits";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function CoursesPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsSubmitted(true);
        }, 1000);
    };

    const batches = Array.from({ length: 15 }, (_, i) => {
        const ordinal = i + 1;
        const suffix = ["st", "nd", "rd"][((i + 1) % 100 > 10 && (i + 1) % 100 < 20) ? -1 : (i + 1) % 10 - 1] || "th";
        return `${ordinal}${suffix} Batch`;
    });

    return (
        <main className="pt-20 bg-white min-h-screen">
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="font-heading text-4xl md:text-5xl font-bold mb-4"
                    >
                        Our Courses
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                        className="text-slate-300 max-w-2xl mx-auto text-lg"
                    >
                        Industry-recognized certifications to accelerate your career.
                    </motion.p>
                </div>
            </section>

            <UpcomingBatches />
            <Benefits />

            {/* Registration Section */}
            <section id="register" className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                        <div className="bg-[var(--color-primary)] p-8 text-center">
                            <h2 className="text-3xl font-bold text-white font-heading">Register Now</h2>
                            <p className="text-blue-100 mt-2">Secure your spot in our upcoming batches.</p>
                        </div>
                        <div className="p-8 md:p-12">
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Registration Submitted!</h3>
                                    <p className="text-slate-600 mb-8 max-w-md mx-auto">
                                        Thank you for registering. Our admissions team will contact you shortly with further details.
                                    </p>
                                    <Button onClick={() => setIsSubmitted(false)} variant="outline">Register Another Student</Button>
                                </motion.div>
                            ) : (
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700">Full Name</label>
                                            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow text-slate-900 font-medium placeholder:text-slate-400" placeholder="John Doe" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700">Email Address</label>
                                            <input required type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow text-slate-900 font-medium placeholder:text-slate-400" placeholder="john@example.com" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700">Select Batch</label>
                                            <select required defaultValue="" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow text-slate-900 font-medium bg-white">
                                                <option value="" disabled>-- Select a Batch --</option>
                                                {batches.map((batch) => (
                                                    <option key={batch} value={batch}>{batch}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                            <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow text-slate-900 font-medium placeholder:text-slate-400" placeholder="+91 98765 43210" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Interested Course</label>
                                        <select required defaultValue="" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow text-slate-900 font-medium bg-white">
                                            <option value="" disabled>-- Select a Course --</option>
                                            <option value="digital-marketing">Certificate in Digital Marketing</option>
                                            <option value="data-analytics">Advanced Data Analytics</option>
                                            <option value="financial-modeling">Financial Modeling Expert</option>
                                            <option value="entrepreneurship">PG Diploma in Entrepreneurship</option>
                                        </select>
                                    </div>

                                    <div className="pt-4">
                                        <Button glow className="w-full text-lg h-12">Submit Registration</Button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
