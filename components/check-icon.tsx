"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function CheckIcon() {
    return (
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10">
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
            >
                <Check className="h-3.5 w-3.5 text-[var(--color-primary)]" strokeWidth={3} />
            </motion.div>
        </div>
    );
}
