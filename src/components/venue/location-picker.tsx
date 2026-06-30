import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon, MapsCircle01Icon } from "@hugeicons/core-free-icons";
import type { VenueResponse } from "@/types";

export default function VenueLocation({ venue }: { venue: VenueResponse }) {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${venue.latitude},${venue.longitude}`;

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">Location</h2>

            {/* Map embed */}
            <div className="relative w-full overflow-hidden rounded-2xl border aspect-[16/7]">
                <iframe
                    title="venue-map"
                    className="w-full h-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${venue.latitude},${venue.longitude}&z=15&output=embed`}
                />
            </div>

            {/* Address row */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <HugeiconsIcon icon={Location01Icon} size={15} className="shrink-0 mt-0.5" />
                    <span>
                        {venue.address}, {venue.city}, {venue.country}
                    </span>
                </div>
                <a
                    href="https://www.google.com/maps?q=12.9221,77.5751"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-medium text-primary shrink-0 hover:underline"
                >
                    <HugeiconsIcon icon={MapsCircle01Icon} size={13} />
                    Get directions
                </a>
            </div>
        </section>
    );
}
