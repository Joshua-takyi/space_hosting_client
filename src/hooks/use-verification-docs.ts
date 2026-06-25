import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    listVenueVerificationDocs,
    uploadVerificationDoc,
    type CreateVerificationDocRequest,
} from "@/lib/services/verification-docs";

export function useVenueVerificationDocs(venueId: string | null) {
    return useQuery({
        queryKey: ["verification-docs", venueId],
        queryFn: () => listVenueVerificationDocs(venueId!),
        enabled: !!venueId,
    });
}

export function useUploadVerificationDoc(venueId: string) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (req: CreateVerificationDocRequest) => uploadVerificationDoc(venueId, req),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["verification-docs", venueId] }),
    });
}
