import { apiClient } from "@/lib/api/client";
import type { BlockedDate, SetAvailabilityRequest, BulkBlockRequest } from "@/types";

export async function getBlockedDates(venueId: string): Promise<BlockedDate[]> {
    const res = await apiClient.get<BlockedDate[]>(`/api/v1/venues/${venueId}/availability/blocked`);
    return res.data;
}

export async function setAvailability(venueId: string, data: SetAvailabilityRequest): Promise<BlockedDate> {
    const res = await apiClient.put<BlockedDate>(`/api/v1/venues/${venueId}/availability`, data);
    return res.data;
}

export async function bulkBlockDates(venueId: string, data: BulkBlockRequest): Promise<BlockedDate[]> {
    const res = await apiClient.post<BlockedDate[]>(`/api/v1/venues/${venueId}/availability/bulk-block`, data);
    return res.data;
}

export async function deleteAvailability(venueId: string, availId: string): Promise<void> {
    await apiClient.delete(`/api/v1/venues/${venueId}/availability/${availId}`);
}
