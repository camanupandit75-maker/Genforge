import { Check } from "lucide-react";

interface Step {
    label: string;
    icon: string;
}

const steps: Step[] = [
    { label: "Topic", icon: "✏️" },
    { label: "Models", icon: "⚙️" },
    { label: "Script", icon: "📋" },
    { label: "Generate", icon: "⚡" },
    { label: "Assembly", icon: "🎬" },
];

export default function StepIndicator({ currentStep }: { currentStep: number }) {
    return (
        <div className="flex items-center justify-between w-full max-w-2xl mx-auto">
            {steps.map((step, index) => {
                const stepNum = index + 1;
                const isCompleted = stepNum < currentStep;
                const isCurrent = stepNum === currentStep;

                return (
                    <div key={step.label} className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center gap-1.5">
                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-all ${isCompleted
                                    ? "bg-success text-white"
                                    : isCurrent
                                        ? "bg-accent text-white ring-4 ring-accent/20"
                                        : "bg-surface border border-border text-text-muted"
                                    }`}
                            >
                                {isCompleted ? <Check size={16} /> : <span>{step.icon}</span>}
                            </div>
                            <span
                                className={`text-xs font-medium hidden sm:block ${isCompleted
                                    ? "text-success"
                                    : isCurrent
                                        ? "text-accent"
                                        : "text-text-muted"
                                    }`}
                            >
                                {step.label}
                            </span>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={`flex-1 h-0.5 mx-2 sm:mx-3 rounded-full transition-colors ${isCompleted ? "bg-success" : "bg-border"
                                    }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
