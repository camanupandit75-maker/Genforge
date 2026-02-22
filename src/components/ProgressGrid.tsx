import { Check, Loader2 } from "lucide-react";

interface ProgressGridProps {
    totalScenes: number;
    completedScenes: number;
    currentScene: number;
}

export default function ProgressGrid({ totalScenes, completedScenes, currentScene }: ProgressGridProps) {
    return (
        <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
            {Array.from({ length: totalScenes }, (_, i) => {
                const sceneNum = i + 1;
                const isCompleted = sceneNum <= completedScenes;
                const isCurrent = sceneNum === currentScene;

                return (
                    <div
                        key={sceneNum}
                        className={`flex items-center justify-center h-10 w-full rounded-lg text-xs font-medium transition-all ${isCompleted
                            ? "bg-success/20 text-success border border-success/30"
                            : isCurrent
                                ? "bg-accent/20 text-accent border-2 border-accent animate-pulse-orange"
                                : "bg-surface text-text-muted border border-border"
                            }`}
                    >
                        {isCompleted ? (
                            <Check size={14} />
                        ) : isCurrent ? (
                            <Loader2 size={14} className="animate-spin" />
                        ) : (
                            sceneNum
                        )}
                    </div>
                );
            })}
        </div>
    );
}
