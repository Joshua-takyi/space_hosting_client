"use client";

import { useQuery } from "@tanstack/react-query";
import { adminListAuditLogs } from "@/lib/services/audit-logs";
import { useAuthStore } from "@/store/auth-store";
import type { AuditLogFilterQuery } from "@/types";

export function useAdminAuditLogs(filters?: AuditLogFilterQuery, page = 1, pageSize = 20) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["admin", "logs", filters, page, pageSize],
        queryFn: () => adminListAuditLogs(filters, page, pageSize),
        enabled: !!user && user.role === "admin",
        staleTime: 1000 * 60 * 5, // 10 minutes
    });
}
