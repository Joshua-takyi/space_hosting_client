import type { DateTimeString } from "./shared.types";

export type PayoutStatus = "pending" | "processing" | "paid" | "failed" | "held" | "cancelled";

export type PayoutChannel = "bank" | "mobile_money";

export interface SavePayoutAccountRequest {
    channel: PayoutChannel;
    bank_code: string;
    account_number: string;
    account_name: string;
}

export interface PayoutAccountResponse {
    channel: PayoutChannel;
    bank_code: string;
    account_number: string;
    account_name: string;
    currency: string;
    updated_at: DateTimeString;
}

export interface PayoutResponse {
    id: string;
    booking_id: string;
    venue_name: string;
    amount: number;
    host_name: string;
    commission_amount: number;
    currency: string;
    status: PayoutStatus;
    eligible_at: DateTimeString;
    paid_at?: DateTimeString;
    failure_reason?: string;
    created_at: DateTimeString;
}

export interface PayoutSummaryResponse {
    total_paid: number;
    total_pending: number;
    currency: string;
    pending_count: number;
    processing_count: number;
    held_count: number;
    failed_count: number;
}

export interface AdminUpdatePayoutStatusRequest {
    status: "pending" | "paid" | "cancelled";
    note?: string;
}

export interface AdminPayoutResponse {
    id: string;
    booking_id: string;
    venue_name: string;
    host_name: string;
    amount: number;
    commission_amount: number;
    currency: string;
    status: PayoutStatus;
    eligible_at: DateTimeString;
    paid_at?: DateTimeString;
    failure_reason?: string;
    created_at: DateTimeString;
}
