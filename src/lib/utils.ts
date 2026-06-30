import type { UserRole } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const navigateToDestination = (role: UserRole) => {
    switch (role) {
        case "admin":
        case "host":
            return "/dashboard";
        case "user":
            return "/";
        default:
            return "/";
    }
};

export function timeAgo(iso: string): string {
    const diffMs = Date.now() - new Date(iso).getTime();
    const minutes = Math.floor(diffMs / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}

interface Props {
    locale?: string;
    currency?: string;
}
export function formatPrice(amount: number, props: Props = {}) {
    // const locale = navigator.language;
    // const currency = navigator.language;
    // console.log(locale, currency);
    const converted = amount / 100;
    return new Intl.NumberFormat(props.locale || "en-GH", {
        currency: props.currency || "GHS",
        style: "currency",
        minimumFractionDigits: converted % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
    }).format(converted);
}
