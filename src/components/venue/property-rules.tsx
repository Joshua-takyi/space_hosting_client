import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle01Icon, ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons";
import type { VenueResponse } from "@/types";

const PREVIEW_COUNT = 3;

export default function PropertyRules({ venue }: { venue: VenueResponse }) {
    const [expanded, setExpanded] = useState(false);
    const rules = venue.additional_rules ?? [];

    if (!rules.length) return null;

    const visible = expanded ? rules : rules.slice(0, PREVIEW_COUNT);
    const hasMore = rules.length > PREVIEW_COUNT;

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">Property rules</h2>

            <ul className="space-y-3">
                {visible.map((rule, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} className="shrink-0 mt-0.5 text-green-500" />
                        <span className="leading-relaxed">{rule}</span>
                    </li>
                ))}
            </ul>

            {hasMore && (
                <button
                    onClick={() => setExpanded((p) => !p)}
                    className="flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                >
                    <HugeiconsIcon icon={expanded ? ArrowUp01Icon : ArrowDown01Icon} size={14} />
                    {expanded ? "Show less" : `Show all ${rules.length} rules`}
                </button>
            )}
        </section>
    );
}
