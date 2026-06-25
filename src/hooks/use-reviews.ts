"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    listVenueReviews,
    createReview,
    getVenueRatingStats,
    deleteReview,
    adminListReviews,
} from "@/lib/services/reviews";
import { useAuthStore } from "@/store/auth-store";
import type { CreateReviewRequest, PaginationQuery } from "@/types";

export function useVenueReviews(venueId: string, params?: PaginationQuery) {
    return useQuery({
        queryKey: ["reviews", venueId, params],
        queryFn: () => listVenueReviews(venueId, params),
        enabled: !!venueId,
    });
}

export function useVenueRatingStats(venueId: string) {
    return useQuery({
        queryKey: ["reviews", venueId, "stats"],
        queryFn: () => getVenueRatingStats(venueId),
        enabled: !!venueId,
    });
}

export function useCreateReview(venueId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateReviewRequest) => createReview(venueId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["reviews", venueId] });
        },
    });
}

export function useDeleteReview(venueId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteReview(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["reviews", venueId] });
        },
    });
}

export function useAdminReviews(maxRating: number, page = 1, pageSize = 20) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["admin", "reviews", maxRating, page, pageSize],
        queryFn: () => adminListReviews(maxRating, page, pageSize),
        enabled: !!user && user.role === "admin",
    });
}

export function useAdminDeleteReview() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteReview(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "reviews"] });
        },
    });
}
