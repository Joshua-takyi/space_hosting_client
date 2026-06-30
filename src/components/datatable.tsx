import { useState, useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Loader from "./loader";
import { useIsMobile } from "@/hooks/use-mobile";
import { DataTableHeader } from "./datatableheader";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    title?: string;
    isLoading?: boolean;
    noDataText?: string;
    headerChildren?: React.ReactNode;
    search?: boolean;
    rowClick?: (row: TData) => void;
    pagination?: {
        pageIndex: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
    onPageChange?: (page: number) => void;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    isLoading,
    noDataText = "No Results",
    headerChildren,
    search,
    rowClick,
    pagination,
    onPageChange,
}: DataTableProps<TData, TValue>) {
    const isMobile = useIsMobile();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredData = useMemo(() => {
        if (!search || !searchQuery.trim()) return data;
        const q = searchQuery.toLowerCase();
        return data.filter((row) =>
            Object.values(row as Record<string, unknown>).some((val) =>
                String(val ?? "")
                    .toLowerCase()
                    .includes(q),
            ),
        );
    }, [data, search, searchQuery]);

    const table = useReactTable({
        data: filteredData,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    const rows = table.getRowModel().rows;
    const headerGroups = table.getHeaderGroups();

    const visibleHeaders = headerGroups[0]?.headers ?? [];

    const { pageIndex, totalPages } = pagination ?? {};
    const showPagination = totalPages != null && totalPages > 1;

    return (
        <div className="overflow-hidden rounded-md border">
            <DataTableHeader search={search} searchValue={searchQuery} onSearchChange={setSearchQuery}>
                {headerChildren}
            </DataTableHeader>

            {isMobile ? (
                <div className="flex flex-col gap-3 p-4">
                    {isLoading ? (
                        <div className="flex h-24 items-center justify-center">
                            <Loader />
                        </div>
                    ) : rows.length ? (
                        rows.map((row) => (
                            <Card
                                key={row.id}
                                className={rowClick ? "cursor-pointer" : undefined}
                                onClick={rowClick ? () => rowClick(row.original) : undefined}
                            >
                                <CardContent className="pt-4 text-sm">
                                    {row.getVisibleCells().map((cell, i) => {
                                        const header = visibleHeaders[i];
                                        const label =
                                            header && !header.isPlaceholder ? flexRender(header.column.columnDef.header, header.getContext()) : null;
                                        return (
                                            <div key={cell.id} className="flex justify-between py-1 border-b last:border-0">
                                                <span className="text-muted-foreground font-medium">{label}</span>
                                                <span>{flexRender(cell.column.columnDef.cell, cell.getContext())}</span>
                                            </div>
                                        );
                                    })}
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <p className="h-24 text-center text-muted-foreground flex items-center justify-center">{noDataText}</p>
                    )}
                </div>
            ) : (
                <Table>
                    <TableHeader>
                        {headerGroups.map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    <Loader />
                                </TableCell>
                            </TableRow>
                        ) : rows.length ? (
                            rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className={rowClick ? "cursor-pointer" : undefined}
                                    onClick={rowClick ? () => rowClick(row.original) : undefined}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    {noDataText}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            )}

            {showPagination && onPageChange && (
                <div className="flex items-center justify-between border-t px-4 py-3">
                    <p className="text-sm text-muted-foreground">
                        Page {pageIndex} of {totalPages}
                    </p>
                    <div className="flex items-center gap-1">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={pageIndex === 1}
                            onClick={() => onPageChange(pageIndex! - 1)}
                        >
                            Previous
                        </Button>
                        {generatePageNumbers(pageIndex!, totalPages!).map((p, i) =>
                            p === "..." ? (
                                <span key={`ellipsis-${i}`} className="px-2 text-muted-foreground">
                                    ...
                                </span>
                            ) : (
                                <Button
                                    key={p}
                                    variant={p === pageIndex ? "default" : "outline"}
                                    size="sm"
                                    className="min-w-9"
                                    onClick={() => onPageChange(p)}
                                >
                                    {p}
                                </Button>
                            ),
                        )}
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={pageIndex === totalPages}
                            onClick={() => onPageChange(pageIndex! + 1)}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

/**
 * Usage example in a page component:
 *
 * const [page, setPage] = useState(1);
 * const { data, isLoading } = useAdminListHook(page);
 *
 * <DataTable
 *   columns={columns}
 *   data={data?.data ?? []}
 *   isLoading={isLoading}
 *   pagination={{
 *     pageIndex: data?.page ?? 1,
 *     pageSize: data?.page_size ?? 20,
 *     total: data?.total ?? 0,
 *     totalPages: data?.total_pages ?? 0,
 *   }}
 *   onPageChange={(p) => setPage(p)}
 * />
 *
 * Pagination controls only render when totalPages > 1.
 * The hook must accept a page parameter and re-fetch when it changes.
 */
function generatePageNumbers(current: number, total: number): (number | "...")[] {
    if (total <= 7) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }

    const pages: (number | "...")[] = [];
    if (current <= 4) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push("...");
        pages.push(total);
    } else if (current >= total - 3) {
        pages.push(1);
        pages.push("...");
        for (let i = total - 4; i <= total; i++) pages.push(i);
    } else {
        pages.push(1);
        pages.push("...");
        for (let i = current - 1; i <= current + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(total);
    }
    return pages;
}
