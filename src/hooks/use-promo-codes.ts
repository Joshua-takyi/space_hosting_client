import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    adminCreatePromoCode,
    adminListPromoCodes,
    adminUpdatePromoCode,
    validatePromoCode,
    type CreatePromoCodeRequest,
    type UpdatePromoCodeRequest,
    type ValidatePromoCodeRequest,
} from "@/lib/services/promo-codes";

export function useValidatePromoCode() {
    return useMutation({
        mutationFn: (req: ValidatePromoCodeRequest) => validatePromoCode(req),
    });
}

export function useAdminPromoCodes(page = 1, pageSize = 20) {
    return useQuery({
        queryKey: ["admin", "promo-codes", page, pageSize],
        queryFn: () => adminListPromoCodes(page, pageSize),
    });
}

export function useAdminCreatePromoCode() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (req: CreatePromoCodeRequest) => adminCreatePromoCode(req),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "promo-codes"] }),
    });
}

export function useAdminUpdatePromoCode() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, req }: { id: string; req: UpdatePromoCodeRequest }) => adminUpdatePromoCode(id, req),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "promo-codes"] }),
    });
}
