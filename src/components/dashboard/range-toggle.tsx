import { cn } from "@/lib/utils";

export interface RangeOption {
    value: number;
    label: string;
}

interface RangeToggleProps {
    options: RangeOption[];
    value: number;
    onChange: (value: number) => void;
}

/** Segmented control for switching chart time ranges — shared by admin & host. */
export function RangeToggle({ options, value, onChange }: RangeToggleProps) {
    return (
        <div className="flex items-center rounded-lg border border-border p-0.5 bg-muted/40">
            {options.map((opt) => (
                <button
                    key={opt.value}
                    onClick={() => onChange(opt.value)}
                    className={cn(
                        "px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap",
                        value === opt.value
                            ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                            : "text-muted-foreground hover:text-foreground",
                    )}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    );
}
