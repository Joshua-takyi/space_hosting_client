import { AuditLogsColumns } from "@/components/logs/columns/audit-logs-columns";
import { useAdminAuditLogs } from "@/hooks";
import { lazy, Suspense, useState } from "react";

const DataTableImport = lazy(() => import("@/components/datatable").then((module) => ({ default: module.DataTable })));

export default function ActivityLog() {
    const { data: logs, isLoading } = useAdminAuditLogs();
    const [page, setPage] = useState(1);
    return (
        <main className="p-4">
            <Suspense fallback={<div className="flex-1 flex items-center justify-center" />}>
                <DataTableImport
                    columns={AuditLogsColumns}
                    data={logs?.data || []}
                    isLoading={isLoading}
                    // pagination={{
                    //     pageIndex: 0,
                    //     pageSize: 10,
                    //     total: logs?.pagination?.total_items || 0,
                    //     totalPages: logs?.pagination?.total_pages || 0,
                    // }}
                    // onPageChange={(page) => setPage(page + 1)}
                />
            </Suspense>
        </main>
    );
}
