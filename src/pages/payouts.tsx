import { ConfirmDialog } from "@/components/confirm-dialog";
import { DataTable } from "@/components/datatable";
import PageHeader from "@/components/page-header";
import { PayoutColumns } from "@/components/payouts/columns/payout-column";
import { Button } from "@/components/ui/button";
import { useAdminPayouts, useAdminProcessDuePayouts } from "@/hooks";
import { useState } from "react";
import { toast } from "sonner";

export default function Payouts() {
    const [open, setIsOpen] = useState(false);
    const [page, setPage] = useState(1);
    const { data: payouts, isLoading } = useAdminPayouts(undefined, page);
    const { mutate, isPending } = useAdminProcessDuePayouts();
    return (
        <main className="space-y-5">
            <PageHeader title="payouts" description="" action={<Button onClick={() => setIsOpen(true)}>Process Payouts</Button>} />
            <DataTable
                columns={PayoutColumns}
                data={payouts?.data || []}
                isLoading={isLoading}
                pagination={{
                    pageIndex: payouts?.page ?? 1,
                    pageSize: payouts?.page_size ?? 20,
                    total: payouts?.total ?? 0,
                    totalPages: payouts?.total_pages ?? 0,
                }}
                onPageChange={(p) => setPage(p)}
            />
            <ConfirmDialog
                isLoading={isPending}
                onConfirm={() =>
                    mutate(undefined, {
                        onSuccess: () => {
                            toast.success("Due Payouts processed successfully");
                            setIsOpen(false);
                        },
                        onError: (error) => {
                            toast.error(error.message);
                            setIsOpen(false);
                        },
                    })
                }
                variant="success"
                open={open}
                onOpenChange={setIsOpen}
                title="Are you sure you want to process payouts?"
                description=""
            />
        </main>
    );
}
