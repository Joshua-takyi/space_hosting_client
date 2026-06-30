import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import AboutHost from "@/components/venue/about-host";
import BookingLogistics from "@/components/venue/booking-logistics";
import CancellationPolicy from "@/components/venue/cancellation-policy";
import VenueLocation from "@/components/venue/location-picker";
import VenuePills from "@/components/venue/pills";
import PropertyRules from "@/components/venue/property-rules";
import SpaceOverview from "@/components/venue/space-overview";
import SupportedEvents from "@/components/venue/supported-event";
import Description from "@/components/venue/venue-description";
import VenueFeatures from "@/components/venue/venue-features";
import { VenueGallery } from "@/components/venue/venue-gallery";
import VenueHeader from "@/components/venue/venue-header";
import Wrapper from "@/components/wrapper";
import { useVenueBySlug } from "@/hooks/use-venues";
import { Suspense } from "react";
import { Link, useParams } from "react-router-dom";

export default function VenuePage() {
    const { slug } = useParams();
    const { data: venue, isLoading } = useVenueBySlug(slug!);

    return (
        <main>
            <Wrapper mid>
                {isLoading ? (
                    <VenueDetailLoading />
                ) : venue ? (
                    <div className="space-y-6">
                        {/* Breadcrumb */}
                        <Suspense fallback={null}>
                            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground overflow-hidden">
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

                        {/* Gallery — full width */}
                        <VenueGallery thumbnail_url={venue.thumbnail_url} image_urls={venue.image_urls} name={venue.name} />

                        {/* Header + pills — full width, above the split */}
                        <VenueHeader venue={venue} />
                        <VenuePills venue={venue} />

                        {/* Two-column body */}
                        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-x-12 gap-y-10 items-start">
                            {/* ── LEFT COLUMN ─────────────────────────────── */}
                            <div className="space-y-8 min-w-0">
                                <SupportedEvents venue={venue} />

                                <Separator />

                                {/* <VenueAmenities amenities={venue.amenities} /> */}
                                <VenueFeatures venue={venue} />

                                <Separator />

                                <SpaceOverview venue={venue} />

                                <Separator />

                                <Description venue={venue} />

                                <Separator />

                                <BookingLogistics venue={venue} />
                                <CancellationPolicy venue={venue} />

                                <Separator />

                                <PropertyRules venue={venue} />

                                <Separator />

                                <AboutHost host={venue} />

                                <Separator />
                            </div>

                            {/* ── RIGHT COLUMN — sticky booking widget ─────── */}
                            <div className="hidden lg:block">
                                <div className="sticky top-24 rounded-2xl border bg-card p-6 shadow-sm space-y-4">
                                    {/* Booking widget goes here */}
                                    <p className="text-sm text-muted-foreground">Booking widget coming soon.</p>
                                </div>
                            </div>
                        </div>
                        <VenueLocation venue={venue} />
                    </div>
                ) : (
                    <div className="py-20 text-center text-muted-foreground">Venue not found</div>
                )}
            </Wrapper>
        </main>
    );
}

function VenueDetailLoading() {
    return (
        <div className="space-y-6">
            {/* Breadcrumb */}
            <Skeleton className="h-4 w-48" />

            {/* Gallery */}
            <Skeleton className="w-full h-[420px] rounded-3xl" />

            {/* Header */}
            <div className="space-y-2">
                <Skeleton className="h-9 w-2/3" />
                <Skeleton className="h-4 w-40" />
            </div>

            {/* Pills */}
            <div className="flex flex-wrap gap-2">
                {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-9 w-32 rounded-full" />
                ))}
            </div>

            {/* Two-column body */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-x-12 items-start">
                <div className="space-y-8">
                    {/* Supported events */}
                    <div className="space-y-3">
                        <Skeleton className="h-6 w-40" />
                        <div className="flex flex-wrap gap-2">
                            {[1, 2, 3, 4].map((i) => (
                                <Skeleton key={i} className="h-8 w-24 rounded-full" />
                            ))}
                        </div>
                    </div>
                    <Skeleton className="h-px w-full" />

                    {/* Amenities + features */}
                    <div className="space-y-3">
                        <Skeleton className="h-6 w-32" />
                        <div className="grid grid-cols-3 gap-3">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-10 rounded-xl" />
                            ))}
                        </div>
                    </div>
                    <Skeleton className="h-px w-full" />

                    {/* Description */}
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                    <Skeleton className="h-px w-full" />

                    {/* Map */}
                    <div className="space-y-3">
                        <Skeleton className="h-6 w-28" />
                        <Skeleton className="w-full h-52 rounded-2xl" />
                    </div>
                </div>

                {/* Booking widget skeleton */}
                <div className="hidden lg:block sticky top-24">
                    <Skeleton className="h-[380px] rounded-2xl" />
                </div>
            </div>
        </div>
    );
}
