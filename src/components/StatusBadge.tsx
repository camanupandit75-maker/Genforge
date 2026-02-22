import type { JobStatus } from "@/lib/mock-data";

const statusConfig: Record<JobStatus, { label: string; classes: string }> = {
    completed: { label: "Completed", classes: "bg-success/10 text-success" },
    processing: { label: "Processing", classes: "bg-orange-500/10 text-orange-400" },
    queued: { label: "Queued", classes: "bg-zinc-700/30 text-text-secondary" },
    failed: { label: "Failed", classes: "bg-error/10 text-error" },
};

export default function StatusBadge({ status }: { status: JobStatus }) {
    const config = statusConfig[status];
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${config.classes}`}>
            {status === "processing" && (
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
            )}
            {config.label}
        </span>
    );
}
