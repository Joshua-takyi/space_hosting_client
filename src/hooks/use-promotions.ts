import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
    purchasePromotion,
    getMyPromotions,
    getVenuePromotions,
    pausePromotion,
    activatePromotion,
    cancelPromotion,
    getPromotionMetrics,
    adminListPromotions,
    adminCancelPromotion,
} from "@/lib/services/promotions";
import type { CreatePromotionRequest } from "@/types/promotion.types";

export const promotionKeys = {
    my: (page = 1) => ["promotions", "my", page] as const,
    venue: (venueId: string, page = 1) => ["promotions", "venue", venueId, page] as const,
    metrics: (id: string) => ["promotions", "metrics", id] as const,
    adminList: (page = 1) => ["promotions", "admin", page] as const,
};

export function useMyPromotions(page = 1, pageSize = 20) {
    return useQuery({
        queryKey: promotionKeys.my(page),
        queryFn: () => getMyPromotions({ page, page_size: pageSize }),
    });
}

export function useVenuePromotions(venueId: string, page = 1, pageSize = 20) {
    return useQuery({
        queryKey: promotionKeys.venue(venueId, page),
        queryFn: () => getVenuePromotions(venueId, { page, page_size: pageSize }),
        enabled: !!venueId,
    });
}

export function usePromotionMetrics(id: string) {
    return useQuery({
        queryKey: promotionKeys.metrics(id),
        queryFn: () => getPromotionMetrics(id),
        enabled: !!id,
    });
}

export function useAdminPromotions(page = 1, pageSize = 20) {
    return useQuery({
        queryKey: promotionKeys.adminList(page),
        queryFn: () => adminListPromotions({ page, page_size: pageSize }),
    });
}

export function usePurchasePromotion() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: CreatePromotionRequest) => purchasePromotion(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["promotions", "my"] });
            toast.success("Promotion created! Complete payment to activate.");
        },
        onError: (err: Error) => toast.error(err.message ?? "Failed to create promotion"),
    });
}

export function usePausePromotion() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => pausePromotion(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["promotions"] });
            toast.success("Promotion paused");
        },
        onError: (err: Error) => toast.error(err.message ?? "Failed to pause promotion"),
    });
}

export function useActivatePromotion() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => activatePromotion(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["promotions"] });
            toast.success("Promotion re-activated");
        },
        onError: (err: Error) => toast.error(err.message ?? "Failed to activate promotion"),
    });
}

export function useCancelPromotion() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => cancelPromotion(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["promotions"] });
            toast.success("Promotion cancelled");
        },
        onError: (err: Error) => toast.error(err.message ?? "Failed to cancel promotion"),
    });
}

export function useAdminCancelPromotion() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => adminCancelPromotion(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["promotions", "admin"] });
            toast.success("Promotion cancelled");
        },
        onError: (err: Error) => toast.error(err.message ?? "Failed to cancel promotion"),
    });
}
