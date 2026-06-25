import { Component, type ErrorInfo, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon, Refresh01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorBoundaryProps {
    children: ReactNode;
    /** Custom UI shown instead of the default fallback. Receives the error and a reset function. */
    fallback?: ReactNode | ((error: Error, reset: () => void) => ReactNode);
    onError?: (error: Error, errorInfo: ErrorInfo) => void;
    className?: string;
}

interface ErrorBoundaryState {
    error: Error | null;
}

// Class component because React has no hook-based way to catch render errors.
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = { error: null };

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        this.props.onError?.(error, errorInfo);
    }

    reset = () => this.setState({ error: null });

    render() {
        const { error } = this.state;
        const { children, fallback, className } = this.props;

        if (!error) return children;

        if (typeof fallback === "function") return fallback(error, this.reset);
        if (fallback) return fallback;

        return (
            <div className={cn("flex flex-col items-center justify-center py-16 px-4 text-center", className)}>
                <div className="size-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
                    <HugeiconsIcon icon={AlertCircleIcon} size={28} strokeWidth={1.5} className="text-destructive" />
                </div>
                <h3 className="font-semibold text-lg">Something went wrong</h3>
                <p className="text-muted-foreground text-sm mt-1 mb-4 max-w-sm">{error.message || "This section couldn't be displayed."}</p>
                <Button variant="outline" onClick={this.reset}>
                    <HugeiconsIcon icon={Refresh01Icon} size={14} strokeWidth={2} />
                    Try again
                </Button>
            </div>
        );
    }
}
