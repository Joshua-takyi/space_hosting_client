import { HugeiconsIcon } from "@hugeicons/react";
import { Home01Icon, SunCloudAngledRainZap01Icon, WheelchairIcon, Baby01Icon, TreeIcon } from "@hugeicons/core-free-icons";
import type { VenueResponse } from "@/types";
import { cn } from "@/lib/utils";

const FEATURES: {
    key: keyof VenueResponse;
    label: string;
    icon?: Parameters<typeof HugeiconsIcon>[0]["icon"];
}[] = [
    { key: "indoor", label: "Indoor", icon: Home01Icon },
    { key: "outdoor", label: "Outdoor", icon: TreeIcon },
    { key: "covered_outdoor", label: "Covered Outdoor", icon: SunCloudAngledRainZap01Icon },
    { key: "air_conditioned", label: "Air Conditioned" },
    { key: "wheelchair_accessible", label: "Wheelchair Accessible", icon: WheelchairIcon },
    { key: "elevator_available", label: "Elevator" },
    { key: "pet_friendly", label: "Pet Friendly" },
    { key: "child_friendly", label: "Child Friendly", icon: Baby01Icon },
];

export default function SpaceOverview({ venue }: { venue: VenueResponse }) {
    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">Space overview</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {FEATURES.map(({ key, label, icon }) => {
                    const enabled = Boolean(venue[key]);
                    return (
                        <div
                            key={key}
                            className={cn(
                                "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm",
                                enabled ? "border-foreground/10 text-foreground" : "border-dashed opacity-40",
                            )}
                        >
                            {icon && <HugeiconsIcon icon={icon} size={16} className="shrink-0" />}
                            <span className="leading-tight">{label}</span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
