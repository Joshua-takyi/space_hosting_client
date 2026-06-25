"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getBlockedDates,
    setAvailability,
    bulkBlockDates,
    deleteAvailability,
} from "@/lib/services/venue-availability";
import type { SetAvailabilityRequest, BulkBlockRequest } from "@/types";

export function useBlockedDates(venueId: string) {
    const { data, ...rest } = useQuery({
        queryKey: ["blocked-dates", venueId],
        queryFn: () => getBlockedDates(venueId),
        enabled: !!venueId,
        staleTime: 60_000,
    });

    const blockedSet = new Set(
        (data ?? [])
            .filter((d) => !d.is_available)
            .map((d) => d.date),
    );

    return { blockedSet, data, ...rest };
}

export function useSetAvailability(venueId: string) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: SetAvailabilityRequest) => setAvailability(venueId, data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["blocked-dates", venueId] });
        },
    });
}

export function useBulkBlock(venueId: string) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: BulkBlockRequest) => bulkBlockDates(venueId, data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["blocked-dates", venueId] });
        },
    });
}

export function useDeleteAvailability(venueId: string) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (availId: string) => deleteAvailability(venueId, availId),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["blocked-dates", venueId] });
        },
    });
}
