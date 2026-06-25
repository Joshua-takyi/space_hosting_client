import type { DateTimeString, VenueResponse } from "./index";

export type BookingStatus = "pending" | "confirmed" | "rejected" | "cancelled" | "completed";

export interface BookingResponse {
    id: string;
    venue_id: string;
    user_id: string;
    host_id: string;
    status: BookingStatus;
    event_type?: string;
    start_time: DateTimeString;
    end_time: DateTimeString;
    setup_start?: DateTimeString;
    breakdown_end?: DateTimeString;
    guests?: number;
    total_price?: number;
    currency: string;
    note?: string;
    special_requirements?: string;
    deposit_amount?: number;
    deposit_paid_at?: DateTimeString;
    confirmed_at?: DateTimeString;
    rejected_at?: DateTimeString;
    completed_at?: DateTimeString;
    cancellation_reason?: string;
    cancelled_by?: string;
    created_at: DateTimeString;
    updated_at: DateTimeString;
    venue?: VenueResponse;
}

export interface BookingMessageResponse {
    id: string;
    booking_id: string;
    sender_id: string;
    message: string;
    attachments?: string[];
    is_read: boolean;
    created_at: DateTimeString;
}

export interface SendMessageRequest {
    message: string;
    attachments?: string[];
}

export interface UnreadMessageCountResponse {
    count: number;
}

export interface ConversationItem {
    bookingId: string;
    venueName: string;
    thumbnail?: string;
    status: BookingStatus;
    startTime: string;
    endTime: string;
    bookingPath: string;
}

export interface CreateBookingRequest {
    venue_id: string;
    event_type?: string;
    start_time: DateTimeString;
    end_time: DateTimeString;
    guests?: number;
    note?: string;
    special_requirements?: string;
    setup_start?: DateTimeString;
    breakdown_end?: DateTimeString;
    promo_code?: string;
}

export interface UpdateBookingStatusRequest {
    status: "confirmed" | "rejected";
}

export interface CancelBookingRequest {
    reason?: string;
}

export interface AvailabilityResponse {
    available: boolean;
}

export interface BookedSlot {
    start_time: DateTimeString;
    end_time: DateTimeString;
    status: "pending" | "confirmed";
}

export interface RefundPreviewResponse {
    refund_percent: number;
    refund_amount?: number;
    currency: string;
}

export interface AdminBookingResponse {
    id: string;
    status: BookingStatus;
    event_type?: string;
    start_time: DateTimeString;
    end_time: DateTimeString;
    guests?: number;
    total_price?: number;
    currency: string;
    created_at: DateTimeString;
    venue_name: string;
    guest_name: string;
    host_name: string;
}
