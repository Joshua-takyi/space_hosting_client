import { formatPrice } from "@/lib/utils";
import type { VenueResponse } from "@/types";

export default function VenuePills({ venue }: { venue: VenueResponse }) {
    return (
        <section className="mt-5 flex flex-wrap gap-2.5">
            {venue.capacity ? (
                <span className="inline-flex items-center gap-1.5 text-sm bg-secondary text-secondary-foreground px-4 py-2 rounded-full">
                    Up to <strong className="font-semibold">{venue.capacity.toLocaleString()}</strong> guests
                </span>
            ) : null}
            {venue.seated_capacity ? (
                <span className="inline-flex items-center gap-1.5 text-sm bg-secondary text-secondary-foreground px-4 py-2 rounded-full">
                    <strong className="font-semibold">{venue.seated_capacity.toLocaleString()}</strong> seated
                </span>
            ) : null}
            {venue.standing_capacity ? (
                <span className="inline-flex items-center gap-1.5 text-sm bg-secondary text-secondary-foreground px-4 py-2 rounded-full">
                    <strong className="font-semibold">{venue.standing_capacity.toLocaleString()}</strong> standing
                </span>
            ) : null}
            {venue.booking_count > 0 && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-secondary text-secondary-foreground px-4 py-2 rounded-full">
                    <strong className="font-semibold">{venue.booking_count}</strong> bookings hosted
                </span>
            )}
            {venue.price_per_hour ? (
                <span className="inline-flex items-center gap-1.5 text-sm bg-accent text-accent-foreground px-4 py-2 rounded-full">
                    From <strong className="font-semibold">{formatPrice(venue.price_per_hour)}</strong>/ hr
                </span>
            ) : null}
            {venue.price_per_day ? (
                <span className="inline-flex items-center gap-1.5 text-sm bg-accent text-accent-foreground px-4 py-2 rounded-full">
                    <strong className="font-semibold">{formatPrice(venue.price_per_day || 0)}</strong>/ day
                </span>
            ) : null}
            {venue.view_count > 0 && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-secondary text-secondary-foreground px-4 py-2 rounded-full">
                    <strong className="font-semibold">{venue.view_count.toLocaleString()}</strong> views
                </span>
            )}
        </section>
    );
}
