import type { IconSvgElement } from "@hugeicons/react";
import {
    Calendar03Icon,
    Cancel01Icon,
    CheckmarkCircle02Icon,
    HonourStarIcon,
    InboxIcon,
    Message01Icon,
    MoneyExchange01Icon,
    MoneyReceiveCircleIcon,
    Wallet01Icon,
    Building01Icon,
} from "@hugeicons/core-free-icons";

import type { NotificationResponse, NotificationType, UserRole } from "@/types";

export const NOTIFICATION_ICON: Record<NotificationType, IconSvgElement> = {
    booking_created: Calendar03Icon,
    booking_confirmed: CheckmarkCircle02Icon,
    booking_rejected: Cancel01Icon,
    booking_cancelled: Cancel01Icon,
    booking_completed: CheckmarkCircle02Icon,
    booking_message: Message01Icon,
    payment_success: Wallet01Icon,
    payment_refunded: MoneyExchange01Icon,
    review_received: HonourStarIcon,
    venue_suspended: Building01Icon,
    venue_activated: Building01Icon,
    payout_sent: MoneyReceiveCircleIcon,
    payout_failed: Cancel01Icon,
};

export const NOTIFICATION_STYLE: Record<NotificationType, string> = {
    booking_created: "bg-blue-100 text-blue-600",
    booking_confirmed: "bg-emerald-100 text-emerald-600",
    booking_rejected: "bg-red-100 text-red-600",
    booking_cancelled: "bg-red-100 text-red-600",
    booking_completed: "bg-emerald-100 text-emerald-600",
    booking_message: "bg-primary/10 text-primary",
    payment_success: "bg-emerald-100 text-emerald-600",
    payment_refunded: "bg-amber-100 text-amber-600",
    review_received: "bg-amber-100 text-amber-600",
    venue_suspended: "bg-red-100 text-red-600",
    venue_activated: "bg-emerald-100 text-emerald-600",
    payout_sent: "bg-emerald-100 text-emerald-600",
    payout_failed: "bg-red-100 text-red-600",
};

export const NOTIFICATION_FALLBACK_ICON = InboxIcon;
export const NOTIFICATION_FALLBACK_STYLE = "bg-muted text-muted-foreground";

/** Where "View details" should take the user for a given notification, based on their role. */
export function getNotificationLink(notification: NotificationResponse, role?: UserRole): string | undefined {
    switch (notification.type) {
        case "booking_created":
            return "/host/bookings";
        case "booking_confirmed":
        case "booking_rejected":
        case "booking_cancelled":
        case "booking_completed":
        case "payment_success":
        case "payment_refunded":
            return "/profile/bookings";
        case "booking_message": {
            const bookingId = notification.data?.booking_id as string | undefined;
            return bookingId
                ? (role === "host" || role === "admin" ? `/host/bookings/${bookingId}` : `/profile/bookings/${bookingId}`)
                : "/profile/bookings";
        }
        case "review_received":
            return "/host/venues";
        case "venue_suspended":
        case "venue_activated":
            return "/host/venues";
        case "payout_sent":
        case "payout_failed":
            return "/host/earnings";
        default:
            return role === "host" || role === "admin" ? "/host" : "/profile";
    }
}
