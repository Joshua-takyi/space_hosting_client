import { cn } from "@/lib/utils";
import type { ComponentPropsWithRef } from "react";

interface WrapperProps extends ComponentPropsWithRef<"div"> {
    children: React.ReactNode;
    mid?: boolean;
    fluid?: boolean;
}

export default function Wrapper({ children, fluid, mid, className, ...props }: WrapperProps) {
    return (
        <div
            className={cn("mx-auto px-4 max-w-[75rem]", className, fluid ? "container min-w-full md:px-10 md:py-10" : "", mid ? "sm:max-w-6xl" : "")}
            {...props}
        >
            {children}
        </div>
    );
}
