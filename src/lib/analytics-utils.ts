import type { DeltaResponse } from "@/types";

/** Picks copy for a stat card's trend line based on its delta direction. */
export function trendHeadline(delta: DeltaResponse | undefined, upText: string, downText: string) {
    if (!delta || delta.trend === "neutral") return "Holding steady this month";
    return delta.trend === "up" ? upText : downText;
}
