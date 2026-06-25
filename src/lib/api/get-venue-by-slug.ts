import { cache } from "react";
import serverApi from "@/lib/api/server";
import type { VenueResponse } from "@/types";

export const getVenueBySlug = cache((slug: string) =>
    serverApi.get<VenueResponse>(`/api/v1/venues/slug/${slug}`)
);
