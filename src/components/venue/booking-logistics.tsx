import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, Time01Icon, Timer01Icon } from "@hugeicons/core-free-icons";
import type { VenueResponse } from "@/types";

export default function BookingLogistics({ venue }: { venue: VenueResponse }) {
    const items = [
        {
            icon: Clock01Icon,
            label: "Minimum booking",
            value: `${venue.minimum_booking_hours} hr${venue.minimum_booking_hours !== 1 ? "s" : ""}`,
        },
        {
            icon: Time01Icon,
            label: "Events end by",
            value: venue.event_end_time,
        },
        {
            icon: Timer01Icon,
            label: "Setup buffer",
            value: `${venue.setup_buffer_mins} min`,
        },
        {
            icon: Timer01Icon,
            label: "Breakdown buffer",
            value: `${venue.breakdown_buffer_mins} min`,
        },
    ];

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">Booking logistics</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {items.map(({ icon, label, value }) => (
                    <div key={label} className="rounded-xl border px-4 py-3 space-y-1">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                            <HugeiconsIcon icon={icon} size={13} />
                            <span className="text-xs">{label}</span>
                        </div>
                        <p className="text-sm font-semibold">{value}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
