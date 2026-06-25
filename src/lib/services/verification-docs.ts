import { apiClient } from "@/lib/api/client";

export type DocType =
    | "business_registration"
    | "national_id"
    | "property_ownership"
    | "lease_agreement"
    | "health_safety_certificate"
    | "other";

export const DOC_TYPE_LABELS: Record<DocType, string> = {
    business_registration: "Business Registration",
    national_id: "National ID / Passport",
    property_ownership: "Property Ownership",
    lease_agreement: "Lease Agreement",
    health_safety_certificate: "Health & Safety Certificate",
    other: "Other Document",
};

export const REQUIRED_DOC_TYPES: DocType[] = [
    "business_registration",
    "national_id",
    "property_ownership",
];

export interface VerificationDocResponse {
    id: string;
    venue_id: string;
    user_id: string;
    doc_type: DocType;
    url: string;
    public_id: string;
    status: "pending" | "approved" | "rejected";
    reviewed_at: string | null;
    notes: string | null;
    created_at: string;
}

export interface CreateVerificationDocRequest {
    doc_type: DocType;
    url: string;
    public_id: string;
}

export async function listVenueVerificationDocs(venueId: string): Promise<VerificationDocResponse[]> {
    const res = await apiClient.get<VerificationDocResponse[]>(`/api/v1/venues/${venueId}/documents`);
    return res.data;
}

export async function uploadVerificationDoc(venueId: string, req: CreateVerificationDocRequest): Promise<VerificationDocResponse> {
    const res = await apiClient.post<VerificationDocResponse>(`/api/v1/venues/${venueId}/documents`, req);
    return res.data;
}
