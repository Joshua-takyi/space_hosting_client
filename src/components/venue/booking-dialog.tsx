"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import {
    Calendar01Icon,
    Clock01Icon,
    UserGroupIcon,
    Add01Icon,
    MinusSignIcon,
    Location01Icon,
    Tag01Icon,
    CheckmarkCircle01Icon,
    InformationCircleIcon,
} from "@hugeicons/core-free-icons";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateBooking, useVenueAvailability } from "@/hooks/use-bookings";
import { useInitializePayment } from "@/hooks/use-payments";
import { useEffectivePricingRules } from "@/hooks/use-pricing-rules";
import { useValidatePromoCode } from "@/hooks/use-promo-codes";
import type { ValidatePromoCodeResponse } from "@/lib/services/promo-codes";
import { cn, formatPrice } from "@/lib/utils";
import type { VenueResponse } from "@/types";
import { useTracking } from "@/hooks/use-tracking";

const CANCELLATION_POLICY_LABELS: Record<string, string> = {
    flexible: "flexible (full refund up to 24h before)",
    moderate: "moderate (full refund up to 5 days before, 50% up to 24h)",
    strict: "strict (full refund up to 7 days before, 50% up to 48h)",
    non_refundable: "non-refundable",
};

const EVENT_TYPES = [
    "Wedding & Reception",
    "Birthday Party",
    "Corporate Meeting",
    "Conference & Seminar",
    "Product Launch",
    "Team Building",
    "Concert & Live Show",
    "Photo & Film Shoot",
    "Baby Shower",
    "Graduation Celebration",
    "Networking Event",
    "Workshop & Training",
];

