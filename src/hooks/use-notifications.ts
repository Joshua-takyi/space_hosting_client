import { useEffect, useRef } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { listNotifications, getUnreadNotificationCount, markNotificationAsRead, markAllNotificationsAsRead } from "@/lib/services/notifications";
import { useAuthStore } from "@/store/auth-store";
import { useNotificationDialogStore } from "@/store/notification-dialog-store";
import type { NotificationResponse, PaginationQuery, UnreadCountResponse } from "@/types";
import { BASE_URL } from "@/config";

export function useNotifications(params?: PaginationQuery) {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["notifications", "list", params],
        queryFn: () => listNotifications(params),
        enabled: !!user,
        staleTime: 1000 * 60 * 2,
    });
}

export function useUnreadNotificationCount() {
    const user = useAuthStore((s) => s.user);
    return useQuery({
        queryKey: ["notifications", "unread-count"],
        queryFn: () => getUnreadNotificationCount(),
        enabled: !!user,
    });
}

export function useMarkNotificationAsRead() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => markNotificationAsRead(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
    });
}

export function useMarkAllNotificationsAsRead() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => markAllNotificationsAsRead(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
    });
}

/**
 * Opens a Server-Sent Events connection for real-time notifications and
 * keeps the React Query caches (list + unread count) in sync. Mount this
 * once near the root of the authenticated app (e.g. in the navbar).
 */
export function useNotificationStream() {
    const user = useAuthStore((s) => s.user);
    const token = useAuthStore((s) => s.token);
    const queryClient = useQueryClient();
    const toastIds = useRef(new Map<string, string | number>());

    useEffect(() => {
        if (!user || !token) return;

        const url = `${BASE_URL}/api/v1/notifications/stream?token=${encodeURIComponent(token)}`;
        const source = new EventSource(url);

        source.addEventListener("notification", (event) => {
            const notification = JSON.parse((event as MessageEvent).data) as NotificationResponse;

            queryClient.setQueryData<UnreadCountResponse>(["notifications", "unread-count"], (old) => ({
                count: (old?.count ?? 0) + (notification.is_read ? 0 : 1),
            }));
            queryClient.invalidateQueries({ queryKey: ["notifications", "list"] });

            const toastId = toast(notification.title, {
                description: notification.message,
                action: {
                    label: "View",
                    onClick: () => useNotificationDialogStore.getState().open(notification),
                },
            });
            toastIds.current.set(notification.id, toastId);
        });

        return () => {
            source.close();
        };
    }, [user, token, queryClient]);

    // Dismiss a notification's toast once it has been opened/read, however that happened.
    useEffect(() => {
        return useNotificationDialogStore.subscribe((state) => {
            const id = state.notification?.id;
            if (!id) return;

            const toastId = toastIds.current.get(id);
            if (toastId !== undefined) {
                toast.dismiss(toastId);
                toastIds.current.delete(id);
            }
        });
    }, []);
}
