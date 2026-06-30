import type { VenueResponse } from "@/types";
import { CheckmarkBadge01Icon, Crown, Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { VenueActions } from "./venue-actions";

const LUXURY_LABELS: Record<number, string> = {
    1: "Budget",
    2: "Standard",
    3: "Premium",
    4: "Luxury",
    5: "Ultra-luxury",
};

export default function VenueHeader({ venue }: { venue: VenueResponse }) {
    return (
        <section className="space-y-1.5">
            {/* Name row */}
            <div className="flex items-start justify-between gap-4">
                <h1 className="text-[clamp(1.4rem,3vw,2.2rem)] font-semibold uppercase leading-tight tracking-tight">{venue.name}</h1>
                <VenueActions venueId={venue.id} venueName={venue.name} />
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                {/* Location */}
                <span className="flex items-center gap-1">
                    <HugeiconsIcon icon={Location01Icon} size={13} className="shrink-0" />
                    {venue.city}, {venue.country}
                </span>

                <span className="text-border">·</span>

                {/* Budget / luxury tier */}
                {venue.luxury_level && (
                    <>
                        <HugeiconsIcon icon={Crown} size={13} className="shrink-0" />
                        {LUXURY_LABELS[venue.luxury_level] ?? venue.budget_category}
                    </>
                )}

                {/* Verified badge */}
                {venue.is_verified && (
                    <>
                        <span className="text-border">·</span>
                        <span className="flex items-center gap-1 text-chart-3 font-medium">
                            <HugeiconsIcon icon={CheckmarkBadge01Icon} size={14} className="shrink-0" />
                            Verified
                        </span>
                    </>
                )}
            </div>
        </section>
    );
}
