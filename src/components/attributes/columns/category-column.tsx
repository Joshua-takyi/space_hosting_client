import { useState } from "react";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useDeleteCategory } from "@/hooks";
import { timeAgo } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";
import Loader from "@/components/loader";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface CategoryColumn {
    name: string;
    label: string;
    sort_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export const CategoryColumns = (id: string): ColumnDef<CategoryColumn>[] => [
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "label",
        header: "Label",
    },
    // {
    //     accessorKey: "icon_name",
    //     header: "Icon Name",
    // },
    {
        accessorKey: "sort_order",
        header: "Sort Order",
    },
    {
        accessorKey: "is_active",
        header: "Is Active",
    },
    {
        accessorKey: "created_at",
        header: "Created At",
        cell: ({ row }) => timeAgo(row.original.created_at),
    },
    {
        accessorKey: "updated_at",
        header: "Updated At",
        cell: ({ row }) => timeAgo(row.original.updated_at),
    },
    {
        id: "actions",
        header: "Actions",
        cell: () => <CategoryActions id={id} />,
    },
];

function CategoryActions({ id }: { id: string }) {
    const [isDeleteDialog, setIsDeleteDialogOpen] = useState(false);
    const { mutate: deleteCategory, isPending: deletePending } = useDeleteCategory();
    const queryClient = useQueryClient();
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
                    <DropdownMenuItem onClick={() => setIsDeleteDialogOpen(true)}>Update</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmDialog
                title="Are you sure you want to delete this category?"
                open={isDeleteDialog}
                variant="destructive"
                onOpenChange={setIsDeleteDialogOpen}
                loadingMsg={<Loader />}
                onConfirm={() =>
                    deleteCategory(id, {
                        onSuccess: () => {
                            toast.success("Category deleted successfully");
                            setIsDeleteDialogOpen(false);
                            queryClient.invalidateQueries({ queryKey: ["categories"] });
                        },
                        onError: (error) => {
                            toast.error(error.message || "Failed to delete category");
                            setIsDeleteDialogOpen(false);
                        },
                    })
                }
                isLoading={deletePending}
            />
        </>
    );
}
