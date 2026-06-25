"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/store/auth-store";
import type { BookingMessageResponse } from "@/types";
import { BASE_URL } from "@/config";

const MAX_BACKOFF_MS = 30_000;

interface WSEnvelope {
    type: string;
    payload: unknown;
}

export function useWebSocket() {
    const user = useAuthStore((s) => s.user);
    const token = useAuthStore((s) => s.token);
    const queryClient = useQueryClient();
    const reconnectDelay = useRef(1_000);
    const wsRef = useRef<WebSocket | null>(null);
    const unmounted = useRef(false);
    const reconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (!user || !token) return;
        unmounted.current = false;

        function connect() {
            if (unmounted.current) return;

            const wsBase = BASE_URL.replace(/^http/, "ws");
            const url = `${wsBase}/api/v1/ws?token=${encodeURIComponent(token!)}`;
            const ws = new WebSocket(url);
            wsRef.current = ws;

            ws.onopen = () => {
                reconnectDelay.current = 1_000;
            };

            ws.onmessage = (event) => {
                let envelope: WSEnvelope;
                try {
                    envelope = JSON.parse(event.data as string) as WSEnvelope;
                } catch {
                    return;
                }

                if (envelope.type === "booking_message") {
                    const msg = envelope.payload as BookingMessageResponse;
                    const bookingId = msg?.booking_id;
                    if (bookingId) {
                        queryClient.invalidateQueries({ queryKey: ["booking-messages", bookingId] });
                        queryClient.invalidateQueries({ queryKey: ["booking-messages", bookingId, "unread"] });
                    }
                }
            };

            ws.onclose = () => {
                wsRef.current = null;
                if (unmounted.current) return;
                const delay = reconnectDelay.current;
                reconnectDelay.current = Math.min(delay * 2, MAX_BACKOFF_MS);
                reconnectTimer.current = setTimeout(connect, delay);
            };

            ws.onerror = () => {
                ws.close();
            };
        }

        connect();

        return () => {
            unmounted.current = true;
            if (reconnectTimer.current !== null) {
                clearTimeout(reconnectTimer.current);
                reconnectTimer.current = null;
            }
            wsRef.current?.close(1000, "unmounting");
            wsRef.current = null;
        };
    }, [user, token, queryClient]);
}
