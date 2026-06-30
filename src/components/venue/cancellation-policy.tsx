import { HugeiconsIcon } from "@hugeicons/react";
import { PolicyIcon } from "@hugeicons/core-free-icons";
import type { VenueResponse } from "@/types";
import { cn } from "@/lib/utils";

const POLICIES: Record<string, { label: string; description: string; color: string }> = {
    flexible: {
        label: "Flexible",
        color: "text-green-600 bg-green-500/10",
        description: "Full refund if cancelled at least 24 hours before the event start time.",
    },
    moderate: {
        label: "Moderate",
        color: "text-yellow-600 bg-yellow-500/10",
        description: "Full refund if cancelled at least 5 days before the event. 50% refund after that.",
    },
    strict: {
        label: "Strict",
        color: "text-red-600 bg-red-500/10",
        description: "50% refund if cancelled at least 7 days before the event. No refund after that.",
    },
    non_refundable: {
        label: "Non-refundable",
        color: "text-red-700 bg-red-600/10",
        description: "No refund available for cancellations.",
    },
};

export default function CancellationPolicy({ venue }: { venue: VenueResponse }) {
    const policy = POLICIES[venue.cancellation_policy] ?? POLICIES.flexible;

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">Cancellation policy</h2>
            <div className="flex items-start gap-3 rounded-xl border px-4 py-3">
                <HugeiconsIcon icon={PolicyIcon} size={18} className="shrink-0 mt-0.5 text-muted-foreground" />
                <div className="space-y-1">
                    <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-xs font-medium", policy.color)}>{policy.label}</span>
                    <p className="text-sm text-muted-foreground">{policy.description}</p>
                </div>
            </div>
        </section>
    );
}
