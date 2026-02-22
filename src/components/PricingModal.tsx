"use client";

import { X } from "lucide-react";
import PricingCard from "./PricingCard";
import { PRICING_PACKS } from "@/lib/mock-data";

interface PricingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PricingModal({ isOpen, onClose }: PricingModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-4xl rounded-xl border border-border bg-background p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-text-primary">Buy Credits</h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-text-muted hover:text-text-primary hover:bg-surface transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {PRICING_PACKS.map((pack) => (
                        <PricingCard key={pack.name} {...pack} onSelect={onClose} />
                    ))}
                </div>
                <p className="mt-4 text-center text-xs text-text-muted">
                    Credits never expire · GST included · Secure payment via Razorpay
                </p>
            </div>
        </div>
    );
}
