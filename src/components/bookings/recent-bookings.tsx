import { lazy, Suspense } from "react";
import { RecentBookingsColumn } from "./columns/recent-bookings-column";
import type { RecentBookingResponse } from "@/types";

const RecentBookingsTable = lazy(() => import("@/components/datatable").then((module) => ({ default: module.DataTable })));

interface RecentBookingsProps {
    data?: RecentBookingResponse[];
    isLoading: boolean;
}
export default function RecentBookings({ data, isLoading }: RecentBookingsProps) {
    return (
        <Suspense fallback={<div>loading...</div>}>
            <RecentBookingsTable columns={RecentBookingsColumn as any} data={data ?? []} isLoading={isLoading} title="Recent Bookings" />
        </Suspense>
    );
}
