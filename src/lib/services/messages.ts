import { apiClient } from "@/lib/api/client";
import type { BookingMessageResponse, SendMessageRequest, UnreadMessageCountResponse } from "@/types";

export async function listBookingMessages(bookingId: string): Promise<BookingMessageResponse[]> {
    const res = await apiClient.get<BookingMessageResponse[]>(`/api/v1/bookings/${bookingId}/messages`);
    return res.data;
}

export async function sendBookingMessage(bookingId: string, data: SendMessageRequest): Promise<BookingMessageResponse> {
    const res = await apiClient.post<BookingMessageResponse>(`/api/v1/bookings/${bookingId}/messages`, data);
    return res.data;
}

export async function markMessagesRead(bookingId: string): Promise<void> {
    await apiClient.post(`/api/v1/bookings/${bookingId}/messages/read`);
}

export async function getUnreadMessageCount(bookingId: string): Promise<UnreadMessageCountResponse> {
    const res = await apiClient.get<UnreadMessageCountResponse>(`/api/v1/bookings/${bookingId}/messages/unread-count`);
    return res.data;
}
