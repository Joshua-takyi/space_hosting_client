import { apiClient } from "@/lib/api/client";
import type { CreateReviewRequest, ReviewResponse, VenueRatingStatsResponse, AdminReviewResponse, PaginatedResponse, PaginationQuery } from "@/types";

export async function listVenueReviews(venueId: string, params?: PaginationQuery): Promise<PaginatedResponse<ReviewResponse>> {
    const res = await apiClient.get<PaginatedResponse<ReviewResponse>>(`/api/v1/venues/${venueId}/reviews`, { params });
    return res.data;
}

export async function createReview(venueId: string, data: CreateReviewRequest): Promise<ReviewResponse> {
    const res = await apiClient.post<ReviewResponse>(`/api/v1/venues/${venueId}/reviews`, data);
    return res.data;
}

export async function getVenueRatingStats(venueId: string): Promise<VenueRatingStatsResponse> {
    const res = await apiClient.get<VenueRatingStatsResponse>(`/api/v1/venues/${venueId}/reviews/stats`);
    return res.data;
}

export async function deleteReview(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/reviews/${id}`);
}

export async function adminListReviews(maxRating: number, page = 1, pageSize = 20): Promise<PaginatedResponse<AdminReviewResponse>> {
    const res = await apiClient.get<PaginatedResponse<AdminReviewResponse>>("/api/v1/admin/reviews", {
        params: { max_rating: maxRating || undefined, page, page_size: pageSize },
    });
    return res.data;
}

export async function AdminUpdateReview(id: string, isVisible: boolean): Promise<ReviewResponse> {
    const res = await apiClient.patch(`/api/v1/admin/reviews/${id}`, { is_visible: isVisible });
    return res.data;
}
