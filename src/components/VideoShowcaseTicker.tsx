"use client";

import { Film, Clock, Sparkles } from "lucide-react";

const showcase = [
    { title: "Somnath Temple Documentary", duration: "3:24", model: "Kling 2.6", scenes: 34 },
    { title: "History of Indian Railways", duration: "5:10", model: "Veo 3.1", scenes: 51 },
    { title: "Yoga for Beginners", duration: "2:45", model: "Flux + KB", scenes: 28 },
    { title: "Rajasthan Travel Vlog", duration: "4:02", model: "Wan 2.1", scenes: 40 },
    { title: "Indian Startup Ecosystem", duration: "6:30", model: "Kling 2.6", scenes: 65 },
    { title: "Kerala Backwaters Guide", duration: "3:50", model: "Veo 3.1", scenes: 38 },
    { title: "Mughal Architecture", duration: "4:15", model: "Kling 2.6", scenes: 43 },
    { title: "Street Food of Delhi", duration: "2:20", model: "Flux + KB", scenes: 24 },
];

const gradients = [
    "from-amber-900/40 to-orange-900/40",
    "from-indigo-900/40 to-blue-900/40",
    "from-emerald-900/40 to-teal-900/40",
    "from-rose-900/40 to-pink-900/40",
    "from-violet-900/40 to-purple-900/40",
    "from-cyan-900/40 to-sky-900/40",
    "from-lime-900/40 to-green-900/40",
    "from-fuchsia-900/40 to-pink-900/40",
];

export default function VideoShowcaseTicker() {
    // Double the items for seamless loop
    const items = [...showcase, ...showcase];

    return (
        <section className="border-t border-border bg-surface/50 py-6 overflow-hidden">
            <div className="flex items-center gap-2 justify-center mb-4">
                <Sparkles size={14} className="text-accent" />
                <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
                    Recently generated on GenForge
                </span>
            </div>
            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background z-10" />

                <div className="flex animate-marquee gap-4 w-max">
                    {items.map((item, i) => (
                        <div
                            key={`${item.title}-${i}`}
                            className="flex-shrink-0 w-64 rounded-xl border border-border bg-card overflow-hidden hover:border-text-muted transition-all hover:-translate-y-0.5 group"
                        >
                            {/* Mini video preview */}
                            <div className={`h-20 bg-gradient-to-br ${gradients[i % gradients.length]} relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.04)_2px,rgba(0,0,0,0.04)_4px)]" />
                                <div className="absolute top-2 left-2 flex items-center gap-1 rounded bg-black/40 backdrop-blur-sm px-1.5 py-0.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-[9px] text-white/70 font-mono">{item.duration}</span>
                                </div>
                            </div>
                            <div className="p-3">
                                <h4 className="text-xs font-semibold text-text-primary truncate group-hover:text-accent transition-colors">
                                    {item.title}
                                </h4>
                                <div className="mt-1.5 flex items-center gap-2 text-[10px] text-text-muted">
                                    <span className="flex items-center gap-0.5"><Film size={10} />{item.scenes} scenes</span>
                                    <span>·</span>
                                    <span className="flex items-center gap-0.5"><Clock size={10} />{item.model}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
