"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";
import { useNotificationDialogStore } from "@/store/notification-dialog-store";
import {
    NOTIFICATION_ICON,
    NOTIFICATION_STYLE,
    NOTIFICATION_FALLBACK_ICON,
    NOTIFICATION_FALLBACK_STYLE,
    getNotificationLink,
} from "@/lib/notifications";
import { cn } from "@/lib/utils";

export function NotificationDialog() {
    const notification = useNotificationDialogStore((s) => s.notification);
    const close = useNotificationDialogStore((s) => s.close);
    const role = useAuthStore((s) => s.user?.role);

    const icon = notification ? NOTIFICATION_ICON[notification.type] ?? NOTIFICATION_FALLBACK_ICON : NOTIFICATION_FALLBACK_ICON;
    const style = notification ? NOTIFICATION_STYLE[notification.type] ?? NOTIFICATION_FALLBACK_STYLE : NOTIFICATION_FALLBACK_STYLE;
    const link = notification ? getNotificationLink(notification, role) : undefined;

    return (
        <Dialog open={!!notification} onOpenChange={(open) => !open && close()}>
            <DialogContent className="sm:max-w-[420px]">
                {notification && (
                    <>
                        <DialogHeader>
                            <div className={cn("size-10 rounded-full flex items-center justify-center mb-1", style)}>
                                <HugeiconsIcon icon={icon} size={18} strokeWidth={1.75} />
                            </div>
                            <DialogTitle>{notification.title}</DialogTitle>
                            <DialogDescription>
                                {new Date(notification.created_at).toLocaleString(undefined, {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </DialogDescription>
                        </DialogHeader>

                        <p className="text-sm text-foreground leading-relaxed">{notification.message}</p>

                        {link && (
                            <DialogFooter>
                                <Button asChild>
                                    <Link href={link} onClick={close}>View details</Link>
                                </Button>
                            </DialogFooter>
                        )}
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
