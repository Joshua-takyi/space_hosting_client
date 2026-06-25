import { apiClient } from "@/lib/api/client";
import type { PricingRuleResponse, CreatePricingRuleRequest, UpdatePricingRuleRequest } from "@/types";

export async function getEffectivePricingRules(venueId: string, date: string): Promise<PricingRuleResponse[]> {
    const res = await apiClient.get<PricingRuleResponse[]>(
        `/api/v1/venues/${venueId}/pricing-rules/effective`,
        { params: { date } },
    );
    return res.data;
}

export async function listPricingRules(venueId: string): Promise<PricingRuleResponse[]> {
    const res = await apiClient.get<PricingRuleResponse[]>(`/api/v1/venues/${venueId}/pricing-rules`);
    return res.data;
}

export async function createPricingRule(venueId: string, data: CreatePricingRuleRequest): Promise<PricingRuleResponse> {
    const res = await apiClient.post<PricingRuleResponse>(`/api/v1/venues/${venueId}/pricing-rules`, data);
    return res.data;
}

export async function updatePricingRule(venueId: string, ruleId: string, data: UpdatePricingRuleRequest): Promise<PricingRuleResponse> {
    const res = await apiClient.patch<PricingRuleResponse>(`/api/v1/venues/${venueId}/pricing-rules/${ruleId}`, data);
    return res.data;
}

export async function deletePricingRule(venueId: string, ruleId: string): Promise<void> {
    await apiClient.delete(`/api/v1/venues/${venueId}/pricing-rules/${ruleId}`);
}
