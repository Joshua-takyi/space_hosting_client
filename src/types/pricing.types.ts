export type PricingRuleType = "weekend" | "peak_season" | "holiday" | "off_peak" | "custom_date";

export interface PricingRuleResponse {
    id: string;
    venue_id: string;
    rule_type: PricingRuleType;
    name?: string;
    multiplier?: number;
    flat_addition: number;
    start_date?: string;
    end_date?: string;
    day_of_week?: number;
    is_active: boolean;
    created_at: string;
}

export interface CreatePricingRuleRequest {
    rule_type: PricingRuleType;
    name?: string;
    multiplier?: number;
    flat_addition?: number;
    start_date?: string;
    end_date?: string;
    day_of_week?: number;
    is_active?: boolean;
}

export type UpdatePricingRuleRequest = Partial<CreatePricingRuleRequest>;
