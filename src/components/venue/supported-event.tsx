import type { VenueResponse } from "@/types";

const EVENT_TYPES: { key: keyof VenueResponse; label: string }[] = [
    { key: "supports_weddings", label: "Weddings" },
    { key: "supports_conferences", label: "Conferences" },
    { key: "supports_birthdays", label: "Birthdays" },
    { key: "supports_concerts", label: "Concerts" },
    { key: "supports_exhibitions", label: "Exhibitions" },
    { key: "supports_workshops", label: "Workshops" },
    { key: "supports_religious_events", label: "Religious Events" },
    { key: "supports_corporate_events", label: "Corporate Events" },
    { key: "supports_photo_shoots", label: "Photo Shoots" },
    { key: "supports_networking", label: "Networking" },
    { key: "supports_funerals", label: "Funerals" },
];

export default function SupportedEvents({ venue }: { venue: VenueResponse }) {
    const active = EVENT_TYPES.filter((e) => venue[e.key]);
    if (!active.length) return null;

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">Supported events</h2>
            <div className="flex flex-wrap gap-2">
                {active.map((e) => (
                    <span key={e.key} className="rounded-full border px-3 py-1 text-sm text-muted-foreground">
                        {e.label}
                    </span>
                ))}
            </div>
        </section>
    );
}
