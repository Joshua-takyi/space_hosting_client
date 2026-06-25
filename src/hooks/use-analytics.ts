"use client";

import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import {
    getAdminOverview,
    getAdminRevenueTrend,
    getAdminUserGrowth,
    getAdminRecentBookings,
    getHostOverview,
    getHostRevenueTrend,
    getHostBookingsTrend,
    getHostRecentBookings,
    getAdminBookingStatusBreakdown,
    getHostBookingStatusBreakdown,
    getAdminStatusBreakdown,
    getAdminLeaderboards,
    getHostVenueBreakdown,
} from "@/lib/services/analytics";
import { useAuthStore } from "@/store/auth-store";

export function useAdminOverview() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "admin", "overview"],
        queryFn: () => getAdminOverview(),
        enabled: !!user && user.role === "admin",
    });
}

export function useAdminRevenueTrend(months = 6) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "admin", "revenue-trend", months],
        queryFn: () => getAdminRevenueTrend(months),
        enabled: !!user && user.role === "admin",
    });
}

export function useAdminUserGrowth(months = 6) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "admin", "user-growth", months],
        queryFn: () => getAdminUserGrowth(months),
        enabled: !!user && user.role === "admin",
    });
}

export function useAdminRecentBookings(limit = 8) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "admin", "recent-bookings", limit],
        queryFn: () => getAdminRecentBookings(limit),
        enabled: !!user && user.role === "admin",
    });
}

export function useHostOverview() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "host", "overview"],
        queryFn: () => getHostOverview(),
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

export function useHostRevenueTrend(days = 7) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "host", "revenue-trend", days],
        queryFn: () => getHostRevenueTrend(days),
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

export function useHostBookingsTrend(days = 7) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "host", "bookings-trend", days],
        queryFn: () => getHostBookingsTrend(days),
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

export function useHostRecentBookings(limit = 8) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "host", "recent-bookings", limit],
        queryFn: () => getHostRecentBookings(limit),
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

export function useAdminBookingStatusBreakdown() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "admin", "booking-status"],
        queryFn: () => getAdminBookingStatusBreakdown(),
        enabled: !!user && user.role === "admin",
    });
}

export function useHostBookingStatusBreakdown() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "host", "booking-status"],
        queryFn: () => getHostBookingStatusBreakdown(),
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

export function useAdminStatusBreakdown() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "admin", "status-breakdown"],
        queryFn: () => getAdminStatusBreakdown(),
        enabled: !!user && user.role === "admin",
    });
}

export function useAdminLeaderboards(limit = 5) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "admin", "leaderboards", limit],
        queryFn: () => getAdminLeaderboards(limit),
        enabled: !!user && user.role === "admin",
    });
}

export function useHostVenueBreakdown() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["analytics", "host", "venue-breakdown"],
        queryFn: () => getHostVenueBreakdown(),
        enabled: !!user && (user.role === "host" || user.role === "admin"),
    });
}

/* ── Suspense variants (admin dashboard only) ──────────────────────────── */

export function useSuspenseAdminOverview() {
    return useSuspenseQuery({
        queryKey: ["analytics", "admin", "overview"],
        queryFn: () => getAdminOverview(),
    });
}

export function useSuspenseAdminRevenueTrend(months = 6) {
    return useSuspenseQuery({
        queryKey: ["analytics", "admin", "revenue-trend", months],
        queryFn: () => getAdminRevenueTrend(months),
    });
}

export function useSuspenseAdminUserGrowth() {
    return useSuspenseQuery({
        queryKey: ["analytics", "admin", "user-growth", 6],
        queryFn: () => getAdminUserGrowth(6),
    });
}

export function useSuspenseAdminRecentBookings(limit = 8) {
    return useSuspenseQuery({
        queryKey: ["analytics", "admin", "recent-bookings", limit],
        queryFn: () => getAdminRecentBookings(limit),
    });
}

export function useSuspenseAdminBookingStatusBreakdown() {
    return useSuspenseQuery({
        queryKey: ["analytics", "admin", "booking-status"],
        queryFn: () => getAdminBookingStatusBreakdown(),
    });
}
