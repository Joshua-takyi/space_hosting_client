import { bookingsColumn } from "@/components/bookings/columns/bookings-column";
import Loader from "@/components/loader";
import { useAdminBookings } from "@/hooks";
import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";

const BookingsTable = lazy(() => import("@/components/datatable").then((module) => ({ default: module.DataTable })));
export default function Bookings() {
    const { data, isLoading } = useAdminBookings();
    const navigate = useNavigate();
    return (
        <main>
            <Suspense fallback={<Loader />}>
                <BookingsTable
                    columns={bookingsColumn}
                    data={data?.data ?? []}
                    isLoading={isLoading}
                    rowClick={(row) => navigate(`/bookings/${row.id}/view`)}
                />
            </Suspense>
        </main>
    );
}
