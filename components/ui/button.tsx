"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = HTMLMotionProps<"button"> & {
    variant?: "primary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    glow?: boolean;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", glow = false, children, ...props }, ref) => {

        const variants = {
            primary: "bg-[var(--color-action)] text-white hover:bg-[#D96B1A] border-transparent",
            outline: "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white bg-transparent",
            ghost: "text-[var(--color-primary)] hover:bg-black/5 bg-transparent border-transparent",
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-sm tracking-wide",
            lg: "px-8 py-4 text-base tracking-wide font-medium",
        };

        const glowStyle = glow
            ? {
                boxShadow: [
                    "0 0 0 rgba(244,122,31,0)",
                    "0 0 18px rgba(244,122,31,0.35)",
                    "0 0 0 rgba(244,122,31,0)",
                ],
            }
            : {};

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                animate={glow ? glowStyle : {}}
                transition={glow ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : {}}
                className={cn(
                    "inline-flex items-center justify-center rounded-lg font-heading transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);
Button.displayName = "Button";

export { Button };
