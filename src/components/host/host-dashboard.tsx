"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Download04Icon } from "@hugeicons/core-free-icons";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { QueryError } from "@/components/ui/query-error";
import { ErrorBoundary } from "@/components/error-boundary";
import { StatCard } from "@/components/dashboard/stat-card";
import { TrendAreaChart } from "@/components/dashboard/trend-area-chart";
import { TrendBarChart } from "@/components/dashboard/trend-bar-chart";
import { BookingStatusChart } from "@/components/dashboard/booking-status-chart";
import { RangeToggle } from "@/components/dashboard/range-toggle";
import { RecentActivityTable } from "@/components/dashboard/recent-activity-table";
import { VenueBreakdownTable } from "@/components/host/venue-breakdown-table";
import { useMyVenues } from "@/hooks/use-venues";
import { useUpdateBookingStatus } from "@/hooks/use-bookings";
import {
    useHostOverview,
    useHostRevenueTrend,
    useHostBookingsTrend,
    useHostRecentBookings,
    useHostBookingStatusBreakdown,
    useHostVenueBreakdown,
} from "@/hooks/use-analytics";
import { useAuthStore } from "@/store/auth-store";
import { trendHeadline } from "@/lib/analytics-utils";
import { cn, timeAgo } from "@/lib/utils";
import type { RecentBookingResponse } from "@/types";

const STATUS_STYLES: Record<string, string> = {
    active: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
    draft: "bg-slate-100 text-slate-600 dark:bg-slate-900/20 dark:text-slate-400",
    suspended: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
};

const RANGE_OPTIONS = [
    { value: 7, label: "7 days" },
    { value: 14, label: "14 days" },
    { value: 30, label: "30 days" },
    { value: 90, label: "90 days" },
];

