import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    initializePayment,
    verifyPayment,
    listMyTransactions,
    getPayoutAccount,
    savePayoutAccount,
    listHostPayouts,
    getPayoutSummary,
    adminListPayouts,
    adminUpdatePayoutStatus,
    adminProcessDuePayouts,
} from "@/lib/services/payments";
import { useAuthStore } from "@/store/auth-store";
import type { AdminUpdatePayoutStatusRequest, InitializePaymentRequest, PaginationQuery, SavePayoutAccountRequest } from "@/types";

export function useInitializePayment() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: InitializePaymentRequest) => initializePayment(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
        },
    });
}

export function useVerifyPayment() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (reference: string) => verifyPayment(reference),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
        },
    });
}

export function useMyTransactions(params?: PaginationQuery) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["transactions", "my", params],
        queryFn: () => listMyTransactions(params),
        enabled: !!user,
    });
}

export function usePayoutAccount() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["host", "payout-account"],
        queryFn: getPayoutAccount,
        enabled: !!user && (user.role === "host" || user.role === "admin"),
        retry: false, // 404 just means it hasn't been set up yet
    });
}

export function useSavePayoutAccount() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: SavePayoutAccountRequest) => savePayoutAccount(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["host", "payout-account"] });
            queryClient.invalidateQueries({ queryKey: ["host", "payouts"] });
        },
    });
}

export function useHostPayouts(page = 1, pageSize = 20) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["host", "payouts", page, pageSize],
        queryFn: () => listHostPayouts(page, pageSize),
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

export function usePayoutSummary() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["host", "payouts", "summary"],
        queryFn: getPayoutSummary,
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

export function useAdminPayouts(status = "", page = 1, pageSize = 20) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["admin", "payouts", status, page, pageSize],
        queryFn: () => adminListPayouts(status, page, pageSize),
        enabled: !!user && user.role === "admin",
    });
}

export function useAdminUpdatePayoutStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: AdminUpdatePayoutStatusRequest }) => adminUpdatePayoutStatus(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "payouts"] });
        },
    });
}

export function useAdminProcessDuePayouts() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => adminProcessDuePayouts(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "payouts"] });
        },
    });
}
