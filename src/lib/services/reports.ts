import { apiClient } from "@/lib/api/client";
import type { ListReportsParams, PaginatedResponse, ReportResponse, UpdateReportStatusRequest } from "@/types";

export async function listAdminReports(params: ListReportsParams): Promise<PaginatedResponse<ReportResponse>> {
    const { data } = await apiClient.get<PaginatedResponse<ReportResponse>>("/api/v1/admin/reports", { params });
    return data;
}

export async function updateAdminReportStatus(id: string, body: UpdateReportStatusRequest): Promise<ReportResponse> {
    const { data } = await apiClient.patch<ReportResponse>(`/api/v1/admin/reports/${id}/status`, body);
    return data;
}
