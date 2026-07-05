import type { AmenityResponse, PaginatedResponse } from "@/types";
import { apiClient } from "../api/client";

export async function getAmenities(): Promise<AmenityResponse[]> {
    const res = await apiClient.get<PaginatedResponse<AmenityResponse>>("/api/v1/amenities");
    return res.data;
}
