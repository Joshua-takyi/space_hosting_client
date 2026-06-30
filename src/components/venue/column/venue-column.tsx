import { ConfirmDialog } from "@/components/confirm-dialog";
import { StatusCell } from "@/components/status-cell";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAdminUpdateVenueStatus } from "@/hooks";
import { formatPrice } from "@/lib/utils";
import { type VenueStatus, type VenueResponse } from "@/types";
import type { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import { toast } from "sonner";

export const venueColumns: ColumnDef<VenueResponse>[] = [
    {
        accessorKey: "name",
        header: "Venue Name",
        cell: ({ row }) => <div className="font-medium truncate max-w-[180px]">{row.getValue("name")}</div>,
    },
    {
        accessorKey: "host_name",
        header: "Host",
        cell: ({ row }) => <span className="truncate max-w-[140px]">{row.getValue("host_name")}</span>,
    },
    {
        accessorKey: "city",
        header: "City",
    },
    {
        accessorKey: "capacity",
        header: "Capacity",
        cell: ({ row }) => <span className="tabular-nums">{row.getValue<number>("capacity").toLocaleString()}</span>,
    },
    {
        accessorKey: "price_per_hour",
        header: "Price / hr",
        cell: ({ row }) => {
            const price = row.getValue<number>("price_per_hour");
            return <span className="tabular-nums whitespace-nowrap">{formatPrice(price)}</span>;
        },
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusCell status={row.original.status} />,
    },
    {
        accessorKey: "is_verified",
        header: "Verified",
        cell: ({ row }) => {
            const verified = row.getValue<boolean>("is_verified");
            return verified ? (
                <span className="text-emerald-600 text-xs font-medium">✓ Verified</span>
            ) : (
                <span className="text-muted-foreground text-xs">—</span>
            );
        },
    },
    {
        accessorKey: "booking_count",
        header: "Bookings",
        cell: ({ row }) => <span className="tabular-nums">{row.getValue<number>("booking_count")}</span>,
    },
    {
        accessorKey: "view_count",
        header: "Views",
        cell: ({ row }) => <span className="tabular-nums">{row.getValue<number>("view_count")}</span>,
    },
    {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => <VenueActions row={row.original} />,
    },
];

function VenueActions({ row }: { row: VenueResponse }) {
    const [statusType, setStatusType] = useState<VenueStatus>(row.status);
    const [isOpen, setIsOpen] = useState(false);
    const { mutate, isPending } = useAdminUpdateVenueStatus();

    const activateVenue = () => {
        setStatusType("active");
        setIsOpen(true);
    };

    const suspendVenue = () => {
        setStatusType("suspended");
        setIsOpen(true);
    };

    const draftVenue = () => {
        setStatusType("draft");
        setIsOpen(true);
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <Button className="sr-only"> Open</Button> <span> ...</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={activateVenue}>Activate</DropdownMenuItem>
                    <DropdownMenuItem onClick={suspendVenue}>Suspend</DropdownMenuItem>
                    <DropdownMenuItem onClick={draftVenue}>Draft</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmDialog
                open={isOpen}
                onOpenChange={setIsOpen}
                title={`Are you sure you want to ${statusType} this venue?`}
                description=""
                isLoading={isPending}
                onConfirm={() => {
                    mutate(
                        {
                            id: row.id,
                            status: statusType,
                        },
                        {
                            onSuccess: () => {
                                toast.success(`${statusType} the venue successfully.`);
                                setIsOpen(false);
                            },
                            onError: () => {
                                toast.error(`Failed to ${statusType} the venue.`);
                                setIsOpen(false);
                            },
                        },
                    );
                }}
            />
        </>
    );
}