export function HostDashboard() {
    const [days, setDays] = useState(7);

    const user = useAuthStore((s) => s.user);
    const { data, isLoading, error: venuesError, refetch: refetchVenues } = useMyVenues(1, 50);
    const { data: overview, error: overviewError, refetch: refetchOverview } = useHostOverview();
    const { data: revenueTrend, isLoading: revenueLoading, error: revenueError, refetch: refetchRevenue } = useHostRevenueTrend(days);
    const { data: bookingsTrend, isLoading: bookingsLoading, error: bookingsError, refetch: refetchBookings } = useHostBookingsTrend(days);
    const { data: recentBookings, isLoading: recentLoading, error: recentError, refetch: refetchRecent } = useHostRecentBookings();
    const { data: statusBreakdown, error: statusError, refetch: refetchStatus } = useHostBookingStatusBreakdown();
    const { data: venueBreakdown, isLoading: venueBreakdownLoading, error: venueBreakdownError, refetch: refetchVenueBreakdown } = useHostVenueBreakdown();

    const venues = data?.data ?? [];

    return (
        <div className="p-4 lg:p-6 space-y-6">
            {/* Header */}
            <div className="flex items-start sm:items-center justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Welcome back{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}
                    </h1>
                    <p className="text-muted-foreground text-sm mt-1">Here&apos;s what&apos;s happening with your venues today.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5"
                        onClick={() => {
                            const today = new Date();
                            const from = new Date(today.getFullYear(), today.getMonth() - 11, 1);
                            const fmt = (d: Date) => d.toISOString().slice(0, 10);
                            window.location.href = `/api/v1/host/analytics/export?from=${fmt(from)}&to=${fmt(today)}`;
                        }}
                    >
                        <HugeiconsIcon icon={Download04Icon} size={15} />
                        Export CSV
                    </Button>
                    <Button asChild>
                        <Link href="/host/venues/new">
                            <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={2} />
                            List a venue
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Stat cards */}
            {overviewError ? (
                <QueryError error={overviewError} onRetry={refetchOverview} title="Couldn't load your stats" />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    <StatCard
                        label="Total Revenue"
                        value={`GHS ${(overview?.total_revenue ?? 0).toLocaleString()}`}
                        delta={overview?.revenue_delta}
                        headline={trendHeadline(overview?.revenue_delta, "Trending up this month", "Down from last month")}
                        caption="Gross booking volume"
                    />
                    <StatCard
                        label="Total Bookings"
                        value={(overview?.total_bookings ?? 0).toLocaleString()}
                        delta={overview?.bookings_delta}
                        headline={trendHeadline(overview?.bookings_delta, "Demand is growing", "Fewer bookings this month")}
                        caption="All-time reservations"
                    />
                    <StatCard
                        label="Active Venues"
                        value={(overview?.active_venues ?? 0).toLocaleString()}
                        caption={`${venues.length} total listed`}
                    />
                    <StatCard
                        label="Total Views"
                        value={(overview?.total_views ?? 0).toLocaleString()}
                        caption="Across all venues"
                    />
                </div>
            )}

            {/* Revenue trend */}
            <Card className="rounded-2xl">
                <CardHeader>
                    <CardTitle>Revenue</CardTitle>
                    <CardDescription>Gross revenue for the selected period</CardDescription>
                    <CardAction>
                        <RangeToggle options={RANGE_OPTIONS} value={days} onChange={setDays} />
                    </CardAction>
                </CardHeader>
                <CardContent>
                    {revenueLoading ? (
                        <Skeleton className="h-64 w-full rounded-xl" />
                    ) : revenueError ? (
                        <QueryError error={revenueError} onRetry={refetchRevenue} title="Couldn't load revenue data" />
                    ) : (
                        <ErrorBoundary fallback={<QueryError error={new Error("Couldn't render the revenue chart.")} variant="block" />}>
                            <TrendAreaChart
                                data={revenueTrend ?? []}
                                label="Revenue"
                                valueFormatter={(v) => `GHS ${v.toLocaleString()}`}
                            />
                        </ErrorBoundary>
                    )}
                </CardContent>
            </Card>

            {/* Bookings trend + pending requests */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                <Card className="rounded-2xl">
                    <CardHeader>
                        <CardTitle>Bookings</CardTitle>
                        <CardDescription>New bookings · last {days} days</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {bookingsLoading ? (
                            <Skeleton className="h-52 w-full rounded-xl" />
                        ) : bookingsError ? (
                            <QueryError error={bookingsError} onRetry={refetchBookings} title="Couldn't load bookings data" />
                        ) : (
                            <ErrorBoundary fallback={<QueryError error={new Error("Couldn't render the bookings chart.")} variant="block" />}>
                                <TrendBarChart data={bookingsTrend ?? []} label="Bookings" />
                            </ErrorBoundary>
                        )}
                    </CardContent>
                </Card>

                <div className="xl:col-span-2">
                    <ErrorBoundary
                        fallback={
                            <Card className="rounded-2xl h-full">
                                <CardContent>
                                    <QueryError error={new Error("Couldn't load pending requests.")} variant="block" />
                                </CardContent>
                            </Card>
                        }
                    >
                        {recentError ? (
                            <Card className="rounded-2xl h-full">
                                <CardContent>
                                    <QueryError error={recentError} onRetry={refetchRecent} title="Couldn't load pending requests" variant="block" />
                                </CardContent>
                            </Card>
                        ) : (
                            <HostPendingBookingsCard recentBookings={recentBookings ?? []} />
                        )}
                    </ErrorBoundary>
                </div>
            </div>

            {/* Booking status + venues */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                <Card className="rounded-2xl">
                    <CardHeader>
                        <CardTitle>Booking Status</CardTitle>
                        <CardDescription>Breakdown across your venues</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {statusError ? (
                            <QueryError error={statusError} onRetry={refetchStatus} title="Couldn't load booking status" />
                        ) : (
                            <ErrorBoundary fallback={<QueryError error={new Error("Couldn't render the booking status chart.")} variant="block" />}>
                                <BookingStatusChart data={statusBreakdown ?? []} />
                            </ErrorBoundary>
                        )}
                    </CardContent>
                </Card>

                <Card className="rounded-2xl p-0 gap-0 overflow-hidden xl:col-span-2">
                    <CardHeader className="px-5 py-4 border-b border-border flex flex-row items-center justify-between space-y-0">
                        <CardTitle>My Venues</CardTitle>
                        <Button asChild variant="ghost" size="sm">
                            <Link href="/host/venues">View all</Link>
                        </Button>
                    </CardHeader>
                    {venuesError ? (
                        <div className="px-5 py-4">
                            <QueryError error={venuesError} onRetry={refetchVenues} title="Couldn't load your venues" />
                        </div>
                    ) : (
                        <div className="divide-y divide-border">
                            {isLoading &&
                                Array.from({ length: 3 }).map((_, i) => (
                                    <div key={i} className="px-5 py-3.5">
                                        <Skeleton className="h-10 w-full" />
                                    </div>
                                ))}
                            {!isLoading &&
                                venues.slice(0, 5).map((venue) => (
                                    <div key={venue.id} className="px-5 py-3.5 flex items-center gap-3">
                                        <div className="size-10 rounded-lg bg-muted overflow-hidden shrink-0">
                                            {venue.thumbnail_url && (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img src={venue.thumbnail_url} alt={venue.name} className="w-full h-full object-cover" />
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-medium truncate">{venue.name}</p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                {venue.city} · {venue.booking_count} bookings · {venue.view_count} views
                                            </p>
                                        </div>
                                        <Badge
                                            className={cn("text-xs border-0 capitalize shrink-0", STATUS_STYLES[venue.status] ?? STATUS_STYLES.draft)}
                                        >
                                            {venue.status}
                                        </Badge>
                                    </div>
                                ))}
                            {!isLoading && venues.length === 0 && (
                                <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                                    No venues yet.{" "}
                                    <Link href="/host/venues/new" className="text-primary underline">
                                        List one
                                    </Link>
                                    .
                                </p>
                            )}
                        </div>
                    )}
                </Card>
            </div>

            {/* Recent activity */}
            <div className="space-y-3">
                <div>
                    <h2 className="text-base font-semibold tracking-tight">Recent Activity</h2>
                    <p className="text-sm text-muted-foreground">Latest bookings across your venues</p>
                </div>
                {recentError ? (
                    <QueryError error={recentError} onRetry={refetchRecent} title="Couldn't load recent activity" />
                ) : (
                    <ErrorBoundary fallback={<QueryError error={new Error("Couldn't render recent activity.")} variant="block" />}>
                        <RecentActivityTable bookings={recentBookings ?? []} isLoading={recentLoading} emptyMessage="No bookings yet." />
                    </ErrorBoundary>
                )}
            </div>

            {/* Per-venue breakdown */}
            <div className="space-y-3">
                <div>
                    <h2 className="text-base font-semibold tracking-tight">Venue Performance</h2>
                    <p className="text-sm text-muted-foreground">Revenue, bookings, views & rating for each of your venues</p>
                </div>
                <ErrorBoundary fallback={<QueryError error={new Error("Couldn't render venue performance.")} variant="block" />}>
                    <VenueBreakdownTable
                        data={venueBreakdown ?? []}
                        isLoading={venueBreakdownLoading}
                        error={venueBreakdownError}
                        onRetry={refetchVenueBreakdown}
                    />
                </ErrorBoundary>
            </div>
        </div>
    );
}

function HostPendingBookingsCard({ recentBookings }: { recentBookings: RecentBookingResponse[] }) {
    const queryClient = useQueryClient();
    const { mutate: updateStatus, isPending } = useUpdateBookingStatus();

    const items = recentBookings.filter((b) => b.status === "pending").slice(0, 5);

    function handleDecide(id: string, status: "confirmed" | "rejected") {
        updateStatus(
            { id, data: { status } },
            {
                onSuccess: () => {
                    queryClient.invalidateQueries({ queryKey: ["analytics", "host"] });
                    toast.success(status === "confirmed" ? "Booking confirmed." : "Booking declined.");
                },
                onError: () => toast.error("Failed to update booking."),
            }
        );
    }

    return (
        <Card className="rounded-2xl p-0 gap-0 overflow-hidden h-full">
            <CardHeader className="px-5 py-4 border-b border-border flex flex-row items-center justify-between space-y-0">
                <div>
                    <CardTitle>Pending Requests</CardTitle>
                    <CardDescription className="mt-0.5">Bookings awaiting your response</CardDescription>
                </div>
                {items.length > 0 && (
                    <Badge variant="secondary" className="text-xs">
                        {items.length} pending
                    </Badge>
                )}
            </CardHeader>
            <div className="divide-y divide-border">
                {items.map((item) => (
                    <div key={item.id} className="px-5 py-4 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{item.venue_name}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">Requested by {item.guest_name}</p>
                            <p className="text-[11px] text-muted-foreground mt-1">{timeAgo(item.created_at)}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <span className="text-sm font-semibold hidden sm:inline">
                                {item.currency} {item.amount.toLocaleString()}
                            </span>
                            <Button variant="outline" size="sm" disabled={isPending} onClick={() => handleDecide(item.id, "rejected")}>
                                Decline
                            </Button>
                            <Button size="sm" disabled={isPending} onClick={() => handleDecide(item.id, "confirmed")}>
                                Confirm
                            </Button>
                        </div>
                    </div>
                ))}
                {items.length === 0 && (
                    <p className="px-5 py-10 text-center text-sm text-muted-foreground">No pending booking requests.</p>
                )}
            </div>
        </Card>
    );
}
