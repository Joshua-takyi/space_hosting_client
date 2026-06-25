import { apiClient } from "@/lib/api/client";
import type { VenueResponse, VenueFilterQuery, UpdateVenueRequest, CreateVenueRequest, PaginatedResponse, VenueStatus } from "@/types";

export async function getVenueBySlug(slug: string): Promise<VenueResponse> {
    const res = await apiClient.get<VenueResponse>(`/api/v1/venues/slug/${slug}`);
    return res.data;
}

export async function getVenues(params?: VenueFilterQuery): Promise<PaginatedResponse<VenueResponse>> {
    const res = await apiClient.get<PaginatedResponse<VenueResponse>>("/api/v1/venues", { params });
    return res.data;
}

// Full-text search across venue name, description, and city. `q` must be >= 2 chars.
export async function searchVenues(q: string, page = 1, pageSize = 5): Promise<PaginatedResponse<VenueResponse>> {
    const res = await apiClient.get<PaginatedResponse<VenueResponse>>("/api/v1/venues/search", {
        params: { q, page, page_size: pageSize },
    });
    return res.data;
}

// Returns all venues owned by the authenticated host (any status).
export async function getMyVenues(page = 1, pageSize = 20): Promise<PaginatedResponse<VenueResponse>> {
    const res = await apiClient.get<PaginatedResponse<VenueResponse>>("/api/v1/venues/my", {
        params: { page, page_size: pageSize },
    });
    return res.data;
}

// Returns a single venue (any status) owned by the authenticated host —
// used by host-facing edit pages so draft/pending venues remain reachable.
export async function getMyVenueByID(id: string): Promise<VenueResponse> {
    const res = await apiClient.get<VenueResponse>(`/api/v1/venues/my/${id}`);
    return res.data;
}

// Files are uploaded directly to Cloudinary by the frontend (use-upload.ts).
// This call only sends the venue metadata + resulting public IDs/URLs — a pure
// JSON request that completes in ~100 ms instead of the old 1-2 min multipart.
export async function createVenue(data: CreateVenueRequest): Promise<VenueResponse> {
    const res = await apiClient.post<VenueResponse>("/api/v1/venues", data);
    return res.data;
}

export async function updateVenue(id: string, data: UpdateVenueRequest): Promise<VenueResponse> {
    const res = await apiClient.patch<VenueResponse>(`/api/v1/venues/${id}`, data);
    return res.data;
}

// Venue media updates use multipart/form-data — pass a pre-built FormData.
export async function updateVenueMedia(id: string, formData: FormData): Promise<VenueResponse> {
    const res = await apiClient.patch<VenueResponse>(`/api/v1/venues/${id}/media`, formData, {
        headers: { "Content-Type": undefined },
    });
    return res.data;
}

export async function deleteVenue(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/venues/${id}`);
}

export async function adminListVenues(status = "", page = 1, pageSize = 20): Promise<PaginatedResponse<VenueResponse>> {
    const res = await apiClient.get<PaginatedResponse<VenueResponse>>("/api/v1/admin/venues", {
        params: { status, page, page_size: pageSize },
    });
    return res.data;
}

export async function adminUpdateVenueStatus(id: string, status: VenueStatus): Promise<VenueResponse> {
    const res = await apiClient.patch<VenueResponse>(`/api/v1/admin/venues/${id}/status`, { status });
    return res.data;
}
