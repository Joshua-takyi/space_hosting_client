"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getEffectivePricingRules,
    listPricingRules,
    createPricingRule,
    updatePricingRule,
    deletePricingRule,
} from "@/lib/services/pricing-rules";
import type { CreatePricingRuleRequest, UpdatePricingRuleRequest } from "@/types";

export function useEffectivePricingRules(venueId: string, date: string | null) {
    return useQuery({
        queryKey: ["pricing-rules", venueId, date],
        queryFn: () => getEffectivePricingRules(venueId, date!),
        enabled: !!venueId && !!date,
        staleTime: 5 * 60_000,
    });
}

export function usePricingRules(venueId: string) {
    return useQuery({
        queryKey: ["pricing-rules", venueId, "all"],
        queryFn: () => listPricingRules(venueId),
        enabled: !!venueId,
    });
}

export function useCreatePricingRule(venueId: string) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: CreatePricingRuleRequest) => createPricingRule(venueId, data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["pricing-rules", venueId] });
        },
    });
}

export function useUpdatePricingRule(venueId: string) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ ruleId, data }: { ruleId: string; data: UpdatePricingRuleRequest }) =>
            updatePricingRule(venueId, ruleId, data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["pricing-rules", venueId] });
        },
    });
}

export function useDeletePricingRule(venueId: string) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (ruleId: string) => deletePricingRule(venueId, ruleId),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["pricing-rules", venueId] });
        },
    });
}
