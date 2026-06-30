import RecentBookings from "@/components/bookings/recent-bookings";
import MetricSection from "@/components/dashboard/metric-section";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminOverview, useAdminRecentBookings, useAdminRevenueTrend, useHostOverview, useHostRecentBookings, useHostRevenueTrend } from "@/hooks";
import { useAuthStore } from "@/store";
import { Suspense, lazy } from "react";
const RevenueTrendSectionSuspense = lazy(() => import("@/components/dashboard/revenue-trend"));

export default function Dashboard() {
    const user = useAuthStore((s) => s.user);
    const isAdmin = user?.role === "admin";
    const isHost = user?.role === "host";

    const { data: adminOverview, isLoading: adminLoading } = useAdminOverview({ enabled: isAdmin });
    const { data: hostOverview, isLoading: hostLoading } = useHostOverview({ enabled: isHost });
    const { data: adminRevenueTrend, isLoading: adminRevenueTrendLoading } = useAdminRevenueTrend();
    const { data: hostRevenueTrend, isLoading: hostRevenueTrendLoading } = useHostRevenueTrend();
    const { data: adminRecentBookings, isLoading: adminRecentBookingsLoading } = useAdminRecentBookings();
    const { data: hostRecentBookings, isLoading: hostRecentBookingsLoading } = useHostRecentBookings();

    const isLoadingOverview = isAdmin ? adminLoading : hostLoading;
    const recentBookings = isAdmin ? adminRecentBookings : hostRecentBookings;
    const isLoadingBookings = isAdmin ? adminRecentBookingsLoading : hostRecentBookingsLoading;

    return (
        <main className="flex flex-col gap-10 pb-10">
            <MetricSection adminOverview={adminOverview} hostOverview={hostOverview} isLoading={isLoadingOverview} />
            <Suspense fallback={<ChartSkeleton />}>
                <RevenueTrendSectionSuspense
                    admin={isAdmin ? { data: adminRevenueTrend, isLoading: adminRevenueTrendLoading } : undefined}
                    host={isHost ? { data: hostRevenueTrend, isLoading: hostRevenueTrendLoading } : undefined}
                />
            </Suspense>
            <Suspense fallback={null}>
                <RecentBookings
                    isLoading={isLoadingBookings}
                    data={recentBookings ?? []}
                />
            </Suspense>
        </main>
    );
}

function ChartSkeleton() {
    return (
        <div className="flex flex-col gap-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-[300px] w-full rounded-xl" />
        </div>
    );
}
