import { Suspense, useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { Skeleton } from "@/components/ui/skeleton";
import { VenueForm } from "@/components/host/venue-form";
import { getCategories } from "@/lib/services/categories.server";
import { getAmenities } from "@/lib/services/amenities.server";
import { Link } from "react-router-dom";
import type { AmenityResponse, CategoryResponse } from "@/types";

export default function NewVenuePage() {
    return (
        <div className="p-6 md:p-10 max-w-4xl mx-auto">
            <div className="mb-8">
                <Link
                    to="/my-venues"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
                >
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
                    Back to dashboard
                </Link>
                <h1 className="text-2xl font-bold tracking-tight">List a new venue</h1>
                <p className="text-muted-foreground text-sm mt-1">Fill in the details below. You can always edit them later.</p>
            </div>

            <Suspense fallback={<FormSkeleton />}>
                <VenueFormLoader />
            </Suspense>
        </div>
    );
}

function VenueFormLoader(): React.ReactNode {
    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [amenities, setAmenities] = useState<AmenityResponse[]>([]);
    useEffect(() => {
        async function getAppData(): Promise<void> {
            try {
                const [categoriesData, amenitiesData] = await Promise.all([getCategories(), getAmenities()]);
                setCategories(categoriesData);
                setAmenities(amenitiesData);
            } catch (error) {
                console.error(error);
            }
        }
        getAppData();
    }, []);

    return <VenueForm mode="create" categories={categories} amenities={amenities} />;
}

function FormSkeleton() {
    return (
        <div className="space-y-10">
            {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="grid md:grid-cols-[220px_1fr] gap-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-3 w-40" />
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-9 w-full" />
                        <Skeleton className="h-9 w-full" />
                        <Skeleton className="h-24 w-full" />
                    </div>
                </div>
            ))}
        </div>
    );
}
