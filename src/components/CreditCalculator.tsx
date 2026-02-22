"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { VIDEO_MODELS, VOICE_OPTIONS } from "@/lib/mock-data";

export default function CreditCalculator() {
    const [selectedModel, setSelectedModel] = useState("flux-to-video");
    const [selectedVoice, setSelectedVoice] = useState("openai-tts");
    const [duration, setDuration] = useState(3);

    const model = VIDEO_MODELS.find((m) => m.id === selectedModel)!;
    const voice = VOICE_OPTIONS.find((v) => v.id === selectedVoice)!;
    const scenes = Math.ceil((duration * 60) / 6);
    const totalCredits = scenes * (model.creditsPerScene + voice.creditsPerScene);

    return (
        <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 mb-6">
                <Calculator size={18} className="text-accent" />
                <h3 className="text-lg font-semibold text-text-primary">Credit Calculator</h3>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Video Model</label>
                    <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30"
                    >
                        {VIDEO_MODELS.map((m) => (
                            <option key={m.id} value={m.id}>
                                {m.name} ({m.creditsPerScene} cr/scene)
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Voice</label>
                    <select
                        value={selectedVoice}
                        onChange={(e) => setSelectedVoice(e.target.value)}
                        className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30"
                    >
                        {VOICE_OPTIONS.map((v) => (
                            <option key={v.id} value={v.id}>
                                {v.name} ({v.creditsPerScene} cr/scene)
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                        Duration: {duration} min
                    </label>
                    <input
                        type="range"
                        min={1}
                        max={10}
                        value={duration}
                        onChange={(e) => setDuration(Number(e.target.value))}
                        className="w-full accent-accent mt-1"
                    />
                    <p className="text-xs text-text-muted mt-1">{scenes} scenes</p>
                </div>
            </div>
            <div className="mt-6 rounded-lg bg-surface p-4 text-center">
                <p className="text-sm text-text-secondary">
                    A <span className="font-medium text-text-primary">{duration}-min</span> video with{" "}
                    <span className="font-medium text-text-primary">{model.name}</span> +{" "}
                    <span className="font-medium text-text-primary">{voice.name}</span> costs approximately
                </p>
                <p className="mt-1 text-2xl font-bold text-accent">{totalCredits.toLocaleString()} credits</p>
                <p className="text-xs text-text-muted mt-1">
                    {scenes} scenes × ({model.creditsPerScene} + {voice.creditsPerScene}) credits/scene
                </p>
            </div>
        </div>
    );
}
