import { ConfirmDialog } from "@/components/confirm-dialog";
import { StatusCell } from "@/components/status-cell";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { useState } from "react";

interface BookingsProps {
    id: string;
    status: string;
    event_type: string;
    start_time: string;
    end_time: string;
    guests: number;
    total_price: number;
    currency: string;
    created_at: string;
    venue_name: string;
    guest_name: string;
    host_name: string;
}

export const bookingsColumn: ColumnDef<BookingsProps>[] = [
    {
        accessorKey: "venue_name",
        header: "Venue",
    },
    {
        accessorKey: "guest_name",
        header: "Guest",
    },
    {
        accessorKey: "host_name",
        header: "Host",
    },
    // {
    //     accessorKey: "event_type",
    //     header: "Event Type",
    // },
    {
        accessorKey: "start_time",
        header: "Start",
        cell: ({ row }) => format(new Date(row.original.start_time), "MMM d, yyyy · h:mm a"),
    },
    {
        accessorKey: "end_time",
        header: "End",
        cell: ({ row }) => format(new Date(row.original.end_time), "MMM d, yyyy · h:mm a"),
    },
    {
        accessorKey: "guests",
        header: "Guests",
    },
    {
        accessorKey: "total_price",
        header: "Total",
        cell: ({ row }) =>
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: row.original.currency,
            }).format(row.original.total_price),
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <StatusCell status={row.original.status} variant="soft" />,
    },
    {
        accessorKey: "created_at",
        header: "Booked On",
        cell: ({ row }) => format(new Date(row.original.created_at), "MMM d, yyyy"),
    },
    {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => <BookingsActions bookingId={row.original.id} />,
    },
];

function BookingsActions({ bookingId }: { bookingId: string }) {
    const [isDeleteDialog, setIsDeleteDialog] = useState(false);
    // const {mutate: deleteBooking} = useDeleteBooking()

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>⋯
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setIsDeleteDialog(true)}>Delete</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmDialog
                open={isDeleteDialog}
                onOpenChange={setIsDeleteDialog}
                onConfirm={() => setIsDeleteDialog(false)}
                title="Delete"
                variant="destructive"
                description="Are you sure you want to delete this booking?"
            />
        </>
    );
}
