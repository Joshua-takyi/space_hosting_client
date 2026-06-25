import { Skeleton } from "@/components/ui/skeleton";
import { VenueGallery } from "@/components/venue/venue-gallery";
import Wrapper from "@/components/wrapper";
import { useVenueBySlug } from "@/hooks/use-venues";
import { formatPrice } from "@/lib/utils";
import { Suspense } from "react";
import { Link, useParams } from "react-router-dom";

export default function VenuePage() {
    const { slug } = useParams();
    const { data: venue, isLoading } = useVenueBySlug(slug!);

    return (
        <main>
            <Wrapper>
                {isLoading ? (
                    <VenueDetailLoading />
                ) : venue ? (
                    <>
                        {/* <VenueViewTracker venueId={venue.id} venueName={venue.name} city={venue.city} /> */}
                        {/* ── Breadcrumbs ───────────────────────────────────── */}
                        <Suspense fallback={null}>
                            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground mb-5 overflow-hidden">
                                <Link to="/" className="hover:text-foreground transition-colors shrink-0">
                                    Home
                                </Link>
                                <span aria-hidden>/</span>
                                <Link to="/venues" className="hover:text-foreground transition-colors shrink-0">
                                    Venues
                                </Link>
                                <span aria-hidden>/</span>
                                <span className="text-foreground font-medium truncate">{venue.name}</span>
                            </nav>
                        </Suspense>
                        <VenueGallery thumbnail_url={venue.thumbnail_url} image_urls={venue.image_urls} name={venue.name} />

                        <div className="mt-5 flex flex-wrap gap-2.5">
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
                        </div>
                    </>
                ) : (
                    <div className="text-center">Venue not found</div>
                )}
            </Wrapper>
        </main>
    );
}

function VenueDetailLoading() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-15">
            {/* Breadcrumb */}
            <Skeleton className="h-4 w-48 mb-5" />

            {/* Gallery */}
            <Skeleton className="w-full h-[420px] rounded-3xl" />

            {/* Title & meta */}
            <div className="mt-8 pb-8 border-b border-border space-y-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2 flex-1">
                        <Skeleton className="h-9 w-2/3" />
                        <Skeleton className="h-4 w-40" />
                    </div>
                    <Skeleton className="h-8 w-24 rounded-full" />
                </div>
                <div className="flex flex-wrap gap-2.5">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-9 w-32 rounded-full" />
                    ))}
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-16 rounded-2xl" />
                    ))}
                </div>
            </div>

            {/* Two-column body */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
                <div className="space-y-8">
                    <div className="space-y-3">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                    <Skeleton className="h-[340px] rounded-3xl" />
                    <Skeleton className="h-[280px] rounded-3xl" />
                </div>
                <div className="lg:sticky lg:top-24">
                    <Skeleton className="h-[420px] rounded-3xl" />
                </div>
            </div>
        </div>
    );
}
