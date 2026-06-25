export type ReportEntityType = "venue" | "user" | "booking" | "review";
export type ReportStatus = "pending" | "under_review" | "resolved" | "dismissed";

export interface ReportResponse {
    id: string;
    reporter_id: string;
    entity_type: ReportEntityType;
    entity_id: string;
    reason: string;
    description?: string;
    status: ReportStatus;
    reviewed_by?: string;
    reviewed_at?: string;
    resolution?: string;
    created_at: string;
}

export interface UpdateReportStatusRequest {
    status: "under_review" | "resolved" | "dismissed";
    resolution?: string;
}

export interface ListReportsParams {
    status?: ReportStatus;
    entity_type?: ReportEntityType;
    page: number;
    page_size: number;
}
