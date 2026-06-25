import type { CategoryResponse, PaginatedResponse } from "@/types";
import { apiClient } from "../api/client";

export async function getCategories(): Promise<CategoryResponse[]> {
    const res = await apiClient.get<PaginatedResponse<CategoryResponse>>("/api/v1/categories");
    return res.data.data || [];
}
