import { apiClient } from "@/lib/api/client";

export interface ValidatePromoCodeRequest {
    code: string;
    amount_pesewas: number;
}

export interface ValidatePromoCodeResponse {
    valid: boolean;
    discount_type: string;
    discount_value: number;
    discount_amount_pesewas: number;
    final_amount_pesewas: number;
}

export interface PromoCodeResponse {
    id: string;
    code: string;
    discount_type: "percent" | "flat";
    discount_value: number;
    max_uses: number | null;
    uses_count: number;
    min_booking_amount_pesewas: number;
    expires_at: string | null;
    is_active: boolean;
    created_at: string;
}

export interface CreatePromoCodeRequest {
    code: string;
    discount_type: "percent" | "flat";
    discount_value: number;
    max_uses?: number;
    min_booking_amount_pesewas?: number;
    expires_at?: string;
}

export interface UpdatePromoCodeRequest {
    discount_type?: "percent" | "flat";
    discount_value?: number;
    max_uses?: number;
    min_booking_amount_pesewas?: number;
    is_active?: boolean;
}

export async function validatePromoCode(req: ValidatePromoCodeRequest): Promise<ValidatePromoCodeResponse> {
    const res = await apiClient.post<ValidatePromoCodeResponse>("/api/v1/promo-codes/validate", req);
    return res.data;
}

export async function adminListPromoCodes(page = 1, pageSize = 20) {
    const res = await apiClient.get<{ data: PromoCodeResponse[]; total: number; page: number; page_size: number; total_pages: number }>(
        `/api/v1/admin/promo-codes?page=${page}&page_size=${pageSize}`,
    );
    return res.data;
}

export async function adminCreatePromoCode(req: CreatePromoCodeRequest): Promise<PromoCodeResponse> {
    const res = await apiClient.post<PromoCodeResponse>("/api/v1/admin/promo-codes", req);
    return res.data;
}

export async function adminUpdatePromoCode(id: string, req: UpdatePromoCodeRequest): Promise<PromoCodeResponse> {
    const res = await apiClient.patch<PromoCodeResponse>(`/api/v1/admin/promo-codes/${id}`, req);
    return res.data;
}
