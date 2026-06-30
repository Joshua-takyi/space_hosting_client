import { ConfirmDialog } from "@/components/confirm-dialog";
import { StatusCell } from "@/components/status-cell";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAdminUpdatePayoutStatus } from "@/hooks";
import type { PayoutResponse } from "@/types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { useState } from "react";
import { toast } from "sonner";

export const PayoutColumns: ColumnDef<PayoutResponse>[] = [
    {
        id: "select",
        // header: ({ table }) => (
        //     <Checkbox
        //         checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
        //         onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        //         aria-label="Select all"
        //     />
        // ),
        cell: ({ row }) => (
            <Checkbox checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} aria-label="Select row" />
        ),
        size: 40,
    },
    {
        id: "id",
        header: "#",
        cell: ({ row }) => <span className="text-muted-foreground text-sm">{row.index + 1}</span>,
        size: 40,
    },
    {
        header: "Venue Info",
        columns: [
            {
                accessorKey: "venue_name",
                header: "Venue",
                cell: ({ row }) => <span className="font-medium max-w-[180px] truncate block">{row.original.venue_name}</span>,
                size: 200,
            },
            {
                accessorKey: "host_name",
                header: "Host",
                cell: ({ row }) => <span className="text-muted-foreground capitalize">{row.original.host_name}</span>,
                size: 140,
            },
        ],
    },
    {
        header: "Financials",
        columns: [
            {
                accessorKey: "amount",
                header: "Amount",
                cell: ({ row }) => (
                    <div className="space-y-0.5">
                        <span className="font-semibold tabular-nums">
                            {row.original.currency} {row.original.amount.toLocaleString()}
                        </span>
                        <p className="text-xs text-muted-foreground tabular-nums">
                            Fee: {row.original.currency} {row.original.commission_amount.toLocaleString()}
                        </p>
                    </div>
                ),
                size: 140,
            },
            {
                accessorKey: "net_amount",
                header: "Net Payout",
                cell: ({ row }) => {
                    const net = row.original.amount - row.original.commission_amount;
                    return (
                        <span className="font-medium tabular-nums">
                            {row.original.currency} {net.toLocaleString()}
                        </span>
                    );
                },
                size: 130,
            },
        ],
    },
    {
        header: "Status",
        columns: [
            {
                accessorKey: "status",
                header: "State",
                cell: ({ row }) => (
                    <div className="space-y-0.5">
                        <StatusCell status={row.original.status} />
                        {row.original.failure_reason && (
                            <p className="text-[11px] text-destructive max-w-[200px] truncate block" title={row.original.failure_reason}>
                                {row.original.failure_reason}
                            </p>
                        )}
                    </div>
                ),
                size: 180,
            },
            {
                accessorKey: "eligible_at",
                header: "Eligible",
                cell: ({ row }) =>
                    row.original.eligible_at ? (
                        <span className="text-sm text-muted-foreground">{format(new Date(row.original.eligible_at), "MMM dd, yyyy")}</span>
                    ) : (
                        <span className="text-muted-foreground">—</span>
                    ),
                size: 120,
            },
        ],
    },
    {
        accessorKey: "created_at",
        header: "Created",
        cell: ({ row }) => (
            <span className="text-sm text-muted-foreground whitespace-nowrap">{format(new Date(row.original.created_at), "MMM dd, yyyy")}</span>
        ),
        size: 120,
    },
    {
        id: "actions",
        header: "",
        cell: ({ row }) => <PayoutActions row={row.original} />,
        size: 48,
    },
];

function PayoutActions({ row }: { row: PayoutResponse }) {
    const [isOpen, setIsOpen] = useState(false);
    const { mutate, isPending } = useAdminUpdatePayoutStatus();
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button
                        className="inline-flex items-center justify-center h-8 w-8 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Actions"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="12" cy="5" r="1" />
                            <circle cx="12" cy="19" r="1" />
                        </svg>
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setIsOpen(true)}>Cancel Payout</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmDialog
                key={String(isOpen)}
                open={isOpen}
                onOpenChange={setIsOpen}
                title="Cancel Payout"
                description="Are you sure you want to cancel this payout?"
                confirmLabel="Cancel Payout"
                variant="destructive"
                textarea={{
                    label: "Reason for cancellation",
                    placeholder: "Enter a reason...",
                }}
                onConfirm={(reason) => {
                    if (!reason) {
                        toast.info("Please enter a reason");
                        return;
                    }
                    mutate(
                        { id: row.id, data: { status: "cancelled", note: reason } },
                        {
                            onSuccess: () => {
                                toast.success("Payout cancelled");
                                setIsOpen(false);
                            },
                            onError: () => toast.error("Failed to cancel payout"),
                        },
                    );
                }}
            />
        </>
    );
}
