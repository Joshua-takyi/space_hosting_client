"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listBookingMessages, sendBookingMessage, markMessagesRead, getUnreadMessageCount } from "@/lib/services/messages";
import { useAuthStore } from "@/store/auth-store";
import type { SendMessageRequest } from "@/types";

export function useBookingMessages(bookingId: string) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["booking-messages", bookingId],
        queryFn: () => listBookingMessages(bookingId),
        enabled: !!user && !!bookingId,
        refetchInterval: 30_000,
    });
}

export function useSendMessage(bookingId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: SendMessageRequest) => sendBookingMessage(bookingId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["booking-messages", bookingId] });
            queryClient.invalidateQueries({ queryKey: ["booking-messages", bookingId, "unread"] });
        },
    });
}

export function useMarkMessagesRead(bookingId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => markMessagesRead(bookingId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["booking-messages", bookingId] });
            queryClient.invalidateQueries({ queryKey: ["booking-messages", bookingId, "unread"] });
        },
    });
}

export function useUnreadMessageCount(bookingId: string) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["booking-messages", bookingId, "unread"],
        queryFn: () => getUnreadMessageCount(bookingId),
        enabled: !!user && !!bookingId,
        refetchInterval: 30_000,
    });
}
