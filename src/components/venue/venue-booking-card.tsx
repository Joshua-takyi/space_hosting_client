"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserGroupIcon, ShieldCheck } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";
import { AuthDialog } from "@/components/auth/auth-dialog";
import { BookingDialog } from "./booking-dialog";
import { cn, formatPrice } from "@/lib/utils";
import type { VenueResponse } from "@/types";

interface VenueBookingCardProps {
    venue: VenueResponse;
}

export function VenueBookingCard({ venue }: VenueBookingCardProps) {
    const user = useAuthStore((s) => s.user);
    const [bookingOpen, setBookingOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);

    const hasPricing = venue.price_per_hour || venue.price_per_day;
    const hasExtras = venue.cleaning_fee > 0 || venue.security_deposit > 0 || (venue.weekend_rate_multiplier ?? 1) > 1;

    function handleBookNow() {
        if (!user) setAuthOpen(true);
        else setBookingOpen(true);
    }

    return (
        <>
            <div className="sticky top-18 rounded-3xl border bg-card shadow-sm p-5 space-y-5">
                {/* Pricing */}
                {hasPricing ? (
                    <div className="space-y-0.5">
                        {venue.price_per_hour && (
                            <div className="flex items-baseline gap-1.5">
                                <span className="text-3xl font-bold tracking-tight">
                                    {venue.currency} {venue.price_per_hour.toLocaleString()}
                                </span>
                                <span className="text-sm text-muted-foreground font-medium">/ hour</span>
                            </div>
                        )}
                        {venue.price_per_day && (
                            <p
                                className={cn(
                                    "font-medium",
                                    venue.price_per_hour ? "text-sm text-muted-foreground" : "text-3xl font-bold tracking-tight text-foreground",
                                )}
                            >
                                {venue.price_per_hour ? (
                                    `${venue.currency} ${venue.price_per_day.toLocaleString()} / day`
                                ) : (
                                    <>
                                        {venue.currency} {venue.price_per_day.toLocaleString()}{" "}
                                        <span className="text-sm font-medium text-muted-foreground">/ day</span>
                                    </>
                                )}
                            </p>
                        )}
                    </div>
                ) : (
                    <div>
                        <p className="text-xl font-bold">Pricing on request</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Book to get a quote</p>
                    </div>
                )}

                {venue.capacity && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-muted rounded-full px-3 py-1.5">
                        <HugeiconsIcon icon={UserGroupIcon} size={12} />
                        Up to {venue.capacity} guests
                    </div>
                )}

                {/* Pricing breakdown */}
                {hasExtras && (
                    <div className="space-y-2 rounded-2xl bg-muted/50 p-3.5">
                        {venue.cleaning_fee > 0 && (
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Cleaning fee</span>
                                <span className="font-medium">{formatPrice(venue.cleaning_fee)}</span>
                            </div>
                        )}
                        {venue.security_deposit > 0 && (
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Security deposit</span>
                                <span className="font-medium">{formatPrice(venue.security_deposit)}</span>
                            </div>
                        )}
                        {(venue.weekend_rate_multiplier ?? 1) > 1 && (
                            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-foreground bg-accent rounded-full px-3 py-1.5">
                                Weekend rates apply
                            </div>
                        )}
                    </div>
                )}

                {/* CTA */}
                <div className="space-y-3">
                    <Button
                        className="w-full h-12 text-base font-semibold rounded-2xl active:scale-[0.97] transition-transform duration-150 ease-out"
                        onClick={handleBookNow}
                    >
                        Reserve This Space
                    </Button>
                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                        <HugeiconsIcon icon={ShieldCheck} size={11} />
                        <span>Secure booking · No charge until confirmed</span>
                    </div>
                </div>
            </div>

            <BookingDialog venue={venue} open={bookingOpen} onOpenChange={setBookingOpen} />
            <AuthDialog isOpen={authOpen} onOpenChange={setAuthOpen} defaultTab="login" />
        </>
    );
}
