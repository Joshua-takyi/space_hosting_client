"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listAdminReports, updateAdminReportStatus } from "@/lib/services/reports";
import type { ListReportsParams, UpdateReportStatusRequest } from "@/types";

export function useAdminReports(params: ListReportsParams) {
    return useQuery({
        queryKey: ["admin-reports", params],
        queryFn: () => listAdminReports(params),
    });
}

export function useUpdateAdminReportStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: string; body: UpdateReportStatusRequest }) => updateAdminReportStatus(id, body),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-reports"] });
        },
    });
}
