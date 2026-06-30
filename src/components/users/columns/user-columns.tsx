import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusCell } from "@/components/status-cell";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { useState } from "react";
import type { UserRole } from "@/types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { formatPrice } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAdminUpdateUserRole, useAdminDeleteUser, useAdminSetUserActive } from "@/hooks";
import { toast } from "sonner";

interface UserColumnProps {
    id: string;
    email: string;
    full_name: string;
    is_active: boolean;
    role: UserRole;
    is_verified: boolean;
    created_at: string;
    total_spent: number;
}

function getInitials(name: string) {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

export const userColumns: ColumnDef<UserColumnProps>[] = [
    {
        accessorKey: "full_name",
        header: "User",
        cell: ({ row }) => {
            const { full_name, email } = row.original;
            return (
                <div className="flex items-center gap-3">
                    <Avatar className="size-8 shrink-0">
                        <AvatarFallback className="text-xs">{getInitials(full_name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col min-w-0">
                        <span className="text-sm font-medium text-foreground truncate">{full_name}</span>
                        <span className="text-xs text-muted-foreground truncate">{email}</span>
                    </div>
                </div>
            );
        },
    },
    {
        accessorKey: "role",
        header: "Role",
        cell: ({ row }) => <AdminUpdateRole id={row.original.id} currentRole={row.original.role} />,
    },
    {
        accessorKey: "is_verified",
        header: "Verified",
        cell: ({ row }) => <StatusCell status={row.original.is_verified ? "verified" : "unverified"} />,
    },
    {
        accessorKey: "is_active",
        header: "Status",
        cell: ({ row }) => <StatusCell status={row.original.is_active ? "active" : "inactive"} />,
    },
    {
        accessorKey: "total_spent",
        header: "Total Spent",
        cell: ({ row }) => formatPrice(row.original.total_spent),
    },
    {
        accessorKey: "created_at",
        header: "Joined",
        cell: ({ row }) => (
            <div className="flex flex-col">
                <span className="text-sm text-foreground">{format(new Date(row.original.created_at), "MMM d, yyyy")}</span>
                <span className="text-xs text-muted-foreground">{format(new Date(row.original.created_at), "h:mm a")}</span>
            </div>
        ),
    },
    {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => <UserActions user_id={row.original.id} user={row.original} />,
    },
];

function UserActions({ user_id, user }: { user_id: string; user: UserColumnProps }) {
    const [confirmState, setConfirmState] = useState<{
        title: string;
        description?: string;
        confirmLabel: string;
        variant?: "default" | "destructive";
        mutation: () => void;
    } | null>(null);
    const { mutate: deleteUser, isPending: isDeleting } = useAdminDeleteUser();
    const { mutate: setActive, isPending: isUpdatingActive } = useAdminSetUserActive();

    const isMutating = isDeleting || isUpdatingActive;

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>⋯
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem
                        onClick={() =>
                            setConfirmState({
                                title: user.is_active ? `Suspend ${user.full_name}?` : `Activate ${user.full_name}?`,
                                description: user.is_active
                                    ? "They will be signed out and won't be able to log in until reactivated."
                                    : "They will regain access to their account.",
                                confirmLabel: user.is_active ? "Suspend" : "Activate",
                                variant: user.is_active ? "destructive" : "default",
                                mutation: () =>
                                    setActive(
                                        { id: user_id, data: { is_active: !user.is_active } },
                                        {
                                            onSuccess: () => {
                                                toast.success(user.is_active ? "User suspended" : "User activated");
                                                setConfirmState(null);
                                            },
                                            onError: () => toast.error("Failed to update user"),
                                        },
                                    ),
                            })
                        }
                        disabled={isMutating}
                    >
                        {user.is_active ? "Suspend" : "Activate"}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() =>
                            setConfirmState({
                                title: `Delete ${user.full_name}'s account?`,
                                description: "This permanently removes the account and all associated data.",
                                confirmLabel: "Delete",
                                variant: "destructive",
                                mutation: () =>
                                    deleteUser(user_id, {
                                        onSuccess: () => {
                                            toast.success("User deleted");
                                            setConfirmState(null);
                                        },
                                        onError: () => toast.error("Failed to delete user"),
                                    }),
                            })
                        }
                        disabled={isMutating}
                        className="text-destructive focus:text-destructive"
                    >
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <ConfirmDialog
                open={!!confirmState}
                onOpenChange={(open) => !open && setConfirmState(null)}
                title={confirmState?.title ?? ""}
                description={confirmState?.description}
                confirmLabel={confirmState?.confirmLabel}
                variant={confirmState?.variant}
                onConfirm={() => confirmState?.mutation()}
                isLoading={isMutating}
            />
        </>
    );
}

function AdminUpdateRole({ id, currentRole }: { id: string; currentRole: UserRole }) {
    const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
    const { mutate: updateRole, isPending } = useAdminUpdateUserRole();

    return (
        <>
            <Select
                value={currentRole}
                onValueChange={(v) => setPendingRole(v as UserRole)}
            >
                <SelectTrigger className="w-28 h-8" disabled={isPending}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="host">Host</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
            </Select>
            <ConfirmDialog
                open={!!pendingRole}
                onOpenChange={(open) => !open && setPendingRole(null)}
                title={`Change role to "${pendingRole}"?`}
                confirmLabel="Change role"
                onConfirm={() => {
                    if (!pendingRole) return;
                    updateRole(
                        { id, data: { role: pendingRole } },
                        {
                            onSuccess: () => {
                                toast.success(`Role updated to ${pendingRole}`);
                                setPendingRole(null);
                            },
                            onError: () => toast.error("Failed to update role"),
                        },
                    );
                }}
                isLoading={isPending}
            />
        </>
    );
}
