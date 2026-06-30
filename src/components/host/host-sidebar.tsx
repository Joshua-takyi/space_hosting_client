"use client";

import {
    Home01Icon,
    Building01Icon,
    Add01Icon,
    UserIcon,
    Calendar03Icon,
    Wallet01Icon,
    Message01Icon,
    MegaphoneIcon,
    ShieldCheck,
} from "@hugeicons/core-free-icons";

import {
    DashboardSidebar,
    DashboardMobileNav,
    type DashboardNavItem,
} from "@/components/dashboard/dashboard-sidebar";

const MANAGE_NAV: DashboardNavItem[] = [
    { href: "/host", label: "Dashboard", icon: Home01Icon, exact: true },
    { href: "/host/venues", label: "My Venues", icon: Building01Icon, exclude: ["/host/venues/new"] },
    { href: "/host/bookings", label: "Bookings", icon: Calendar03Icon },
    { href: "/host/messages", label: "Messages", icon: Message01Icon },
    { href: "/host/earnings", label: "Earnings", icon: Wallet01Icon },
    { href: "/host/promotions", label: "Promotions", icon: MegaphoneIcon },
    { href: "/host/verification", label: "Verification", icon: ShieldCheck },
];

const ACCOUNT_NAV: DashboardNavItem[] = [
    { href: "/host/venues/new", label: "List a Venue", icon: Add01Icon, exact: true },
    { href: "/host/settings", label: "Account", icon: UserIcon, exact: true },
];

export function HostSidebar() {
    return (
        <DashboardSidebar
            brandHref="/host"
            brandSubtitle="Host Dashboard"
            groups={[
                { label: "Manage", items: MANAGE_NAV },
                { label: "Account", items: ACCOUNT_NAV },
            ]}
        />
    );
}

/* Mobile horizontal nav — rendered inside the header on small screens */
export function HostMobileNav() {
    return <DashboardMobileNav items={[...MANAGE_NAV, ...ACCOUNT_NAV]} />;
}
