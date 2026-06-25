"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon, Refresh01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QueryErrorProps {
    error: unknown;
    onRetry?: () => void;
    title?: string;
    className?: string;
    /** "inline" for a compact banner inside a page, "block" to replace a whole section/card. */
    variant?: "inline" | "block";
}

function getMessage(error: unknown): string {
    return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function QueryError({ error, onRetry, title, className, variant = "inline" }: QueryErrorProps) {
    const message = getMessage(error);

    if (variant === "block") {
        return (
            <div className={cn("flex flex-col items-center justify-center py-16 px-4 text-center", className)}>
                <div className="size-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
                    <HugeiconsIcon icon={AlertCircleIcon} size={28} strokeWidth={1.5} className="text-destructive" />
                </div>
                <h3 className="font-semibold text-lg">{title ?? "Something went wrong"}</h3>
                <p className="text-muted-foreground text-sm mt-1 mb-4 max-w-sm">{message}</p>
                {onRetry && (
                    <Button variant="outline" onClick={onRetry}>
                        <HugeiconsIcon icon={Refresh01Icon} size={14} strokeWidth={2} />
                        Try again
                    </Button>
                )}
            </div>
        );
    }

    return (
        <div className={cn("rounded-xl bg-destructive/10 border border-destructive/20 px-4 py-3", className)}>
            <div className="flex items-center gap-3">
                <HugeiconsIcon icon={AlertCircleIcon} size={18} strokeWidth={2} className="text-destructive shrink-0" />
                <div className="flex-1 min-w-0">
                    {title && <p className="text-sm font-medium text-destructive">{title}</p>}
                    <p className="text-sm text-destructive/90">{message}</p>
                </div>
                {onRetry && (
                    <Button variant="outline" size="sm" onClick={onRetry} className="shrink-0">
                        <HugeiconsIcon icon={Refresh01Icon} size={14} strokeWidth={2} />
                        Retry
                    </Button>
                )}
            </div>
        </div>
    );
}
