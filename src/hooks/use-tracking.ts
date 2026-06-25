// import posthog from "posthog-js";

// export function useTracking() {
//     return {
//         venueViewed: (venueId: string, venueName: string, city: string) =>
//             posthog.capture("venue_viewed", { venue_id: venueId, venue_name: venueName, city }),

//         searchPerformed: (filters: Record<string, unknown>, resultCount: number) =>
//             posthog.capture("search_performed", { filters, result_count: resultCount }),

//         bookingStarted: (venueId: string, venueName: string) =>
//             posthog.capture("booking_started", { venue_id: venueId, venue_name: venueName }),

//         bookingCompleted: (bookingId: string, venueId: string, amountGHS: number) =>
//             posthog.capture("booking_completed", {
//                 booking_id: bookingId,
//                 venue_id: venueId,
//                 amount_ghs: amountGHS,
//             }),

//         paymentFailed: (venueId: string, amountGHS: number, reason?: string) =>
//             posthog.capture("payment_failed", { venue_id: venueId, amount_ghs: amountGHS, reason }),
//     };
// }
