"use client";

import { useState, useEffect } from "react";
import { Play, Pause } from "lucide-react";

const scenes = [
    {
        gradient: "from-amber-900/60 via-orange-800/40 to-yellow-900/50",
        label: "Scene 1 — Golden Hour Temple",
        overlay: "Ancient stone temple bathed in golden light...",
    },
    {
        gradient: "from-indigo-900/60 via-blue-800/40 to-purple-900/50",
        label: "Scene 2 — Night Sky Panorama",
        overlay: "Stars emerge above the ancient architecture...",
    },
    {
        gradient: "from-emerald-900/60 via-teal-800/40 to-cyan-900/50",
        label: "Scene 3 — Aerial Coastline",
        overlay: "Waves crash against the rocky shoreline...",
    },
    {
        gradient: "from-rose-900/60 via-pink-800/40 to-red-900/50",
        label: "Scene 4 — Desert March",
        overlay: "Vast desert landscape stretches to the horizon...",
    },
    {
        gradient: "from-violet-900/60 via-purple-800/40 to-fuchsia-900/50",
        label: "Scene 5 — Twilight Silhouette",
        overlay: "Temple rises majestically against the purple sky...",
    },
];

interface AnimatedVideoPreviewProps {
    size?: "sm" | "md" | "lg";
    showControls?: boolean;
    className?: string;
}

export default function AnimatedVideoPreview({
    size = "md",
    showControls = true,
    className = "",
}: AnimatedVideoPreviewProps) {
    const [currentScene, setCurrentScene] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!isPlaying) return;

        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    setCurrentScene((s) => (s + 1) % scenes.length);
                    return 0;
                }
                return prev + 2;
            });
        }, 60);

        return () => clearInterval(progressInterval);
    }, [isPlaying]);

    const scene = scenes[currentScene];

    const sizeClasses = {
        sm: "h-24 rounded-lg",
        md: "aspect-video rounded-xl",
        lg: "aspect-video rounded-2xl",
    };

    return (
        <div
            className={`relative overflow-hidden bg-zinc-900 group cursor-pointer ${sizeClasses[size]} ${className}`}
            onClick={() => setIsPlaying(!isPlaying)}
        >
            {/* Animated background gradient — simulates scene transitions */}
            {scenes.map((s, i) => (
                <div
                    key={i}
                    className={`absolute inset-0 bg-gradient-to-br ${s.gradient} transition-opacity duration-1000 ${i === currentScene ? "opacity-100" : "opacity-0"
                        }`}
                />
            ))}

            {/* Ken Burns zoom effect */}
            <div
                className="absolute inset-0 animate-ken-burns"
                style={{
                    backgroundImage: `radial-gradient(ellipse at ${30 + currentScene * 10}% ${40 + currentScene * 5}%, rgba(255,255,255,0.03) 0%, transparent 60%)`,
                }}
            />

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-white/10 animate-float-particle"
                        style={{
                            left: `${15 + i * 15}%`,
                            animationDelay: `${i * 0.8}s`,
                            animationDuration: `${3 + i * 0.5}s`,
                        }}
                    />
                ))}
            </div>

            {/* Scan line effect */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)]" />

            {/* Scene label */}
            {size !== "sm" && (
                <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className="flex items-center gap-1.5 rounded-md bg-black/50 backdrop-blur-sm px-2.5 py-1">
                        <div className={`w-2 h-2 rounded-full ${isPlaying ? "bg-red-500 animate-pulse" : "bg-zinc-500"}`} />
                        <span className="text-[10px] font-mono text-white/80 uppercase tracking-wider">
                            {isPlaying ? "Live Preview" : "Paused"}
                        </span>
                    </div>
                </div>
            )}

            {/* Scene info overlay */}
            {size !== "sm" && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4">
                    <p className="text-xs font-semibold text-white/90">{scene.label}</p>
                    <p className="text-[11px] text-white/50 mt-0.5 italic">{scene.overlay}</p>
                </div>
            )}

            {/* Play/Pause button */}
            {showControls && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                        {isPlaying ? (
                            <Pause size={18} className="text-white" />
                        ) : (
                            <Play size={18} className="text-white ml-0.5" />
                        )}
                    </div>
                </div>
            )}

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10">
                <div
                    className="h-full bg-accent transition-all duration-100"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Scene dots */}
            {size !== "sm" && (
                <div className="absolute bottom-6 right-4 flex items-center gap-1">
                    {scenes.map((_, i) => (
                        <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentScene ? "bg-accent" : "bg-white/20"
                                }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
