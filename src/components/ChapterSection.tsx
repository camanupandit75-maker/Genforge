"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Clock, Film } from "lucide-react";
import SceneCard from "./SceneCard";

interface Scene {
    scene: number;
    duration: number;
    narration: string;
    visual_prompt: string;
    camera: string;
    mood: string;
    transition: string;
}

interface ChapterSectionProps {
    id: number;
    title: string;
    scenes: Scene[];
    defaultOpen?: boolean;
}

export default function ChapterSection({ id, title, scenes, defaultOpen = true }: ChapterSectionProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const totalDuration = scenes.reduce((sum, s) => sum + s.duration, 0);

    return (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-3 w-full px-5 py-4 hover:bg-surface/50 transition-colors"
            >
                {isOpen ? (
                    <ChevronDown size={16} className="text-text-muted flex-shrink-0" />
                ) : (
                    <ChevronRight size={16} className="text-text-muted flex-shrink-0" />
                )}
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                    Chapter {id}
                </span>
                <span className="font-semibold text-text-primary text-sm">{title}</span>
                <div className="ml-auto flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                        <Film size={12} />
                        {scenes.length} scenes
                    </span>
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                        <Clock size={12} />
                        {totalDuration}s
                    </span>
                </div>
            </button>
            {isOpen && (
                <div className="px-5 pb-4 space-y-3">
                    {scenes.map((scene) => (
                        <SceneCard key={scene.scene} {...scene} />
                    ))}
                </div>
            )}
        </div>
    );
}
