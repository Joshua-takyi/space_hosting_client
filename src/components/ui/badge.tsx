import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
    "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
    {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
                secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
                destructive:
                    "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
                outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
                ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
                link: "text-primary underline-offset-4 hover:underline",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

export type BadgeColor = "success" | "warning" | "danger" | "info" | "gray" | "primary" | "secondary" | "amber" | "cool" | "accent" | "neutral";

const colorStyles: Record<BadgeColor, Record<string, string>> = {
    success: {
        solid: "bg-green-600 text-white border-green-600",
        soft: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
        outline: "text-green-700 border-green-300 dark:text-green-400 dark:border-green-700",
    },
    warning: {
        solid: "bg-yellow-500 text-white border-yellow-500",
        soft: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800",
        outline: "text-yellow-700 border-yellow-300 dark:text-yellow-400 dark:border-yellow-700",
    },
    danger: {
        solid: "bg-red-600 text-white border-red-600",
        soft: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800",
        outline: "text-red-700 border-red-300 dark:text-red-400 dark:border-red-700",
    },
    info: {
        solid: "bg-blue-600 text-white border-blue-600",
        soft: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800",
        outline: "text-blue-700 border-blue-300 dark:text-blue-400 dark:border-blue-700",
    },
    gray: {
        solid: "bg-gray-500 text-white border-gray-500",
        soft: "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800/30 dark:text-gray-400 dark:border-gray-700",
        outline: "text-gray-700 border-gray-300 dark:text-gray-400 dark:border-gray-600",
    },
    primary: {
        solid: "bg-primary text-primary-foreground border-primary",
        soft: "bg-primary/10 text-primary border-primary/20",
        outline: "text-primary border-primary/30",
    },
    secondary: {
        solid: "bg-secondary text-secondary-foreground border-border",
        soft: "bg-secondary text-secondary-foreground border-border",
        outline: "text-secondary-foreground border-border",
    },
    amber: {
        solid: "bg-amber-500 text-white border-amber-500",
        soft: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800",
        outline: "text-amber-700 border-amber-300 dark:text-amber-400 dark:border-amber-700",
    },
    cool: {
        solid: "bg-teal-600 text-white border-teal-600",
        soft: "bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-900/30 dark:text-teal-400 dark:border-teal-800",
        outline: "text-teal-700 border-teal-300 dark:text-teal-400 dark:border-teal-700",
    },
    accent: {
        solid: "bg-accent text-accent-foreground border-accent",
        soft: "bg-accent/60 text-accent-foreground border-accent",
        outline: "text-accent-foreground border-accent",
    },
    neutral: {
        solid: "bg-muted text-muted-foreground border-border",
        soft: "bg-muted text-muted-foreground border-border",
        outline: "text-muted-foreground border-border",
    },
};

function Badge({
    className,
    variant = "default",
    color,
    asChild = false,
    ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { color?: BadgeColor; asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : "span";

    const resolvedVariant = color ? (variant === "default" ? "solid" : variant) : variant;

    const colorClass = color && resolvedVariant !== "ghost" && resolvedVariant !== "link" ? (colorStyles[color]?.[resolvedVariant] ?? "") : "";

    return (
        <Comp
            data-slot="badge"
            data-variant={resolvedVariant}
            data-color={color}
            className={cn(badgeVariants({ variant: resolvedVariant }), colorClass, className)}
            {...props}
        />
    );
}

export { Badge, badgeVariants };
