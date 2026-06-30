import { useAuthStore } from "@/store";
import type { ChartPoint } from "@/types";
import { DashboardChart } from "./revenue-chart";
import { Suspense, useState } from "react";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { RangeToggle } from "./range-toggle";
import { ErrorBoundary } from "../error-boundary";
import { Skeleton } from "../ui/skeleton";

const RANGE_OPTIONS = [
    { value: 3, label: "Last 3 months" },
    { value: 6, label: "Last 6 months" },
    { value: 12, label: "Last 12 months" },
];

interface Props {
    admin?: { data: ChartPoint[] | undefined; isLoading: boolean };
    host?: { data: ChartPoint[] | undefined; isLoading: boolean };
}
function AdminRevenueTrendSection({ data, isLoading }: { data: ChartPoint[]; isLoading: boolean }) {
    const [months, setMonths] = useState(6);
    return <RevenueTrend data={data} isLoading={isLoading} months={months} monthsChange={setMonths} />;
}

function HostRevenueTrendSection({ data, isLoading }: { data: ChartPoint[]; isLoading: boolean }) {
    const [months, setMonths] = useState(6);
    return <RevenueTrend data={data} isLoading={isLoading} months={months} monthsChange={setMonths} />;
}

export default function ChartSection({ admin, host }: Props) {
    const role = useAuthStore((s) => s.user?.role);
    if (role === "admin" && admin) return <AdminRevenueTrendSection data={admin.data ?? []} isLoading={admin.isLoading} />;
    if (role === "host" && host) return <HostRevenueTrendSection data={host.data ?? []} isLoading={host.isLoading} />;
    return null;
}

function RevenueTrend({
    data,
    isLoading,
    months,
    monthsChange,
}: {
    data: ChartPoint[];
    isLoading: boolean;
    months?: number;
    monthsChange?: (value: number) => void;
}) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Platform Revenue</CardTitle>
                <CardDescription>Gross revenue for the selected period</CardDescription>
                {monthsChange ? (
                    <CardAction>
                        <RangeToggle options={RANGE_OPTIONS} value={months} onChange={monthsChange} />
                    </CardAction>
                ) : null}
            </CardHeader>
            <CardContent>
                <ErrorBoundary>
                    <Suspense fallback={<Skeleton className="h-64" />}>
                        <RevenueTrendSection data={data} isLoading={isLoading} />
                    </Suspense>
                </ErrorBoundary>
            </CardContent>
        </Card>
    );
}

function RevenueTrendSection({ data, isLoading }: { data: ChartPoint[]; isLoading: boolean }) {
    return (
        <DashboardChart
            data={data}
            isLoading={isLoading}
            config={{
                value: {
                    label: "Total revenue",
                    color: "var(--chart-3)",
                },
            }}
        />
    );
}
