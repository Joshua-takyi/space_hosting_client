import { useState } from "react";
import type { VenueResponse } from "@/types";

const CHAR_LIMIT = 280;

export default function Description({ venue }: { venue: VenueResponse }) {
    const [expanded, setExpanded] = useState(false);
    const isLong = (venue.description?.length ?? 0) > CHAR_LIMIT;
    const displayText = expanded || !isLong ? venue.description : venue.description?.slice(0, CHAR_LIMIT).trimEnd() + "…";

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">About this property</h2>

            <p className="text-sm text-muted-foreground leading-relaxed">{displayText || "No description provided."}</p>

            {isLong && (
                <button onClick={() => setExpanded((p) => !p)} className="text-sm font-medium underline-offset-4 hover:underline">
                    {expanded ? "Show less" : "Show more"}
                </button>
            )}
        </section>
    );
}
