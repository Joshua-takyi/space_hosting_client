import { HugeiconsIcon } from "@hugeicons/react";
import { BellDotIcon, Notification01Icon } from "@hugeicons/core-free-icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
    useUnreadNotificationCount,
    useNotifications,
    useMarkNotificationAsRead,
    useMarkAllNotificationsAsRead,
    useNotificationStream,
} from "@/hooks/use-notifications";
import { useWebSocket } from "@/hooks/use-websocket";
import { useNotificationDialogStore } from "@/store/notification-dialog-store";
import type { NotificationResponse } from "@/types";
import { cn, timeAgo } from "@/lib/utils";
import { QueryError } from "@/components/ui/query-error";

function NotificationItem({ notification }: { notification: NotificationResponse }) {
    const { mutate: markAsRead } = useMarkNotificationAsRead();
    const openDialog = useNotificationDialogStore((s) => s.open);

    function handleClick() {
        if (!notification.is_read) markAsRead(notification.id);
        openDialog(notification);
    }

    return (
        <button
            onClick={handleClick}
            className={cn("w-full text-left rounded-xl px-3 py-2.5 transition-colors hover:bg-muted/60", !notification.is_read && "bg-primary/5")}
        >
            <div className="flex items-start gap-2">
                {!notification.is_read && <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />}
                <div className={cn("min-w-0 flex-1", notification.is_read && "pl-3.5")}>
                    <p className="text-sm font-medium leading-tight truncate">{notification.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notification.message}</p>
                    <p className="text-[11px] text-muted-foreground/70 mt-1">{timeAgo(notification.created_at)}</p>
                </div>
            </div>
        </button>
    );
}

export function NotificationBell() {
    useNotificationStream();
    useWebSocket();

    const { data: unread } = useUnreadNotificationCount();
    const { data, isLoading, error, refetch } = useNotifications({ page: 1, page_size: 10, unread_only: true });
    const { mutate: markAllAsRead, isPending: markingAll } = useMarkAllNotificationsAsRead();

    const notifications = data?.data ?? [];
    const unreadCount = unread?.count ?? 0;

    return (
        <Popover>
            <PopoverTrigger>
                <button className="relative p-2 rounded-lg hover:bg-muted transition-colors" aria-label="Notifications">
                    <HugeiconsIcon icon={BellDotIcon} size={20} />
                    {unreadCount > 0 && (
                        <span className="absolute top-1 right-1 flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full bg-red-500 text-white text-[10px] font-semibold leading-none">
                            {unreadCount > 9 ? "9+" : unreadCount}
                        </span>
                    )}
                </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                    <p className="text-sm font-semibold">Notifications</p>
                    {unreadCount > 0 && (
                        <button
                            onClick={() => markAllAsRead()}
                            disabled={markingAll}
                            className="text-xs font-medium text-primary hover:underline disabled:opacity-50"
                        >
                            Mark all as read
                        </button>
                    )}
                </div>

                <div className="max-h-96 overflow-y-auto p-2 space-y-1">
                    {isLoading ? (
                        <p className="text-sm text-muted-foreground text-center py-6">Loading…</p>
                    ) : error ? (
                        <div className="p-2">
                            <QueryError error={error} onRetry={refetch} title="Couldn't load notifications" />
                        </div>
                    ) : notifications.length === 0 ? (
                        <div className="flex flex-col items-center gap-2 py-8 px-4 text-center">
                            <div className="size-10 rounded-full bg-muted flex items-center justify-center">
                                <HugeiconsIcon icon={Notification01Icon} size={18} className="text-muted-foreground" />
                            </div>
                            <p className="text-sm font-medium">You're all caught up</p>
                            <p className="text-xs text-muted-foreground">New notifications will appear here.</p>
                        </div>
                    ) : (
                        notifications.map((n: NotificationResponse) => <NotificationItem key={n.id} notification={n} />)
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}
