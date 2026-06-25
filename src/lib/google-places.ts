/**
 * Thin client for the Places API (New) — used for location search/autocomplete.
 * Requires NEXT_PUBLIC_GOOGLE_PLACES_API_KEY (Places API (New) enabled, key
 * restricted by HTTP referrer) in frontend/.env.local.
 */

import { API_KEY } from "@/config";

export function isGooglePlacesConfigured(): boolean {
    return Boolean(API_KEY);
}

/** Groups autocomplete keystrokes + the eventual details lookup into one billing session. */
export function newSessionToken(): string {
    return crypto.randomUUID();
}

export interface PlaceSuggestion {
    placeId: string;
    mainText: string;
    secondaryText: string;
    description: string;
}

interface AutocompleteResponse {
    suggestions?: {
        placePrediction?: {
            placeId: string;
            text?: { text: string };
            structuredFormat?: {
                mainText?: { text: string };
                secondaryText?: { text: string };
            };
        };
    }[];
}

export async function autocompletePlaces(
    input: string,
    opts: { sessionToken?: string; includedPrimaryTypes?: string[]; regionCodes?: string[] } = {},
): Promise<PlaceSuggestion[]> {
    if (!API_KEY || !input.trim()) return [];

    const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": API_KEY,
        },
        body: JSON.stringify({
            input,
            languageCode: "en",
            includedRegionCodes: opts.regionCodes,
            includedPrimaryTypes: opts.includedPrimaryTypes,
            sessionToken: opts.sessionToken,
        }),
    });

    if (!res.ok) return [];

    const data: AutocompleteResponse = await res.json();

    return (data.suggestions ?? [])
        .map((s) => s.placePrediction)
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .map((p) => ({
            placeId: p.placeId,
            mainText: p.structuredFormat?.mainText?.text ?? p.text?.text ?? "",
            secondaryText: p.structuredFormat?.secondaryText?.text ?? "",
            description: p.text?.text ?? "",
        }));
}

export interface PlaceLocation {
    lat: number;
    lng: number;
    formattedAddress: string;
    city?: string;
    state?: string;
    country?: string;
}

interface PlaceDetailsResponse {
    location?: { latitude: number; longitude: number };
    formattedAddress?: string;
    addressComponents?: { longText: string; types: string[] }[];
}

export async function getPlaceLocation(placeId: string, sessionToken?: string): Promise<PlaceLocation | null> {
    if (!API_KEY) return null;

    const url = new URL(`https://places.googleapis.com/v1/places/${placeId}`);
    if (sessionToken) url.searchParams.set("sessionToken", sessionToken);

    const res = await fetch(url.toString(), {
        headers: {
            "X-Goog-Api-Key": API_KEY,
            "X-Goog-FieldMask": "location,formattedAddress,addressComponents",
        },
    });

    if (!res.ok) return null;

    const data: PlaceDetailsResponse = await res.json();
    if (!data.location) return null;

    const components = data.addressComponents ?? [];
    const find = (type: string) => components.find((c) => c.types.includes(type))?.longText;

    return {
        lat: data.location.latitude,
        lng: data.location.longitude,
        formattedAddress: data.formattedAddress ?? "",
        city: find("locality") ?? find("administrative_area_level_2"),
        state: find("administrative_area_level_1"),
        country: find("country"),
    };
}
