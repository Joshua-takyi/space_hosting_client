import { DataTable } from "@/components/datatable";
import { RevueColumn } from "@/components/reviews/columns/review-column";
import { useAdminReviews } from "@/hooks";

export default function Reviews() {
    const { data: adminReviews, isLoading } = useAdminReviews();
    return (
        <main>
            <DataTable columns={RevueColumn} data={adminReviews?.data || []} isLoading={isLoading} />
        </main>
    );
}
