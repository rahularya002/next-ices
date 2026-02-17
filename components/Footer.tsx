"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 group mb-6">
                            <div className="relative w-10 h-10 bg-white rounded-full p-1">
                                <Image
                                    src="/logo.png"
                                    alt="ICES Logo"
                                    fill
                                    sizes="40px"
                                    className="object-contain p-1"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading font-bold text-xl leading-none text-white">
                                    ICES
                                </span>
                                <span className="text-[10px] font-medium text-slate-400 tracking-wider">
                                    NATIONAL CERTIFICATION AUTHORITY
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm text-slate-400 leading-relaxed mb-6">
                            Empowering India’s workforce with industry-relevant skills and recognized certifications.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="bg-slate-800 p-2 rounded-full hover:bg-[var(--color-action)] hover:text-white transition-colors">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6 font-heading">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            {["About Us", "Our Courses", "Verify Certificate", "Partner with Us", "Blog", "Careers"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-[var(--color-action)] transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Courses */}
                    <div>
                        <h4 className="text-white font-bold mb-6 font-heading">Must Popular Courses</h4>
                        <ul className="space-y-3 text-sm">
                            {["Digital Marketing", "Data Analytics", "Entrepreneurship", "Financial Modeling", "HR Management", "Cyber Security"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-[var(--color-action)] transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6 font-heading">Contact Us</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex gap-3">
                                <Phone className="text-[var(--color-action)] h-5 w-5 shrink-0" />
                                <span>+91 1800-123-4567</span>
                            </li>
                            <li className="flex gap-3">
                                <Mail className="text-[var(--color-action)] h-5 w-5 shrink-0" />
                                <span>support@ices-india.org</span>
                            </li>
                            <li className="flex gap-3">
                                <MapPin className="text-[var(--color-action)] h-5 w-5 shrink-0" />
                                <span>ICES Headquarters, Sector 62, Noida, Uttar Pradesh, India - 201309</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>&copy; {new Date().getFullYear()} ICES. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
