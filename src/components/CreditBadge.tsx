import { Coins } from "lucide-react";

export default function CreditBadge({ credits }: { credits: number }) {
    const color =
        credits > 100
            ? "text-success"
            : credits > 20
                ? "text-orange-400"
                : "text-error";

    const bgColor =
        credits > 100
            ? "bg-success/10"
            : credits > 20
                ? "bg-orange-400/10"
                : "bg-error/10";

    return (
        <div className={`flex items-center gap-1.5 rounded-md ${bgColor} px-2.5 py-1.5`}>
            <Coins size={14} className={color} />
            <span className={`text-sm font-semibold ${color}`}>{credits.toLocaleString()}</span>
        </div>
    );
}
