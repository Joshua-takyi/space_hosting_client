"use client";

import { useId } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";

import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { ChartPoint } from "@/types";

type ChartType = "area" | "bar" | "line";

type Config = ChartConfig & {
    value: {
        label: string;
        color: string;
    };
};

interface TrendChartProps {
    data: ChartPoint[];
    config: Config;
    type?: ChartType; // new prop to select chart type
    className?: string;
    isLoading?: boolean;
}

/** Flexible chart for time trends – supports area, bar, and line. */
export function DashboardChart({ data, config, type = "area", className, isLoading }: TrendChartProps) {
    const gradientId = useId();

    // Common props for all chart types
    const commonChartProps = {
        data,
        margin: { top: 12 },
    };

    // Render the appropriate chart
    const renderChart = () => {
        switch (type) {
            case "area":
                return (
                    <AreaChart {...commonChartProps}>
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--color-value)" stopOpacity={1} />
                                <stop offset="100%" stopColor="var(--color-value)" stopOpacity={0.55} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 6" />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10} />
                        <ChartTooltip cursor={{ fill: "var(--color-value)", opacity: 0.08 }} content={<ChartTooltipContent hideLabel />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Area type="basis" dataKey="value" stroke="var(--color-value)" strokeWidth={2} fill={`url(#${gradientId})`} />
                    </AreaChart>
                );

            case "bar":
                return (
                    <BarChart {...commonChartProps}>
                        <CartesianGrid vertical={false} strokeDasharray="3 6" />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10} />
                        <ChartTooltip cursor={{ fill: "var(--color-value)", opacity: 0.08 }} content={<ChartTooltipContent hideLabel />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar dataKey="value" fill="var(--color-value)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                );

            case "line":
                return (
                    <LineChart {...commonChartProps}>
                        <CartesianGrid vertical={false} strokeDasharray="3 6" />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10} />
                        <ChartTooltip cursor={{ fill: "var(--color-value)", opacity: 0.08 }} content={<ChartTooltipContent hideLabel />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Line type="basis" dataKey="value" stroke="var(--color-value)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                    </LineChart>
                );

            default:
                return null;
        }
    };

    return (
        <ChartContainer config={config} className={className ?? "aspect-auto h-52 sm:h-60 w-full lg:min-h-[40dvh]"}>
            {renderChart()}
        </ChartContainer>
    );
}
