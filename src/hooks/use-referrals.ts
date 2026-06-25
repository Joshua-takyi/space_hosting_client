"use client";

import { useQuery } from "@tanstack/react-query";
import { getMyReferralStats } from "@/lib/services/referrals";

export function useMyReferralStats() {
    return useQuery({
        queryKey: ["referral", "my-stats"],
        queryFn: getMyReferralStats,
        staleTime: 1000 * 60 * 2,
    });
}
