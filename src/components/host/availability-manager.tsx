"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Delete01Icon, Calendar03Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useBlockedDates, useSetAvailability, useBulkBlock, useDeleteAvailability } from "@/hooks/use-blocked-dates";
import type { BlockedDate } from "@/types";
import { toast } from "sonner";

interface AvailabilityManagerProps {
    venueId: string;
}

export function AvailabilityManager({ venueId }: AvailabilityManagerProps) {
    const { data: blockedDates = [], isLoading } = useBlockedDates(venueId);
    const { mutate: setAvail, isPending: setting } = useSetAvailability(venueId);
    const { mutate: bulkBlock, isPending: bulking } = useBulkBlock(venueId);
    const { mutate: deleteAvail, isPending: deleting } = useDeleteAvailability(venueId);

    const [deleteTarget, setDeleteTarget] = useState<BlockedDate | null>(null);

    // Single date form
    const [singleDate, setSingleDate] = useState("");
    const [singleReason, setSingleReason] = useState("");

    // Bulk form
    const [bulkStart, setBulkStart] = useState("");
    const [bulkEnd, setBulkEnd] = useState("");
    const [bulkReason, setBulkReason] = useState("");

    function handleSingleBlock() {
        if (!singleDate) return;
        setAvail(
            { date: singleDate, is_available: false, reason: singleReason || undefined },
            {
                onSuccess: () => {
                    setSingleDate("");
                    setSingleReason("");
                    toast.success("Date blocked");
                },
                onError: (e) => toast.error(e.message ?? "Failed to block date"),
            },
        );
    }

    function handleBulkBlock() {
        if (!bulkStart || !bulkEnd) return;
        bulkBlock(
            { start_date: bulkStart, end_date: bulkEnd, reason: bulkReason || undefined },
            {
                onSuccess: () => {
                    setBulkStart("");
                    setBulkEnd("");
                    setBulkReason("");
                    toast.success("Dates blocked");
                },
                onError: (e) => toast.error(e.message ?? "Failed to block dates"),
            },
        );
    }

    function handleDelete() {
        if (!deleteTarget) return;
        deleteAvail(deleteTarget.id, {
            onSuccess: () => { setDeleteTarget(null); toast.success("Date unblocked"); },
            onError: (e) => toast.error(e.message ?? "Failed to unblock date"),
        });
    }

    const unavailableDates = blockedDates.filter((d) => !d.is_available).sort((a, b) => a.date.localeCompare(b.date));

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold">Availability Management</h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                    Block out dates when your venue is unavailable. Blocked dates show in red on the public calendar and cannot be booked.
                </p>
            </div>

            <Tabs defaultValue="block">
                <TabsList>
                    <TabsTrigger value="block">Block Dates</TabsTrigger>
                    <TabsTrigger value="list">
                        Blocked Dates
                        {unavailableDates.length > 0 && (
                            <span className="ml-1.5 bg-primary/10 text-primary text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                                {unavailableDates.length}
                            </span>
                        )}
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="block" className="mt-4 space-y-4">
                    {/* Single date block */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <HugeiconsIcon icon={Calendar03Icon} size={15} className="text-muted-foreground" />
                                Block a single date
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Date</Label>
                                    <Input
                                        type="date"
                                        value={singleDate}
                                        onChange={(e) => setSingleDate(e.target.value)}
                                        min={new Date().toISOString().slice(0, 10)}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Reason <span className="text-muted-foreground text-xs font-normal">(optional)</span></Label>
                                    <Input
                                        value={singleReason}
                                        onChange={(e) => setSingleReason(e.target.value)}
                                        placeholder="e.g. Private event"
                                    />
                                </div>
                            </div>
                            <Button
                                size="sm"
                                onClick={handleSingleBlock}
                                disabled={!singleDate || setting}
                            >
                                {setting ? "Blocking…" : "Block date"}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Bulk block */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <HugeiconsIcon icon={Calendar03Icon} size={15} className="text-muted-foreground" />
                                Block a date range
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Start date</Label>
                                    <Input
                                        type="date"
                                        value={bulkStart}
                                        onChange={(e) => setBulkStart(e.target.value)}
                                        min={new Date().toISOString().slice(0, 10)}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>End date</Label>
                                    <Input
                                        type="date"
                                        value={bulkEnd}
                                        onChange={(e) => setBulkEnd(e.target.value)}
                                        min={bulkStart || new Date().toISOString().slice(0, 10)}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Reason <span className="text-muted-foreground text-xs font-normal">(optional)</span></Label>
                                    <Input
                                        value={bulkReason}
                                        onChange={(e) => setBulkReason(e.target.value)}
                                        placeholder="e.g. Renovation"
                                    />
                                </div>
                            </div>
                            <Button
                                size="sm"
                                onClick={handleBulkBlock}
                                disabled={!bulkStart || !bulkEnd || bulking}
                            >
                                {bulking ? "Blocking…" : "Block range"}
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="list" className="mt-4">
                    {isLoading && (
                        <div className="space-y-2">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-12 rounded-xl bg-muted animate-pulse" />
                            ))}
                        </div>
                    )}

                    {!isLoading && unavailableDates.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-border p-8 text-center">
                            <p className="text-sm text-muted-foreground">No blocked dates.</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Use the &ldquo;Block Dates&rdquo; tab to make dates unavailable.
                            </p>
                        </div>
                    )}

                    {!isLoading && unavailableDates.length > 0 && (
                        <div className="divide-y divide-border rounded-2xl border border-border overflow-hidden">
                            {unavailableDates.map((d) => (
                                <div key={d.id} className="flex items-center gap-3 px-4 py-3">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium tabular-nums">{d.date}</p>
                                        {d.reason && (
                                            <p className="text-xs text-muted-foreground mt-0.5 truncate">{d.reason}</p>
                                        )}
                                    </div>
                                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-destructive/10 text-destructive shrink-0">
                                        Blocked
                                    </span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8 text-destructive hover:text-destructive shrink-0"
                                        onClick={() => setDeleteTarget(d)}
                                    >
                                        <HugeiconsIcon icon={Delete01Icon} size={14} />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </TabsContent>
            </Tabs>

            {/* Unblock confirm */}
            <AlertDialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Unblock {deleteTarget?.date}?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This date will become available again for new bookings.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} disabled={deleting}>
                            {deleting ? "Unblocking…" : "Unblock"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
