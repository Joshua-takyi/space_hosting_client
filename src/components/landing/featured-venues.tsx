import { Button } from "@/components/ui/button";
import { useListVenues } from "@/hooks";
import { Link } from "react-router-dom";
import Wrapper from "../wrapper";
import { VenueCard } from "./venue-card";
import { ErrorBoundary } from "../error-boundary";

export function FeaturedVenuesSkeleton() {
    return (
        <section className="py-14 lg:py-20">
            <Wrapper>
                <div className="mb-10 space-y-3">
                    <div className="h-4 bg-muted rounded-full animate-pulse w-32" />
                    <div className="h-9 bg-muted rounded-xl animate-pulse w-72" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i}>
                            <div className="aspect-4/3 rounded-2xl bg-muted animate-pulse" />
                            <div className="space-y-2 pt-3">
                                <div className="h-4 bg-muted rounded animate-pulse w-4/5" />
                                <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            </Wrapper>
        </section>
    );
}

export function FeaturedVenues() {
    const { data: venues, isLoading } = useListVenues({ page_size: 8, page: 1 });
    if (isLoading) {
        return <FeaturedVenuesSkeleton />;
    }
    // console.log(venues);

    return (
        <section className="py-14 lg:py-20">
            <Wrapper>
                {/* Header */}
                <div className="flex items-end justify-between gap-6 mb-10">
                    <div>
                        <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Handpicked for you</p>
                        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">Featured spaces</h2>
                    </div>
                    <Link
                        to="/venues"
                        className="hidden sm:inline-flex text-sm font-semibold text-foreground border border-border rounded-full px-5 py-2.5 hover:bg-accent hover:text-accent-foreground hover:border-primary/40 transition-colors shrink-0"
                    >
                        View all venues →
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-7">
                    {venues && venues.data.map((venue) => <VenueCard key={venue.id} venue={venue} />)}
                </div>

                {/* Mobile view all */}
                <div className="mt-10 flex justify-center sm:hidden">
                    <Button variant="outline" className="rounded-full" asChild>
                        <Link to="/venues">View all venues</Link>
                    </Button>
                </div>
            </Wrapper>
        </section>
    );
}
