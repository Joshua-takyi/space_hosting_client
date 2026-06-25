import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import type { VenueResponse } from "@/types";
import type { VenueFeature } from "@/lib/venue-features";

interface VenueFeatureGridProps {
  title: string;
  venue: VenueResponse;
  features: VenueFeature[];
  /** When true, unavailable features are shown muted/struck rather than hidden. */
  showUnavailable?: boolean;
  columns?: 2 | 3;
}

/**
 * Renders a labelled grid of boolean venue features. Returns null when the
 * venue has none of the listed features (and showUnavailable is off).
 */
export function VenueFeatureGrid({
  title,
  venue,
  features,
  showUnavailable = false,
  columns = 3,
}: VenueFeatureGridProps) {
  const available = features.filter((f) => Boolean(venue[f.key]));
  const shown = showUnavailable ? features : available;

  if (shown.length === 0) return null;

  return (
    <section>
      {title && <h2 className="font-display text-2xl font-semibold mb-4">{title}</h2>}
      <div
        className={cn(
          "grid gap-3",
          columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
        )}
      >
        {shown.map((f) => {
          const on = Boolean(venue[f.key]);
          return (
            <div
              key={f.key as string}
              className={cn(
                "flex items-center gap-2.5 text-sm rounded-2xl border px-3.5 py-3",
                on ? "border-border bg-card" : "border-dashed border-border bg-muted/40 text-muted-foreground"
              )}
            >
              <HugeiconsIcon
                icon={on ? f.icon : Cancel01Icon}
                size={18}
                className={cn("shrink-0", on ? "text-primary" : "text-muted-foreground")}
              />
              <span className={cn(!on && "line-through")}>{f.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
