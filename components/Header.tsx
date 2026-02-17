"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function Header() {
    const [isOpen, setIsOpen] = React.useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Courses", href: "/courses" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-12 h-12">
                        <Image
                            src="/logo.png"
                            alt="ICES Logo"
                            fill
                            sizes="48px"
                            priority
                            className="object-contain"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-heading font-bold text-xl leading-none text-slate-900 tracking-tight">
                            ICES
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 tracking-widest uppercase">
                            Official Certification Body
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-[var(--color-primary)]",
                                pathname === link.href ? "text-[var(--color-primary)] font-semibold" : "text-slate-600"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/courses">
                        <Button size="sm" glow className="ml-4">
                            Register Now
                        </Button>
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-slate-600 p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-slate-100 overflow-hidden absolute w-full left-0 top-20 shadow-xl"
                    >
                        <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "text-lg font-medium py-2 border-b border-slate-50 last:border-0",
                                        pathname === link.href ? "text-[var(--color-primary)]" : "text-slate-600"
                                    )}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link href="/courses" className="w-full mt-4" onClick={() => setIsOpen(false)}>
                                <Button className="w-full">
                                    Register Now
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
