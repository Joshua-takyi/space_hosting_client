import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUp01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { DeltaResponse } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardProps {
    label: string;
    isLoading?: boolean;
    value: number | string;
    delta?: DeltaResponse;
    headline?: string;
    caption?: string;
    tone?: string;
}

/** Dashboard stat card — label + trend badge on top, large value, footer lines. */
export function StatCard({ label, isLoading, value, delta, headline, caption, tone }: StatCardProps) {
    return (
        <Card className="rounded-2xl p-5 gap-4 bg-card">
            <div className="flex items-start justify-between gap-3">
                <p className={cn("text-sm text-muted-foreground", tone)}>{label}</p>
                {delta && (
                    <Badge variant="outline" className="gap-1 px-1.5 font-medium tabular-nums shrink-0">
                        {delta.trend !== "neutral" && (
                            <HugeiconsIcon
                                icon={delta.trend === "up" ? ArrowUp01Icon : ArrowDown01Icon}
                                size={11}
                                strokeWidth={2.5}
                                className={cn(
                                    delta.trend === "up" && "text-emerald-600 dark:text-emerald-400",
                                    delta.trend === "down" && "text-red-600 dark:text-red-400",
                                )}
                            />
                        )}
                        {delta.value}
                    </Badge>
                )}
            </div>

            <div className="text-2xl lg:text-[1.7rem] font-bold tracking-tight tabular-nums leading-none">
                {isLoading ? <Skeleton className="h-8 w-16" /> : value}
            </div>

            {(headline || caption) && (
                <div className="space-y-0.5">
                    {headline && (
                        <p className="text-sm font-medium flex items-center gap-1.5">
                            {headline}
                            {delta && delta.trend !== "neutral" && (
                                <HugeiconsIcon icon={delta.trend === "up" ? ArrowUp01Icon : ArrowDown01Icon} size={12} strokeWidth={2} />
                            )}
                        </p>
                    )}
                    {caption && <p className="text-sm text-muted-foreground">{caption}</p>}
                </div>
            )}
        </Card>
    );
}
