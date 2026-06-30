import { Input } from "@/components/ui/input";

interface DataTableHeaderProps {
    search?: boolean;
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    children?: React.ReactNode;
}

export function DataTableHeader({ search, searchValue, onSearchChange, children }: DataTableHeaderProps) {
    if (!search && !children) return null;

    return (
        <div className="flex items-center justify-between gap-4 p-4">
            {search ? (
                <Input placeholder="Search..." value={searchValue ?? ""} onChange={(e) => onSearchChange?.(e.target.value)} className="max-w-sm" />
            ) : (
                <div />
            )}
            {children && <div className="flex items-center gap-2">{children}</div>}
        </div>
    );
}
