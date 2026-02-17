"use client";

import { motion } from "framer-motion";
import { Services } from "@/components/Services";
import { FeaturedCourse } from "@/components/FeaturedCourse";

export default function ServicesPage() {
    return (
        <main className="pt-20 bg-white min-h-screen">
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="font-heading text-4xl md:text-5xl font-bold mb-4"
                    >
                        Our Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
                        className="text-slate-300 max-w-2xl mx-auto text-lg"
                    >
                        Empowering professionals and organizations with cutting-edge skills.
                    </motion.p>
                </div>
            </section>

            <Services />
            <FeaturedCourse />
        </main>
    );
}
