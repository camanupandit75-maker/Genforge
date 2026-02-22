import { Check } from "lucide-react";

interface ModelCardProps {
    name: string;
    creditsPerScene: number;
    speed: string;
    quality: string;
    description: string;
    selected: boolean;
    onSelect: () => void;
}

const qualityColor: Record<string, string> = {
    Good: "text-blue-400 bg-blue-400/10",
    Great: "text-emerald-400 bg-emerald-400/10",
    Excellent: "text-purple-400 bg-purple-400/10",
    Premium: "text-amber-400 bg-amber-400/10",
};

export default function ModelCard({
    name,
    creditsPerScene,
    speed,
    quality,
    description,
    selected,
    onSelect,
}: ModelCardProps) {
    return (
        <button
            onClick={onSelect}
            className={`w-full text-left rounded-xl border p-4 transition-all ${selected
                    ? "border-accent bg-accent/5 ring-1 ring-accent/20"
                    : "border-border bg-card hover:border-text-muted"
                }`}
        >
            <div className="flex items-start justify-between">
                <div>
                    <h4 className="font-semibold text-text-primary">{name}</h4>
                    <p className="mt-0.5 text-sm text-text-secondary">{description}</p>
                </div>
                {selected && (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                        <Check size={12} className="text-white" />
                    </div>
                )}
            </div>
            <div className="mt-3 flex items-center gap-3 flex-wrap">
                <span className="rounded-md bg-surface px-2 py-0.5 text-xs font-medium text-accent">
                    {creditsPerScene} cr/scene
                </span>
                <span className="text-xs text-text-muted">{speed}</span>
                <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${qualityColor[quality] || "text-text-secondary bg-surface"}`}>
                    {quality}
                </span>
            </div>
        </button>
    );
}