interface BookingDialogProps {
    venue: VenueResponse;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

type Step = "form" | "confirm";

interface FormData {
    startTime: string;
    endTime: string;
    eventType: string;
    guests: number;
    note: string;
    specialRequirements: string;
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function calcDuration(start: string, end: string): number | null {
    if (!start || !end) return null;
    const diff = (new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60);
    return diff > 0 ? diff : null;
}

function formatDuration(hours: number): string {
    if (hours < 1) return `${Math.round(hours * 60)} min`;
    if (hours % 24 === 0) return `${hours / 24} day${hours / 24 > 1 ? "s" : ""}`;
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function calcTotal(venue: VenueResponse, hours: number): { line: string; total: string } | null {
    if (!hours) return null;
    if (venue.price_per_hour) {
        const total = venue.price_per_hour * hours;
        return {
            line: `${venue.currency} ${venue.price_per_hour.toLocaleString()} × ${formatDuration(hours)}`,
            total: `${venue.currency} ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
        };
    }
    if (venue.price_per_day && hours >= 1) {
        const days = Math.ceil(hours / 24);
        const total = venue.price_per_day * days;
        return {
            line: `${venue.currency} ${venue.price_per_day.toLocaleString()} × ${days} day${days > 1 ? "s" : ""}`,
            total: `${venue.currency} ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
        };
    }
    return null;
}

function fmt(iso: string) {
    return new Date(iso).toLocaleString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function VenueHeader({ venue }: { venue: VenueResponse }) {
    return (
        <div className="flex items-center gap-3 px-5 py-4 border-b">
            {venue.thumbnail_url ? (
                <Image src={venue.thumbnail_url} alt={venue.name} width={40} height={40} className="size-10 rounded-xl object-cover shrink-0" />
            ) : (
                <div className="size-10 rounded-xl bg-muted shrink-0" />
            )}
            <div className="min-w-0">
                <p className="font-semibold text-sm leading-tight truncate">{venue.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1 truncate">
                    <HugeiconsIcon icon={Location01Icon} size={11} />
                    {[venue.city, venue.country].filter(Boolean).join(", ")}
                </p>
            </div>
        </div>
    );
}

function GuestStepper({ value, onChange, max }: { value: number; onChange: (v: number) => void; max?: number }) {
    return (
        <div className="flex items-center gap-4">
            <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-9 shrink-0 rounded-xl active:scale-95 transition-transform duration-150 ease-out"
                onClick={() => onChange(Math.max(1, value - 1))}
                disabled={value <= 1}
            >
                <HugeiconsIcon icon={MinusSignIcon} size={14} />
            </Button>
            <span className="w-8 text-center text-sm font-bold tabular-nums">{value}</span>
            <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-9 shrink-0 rounded-xl active:scale-95 transition-transform duration-150 ease-out"
                onClick={() => onChange(Math.min(max ?? 999, value + 1))}
                disabled={max !== undefined && value >= max}
            >
                <HugeiconsIcon icon={Add01Icon} size={14} />
            </Button>
            {max && <span className="text-xs text-muted-foreground">max {max}</span>}
        </div>
    );
}

// ── Main component ─────────────────────────────────────────────────────────────

export function BookingDialog({ venue, open, onOpenChange }: BookingDialogProps) {
    const { mutate: createBooking, isPending } = useCreateBooking();
    const { mutate: initPayment, isPending: isPaymentPending } = useInitializePayment();
    const { mutate: validatePromo, isPending: isValidatingPromo } = useValidatePromoCode();
    const { bookingStarted, bookingCompleted, paymentFailed } = useTracking();

    useEffect(() => {
        if (open) {
            bookingStarted(venue.id, venue.name);
        }
    }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

    const [step, setStep] = useState<Step>("form");
    const [formData, setFormData] = useState<FormData>({
        startTime: "",
        endTime: "",
        eventType: "",
        guests: 1,
        note: "",
        specialRequirements: "",
    });
    const [promoInput, setPromoInput] = useState("");
    const [appliedPromo, setAppliedPromo] = useState<(ValidatePromoCodeResponse & { code: string }) | null>(null);

    const hours = calcDuration(formData.startTime, formData.endTime);
    const pricing = hours ? calcTotal(venue, hours) : null;
    const minDateTime = new Date().toISOString().slice(0, 16);

    const isoStart = hours && formData.startTime ? new Date(formData.startTime).toISOString() : "";
    const isoEnd = hours && formData.endTime ? new Date(formData.endTime).toISOString() : "";
    const { data: availability, isLoading: checkingAvailability } = useVenueAvailability(venue.id, isoStart, isoEnd);

    const startDateStr = formData.startTime ? formData.startTime.slice(0, 10) : null;
    const { data: pricingRules = [] } = useEffectivePricingRules(venue.id, startDateStr);
    const isUnavailable = availability?.available === false;
    const isBusy = isPending || isPaymentPending;

    function handleApplyPromo() {
        if (!promoInput.trim()) return;
        // Compute amount in pesewas for validation
        const amountPesewas = pricing ? Math.round(parseFloat(pricing.total.replace(/[^0-9.]/g, "")) * 100) : 0;
        if (amountPesewas <= 0) {
            toast.error("Select booking times first so we can calculate the discount.");
            return;
        }
        validatePromo(
            { code: promoInput.trim().toUpperCase(), amount_pesewas: amountPesewas },
            {
                onSuccess: (res) => {
                    setAppliedPromo({ ...res, code: promoInput.trim().toUpperCase() });
                    toast.success("Promo code applied!");
                },
                onError: () => {
                    setAppliedPromo(null);
                    toast.error("Invalid or expired promo code.");
                },
            },
        );
    }

    function handleFormSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!formData.startTime || !formData.endTime) {
            toast.error("Please select start and end times.");
            return;
        }
        if (new Date(formData.endTime) <= new Date(formData.startTime)) {
            toast.error("End time must be after start time.");
            return;
        }
        if (isUnavailable) {
            toast.error("This venue is already booked for the selected times.");
            return;
        }
        setStep("confirm");
    }

    function handleReset() {
        setStep("form");
        setFormData({ startTime: "", endTime: "", eventType: "", guests: 1, note: "", specialRequirements: "" });
        setPromoInput("");
        setAppliedPromo(null);
        onOpenChange(false);
    }

    function handlePayNow() {
        const { startTime, endTime, eventType, guests, note, specialRequirements } = formData;
        createBooking(
            {
                venue_id: venue.id,
                event_type: eventType || undefined,
                start_time: new Date(startTime).toISOString(),
                end_time: new Date(endTime).toISOString(),
                guests: guests > 0 ? guests : undefined,
                note: note || undefined,
                special_requirements: specialRequirements || undefined,
                promo_code: appliedPromo?.code,
            },
            {
                onSuccess: (booking) => {
                    initPayment(
                        {
                            booking_id: booking.id,
                            callback_url: typeof window !== "undefined" ? `${window.location.origin}/profile/bookings` : undefined,
                        },
                        {
                            onSuccess: (res) => {
                                const amountGHS = booking.total_price ?? 0;
                                bookingCompleted(booking.id, venue.id, amountGHS);
                                window.location.href = res.authorization_url;
                            },
                            onError: () => {
                                const amountGHS = booking.total_price ?? 0;
                                paymentFailed(venue.id, amountGHS, "payment_init_failed");
                                toast.error("Failed to initialize payment. Try again.");
                            },
                        },
                    );
                },
                onError: (err) => {
                    const amountGHS = pricing ? parseFloat(pricing.total.replace(/[^0-9.]/g, "")) : 0;
                    paymentFailed(venue.id, amountGHS, err.message);
                    toast.error(err.message);
                },
            },
        );
    }

    return (
        <Dialog open={open} onOpenChange={handleReset}>
            <DialogHeader className="sr-only">
                <DialogTitle>{step === "form" ? "Book This Space" : "Confirm Your Booking"}</DialogTitle>
                <DialogDescription>{step === "form" ? "Fill in your booking details" : "Review and confirm your booking"}</DialogDescription>
            </DialogHeader>

            <DialogContent className="sm:max-w-[440px] gap-0 p-0 overflow-hidden">
                {/* Step progress */}
                <div className="h-0.5 bg-border">
                    <div className="h-full bg-primary transition-[width] duration-300 ease-out" style={{ width: step === "form" ? "50%" : "100%" }} />
                </div>

                <VenueHeader venue={venue} />

                {step === "form" ? (
                    <form onSubmit={handleFormSubmit}>
                        <div className="px-5 py-5 space-y-6 max-h-[60vh] overflow-y-auto no-scrollbar">
                            {/* When */}
                            <div className="space-y-2.5">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">When</p>
                                <div className="rounded-2xl border overflow-hidden divide-y">
                                    <div className="px-4 py-3 space-y-1">
                                        <Label
                                            htmlFor="start_time"
                                            className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground"
                                        >
                                            Check-in
                                        </Label>
                                        <Input
                                            id="start_time"
                                            type="datetime-local"
                                            min={minDateTime}
                                            value={formData.startTime}
                                            onChange={(e) => setFormData((d) => ({ ...d, startTime: e.target.value }))}
                                            required
                                            className="border-0 shadow-none h-auto p-0 text-sm font-medium focus-visible:ring-0 rounded-none"
                                        />
                                    </div>
                                    <div className="px-4 py-3 space-y-1">
                                        <Label
                                            htmlFor="end_time"
                                            className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground"
                                        >
                                            Check-out
                                        </Label>
                                        <Input
                                            id="end_time"
                                            type="datetime-local"
                                            min={formData.startTime || minDateTime}
                                            value={formData.endTime}
                                            onChange={(e) => setFormData((d) => ({ ...d, endTime: e.target.value }))}
                                            required
                                            className="border-0 shadow-none h-auto p-0 text-sm font-medium focus-visible:ring-0 rounded-none"
                                        />
                                    </div>
                                </div>

                                {hours && (
                                    <div className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-2.5 text-sm">
                                        <span className="text-muted-foreground flex items-center gap-1.5">
                                            <HugeiconsIcon icon={Clock01Icon} size={13} />
                                            {formatDuration(hours)}
                                        </span>
                                        {pricing && <span className="font-semibold">{pricing.total}</span>}
                                    </div>
                                )}

                                {hours && checkingAvailability && (
                                    <p className="text-xs text-muted-foreground px-1 animate-pulse">Checking availability…</p>
                                )}
                                {hours && availability && (
                                    <div
                                        className={cn(
                                            "flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium border",
                                            availability.available
                                                ? "bg-green-500/5 border-green-500/20 text-green-700"
                                                : "bg-red-500/5 border-red-500/20 text-red-700",
                                        )}
                                    >
                                        <HugeiconsIcon
                                            icon={availability.available ? CheckmarkCircle01Icon : InformationCircleIcon}
                                            size={14}
                                            className="shrink-0"
                                        />
                                        {availability.available ? "Available for these times" : "Already booked for this slot — try different times."}
                                    </div>
                                )}
                            </div>

                            {/* Guests */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Guests</p>
                                <GuestStepper
                                    value={formData.guests}
                                    onChange={(v) => setFormData((d) => ({ ...d, guests: v }))}
                                    max={venue.capacity}
                                />
                            </div>

                            {/* Event type */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                    Event type
                                    <span className="normal-case font-normal opacity-60">— optional</span>
                                </p>
                                <Select value={formData.eventType} onValueChange={(v) => setFormData((d) => ({ ...d, eventType: v }))}>
                                    <SelectTrigger className="text-sm rounded-xl">
                                        <SelectValue placeholder="What's the occasion?" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {EVENT_TYPES.map((t) => (
                                            <SelectItem key={t} value={t}>
                                                {t}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Message */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                    Message
                                    <span className="normal-case font-normal opacity-60">— optional</span>
                                </p>
                                <Textarea
                                    id="note"
                                    placeholder="Special requirements, questions, or anything the host should know…"
                                    value={formData.note}
                                    onChange={(e) => setFormData((d) => ({ ...d, note: e.target.value }))}
                                    rows={3}
                                    maxLength={500}
                                    className="resize-none text-sm rounded-xl"
                                />
                                {formData.note.length > 0 && <p className="text-right text-xs text-muted-foreground">{formData.note.length}/500</p>}
                            </div>

                            {/* Promo code */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                    Promo code
                                    <span className="normal-case font-normal opacity-60">— optional</span>
                                </p>
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Enter code"
                                        value={promoInput}
                                        onChange={(e) => {
                                            setPromoInput(e.target.value.toUpperCase());
                                            if (appliedPromo) setAppliedPromo(null);
                                        }}
                                        maxLength={50}
                                        className="rounded-xl text-sm font-mono tracking-wider"
                                    />
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="rounded-xl shrink-0 px-4"
                                        onClick={handleApplyPromo}
                                        disabled={!promoInput.trim() || isValidatingPromo}
                                    >
                                        {isValidatingPromo ? "…" : "Apply"}
                                    </Button>
                                </div>
                                {appliedPromo && (
                                    <div className="flex items-center justify-between rounded-xl bg-green-500/5 border border-green-500/20 px-3.5 py-2.5 text-xs">
                                        <span className="text-green-700 font-medium flex items-center gap-1.5">
                                            <HugeiconsIcon icon={Tag01Icon} size={13} />
                                            {appliedPromo.code} —{" "}
                                            {appliedPromo.discount_type === "percent"
                                                ? `${appliedPromo.discount_value}% off`
                                                : `GH₵ ${(appliedPromo.discount_value / 100).toFixed(2)} off`}
                                        </span>
                                        <button
                                            type="button"
                                            className="text-muted-foreground hover:text-foreground text-xs underline"
                                            onClick={() => {
                                                setAppliedPromo(null);
                                                setPromoInput("");
                                            }}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Special requirements */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                                    Special requirements
                                    <span className="normal-case font-normal opacity-60">— optional</span>
                                </p>
                                <Textarea
                                    id="special_requirements"
                                    placeholder="Any special needs or requests?"
                                    value={formData.specialRequirements}
                                    onChange={(e) => setFormData((d) => ({ ...d, specialRequirements: e.target.value }))}
                                    rows={2}
                                    maxLength={500}
                                    className="resize-none text-sm rounded-xl"
                                />
                            </div>

                            {/* Setup / breakdown info */}
                            {hours && (venue.setup_buffer_mins > 0 || venue.breakdown_buffer_mins > 0 || venue.event_end_time) && (
                                <div className="flex gap-2.5 rounded-xl bg-muted/50 border px-3.5 py-3 text-xs text-muted-foreground leading-relaxed">
                                    <HugeiconsIcon icon={InformationCircleIcon} size={14} className="shrink-0 mt-0.5" />
                                    <span>
                                        {venue.setup_buffer_mins > 0 && (
                                            <>
                                                Setup access from{" "}
                                                <strong className="text-foreground font-medium">
                                                    {fmt(
                                                        new Date(
                                                            new Date(formData.startTime).getTime() - venue.setup_buffer_mins * 60000,
                                                        ).toISOString(),
                                                    )}
                                                </strong>
                                                .{" "}
                                            </>
                                        )}
                                        {venue.breakdown_buffer_mins > 0 && (
                                            <>
                                                Breakdown until{" "}
                                                <strong className="text-foreground font-medium">
                                                    {fmt(
                                                        new Date(
                                                            new Date(formData.endTime).getTime() + venue.breakdown_buffer_mins * 60000,
                                                        ).toISOString(),
                                                    )}
                                                </strong>
                                                .{" "}
                                            </>
                                        )}
                                        {venue.event_end_time && (
                                            <>
                                                Event must end by{" "}
                                                <strong className="text-foreground font-medium">{venue.event_end_time.slice(0, 5)}</strong>.
                                            </>
                                        )}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="border-t px-5 py-4 space-y-3">
                            {pricing && (
                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">{pricing.line}</span>
                                        <span className={cn("font-bold", appliedPromo && "line-through text-muted-foreground")}>{pricing.total}</span>
                                    </div>
                                    {appliedPromo && (
                                        <>
                                            <div className="flex items-center justify-between text-sm text-green-700">
                                                <span>Discount ({appliedPromo.code})</span>
                                                <span>
                                                    − GH₵{" "}
                                                    {(appliedPromo.discount_amount_pesewas / 100).toLocaleString(undefined, {
                                                        maximumFractionDigits: 0,
                                                    })}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm font-bold border-t pt-1.5">
                                                <span>Total</span>
                                                <span>
                                                    GH₵{" "}
                                                    {(appliedPromo.final_amount_pesewas / 100).toLocaleString(undefined, {
                                                        maximumFractionDigits: 0,
                                                    })}
                                                </span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                            <Button
                                type="submit"
                                className="w-full h-11 font-semibold rounded-xl active:scale-[0.97] transition-transform duration-150 ease-out"
                                disabled={isUnavailable || checkingAvailability}
                            >
                                Review Booking
                            </Button>
                        </div>
                    </form>
                ) : (
                    <div>
                        <div className="px-5 py-5 space-y-4">
                            {/* Date range */}
                            <div className="rounded-2xl border overflow-hidden divide-y">
                                <div className="flex items-center gap-3 px-4 py-3.5">
                                    <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <HugeiconsIcon icon={Calendar01Icon} size={15} className="text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Check-in</p>
                                        <p className="text-sm font-semibold mt-0.5">{fmt(formData.startTime)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 px-4 py-3.5">
                                    <div className="size-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                                        <HugeiconsIcon icon={Clock01Icon} size={15} className="text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Check-out</p>
                                        <p className="text-sm font-semibold mt-0.5">{fmt(formData.endTime)}</p>
                                    </div>
                                </div>
                                {hours && (
                                    <div className="flex items-center justify-between px-4 py-2.5 bg-muted/40">
                                        <span className="text-xs text-muted-foreground">Duration</span>
                                        <span className="text-xs font-semibold">{formatDuration(hours)}</span>
                                    </div>
                                )}
                            </div>

                            {/* Details pills */}
                            <div className="flex flex-wrap gap-2">
                                {formData.eventType && (
                                    <div className="flex items-center gap-1.5 text-xs bg-muted rounded-full px-3 py-1.5">
                                        <HugeiconsIcon icon={Tag01Icon} size={12} className="text-muted-foreground" />
                                        {formData.eventType}
                                    </div>
                                )}
                                <div className="flex items-center gap-1.5 text-xs bg-muted rounded-full px-3 py-1.5">
                                    <HugeiconsIcon icon={UserGroupIcon} size={12} className="text-muted-foreground" />
                                    {formData.guests} guest{formData.guests !== 1 ? "s" : ""}
                                </div>
                            </div>

                            {/* Price breakdown */}
                            {pricing ? (
                                <div className="rounded-2xl border overflow-hidden">
                                    <div className="flex items-center justify-between px-4 py-3 text-sm border-b">
                                        <span className="text-muted-foreground">{pricing.line}</span>
                                        <span className="font-medium">{pricing.total}</span>
                                    </div>
                                    {pricingRules.length > 0 && (
                                        <div className="px-4 py-2.5 space-y-1.5 border-b bg-amber-50/60 dark:bg-amber-950/20">
                                            <p className="text-[10px] uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400">
                                                Pricing rules in effect
                                            </p>
                                            {pricingRules.map((rule) => (
                                                <div key={rule.id} className="flex justify-between text-xs text-muted-foreground">
                                                    <span>{rule.name ?? rule.rule_type.replace(/_/g, " ")}</span>
                                                    <span>
                                                        {rule.multiplier != null && `×${rule.multiplier}`}
                                                        {rule.multiplier != null && rule.flat_addition > 0 && " + "}
                                                        {rule.flat_addition > 0 && `+${venue.currency} ${formatPrice(rule.flat_addition)}`}
                                                    </span>
                                                </div>
                                            ))}
                                            <p className="text-[10px] text-amber-700/70 dark:text-amber-400/70 pt-0.5">
                                                Final price confirmed at booking
                                            </p>
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between px-4 py-3.5 bg-primary text-primary-foreground">
                                        <span className="text-sm font-semibold">Est. total</span>
                                        <span className="text-lg font-bold">{pricing.total}</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="rounded-2xl border bg-muted/30 px-4 py-3 text-sm text-muted-foreground text-center">
                                    Pricing will be shared upon host confirmation
                                </div>
                            )}

                            {/* Refund notice */}
                            <div className="flex gap-2.5 rounded-xl bg-blue-500/5 border border-blue-500/15 px-3.5 py-3 text-xs text-muted-foreground leading-relaxed">
                                <HugeiconsIcon icon={InformationCircleIcon} size={14} className="text-blue-500 shrink-0 mt-0.5" />
                                <span>
                                    Payment is required to send your request. If the host declines, you&apos;ll receive a full refund.
                                    {venue.cancellation_policy && (
                                        <>
                                            {" "}
                                            Cancellation policy:{" "}
                                            <strong className="text-foreground font-medium">
                                                {CANCELLATION_POLICY_LABELS[venue.cancellation_policy] ?? venue.cancellation_policy}
                                            </strong>
                                            .
                                        </>
                                    )}
                                </span>
                            </div>
                        </div>

                        <div className="border-t px-5 py-4 space-y-2">
                            <Button
                                className="w-full h-11 font-semibold rounded-xl active:scale-[0.97] transition-transform duration-150 ease-out"
                                onClick={handlePayNow}
                                disabled={isBusy}
                            >
                                {isPending
                                    ? "Creating booking…"
                                    : isPaymentPending
                                      ? "Redirecting to payment…"
                                      : pricing
                                        ? `Pay ${pricing.total}`
                                        : "Send Request"}
                            </Button>
                            <Button
                                variant="ghost"
                                className="w-full text-muted-foreground active:scale-[0.97] transition-transform duration-150 ease-out"
                                onClick={() => setStep("form")}
                                disabled={isBusy}
                            >
                                ← Edit details
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
