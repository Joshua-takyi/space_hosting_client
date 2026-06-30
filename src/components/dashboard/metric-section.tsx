import { formatPrice } from "@/lib/utils";
import { useAuthStore } from "@/store";
import type { AdminOverviewResponse, DeltaResponse, HostOverviewResponse } from "@/types";
import { StatCard } from "./stat-card";

interface Props {
    adminOverview: AdminOverviewResponse | undefined;
    hostOverview: HostOverviewResponse | undefined;
    isLoading: boolean;
}

function AdminMetricsSection({ adminOverview, isLoading }: Props) {
    return <AdminMetrics data={adminOverview} isLoading={isLoading} />;
}

function HostMetricsSection({ hostOverview, isLoading }: Props) {
    return <HostMetrics isLoading={isLoading} data={hostOverview} />;
}

export default function MetricSection(props: Props) {
    const role = useAuthStore((s) => s.user?.role);
    if (role === "admin") return <AdminMetricsSection {...props} />;
    if (role === "host") return <HostMetricsSection {...props} />;
}

interface AdminMetricsProps {
    data: AdminOverviewResponse | undefined;
    isLoading: boolean;
}

interface AdminCardConfig {
    label: string;
    getValue: (d: AdminOverviewResponse) => number | string;
    getDelta: (d: AdminOverviewResponse) => DeltaResponse;
    headline?: string;
    caption?: string;
}

interface HostMetricsProps {
    data: HostOverviewResponse | undefined;
    isLoading: boolean;
}

interface HostCardConfig {
    label: string;
    getValue: (d: HostOverviewResponse) => number | string;
    getDelta?: (d: HostOverviewResponse) => DeltaResponse;
    headline?: string;
    caption?: string;
}

const HOST_CARDS: HostCardConfig[] = [
    {
        label: "Total Revenue",
        getValue: (d) => formatPrice(d.total_revenue),
        getDelta: (d) => d.revenue_delta,
        headline: "Gross platform revenue",
        caption: "Before refunds and payouts",
    },
    {
        label: "Total Bookings",
        getValue: (d) => d.total_bookings,
        getDelta: (d) => d.bookings_delta,
        headline: "Successful reservations",
        caption: "Excluding cancelled bookings",
    },
    {
        label: "Total Venues",
        getValue: (d) => d.total_venues,
        // getDelta: (d)=> d.venues_delta,
        headline: "Listed on platform",
        caption: "Active and pending approval",
    },
    {
        label: "Active Venues",
        getValue: (d) => d.active_venues,
        headline: "",
        caption: "",
    },
];

const ADMIN_CARDS: AdminCardConfig[] = [
    {
        label: "Total Revenue",
        getValue: (d) => formatPrice(d.total_revenue),
        getDelta: (d) => d.revenue_delta,
        headline: "Gross platform revenue",
        caption: "Before refunds and payouts",
    },
    {
        label: "Total Users",
        getValue: (d) => d.total_users,
        getDelta: (d) => d.users_delta,
        headline: "All registered accounts",
        caption: "Includes pending verification",
    },
    {
        label: "Total Venues",
        getValue: (d) => d.total_venues,
        getDelta: (d) => d.venues_delta,
        headline: "Listed on platform",
        caption: "Active and pending approval",
    },
    {
        label: "Total Bookings",
        getValue: (d) => d.total_bookings,
        getDelta: (d) => d.bookings_delta,
        headline: "Successful reservations",
        caption: "Excluding cancelled bookings",
    },
];

function AdminMetrics({ data, isLoading }: AdminMetricsProps) {
    return (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ADMIN_CARDS.map((card) => (
                <StatCard
                    key={card.label}
                    label={card.label}
                    isLoading={isLoading}
                    caption={card.caption}
                    headline={card.headline}
                    value={data ? card.getValue(data) : 0}
                    delta={data ? card.getDelta(data) : undefined}
                />
            ))}
        </section>
    );
}

function HostMetrics({ data, isLoading }: HostMetricsProps) {
    return (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HOST_CARDS.map((card) => (
                <StatCard
                    key={card.label}
                    label={card.label}
                    isLoading={isLoading}
                    caption={card.caption}
                    headline={card.headline}
                    value={data ? card.getValue(data) : 0}
                    // delta={data ? card.getDelta(data) : undefined}
                />
            ))}
        </section>
    );
}
