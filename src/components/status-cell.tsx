import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type StatusVariant = "success" | "warning" | "danger" | "info" | "gray" | "primary" | "secondary" | "amber" | "cool" | "accent" | "neutral";

interface StatusCellProps {
    status: string;
    label?: string;
    variant?: "solid" | "soft" | "outline" | "dot";
    className?: string;
    maxChar?: number;
}

const statusMap: Record<string, { color: StatusVariant; label: string }> = {
    // Clearance Statuses
    processing: { color: "info", label: "Processing" },
    pending_review: { color: "cool", label: "Pending Review" },
    complete: { color: "success", label: "Complete" },
    awaiting_payment: { color: "amber", label: "Awaiting Payment" },
    cancelled: { color: "danger", label: "Cancelled" },
    on_hold: { color: "gray", label: "On Hold" },
    // User Statuses
    active: { color: "success", label: "Active" },
    inactive: { color: "danger", label: "Inactive" },
    pending: { color: "warning", label: "Pending" },
    suspended: { color: "danger", label: "Suspended" },

    // Verification Statuses
    verified: { color: "success", label: "Verified" },
    unverified: { color: "danger", label: "Unverified" },
    pending_verification: { color: "warning", label: "Pending Verification" },
    approved: { color: "success", label: "Approved" },
    rejected: { color: "danger", label: "Rejected" },
    expired: { color: "danger", label: "Expired" },
    sent: { color: "primary", label: "Sent" },
    paid: { color: "success", label: "Paid" },
    unpaid: { color: "danger", label: "unpaid" },
    draft: { color: "gray", label: "Draft" },
    approved_by_customer: { color: "success", label: "Approved by Customer" },
    // Deliver company
    preferred: { color: "success", label: "Preferred" },
    not_preferred: { color: "danger", label: "Not Preferred" },

    // Permission Exceptions
    grant: { color: "success", label: "Grant" },
    revoke: { color: "danger", label: "Revoke" },
    actor_role: { color: "info", label: "Actor Role" },
    admin: { color: "primary", label: "Admin" },
    host: { color: "info", label: "Host" },
    failed: { color: "danger", label: "Failed" },
    user: { color: "warning", label: "User" },
};

export function StatusCell({ status, label, variant = "soft", className, maxChar = 20 }: StatusCellProps) {
    const statusLower = status.toLowerCase();

    // Exact match first
    let config = statusMap[statusLower];

    // If no exact match, try partial match (important for activity types like 'clearance_created')
    if (!config) {
        const entry = Object.entries(statusMap).find(([key]) => statusLower.includes(key));
        if (entry) {
            config = entry[1];
        }
    }

    // Fallback to default
    const finalConfig = config || { color: "gray" as StatusVariant, label: status };
    const fullLabel = label || finalConfig.label;

    // Truncate if personal label is too long
    const displayLabel = maxChar && fullLabel.length > maxChar ? `${fullLabel.substring(0, maxChar)}...` : fullLabel;

    return (
        <Badge
            variant={variant}
            color={finalConfig.color}
            size="xs"
            rounded="md"
            title={fullLabel.length > (maxChar || 0) ? fullLabel : undefined}
            className={cn("font-semibold capitalize px-2 py-0.5 h-auto min-w-[100px] w-fit justify-center whitespace-nowrap", className)}
        >
            {displayLabel}
        </Badge>
    );
}
