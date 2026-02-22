"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft,
    Download,
    Film,
    Clock,
    Coins,
    Calendar,
    CheckCircle,
    Info,
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import ChapterSection from "@/components/ChapterSection";
import AnimatedVideoPreview from "@/components/AnimatedVideoPreview";
import { MOCK_JOBS, MOCK_STORYBOARD, MOCK_JOB_LOGS } from "@/lib/mock-data";

export default function JobDetailPage() {
    const params = useParams();
    const [activeTab, setActiveTab] = useState("overview");

    const job = MOCK_JOBS.find((j) => j.id === params.id) || MOCK_JOBS[0];

    const tabs = [
        { id: "overview", label: "Overview" },
        { id: "storyboard", label: "Storyboard" },
        { id: "logs", label: "Logs" },
    ];

    return (
        <div className="max-w-5xl">
            {/* Back Link */}
            <Link
                href="/jobs"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-6"
            >
                <ArrowLeft size={16} />
                Back to My Videos
            </Link>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold text-text-primary">{job.title}</h1>
                        <StatusBadge status={job.status} />
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-sm text-text-muted">
                        <span className="flex items-center gap-1"><Calendar size={14} />{job.date}</span>
                        <span className="flex items-center gap-1"><Coins size={14} />{job.creditsUsed} credits</span>
                    </div>
                </div>
                {job.status === "completed" && (
                    <button className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors">
                        <Download size={16} />
                        Download MP4
                    </button>
                )}
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 mb-6 border-b border-border">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${activeTab === tab.id
                            ? "border-accent text-accent"
                            : "border-transparent text-text-secondary hover:text-text-primary"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && (
                <div className="space-y-6">
                    {/* Video Preview */}
                    <AnimatedVideoPreview size="lg" />

                    {/* Stats Cards */}
                    <div className="grid gap-4 sm:grid-cols-4">
                        {[
                            { label: "Duration", value: job.duration, icon: Clock },
                            { label: "Scenes", value: job.scenes.toString(), icon: Film },
                            { label: "Model", value: job.model, icon: Info },
                            { label: "Credits", value: job.creditsUsed.toString(), icon: Coins },
                        ].map((stat) => (
                            <div key={stat.label} className="rounded-xl border border-border bg-card p-4">
                                <div className="flex items-center gap-2 text-text-muted mb-1">
                                    <stat.icon size={14} />
                                    <span className="text-xs">{stat.label}</span>
                                </div>
                                <p className="text-lg font-semibold text-text-primary">{stat.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === "storyboard" && (
                <div className="space-y-4">
                    <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
                        <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
                            Style Anchor
                        </p>
                        <p className="text-sm text-amber-300/80 font-mono">{MOCK_STORYBOARD.style_anchor}</p>
                    </div>
                    {MOCK_STORYBOARD.chapters.map((chapter) => (
                        <ChapterSection key={chapter.id} {...chapter} />
                    ))}
                </div>
            )}

            {activeTab === "logs" && (
                <div className="rounded-xl border border-border bg-card overflow-hidden">
                    <div className="divide-y divide-border">
                        {MOCK_JOB_LOGS.map((log, i) => (
                            <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-surface/50 transition-colors">
                                <span className="font-mono text-xs text-text-muted w-16 flex-shrink-0 pt-0.5">
                                    {log.time}
                                </span>
                                <div className="flex items-center gap-2">
                                    {log.type === "success" ? (
                                        <CheckCircle size={14} className="text-success flex-shrink-0" />
                                    ) : (
                                        <Info size={14} className="text-text-muted flex-shrink-0" />
                                    )}
                                    <span className={`text-sm ${log.type === "success" ? "text-text-primary" : "text-text-secondary"}`}>
                                        {log.event}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
