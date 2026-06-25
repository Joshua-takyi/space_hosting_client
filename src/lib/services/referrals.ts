import { apiClient } from "@/lib/api/client";

export interface ReferralItem {
    id: string;
    status: "pending" | "rewarded";
    reward_amount_pesewas: number;
    rewarded_at: string | null;
    created_at: string;
}

export interface ReferralStatsResponse {
    code: string;
    referral_link: string;
    total_referrals: number;
    pending_referrals: number;
    rewarded_referrals: number;
    total_earned_pesewas: number;
    referrals: ReferralItem[];
}

export async function getMyReferralStats(): Promise<ReferralStatsResponse> {
    const res = await apiClient.get<ReferralStatsResponse>("/api/v1/users/me/referral");
    return res.data;
}
