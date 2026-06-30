import { ConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAdminUpdateReview } from "@/hooks";
import type { ReviewResponse } from "@/types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { useState } from "react";
import { toast } from "sonner";

export const RevueColumn: ColumnDef<ReviewResponse>[] = [
    {
        accessorKey: "venue_name",
        header: "Venue",
    },
    {
        accessorKey: "reviewer_name",
        header: "Reviewer",
    },
    {
        accessorKey: "rating",
        header: "Rating",
    },
    {
        accessorKey: "comment",
        header: "Review",
    },
    {
        accessorKey: "created_at",
        header: "Date",
        cell: ({ row }) => format(new Date(row.original.created_at), "MMMM dd, yyyy"),
    },
    {
        id: "actions",
        header: "Action",
        cell: ({ row }) => <ReviewAction data={row.original} />,
    },
];

function ReviewAction({ data }: { data: ReviewResponse }) {
    const [open, setIsOpen] = useState(false);
    const { mutate, isPending } = useAdminUpdateReview(data.id);
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <Button variant="ghost" className="sr-only">
                        Action
                    </Button>
                    <div className="cursor-pointer">...</div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center">
                    <DropdownMenuItem onClick={() => setIsOpen(true)}>{data.is_visible ? "Deactivate" : "Activate"}</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmDialog
                onOpenChange={setIsOpen}
                open={open}
                title={`Are you sure you want to ${data.is_visible ? "deactivate" : "activate"} this review?`}
                description=""
                onConfirm={() =>
                    mutate(data.is_visible === true ? false : true, {
                        onSuccess: () => {
                            toast.success("Review updated successfully");
                            setIsOpen(false);
                        },
                        onError: (error) => {
                            toast.error(error.message);
                        },
                    })
                }
                isLoading={isPending}
            />
        </>
    );
}
