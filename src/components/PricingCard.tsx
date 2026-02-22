import { Check } from "lucide-react";

interface PricingCardProps {
    name: string;
    credits: number;
    price: number;
    perCredit: string;
    popular?: boolean;
    onSelect?: () => void;
}

export default function PricingCard({
    name,
    credits,
    price,
    perCredit,
    popular = false,
    onSelect,
}: PricingCardProps) {
    return (
        <div
            className={`relative rounded-xl border p-6 transition-all hover:border-text-muted ${popular ? "border-accent bg-accent/5" : "border-border bg-card"
                }`}
        >
            {popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-md bg-accent px-3 py-0.5 text-xs font-semibold text-white">
                    Popular
                </span>
            )}
            <h3 className="text-lg font-semibold text-text-primary">{name}</h3>
            <div className="mt-4">
                <span className="text-3xl font-bold text-text-primary">₹{price.toLocaleString()}</span>
            </div>
            <p className="mt-1 text-sm text-text-secondary">
                {credits.toLocaleString()} credits
            </p>
            <p className="text-xs text-text-muted mt-1">{perCredit}/credit</p>
            <ul className="mt-5 space-y-2.5">
                <li className="flex items-center gap-2 text-sm text-text-secondary">
                    <Check size={14} className="text-success flex-shrink-0" />
                    Credits never expire
                </li>
                <li className="flex items-center gap-2 text-sm text-text-secondary">
                    <Check size={14} className="text-success flex-shrink-0" />
                    All models included
                </li>
                <li className="flex items-center gap-2 text-sm text-text-secondary">
                    <Check size={14} className="text-success flex-shrink-0" />
                    GST included
                </li>
            </ul>
            <button
                onClick={onSelect}
                className={`mt-6 w-full rounded-lg py-2.5 text-sm font-medium transition-colors ${popular
                        ? "bg-accent text-white hover:bg-accent-hover"
                        : "border border-border text-text-secondary hover:text-text-primary hover:border-text-muted"
                    }`}
            >
                Get {name}
            </button>
        </div>
    );
}
