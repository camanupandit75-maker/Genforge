"use client";

import Link from "next/link";
import { Film, Clock, Coins, CreditCard, PlusCircle, ShoppingCart } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { DASHBOARD_STATS, MOCK_JOBS } from "@/lib/mock-data";

export default function DashboardPage() {
    const stats = DASHBOARD_STATS;

    const creditColor =
        stats.creditsRemaining > 100
            ? "text-success"
            : stats.creditsRemaining > 20
                ? "text-orange-400"
                : "text-error";

    return (
        <div className="max-w-6xl">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
                <p className="mt-1 text-sm text-text-secondary">Welcome back. Here&apos;s your video generation overview.</p>
            </div>

            {/* Stats Row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                {[
                    { label: "Videos Created", value: stats.videosCreated, icon: Film, color: "text-blue-400", bg: "bg-blue-400/10" },
                    { label: "Total Duration", value: stats.totalDuration, icon: Clock, color: "text-purple-400", bg: "bg-purple-400/10" },
                    { label: "Credits Used", value: stats.creditsUsed.toLocaleString(), icon: Coins, color: "text-amber-400", bg: "bg-amber-400/10" },
                    { label: "Credits Remaining", value: stats.creditsRemaining.toLocaleString(), icon: CreditCard, color: creditColor, bg: `${creditColor.replace("text-", "bg-")}/10` },
                ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-border bg-card p-5 hover:border-text-muted transition-colors">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-text-secondary">{stat.label}</span>
                            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.bg}`}>
                                <stat.icon size={18} className={stat.color} />
                            </div>
                        </div>
                        <p className={`mt-2 text-2xl font-bold ${stat.label === "Credits Remaining" ? creditColor : "text-text-primary"}`}>
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3 mb-8">
                <Link
                    href="/create"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
                >
                    <PlusCircle size={16} />
                    Create New Video
                </Link>
                <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
                >
                    <ShoppingCart size={16} />
                    Buy Credits
                </Link>
            </div>

            {/* Recent Jobs */}
            <div>
                <h2 className="text-lg font-semibold text-text-primary mb-4">Recent Jobs</h2>
                <div className="rounded-xl border border-border overflow-hidden">
                    {/* Desktop Table */}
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
                                {MOCK_JOBS.map((job) => (
                                    <tr key={job.id} className="border-b border-border last:border-0 hover:bg-surface/50 transition-colors cursor-pointer">
                                        <td className="px-4 py-3">
                                            <Link href={`/jobs/${job.id}`} className="font-medium text-text-primary hover:text-accent transition-colors">
                                                {job.title}
                                            </Link>
                                            {job.status === "processing" && job.progress && (
                                                <div className="mt-1.5 h-1 w-full max-w-[120px] rounded-full bg-surface overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full bg-accent transition-all"
                                                        style={{ width: `${job.progress}%` }}
                                                    />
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
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Mobile Cards */}
                    <div className="sm:hidden divide-y divide-border">
                        {MOCK_JOBS.map((job) => (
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
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
