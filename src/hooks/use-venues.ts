"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getVenueBySlug,
    getVenues,
    searchVenues,
    getMyVenues,
    getMyVenueByID,
    createVenue,
    updateVenue,
    updateVenueMedia,
    deleteVenue,
    adminListVenues,
    adminUpdateVenueStatus,
} from "@/lib/services/venues";
import type { UpdateVenueRequest, CreateVenueRequest, VenueFilterQuery, VenueStatus } from "@/types";

export function useVenueBySlug(slug: string) {
    return useQuery({
        queryKey: ["venues", "slug", slug],
        queryFn: () => getVenueBySlug(slug),
        enabled: !!slug,
    });
}

export function useListVenues(params?: VenueFilterQuery) {
    return useQuery({
        queryKey: ["venues", "list", params],
        queryFn: () => getVenues(params),
        placeholderData: keepPreviousData,
        staleTime: 1000 * 60 * 5,
    });
}

export function useMyVenues(page = 1, pageSize = 20) {
    return useQuery({
        queryKey: ["venues", "my", page, pageSize],
        queryFn: () => getMyVenues(page, pageSize),
    });
}

export function useMyVenueByID(id: string) {
    return useQuery({
        queryKey: ["venues", "my", "detail", id],
        queryFn: () => getMyVenueByID(id),
        enabled: !!id,
    });
}

// Live "as you type" venue suggestions for search bars. Disabled until the
// query is at least 2 characters (matches the backend's minimum).
export function useVenueSearch(q: string, pageSize = 5) {
    const query = q.trim();
    return useQuery({
        queryKey: ["venues", "search", query, pageSize],
        queryFn: () => searchVenues(query, 1, pageSize),
        enabled: query.length >= 2,
        placeholderData: keepPreviousData,
    });
}

export function useCreateVenue() {
    return useMutation({
        mutationKey: ["venues", "create"],
        mutationFn: (data: CreateVenueRequest) => createVenue(data),
    });
}

export function useUpdateVenue() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: ["venues", "update"],
        mutationFn: ({ id, data }: { id: string; data: UpdateVenueRequest }) => updateVenue(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["venues", "my"] });
        },
    });
}

export function useUpdateVenueMedia() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: ["venues", "update-media"],
        mutationFn: ({ id, formData }: { id: string; formData: FormData }) => updateVenueMedia(id, formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["venues", "my"] });
        },
    });
}

export function useDeleteVenue() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => deleteVenue(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["venues", "my"] });
        },
    });
}

export function useAdminVenues(status = "", page = 1, pageSize = 20) {
    return useQuery({
        queryKey: ["admin", "venues", status, page, pageSize],
        queryFn: () => adminListVenues(status, page, pageSize),
    });
}

export function useAdminUpdateVenueStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, status }: { id: string; status: VenueStatus }) => adminUpdateVenueStatus(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "venues"] });
        },
    });
}
