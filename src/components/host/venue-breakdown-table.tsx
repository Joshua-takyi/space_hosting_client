"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/admin/data-table";
import { cn } from "@/lib/utils";
import type { HostVenueBreakdownResponse } from "@/types";

const STATUS_STYLES: Record<string, string> = {
    active: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
    draft: "bg-slate-100 text-slate-600 dark:bg-slate-900/20 dark:text-slate-400",
    suspended: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
};

interface VenueBreakdownTableProps {
    data: HostVenueBreakdownResponse[];
    isLoading?: boolean;
    error?: unknown;
    onRetry?: () => void;
}

/** Per-venue performance table — revenue, bookings, views & rating side by side. */
export function VenueBreakdownTable({ data, isLoading, error, onRetry }: VenueBreakdownTableProps) {
    const columns = useMemo<ColumnDef<HostVenueBreakdownResponse>[]>(
        () => [
            {
                accessorKey: "name",
                header: "Venue",
                cell: ({ row }) => <span className="font-medium block truncate max-w-[220px]">{row.original.name}</span>,
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => (
                    <Badge className={cn("text-xs border-0 capitalize", STATUS_STYLES[row.original.status] ?? STATUS_STYLES.draft)}>
                        {row.original.status || "draft"}
                    </Badge>
                ),
            },
            {
                accessorKey: "views",
                header: "Views",
                cell: ({ row }) => <span className="tabular-nums text-muted-foreground">{row.original.views.toLocaleString()}</span>,
            },
            {
                accessorKey: "bookings",
                header: "Bookings",
                cell: ({ row }) => <span className="tabular-nums">{row.original.bookings.toLocaleString()}</span>,
            },
            {
                accessorKey: "revenue",
                header: "Revenue",
                cell: ({ row }) => <span className="tabular-nums font-medium">GHS {row.original.revenue.toLocaleString()}</span>,
            },
            {
                accessorKey: "average_rating",
                header: "Rating",
                cell: ({ row }) => {
                    const { average_rating: rating, review_count: count } = row.original;
                    if (count === 0) return <span className="text-muted-foreground">—</span>;
                    return (
                        <span className="inline-flex items-center gap-1 tabular-nums">
                            {rating.toFixed(1)}
                            <HugeiconsIcon icon={StarIcon} size={13} className="text-amber-500" />
                            <span className="text-muted-foreground">({count.toLocaleString()})</span>
                        </span>
                    );
                },
            },
        ],
        [],
    );

    return (
        <DataTable
            columns={columns}
            data={data}
            isLoading={isLoading}
            error={error}
            onRetry={onRetry}
            errorTitle="Couldn't load venue performance"
            emptyMessage="No venues yet."
        />
    );
}
