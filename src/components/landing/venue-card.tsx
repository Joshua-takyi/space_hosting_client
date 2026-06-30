"use client";

import { FavouriteIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { AuthDialog } from "@/components/auth/auth-dialog";
import { useAddFavourite, useIsFavourited, useRemoveFavourite } from "@/hooks/use-favourites";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import type { VenueResponse } from "@/types";

interface VenueCardProps {
    venue: VenueResponse;
}
export function VenueCard({ venue }: VenueCardProps) {
    const user = useAuthStore((s) => s.user);
    const [authOpen, setAuthOpen] = useState(false);

    const { data: favData } = useIsFavourited(venue.id);
    const isSaved = favData?.is_favourited ?? false;
    const addFav = useAddFavourite();
    const removeFav = useRemoveFavourite();

    function handleSave(e: React.MouseEvent) {
        e.preventDefault();
        if (!user) {
            setAuthOpen(true);
            return;
        }
        if (isSaved) {
            removeFav.mutate(venue.id, { onError: () => toast.error("Couldn't remove") });
        } else {
            addFav.mutate(venue.id, { onError: () => toast.error("Couldn't save") });
        }
    }

    return (
        <>
            <Link to={`/venues/${venue.slug}`} className="group block">
                {/* Square image */}
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted">
                    {venue.thumbnail_url && (
                        <img
                            src={venue.thumbnail_url}
                            alt={venue.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    )}
                    <button type="button" onClick={handleSave} aria-label={isSaved ? "Unsave" : "Save"} className="absolute top-2 right-2">
                        <HugeiconsIcon
                            icon={FavouriteIcon}
                            size={18}
                            className={cn("drop-shadow-sm transition-colors", isSaved ? "text-rose-500 fill-rose-500" : "text-white")}
                        />
                    </button>
                </div>

                {/* Info */}
                <div className="mt-2 px-0.5">
                    <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-[13px] font-medium text-foreground">{venue.name}</p>
                        {venue.price_per_hour ? (
                            <p className="shrink-0 text-[13px] font-medium text-foreground">
                                {venue.currency} {venue.price_per_hour.toLocaleString()}
                                <span className="font-normal text-muted-foreground">/hr</span>
                            </p>
                        ) : (
                            <span className="shrink-0 text-xs text-muted-foreground">Contact</span>
                        )}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{[venue.city, venue.country].filter(Boolean).join(", ")}</p>
                </div>
            </Link>

            <AuthDialog isOpen={authOpen} onOpenChange={setAuthOpen} defaultTab="login" />
        </>
    );
}
