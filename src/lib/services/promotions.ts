import { apiClient } from "@/lib/api/client";
import type { PromotionResponse, PromotionMetricsResponse, CreatePromotionRequest } from "@/types/promotion.types";
import type { PaginatedResponse, PaginationQuery } from "@/types";

export async function purchasePromotion(data: CreatePromotionRequest): Promise<PromotionResponse> {
    const res = await apiClient.post<PromotionResponse>("/api/v1/promotions", data);
    return res.data;
}

export async function getMyPromotions(params?: PaginationQuery): Promise<PaginatedResponse<PromotionResponse>> {
    const res = await apiClient.get<PaginatedResponse<PromotionResponse>>("/api/v1/promotions/my", { params });
    return res.data;
}

export async function getVenuePromotions(venueId: string, params?: PaginationQuery): Promise<PaginatedResponse<PromotionResponse>> {
    const res = await apiClient.get<PaginatedResponse<PromotionResponse>>(`/api/v1/promotions/venue/${venueId}`, { params });
    return res.data;
}

export async function pausePromotion(id: string): Promise<void> {
    await apiClient.patch(`/api/v1/promotions/${id}/pause`);
}

export async function activatePromotion(id: string): Promise<void> {
    await apiClient.patch(`/api/v1/promotions/${id}/activate`);
}

export async function cancelPromotion(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/promotions/${id}`);
}

export async function getPromotionMetrics(id: string): Promise<PromotionMetricsResponse> {
    const res = await apiClient.get<PromotionMetricsResponse>(`/api/v1/promotions/${id}/metrics`);
    return res.data;
}

export async function adminListPromotions(params?: PaginationQuery): Promise<PaginatedResponse<PromotionResponse>> {
    const res = await apiClient.get<PaginatedResponse<PromotionResponse>>("/api/v1/admin/promotions", { params });
    return res.data;
}

export async function adminCancelPromotion(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/admin/promotions/${id}`);
}
