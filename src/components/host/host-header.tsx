"use client";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { HostMobileNav } from "./host-sidebar";

const TITLES: Record<string, string> = {
    "/host": "Dashboard",
    "/host/venues/new": "List a Venue",
    "/host/venues": "My Venues",
    "/host/bookings": "Bookings",
    "/host/earnings": "Earnings",
    "/host/settings": "Account",
};

export function HostHeader() {
    return (
        <DashboardHeader
            titles={TITLES}
            rootPath="/host"
            fallbackTitle="Host"
            mobileNav={<HostMobileNav />}
        />
    );
}
