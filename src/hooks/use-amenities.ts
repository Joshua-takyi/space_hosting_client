"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listAmenities, createAmenity, updateAmenity, deleteAmenity } from "@/lib/services/amenities";
import type { PaginationQuery } from "@/types";

export function useAmenities(params?: PaginationQuery, options?: { enabled?: boolean }) {
    return useQuery({
        queryKey: ["amenities", params],
        queryFn: () => listAmenities(params),
        enabled: options?.enabled,
        staleTime: 1000 * 60 * 10,
    });
}

export function useCreateAmenity() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (formData: FormData) => createAmenity(formData),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["amenities"] }),
    });
}

export function useUpdateAmenity() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, formData }: { id: string; formData: FormData }) => updateAmenity(id, formData),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["amenities"] }),
    });
}

export function useDeleteAmenity() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteAmenity(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["amenities"] }),
    });
}
