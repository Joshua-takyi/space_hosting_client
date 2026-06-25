import { apiClient } from "@/lib/api/client";
import type { AuditLogFilterQuery, AuditLogResponse, PaginatedResponse } from "@/types";

export async function adminListAuditLogs(
    filters: AuditLogFilterQuery,
    page = 1,
    pageSize = 20,
): Promise<PaginatedResponse<AuditLogResponse>> {
    const res = await apiClient.get<PaginatedResponse<AuditLogResponse>>("/api/v1/admin/logs", {
        params: { ...filters, page, page_size: pageSize },
    });
    return res.data;
}
