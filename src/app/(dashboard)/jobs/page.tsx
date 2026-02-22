"use client";

import Link from "next/link";
import { useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { MOCK_JOBS } from "@/lib/mock-data";

const filters = ["All", "Completed", "Processing", "Failed"] as const;

export default function JobsPage() {
    const [activeFilter, setActiveFilter] = useState<string>("All");

    const filteredJobs = MOCK_JOBS.filter((job) => {
        if (activeFilter === "All") return true;
        return job.status === activeFilter.toLowerCase();
    });

    return (
        <div className="max-w-6xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-text-primary">My Videos</h1>
                <p className="mt-1 text-sm text-text-secondary">All your generated videos in one place.</p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 mb-6 p-1 rounded-lg bg-surface border border-border w-fit">
                {filters.map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${activeFilter === filter
                            ? "bg-accent text-white"
                            : "text-text-secondary hover:text-text-primary"
                            }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="rounded-xl border border-border overflow-hidden">
                <div className="hidden sm:block overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-surface">
                                <th className="px-4 py-3 text-left font-medium text-text-secondary">Title</th>
                                <th className="px-4 py-3 text-center font-medium text-text-secondary">Scenes</th>
                                <th className="px-4 py-3 text-center font-medium text-text-secondary">Duration</th>
                                <th className="px-4 py-3 text-center font-medium text-text-secondary">Model</th>
                                <th className="px-4 py-3 text-center font-medium text-text-secondary">Status</th>
                                <th className="px-4 py-3 text-center font-medium text-text-secondary">Credits</th>
                                <th className="px-4 py-3 text-right font-medium text-text-secondary">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredJobs.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-4 py-12 text-center text-text-muted">
                                        No videos match this filter.
                                    </td>
                                </tr>
                            ) : (
                                filteredJobs.map((job) => (
                                    <tr key={job.id} className="border-b border-border last:border-0 hover:bg-surface/50 transition-colors cursor-pointer">
                                        <td className="px-4 py-3">
                                            <Link href={`/jobs/${job.id}`} className="font-medium text-text-primary hover:text-accent transition-colors">
                                                {job.title}
                                            </Link>
                                            {job.status === "processing" && job.progress && (
                                                <div className="mt-1.5 h-1 w-full max-w-[120px] rounded-full bg-surface overflow-hidden">
                                                    <div className="h-full rounded-full bg-accent" style={{ width: `${job.progress}%` }} />
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-center text-text-secondary">{job.scenes}</td>
                                        <td className="px-4 py-3 text-center text-text-secondary">{job.duration}</td>
                                        <td className="px-4 py-3 text-center text-text-secondary">{job.model}</td>
                                        <td className="px-4 py-3 text-center"><StatusBadge status={job.status} /></td>
                                        <td className="px-4 py-3 text-center text-text-secondary">{job.creditsUsed || "—"}</td>
                                        <td className="px-4 py-3 text-right text-text-muted">{job.date}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {/* Mobile Cards */}
                <div className="sm:hidden divide-y divide-border">
                    {filteredJobs.length === 0 ? (
                        <div className="p-8 text-center text-text-muted">No videos match this filter.</div>
                    ) : (
                        filteredJobs.map((job) => (
                            <Link key={job.id} href={`/jobs/${job.id}`} className="block p-4 hover:bg-surface/50 transition-colors">
                                <div className="flex items-start justify-between">
                                    <h3 className="font-medium text-text-primary text-sm">{job.title}</h3>
                                    <StatusBadge status={job.status} />
                                </div>
                                <div className="mt-2 flex items-center gap-3 text-xs text-text-muted">
                                    <span>{job.scenes} scenes</span>
                                    <span>·</span>
                                    <span>{job.model}</span>
                                    <span>·</span>
                                    <span>{job.creditsUsed} cr</span>
                                </div>
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
