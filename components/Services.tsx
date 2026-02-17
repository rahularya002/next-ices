"use client";

import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { BookOpen, Briefcase, GraduationCap, Lightbulb } from "lucide-react";

const services = [
    {
        icon: GraduationCap,
        title: "Professional Certification",
        description: "Industry-recognized certifications across IT, Management, Healthcare, and Technical domains.",
    },
    {
        icon: BookOpen,
        title: "Skill Development",
        description: "Practical, hands-on training programs designed to close the gap between theory and practice.",
    },
    {
        icon: Lightbulb,
        title: "Entrepreneurship Support",
        description: "Incubation, mentorship, and funding guidance for aspiring entrepreneurs and startups.",
    },
    {
        icon: Briefcase,
        title: "Corporate Training",
        description: "Customized upskilling solutions for organizations to enhance workforce productivity.",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                        <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-3">
                            Our Expertise
                        </h2>
                        <h3 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                            Comprehensive Skilling Ecosystem
                        </h3>
                        <p className="text-slate-600 text-lg">
                            We provide end-to-end solutions for individuals and organizations to thrive in the modern economy.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.1 }}
                        >
                            <Card className="h-full hover:border-[var(--color-action)]/20">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[var(--color-primary)] mb-6 group-hover:bg-[var(--color-action)] group-hover:text-white transition-colors duration-300">
                                    <service.icon size={24} />
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-3 font-heading">
                                    {service.title}
                                </h4>
                                <p className="text-slate-600 leading-relaxed text-sm">
                                    {service.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
