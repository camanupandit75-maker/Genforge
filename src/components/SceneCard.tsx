"use client";

import { useState } from "react";
import { Camera, Clock, Eye, EyeOff } from "lucide-react";

interface SceneCardProps {
    scene: number;
    duration: number;
    narration: string;
    visual_prompt: string;
    camera: string;
    mood: string;
    transition: string;
}

export default function SceneCard({
    scene,
    duration,
    narration,
    visual_prompt,
    camera,
    mood,
    transition,
}: SceneCardProps) {
    const [promptExpanded, setPromptExpanded] = useState(false);

    return (
        <div className="rounded-lg border border-border bg-card p-4 hover:border-text-muted transition-colors">
            <div className="flex items-center gap-3 flex-wrap">
                <span className="flex items-center justify-center h-7 w-7 rounded-md bg-surface text-xs font-semibold text-accent">
                    {scene}
                </span>
                <span className="flex items-center gap-1 text-xs text-text-muted">
                    <Clock size={12} />
                    {duration}s
                </span>
                <span className="flex items-center gap-1 rounded-md bg-surface px-2 py-0.5 text-xs text-text-secondary">
                    <Camera size={12} />
                    {camera.replace(/_/g, " ")}
                </span>
            </div>
            <p className="mt-3 text-sm text-text-secondary italic leading-relaxed">
                &ldquo;{narration}&rdquo;
            </p>
            <div className="mt-3">
                <button
                    onClick={() => setPromptExpanded(!promptExpanded)}
                    className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
                >
                    {promptExpanded ? <EyeOff size={12} /> : <Eye size={12} />}
                    {promptExpanded ? "Hide" : "Show"} visual prompt
                </button>
                {promptExpanded && (
                    <p className="mt-2 rounded-md bg-surface p-3 font-mono text-xs text-text-secondary leading-relaxed">
                        {visual_prompt}
                    </p>
                )}
            </div>
            <div className="mt-3 flex items-center gap-2 flex-wrap">
                <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-xs text-blue-400">{mood.replace(/_/g, " ")}</span>
                <span className="rounded-md bg-purple-500/10 px-2 py-0.5 text-xs text-purple-400">{transition.replace(/_/g, " ")}</span>
            </div>
        </div>
    );
}
