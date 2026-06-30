import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle01Icon, CancelCircleIcon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { VenueResponse } from "@/types";
import { cn } from "@/lib/utils";

type FeatureGroup = {
    label: string;
    items: { key: keyof VenueResponse; label: string }[];
};

const GROUPS: FeatureGroup[] = [
    {
        label: "Facilities",
        items: [
            { key: "bridal_suite", label: "Bridal Suite" },
            { key: "changing_rooms", label: "Changing Rooms" },
            { key: "storage_room", label: "Storage Room" },
            { key: "green_room", label: "Green Room" },
            { key: "loading_bay", label: "Loading Bay" },
            { key: "bar_available", label: "Bar" },
            { key: "kitchen_available", label: "Kitchen" },
        ],
    },
    {
        label: "Tech & AV",
        items: [
            { key: "sound_system", label: "Sound System" },
            { key: "microphones", label: "Microphones" },
            { key: "led_screen", label: "LED Screen" },
            { key: "lighting_system", label: "Lighting System" },
            { key: "projector", label: "Projector" },
            { key: "dj_booth", label: "DJ Booth" },
            { key: "stage_available", label: "Stage" },
            { key: "recording_capabilities", label: "Recording" },
            { key: "livestream_capabilities", label: "Livestream" },
        ],
    },
    {
        label: "Power & Connectivity",
        items: [
            { key: "wifi_available", label: "Wi-Fi" },
            { key: "generator_available", label: "Generator" },
            { key: "backup_power_available", label: "Backup Power" },
        ],
    },
    {
        label: "Catering",
        items: [
            { key: "inhouse_catering", label: "In-house Catering" },
            { key: "external_catering_allowed", label: "External Catering" },
            { key: "outside_food_allowed", label: "Outside Food" },
            { key: "alcohol_allowed", label: "Alcohol Allowed" },
        ],
    },
    {
        label: "Policies",
        items: [
            { key: "smoking_allowed", label: "Smoking Allowed" },
            { key: "noise_restrictions", label: "Noise Restrictions" },
            { key: "decor_restrictions", label: "Décor Restrictions" },
        ],
    },
    {
        label: "Accessibility",
        items: [
            { key: "wheelchair_accessible", label: "Wheelchair Accessible" },
            { key: "elevator_available", label: "Elevator" },
            { key: "pet_friendly", label: "Pet Friendly" },
            { key: "child_friendly", label: "Child Friendly" },
        ],
    },
];

function FeatureItem({ label, enabled }: { label: string; enabled: boolean }) {
    return (
        <div className="flex items-center gap-2.5 text-sm">
            <HugeiconsIcon
                icon={enabled ? CheckmarkCircle01Icon : CancelCircleIcon}
                size={16}
                className={cn("shrink-0", enabled ? "text-green-500" : "text-muted-foreground/40")}
            />
            <span className={cn(!enabled && "text-muted-foreground/50 line-through")}>{label}</span>
        </div>
    );
}

export default function VenueFeatures({ venue }: { venue: VenueResponse }) {
    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold">Amenities & features</h2>

            {/* Preview — first group inline */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4">
                {GROUPS[0].items.slice(0, 6).map(({ key, label }) => (
                    <FeatureItem key={key} label={label} enabled={Boolean(venue[key])} />
                ))}
            </div>

            <Dialog>
                <DialogTrigger>
                    <Button variant="outline" size="sm" className="gap-1.5">
                        Show all features
                        <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                    </Button>
                </DialogTrigger>

                <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>All features</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-6 pt-2">
                        {GROUPS.map((group) => (
                            <div key={group.label} className="space-y-2.5">
                                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.label}</p>
                                <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                                    {group.items.map(({ key, label }) => (
                                        <FeatureItem key={key} label={label} enabled={Boolean(venue[key])} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>
        </section>
    );
}
