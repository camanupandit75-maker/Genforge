"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Menu, X } from "lucide-react";
import { useState } from "react";
import CreditBadge from "./CreditBadge";

export default function Navbar({ showCredits = false }: { showCredits?: boolean }) {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isPublic = !pathname.startsWith("/dashboard") && !pathname.startsWith("/create") && !pathname.startsWith("/jobs") && !pathname.startsWith("/settings");

    return (
        <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
            <div className={`flex h-16 items-center justify-between ${isPublic ? "mx-auto max-w-7xl px-6" : "px-6"}`}>
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-orange-600">
                        <Flame className="h-4.5 w-4.5 text-white" size={18} />
                    </div>
                    <span className="text-lg font-bold text-text-primary tracking-tight">
                        Gen<span className="text-accent">Forge</span>
                    </span>
                </Link>

                {/* Desktop Nav Links */}
                {isPublic && (
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/#how-it-works" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                            How It Works
                        </Link>
                        <Link href="/#models" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                            Models
                        </Link>
                        <Link href="/pricing" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                            Pricing
                        </Link>
                    </div>
                )}

                {/* Right Side */}
                <div className="flex items-center gap-3">
                    {showCredits && (
                        <>
                            <CreditBadge credits={847} />
                            <Link
                                href="/pricing"
                                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                            >
                                Buy Credits
                            </Link>
                            <div className="h-8 w-8 rounded-full bg-surface border border-border flex items-center justify-center text-sm font-medium text-text-secondary">
                                S
                            </div>
                        </>
                    )}
                    {isPublic && (
                        <div className="hidden md:flex items-center gap-3">
                            <Link
                                href="/login"
                                className="rounded-lg px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/signup"
                                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
                            >
                                Get Started
                            </Link>
                        </div>
                    )}
                    {isPublic && (
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-text-secondary hover:text-text-primary"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && isPublic && (
                <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
                    <Link href="/#how-it-works" className="block text-sm text-text-secondary hover:text-text-primary">How It Works</Link>
                    <Link href="/#models" className="block text-sm text-text-secondary hover:text-text-primary">Models</Link>
                    <Link href="/pricing" className="block text-sm text-text-secondary hover:text-text-primary">Pricing</Link>
                    <hr className="border-border" />
                    <Link href="/login" className="block text-sm text-text-secondary hover:text-text-primary">Log in</Link>
                    <Link href="/signup" className="block text-sm font-medium text-accent">Get Started</Link>
                </div>
            )}
        </nav>
    );
}
