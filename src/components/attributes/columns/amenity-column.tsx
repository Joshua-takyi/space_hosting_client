import { useState } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { timeAgo } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";

interface AmenityProps {
    id: string;
    name: string;
    categoryId: string;
    label: string;
    image_url: string;
    is_active: boolean;
    sort_order: number;
    created_at: string;
}
export const amenityColumn: ColumnDef<AmenityProps>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                // checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} aria-label="Select row" />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "name",
    },
    {
        accessorKey: "image_url",
        cell: ({ row }) => {
            const url = row.original.image_url;
            return <img src={url} alt={row.original.name} className="w-12 h-12 object-cover" />;
        },
    },
    {
        accessorKey: "sort_order",
    },
    {
        accessorKey: "created_at",
        cell: ({ row }) => timeAgo(row.original.created_at),
    },
    {
        accessorKey: "actions",
    },
];

function AmenityActions({ amenityId }: { amenityId: string }) {
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    // const {mutate: deleteAmenity} = useDeleteAmenity()
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>⋯
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setIsDeleteDialogOpen(true)}>Delete</DropdownMenuItem>
                    <DropdownMenuItem>Update</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            {/* <ConfirmDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                title="Delete amenity"
                description="Are you sure you want to delete this amenity?"
                onConfirm={() => deleteAmenity(amenityId)}
            /> */}
        </>
    );
}
