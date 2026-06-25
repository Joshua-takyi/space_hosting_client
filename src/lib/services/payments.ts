import { apiClient } from "@/lib/api/client";
import type {
    InitializePaymentRequest,
    InitializePaymentResponse,
    TransactionResponse,
    PaginatedResponse,
    PaginationQuery,
    PayoutAccountResponse,
    SavePayoutAccountRequest,
    PayoutResponse,
    PayoutSummaryResponse,
    AdminPayoutResponse,
    AdminUpdatePayoutStatusRequest,
} from "@/types";

export async function initializePayment(data: InitializePaymentRequest): Promise<InitializePaymentResponse> {
    const res = await apiClient.post<InitializePaymentResponse>("/api/v1/payments/initialize", data);
    return res.data;
}

export async function verifyPayment(reference: string): Promise<TransactionResponse> {
    const res = await apiClient.get<TransactionResponse>(`/api/v1/payments/verify/${reference}`);
    return res.data;
}

export async function listMyTransactions(params?: PaginationQuery): Promise<PaginatedResponse<TransactionResponse>> {
    const res = await apiClient.get<PaginatedResponse<TransactionResponse>>("/api/v1/payments/transactions", { params });
    return res.data;
}

export async function getPayoutAccount(): Promise<PayoutAccountResponse> {
    const res = await apiClient.get<PayoutAccountResponse>("/api/v1/host/payout-account");
    return res.data;
}

export async function savePayoutAccount(data: SavePayoutAccountRequest): Promise<PayoutAccountResponse> {
    const res = await apiClient.put<PayoutAccountResponse>("/api/v1/host/payout-account", data);
    return res.data;
}

export async function listHostPayouts(page = 1, pageSize = 20): Promise<PaginatedResponse<PayoutResponse>> {
    const res = await apiClient.get<PaginatedResponse<PayoutResponse>>("/api/v1/host/payouts", {
        params: { page, page_size: pageSize },
    });
    return res.data;
}

export async function getPayoutSummary(): Promise<PayoutSummaryResponse> {
    const res = await apiClient.get<PayoutSummaryResponse>("/api/v1/host/payouts/summary");
    return res.data;
}

export async function adminListPayouts(status = "", page = 1, pageSize = 20): Promise<PaginatedResponse<AdminPayoutResponse>> {
    const res = await apiClient.get<PaginatedResponse<AdminPayoutResponse>>("/api/v1/admin/payouts", {
        params: { status: status || undefined, page, page_size: pageSize },
    });
    return res.data;
}

export async function adminUpdatePayoutStatus(id: string, data: AdminUpdatePayoutStatusRequest): Promise<AdminPayoutResponse> {
    const res = await apiClient.patch<AdminPayoutResponse>(`/api/v1/admin/payouts/${id}/status`, data);
    return res.data;
}

export async function adminProcessDuePayouts(): Promise<{ processed: number }> {
    const res = await apiClient.post<{ processed: number }>("/api/v1/admin/payouts/process-due");
    return res.data;
}
